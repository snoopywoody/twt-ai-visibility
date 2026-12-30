import ast
import http.server
import json
import re
import socketserver
import threading
import urllib.request
from pathlib import Path

ROOT = Path(r"C:\Users\Mitesh\.gemini\antigravity\scratch\twt-geo-intelligence")
NB_PATH = ROOT / "colab" / "TWT_GEO_G4_WindTunnel_OptionA.ipynb"
WEB_DIR = ROOT / "web"


def test_notebook_ast():
    assert NB_PATH.exists(), f"Missing notebook: {NB_PATH}"
    nb = json.loads(NB_PATH.read_text(encoding="utf-8"))
    assert nb["nbformat"] == 4, "Invalid nbformat"
    code_cells = ["".join(c["source"]) for c in nb["cells"] if c["cell_type"] == "code"]
    assert len(code_cells) >= 2, f"Expected >=2 code cells, got {len(code_cells)}"
    for src in code_cells:
        py_src = "\n".join(line if not line.lstrip().startswith("!") else "pass" for line in src.split("\n"))
        ast.parse(py_src)
    print(f"[PASS] Notebook AST verified ({len(code_cells)} cells)")


def test_web_bundle_and_no_em_dashes():
    html = (WEB_DIR / "index.html").read_text(encoding="utf-8")
    css = (WEB_DIR / "styles.css").read_text(encoding="utf-8")
    app_js = (WEB_DIR / "app.js").read_text(encoding="utf-8")
    seed_js = (WEB_DIR / "data" / "twt_seed_bundle.js").read_text(encoding="utf-8")
    readme = (ROOT / "README.md").read_text(encoding="utf-8")

    assert len(css) > 3000, "CSS unexpectedly short"
    assert "window.TWT_DATA" in seed_js, "Missing window.TWT_DATA global"

    for fname, content in [
        ("web/index.html", html),
        ("web/styles.css", css),
        ("web/app.js", app_js),
        ("web/data/twt_seed_bundle.js", seed_js),
        ("README.md", readme),
    ]:
        assert "\u2014" not in content, f"Em dash found in {fname}"
        assert "&mdash;" not in content, f"&mdash; entity found in {fname}"
        assert "\u2013" not in content, f"En dash found in {fname}"
        assert "&ndash;" not in content, f"&ndash; entity found in {fname}"

    assert "Perplexity" not in seed_js and "Perplexity" not in app_js, "Unaudited Perplexity text found"
    assert "benchmark_ready_for_live_paste" not in seed_js, "Placeholder status found"

    for qnum in range(1, 21):
        assert f'"id": "W{qnum:02d}"' in seed_js, f"Missing query W{qnum:02d}"
    for qnum in range(1, 11):
        assert f'"id": "B{qnum:02d}"' in seed_js, f"Missing query B{qnum:02d}"

    combined_markup = html + "\n" + app_js
    referenced_ids = set(re.findall(r'getElementById\("([^"]+)"\)', app_js))
    for dom_id in referenced_ids:
        assert f'id="{dom_id}"' in combined_markup, f"DOM ID referenced in JS but missing in HTML: {dom_id}"

    print(f"[PASS] Zero em/en dashes, all 30 queries present, and all {len(referenced_ids)} DOM IDs verified")


def test_http_serving():
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(WEB_DIR), **kwargs)

        def log_message(self, format, *args):
            pass

    with socketserver.TCPServer(("127.0.0.1", 0), QuietHandler) as httpd:
        port = httpd.server_address[1]
        t = threading.Thread(target=httpd.serve_forever, daemon=True)
        t.start()
        for route in ("/index.html", "/styles.css", "/data/twt_seed_bundle.js", "/app.js"):
            with urllib.request.urlopen(f"http://127.0.0.1:{port}{route}", timeout=5) as resp:
                body = resp.read()
                assert resp.status == 200 and len(body) > 500, f"Failed serving {route}"
        httpd.shutdown()
    print("[PASS] Local HTTP 200 asset serving verified")


if __name__ == "__main__":
    test_notebook_ast()
    test_web_bundle_and_no_em_dashes()
    test_http_serving()
    print("\nALL VERIFICATION CHECKS PASSED!")
