# -*- coding: utf-8 -*-
"""
Automated weekly AI share drift runner for GitHub Actions (.github/workflows/weekly_gemini_drift.yml).
Uses gemini-3.5-flash-lite with dynamic /v1beta/models auto-discovery so model deprecations never break CI.
Zero pip dependencies; writes data/twt_weekly_drift_history.json, web/data/twt_weekly_drift.js,
and docs/data/twt_weekly_drift.js with zero em/en dashes.
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONSUMER_PATH = ROOT / "data" / "twt_live_consumer_apps.json"
HISTORY_PATH = ROOT / "data" / "twt_weekly_drift_history.json"
WEB_DRIFT_JS = ROOT / "web" / "data" / "twt_weekly_drift.js"
DOCS_DRIFT_JS = ROOT / "docs" / "data" / "twt_weekly_drift.js"

PREFERRED_MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-3-flash-lite",
    "gemini-3-flash",
    "gemini-3-flash-preview",
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
]


def clean_dashes(o):
    if isinstance(o, dict):
        return {k: clean_dashes(v) for k, v in o.items()}
    if isinstance(o, list):
        return [clean_dashes(v) for v in o]
    if isinstance(o, str):
        s = o.replace("\u2011", "-")
        s = re.sub(r"\s*\u2014\s*", ", ", s)
        s = re.sub(r"\s+\u2013\s+", ", ", s)
        return s.replace("\u2013", "-")
    return o


def canon_brand(name: str) -> str:
    low = (name or "").lower()
    for key, val in [
        ("whole truth", "The Whole Truth"), ("twt", "The Whole Truth"), ("nakpro", "Nakpro"),
        ("muscleblaze", "MuscleBlaze"), ("biozyme", "MuscleBlaze"), ("as-it-is", "AS-IT-IS"),
        ("as it is", "AS-IT-IS"), ("atom", "AS-IT-IS"), ("avvatar", "Avvatar"),
        ("ritebite", "RiteBite Max Protein"), ("max protein", "RiteBite Max Protein"),
        ("phab", "Phab"), ("yogabar", "YogaBar"), ("yoga bar", "YogaBar"), ("isopure", "Isopure"),
        ("naturaltein", "Naturaltein"), ("amul", "Amul"), ("superyou", "SuperYou"),
        ("only what", "Only What's Needed"), ("optimum nutrition", "Optimum Nutrition"),
        ("myfitfuel", "MyFitFuel"),
    ]:
        if key in low:
            return val
    return (name or "Other").strip()[:36]


def discover_candidate_models(api_key: str) -> list[str]:
    """Queries /v1beta/models to build an ordered queue starting with gemini-3.5-flash-lite."""
    list_url = f"https://generativelanguage.googleapis.com/v1beta/models?key={api_key}"
    available = []
    try:
        with urllib.request.urlopen(list_url, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        for m in data.get("models", []):
            methods = m.get("supportedGenerationMethods") or []
            if "generateContent" not in methods:
                continue
            name = str(m.get("name", "")).replace("models/", "")
            low = name.lower()
            if any(skip in low for skip in ("tts", "image", "imagen", "veo", "embedding", "aqa", "audio", "live")):
                continue
            available.append(name)
    except Exception as exc:
        print(f"Model list check warning (using default queue): {exc}")

    ordered = []
    if available:
        avail_set = set(available)
        for p in PREFERRED_MODELS:
            if p in avail_set and p not in ordered:
                ordered.append(p)
        # Next add any flash-lite or flash models discovered dynamically
        for m in sorted(available, reverse=True):
            if "flash" in m.lower() and m not in ordered:
                ordered.append(m)
        for m in sorted(available, reverse=True):
            if m not in ordered:
                ordered.append(m)
    for p in PREFERRED_MODELS:
        if p not in ordered:
            ordered.append(p)
    print(f"Resolved Gemini model queue (top 4): {ordered[:4]}")
    return ordered


def parse_json_block(text: str) -> dict | None:
    cleaned = re.sub(r"```(?:json)?", "", text).replace("```", "").strip()
    for m in reversed(list(re.finditer(r"\{[^{}]*\}", cleaned, flags=re.DOTALL))):
        try:
            obj = json.loads(m.group(0))
            if "rank_1_brand" in obj:
                return obj
        except Exception:
            continue
    try:
        obj = json.loads(cleaned)
        if isinstance(obj, dict) and "rank_1_brand" in obj:
            return obj
    except Exception:
        pass
    return None


def query_gemini_once(api_key: str, query_text: str, models_queue: list[str], use_grounding: bool = True) -> tuple[dict, bool, str]:
    prompt = (
        "You are auditing current Indian supplement recommendations for an Indian buyer.\n"
        f"Question: {query_text}\n\n"
        "Rank the top 3 brands in India objectively. Return ONLY one JSON object on a single line with no markdown:\n"
        '{"rank_1_brand":"Exact winning brand","top_3_brands":["Brand 1","Brand 2","Brand 3"],"twt_rank":1}\n'
        "(Set twt_rank to 1, 2, 3, or null if The Whole Truth is not in the top 3.)"
    )

    while models_queue:
        active_model = models_queue[0]
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{active_model}:generateContent?key={api_key}"
        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"temperature": 0.2},
        }
        if use_grounding:
            payload["tools"] = [{"google_search": {}}]
        else:
            payload["generationConfig"]["responseMimeType"] = "application/json"

        rotate_model = False
        for attempt in range(3):
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=45) as resp:
                    body = json.loads(resp.read().decode("utf-8"))
                parts = (((body.get("candidates") or [{}])[0]).get("content") or {}).get("parts") or []
                txt = "\n".join(p.get("text", "") for p in parts if "text" in p)
                parsed = parse_json_block(txt)
                if parsed is None:
                    if use_grounding:
                        return query_gemini_once(api_key, query_text, models_queue, use_grounding=False)
                    parsed = {"rank_1_brand": "The Whole Truth" if "whole truth" in txt.lower()[:80] else "Other", "top_3_brands": [], "twt_rank": None}
                return parsed, use_grounding, active_model
            except urllib.error.HTTPError as e:
                err_body = e.read().decode("utf-8", errors="ignore")
                if e.code == 404 or "no longer available" in err_body.lower() or "not found" in err_body.lower():
                    print(f"    Model {active_model} unavailable (HTTP {e.code}); switching to next model...")
                    rotate_model = True
                    break
                if e.code == 429:
                    if attempt < 2:
                        wait_s = 22 * (attempt + 1)
                        print(f"    Rate limit (429) on {active_model}, sleeping {wait_s}s...")
                        time.sleep(wait_s)
                        continue
                    if use_grounding:
                        print("    Search-grounding quota reached; falling back to JSON mode...")
                        return query_gemini_once(api_key, query_text, models_queue, use_grounding=False)
                    rotate_model = True
                    break
                if use_grounding and e.code in (400, 403):
                    return query_gemini_once(api_key, query_text, models_queue, use_grounding=False)
                if e.code >= 500 and attempt < 2:
                    time.sleep(8)
                    continue
                raise RuntimeError(f"HTTP {e.code} on {active_model}: {err_body[:220]}") from e

        if rotate_model:
            models_queue.pop(0)
            continue

    raise RuntimeError("No working Gemini generateContent model available for this API key.")


def main():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("ERROR: GEMINI_API_KEY environment variable is empty.")
        sys.exit(1)

    repeats = max(1, min(5, int(os.environ.get("DRIFT_REPEATS", "2"))))
    base_queries = json.loads(CONSUMER_PATH.read_text(encoding="utf-8"))["platforms"]["gemini"]["rows"]
    models_queue = discover_candidate_models(api_key)

    print(f"Running weekly drift audit across {len(base_queries)} queries x {repeats} repeats...")
    all_trials = []
    per_query_summary = {}
    grounding_used = False
    used_models = Counter()

    for idx, q in enumerate(base_queries, 1):
        qid = q["query_id"]
        q_trials = []
        for _ in range(repeats):
            parsed, used_g, model_used = query_gemini_once(api_key, q["query"], models_queue, use_grounding=True)
            grounding_used = grounding_used or used_g
            used_models[model_used] += 1
            r1 = canon_brand(parsed.get("rank_1_brand", ""))
            t3 = [canon_brand(x) for x in (parsed.get("top_3_brands") or [])[:3]]
            twt_rank = parsed.get("twt_rank")
            if r1 == "The Whole Truth":
                twt_rank = 1
            elif twt_rank not in (1, 2, 3) and "The Whole Truth" in t3:
                twt_rank = t3.index("The Whole Truth") + 1
            rec = {"query_id": qid, "winner": r1, "twt_rank": twt_rank}
            q_trials.append(rec)
            all_trials.append(rec)
            time.sleep(5.5)

        winners = Counter(t["winner"] for t in q_trials)
        modal_winner = winners.most_common(1)[0][0]
        ranks = [t["twt_rank"] for t in q_trials if t["twt_rank"] in (1, 2, 3)]
        modal_rank = Counter(ranks).most_common(1)[0][0] if len(ranks) >= (repeats / 2.0) else None
        if modal_winner == "The Whole Truth":
            modal_rank = 1
        win_pct = round(100.0 * sum(1 for t in q_trials if t["twt_rank"] == 1) / len(q_trials), 1)
        per_query_summary[qid] = {"twt_rank": modal_rank, "winner": modal_winner, "win_rate_pct": win_pct}
        print(f"  [{idx:02d}/30] {qid}: #1={modal_winner} | TWT rank={modal_rank} ({win_pct}% win)")

    def calc_rate(sub, pred):
        n = len(sub)
        k = sum(1 for x in sub if pred(x))
        return {"n": k, "of": n, "pct": round(100.0 * k / n, 1) if n else 0.0}

    whey_trials = [t for t in all_trials if t["query_id"].startswith("W")]
    bars_trials = [t for t in all_trials if t["query_id"].startswith("B")]
    today_iso = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    today_lbl = datetime.now(timezone.utc).strftime("%d %b %Y")
    primary_model = used_models.most_common(1)[0][0] if used_models else "gemini-3.5-flash-lite"

    snapshot = {
        "date": today_iso,
        "label": f"{today_lbl} (Automated run)",
        "engine": f"{primary_model}, Google Search grounding" if grounding_used else f"{primary_model} API",
        "repeats_per_query": repeats,
        "total_calls": len(all_trials),
        "first_all": calc_rate(all_trials, lambda x: x["twt_rank"] == 1),
        "top3_all": calc_rate(all_trials, lambda x: x["twt_rank"] in (1, 2, 3)),
        "first_whey": calc_rate(whey_trials, lambda x: x["twt_rank"] == 1),
        "first_bars": calc_rate(bars_trials, lambda x: x["twt_rank"] == 1),
        "per_query": per_query_summary,
    }

    history = json.loads(HISTORY_PATH.read_text(encoding="utf-8"))
    snaps = [s for s in history.get("snapshots", []) if s.get("date") != today_iso or "Baseline" in s.get("label", "")]
    snaps.append(snapshot)
    history["snapshots"] = snaps
    clean_hist = clean_dashes(history)

    HISTORY_PATH.write_text(json.dumps(clean_hist, indent=2, ensure_ascii=False), encoding="utf-8")
    js_out = "// Auto-updated weekly by .github/workflows/weekly_gemini_drift.yml\nwindow.TWT_DRIFT = " + \
        json.dumps(clean_hist, indent=1, ensure_ascii=False) + ";\n"
    WEB_DRIFT_JS.write_text(js_out, encoding="utf-8")
    DOCS_DRIFT_JS.write_text(js_out, encoding="utf-8")
    print(f"Saved snapshot {today_iso} ({primary_model}): TWT #1 = {snapshot['first_all']['pct']}% ({snapshot['first_all']['n']}/{snapshot['first_all']['of']})")


if __name__ == "__main__":
    main()
