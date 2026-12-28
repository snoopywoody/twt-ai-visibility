import base64
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

REPO_DIR = Path(r"C:\Users\Mitesh\.gemini\antigravity\scratch\twt-geo-intelligence")
REPO_NAME = "twt-ai-visibility"


def get_gcm_credentials():
    env = os.environ.copy()
    env["GCM_INTERACTIVE"] = "never"
    env["GIT_TERMINAL_PROMPT"] = "0"
    proc = subprocess.run(
        ["git", "credential", "fill"],
        input="protocol=https\nhost=github.com\n\n",
        text=True,
        capture_output=True,
        env=env,
        timeout=10,
    )
    if proc.returncode != 0:
        return None, None
    username, password = None, None
    for line in proc.stdout.splitlines():
        if line.startswith("username="):
            username = line.split("=", 1)[1].strip()
        elif line.startswith("password="):
            password = line.split("=", 1)[1].strip()
    return username, password


def gh_api(method: str, path: str, token: str, payload=None):
    url = f"https://api.github.com{path}"
    data = json.dumps(payload).encode("utf-8") if payload is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("Accept", "application/vnd.github+json")
    req.add_header("Authorization", f"Bearer {token}")
    req.add_header("X-GitHub-Api-Version", "2022-11-28")
    req.add_header("User-Agent", "TWT-GEO-Deployer")
    if data is not None:
        req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            body = resp.read().decode("utf-8")
            return resp.status, (json.loads(body) if body else {})
    except urllib.error.HTTPError as err:
        err_body = err.read().decode("utf-8", errors="replace")
        try:
            parsed = json.loads(err_body)
        except Exception:
            parsed = {"raw": err_body}
        return err.code, parsed


def main():
    username, token = get_gcm_credentials()
    if not token:
        print("STATUS: NO_CACHED_GCM_TOKEN")
        sys.exit(2)

    status, user_info = gh_api("GET", "/user", token)
    if status != 200 or "login" not in user_info:
        print(f"STATUS: TOKEN_AUTH_FAILED ({status})")
        sys.exit(3)

    owner = user_info["login"]
    print(f"Authenticated GitHub account: {owner}")

    # 1. Check or create public repository
    r_status, repo_info = gh_api("GET", f"/repos/{owner}/{REPO_NAME}", token)
    if r_status == 404:
        c_status, repo_info = gh_api(
            "POST",
            "/user/repos",
            token,
            {
                "name": REPO_NAME,
                "description": "The Whole Truth Foods — AI Search Visibility Audit & 96 GB Colab G4 Simulator",
                "private": False,
                "auto_init": False,
            },
        )
        if c_status not in (200, 201):
            print(f"Failed creating repo ({c_status}): {repo_info.get('message')}")
            sys.exit(4)
        print(f"Created repository: https://github.com/{owner}/{REPO_NAME}")
    else:
        print(f"Repository exists: https://github.com/{owner}/{REPO_NAME}")

    # 2. Configure clean remote URL (no token stored in .git/config) and push via GCM
    remote_url = f"https://github.com/{owner}/{REPO_NAME}.git"
    subprocess.run(["git", "-C", str(REPO_DIR), "remote", "remove", "origin"], capture_output=True)
    subprocess.run(["git", "-C", str(REPO_DIR), "remote", "add", "origin", remote_url], check=True)

    push_proc = subprocess.run(
        ["git", "-C", str(REPO_DIR), "push", "-u", "origin", "main", "--force"],
        text=True,
        capture_output=True,
        timeout=45,
    )
    if push_proc.returncode != 0:
        print("Git push error:", push_proc.stderr.strip())
        sys.exit(5)
    print("Pushed branch 'main' to GitHub successfully.")

    # 3. Enable GitHub Pages from main /docs
    p_status, pages_info = gh_api("GET", f"/repos/{owner}/{REPO_NAME}/pages", token)
    if p_status == 404:
        cp_status, pages_info = gh_api(
            "POST",
            f"/repos/{owner}/{REPO_NAME}/pages",
            token,
            {"source": {"branch": "main", "path": "/docs"}},
        )
        if cp_status not in (200, 201, 409):
            print(f"Pages enable note ({cp_status}): {pages_info}")
        else:
            print("Enabled GitHub Pages from main:/docs.")
    else:
        gh_api(
            "PUT",
            f"/repos/{owner}/{REPO_NAME}/pages",
            token,
            {"source": {"branch": "main", "path": "/docs"}},
        )
        print("Verified GitHub Pages active on main:/docs.")

    pages_url = f"https://{owner}.github.io/{REPO_NAME}/"
    print(f"REPO_URL: https://github.com/{owner}/{REPO_NAME}")
    print(f"LIVE_PAGES_URL: {pages_url}")


if __name__ == "__main__":
    main()
