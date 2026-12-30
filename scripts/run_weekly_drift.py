# -*- coding: utf-8 -*-
"""
Automated weekly AI share drift runner for GitHub Actions (.github/workflows/weekly_gemini_drift.yml).
Uses Python standard library only (zero pip dependencies), paces requests cleanly for the free
Google AI Studio tier, appends a dated snapshot to data/twt_weekly_drift_history.json, and writes
both web/data/twt_weekly_drift.js and docs/data/twt_weekly_drift.js with zero em/en dashes.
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


def parse_json_block(text: str) -> dict:
    cleaned = re.sub(r"```(?:json)?", "", text).replace("```", "").strip()
    for m in reversed(list(re.finditer(r"\{[^{}]*\}", cleaned, flags=re.DOTALL))):
        try:
            obj = json.loads(m.group(0))
            if "rank_1_brand" in obj:
                return obj
        except Exception:
            continue
    return json.loads(cleaned)


def query_gemini_once(api_key: str, query_text: str, use_grounding: bool = True) -> tuple[dict, bool]:
    prompt = (
        "You are auditing current Indian supplement recommendations for an Indian buyer.\n"
        f"Question: {query_text}\n\n"
        "Rank the top 3 brands in India objectively. Return ONLY one JSON object on a single line with no markdown:\n"
        '{"rank_1_brand":"Exact winning brand","top_3_brands":["Brand 1","Brand 2","Brand 3"],"twt_rank":1}\n'
        "(Set twt_rank to 1, 2, 3, or null if The Whole Truth is not in the top 3.)"
    )
    url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key={api_key}"
    payload = {
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {"temperature": 0.2},
    }
    if use_grounding:
        payload["tools"] = [{"google_search": {}}]
    else:
        payload["generationConfig"]["responseMimeType"] = "application/json"

    for attempt in range(4):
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
            return parsed, use_grounding
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", errors="ignore")
            if e.code == 429:
                if attempt < 2:
                    wait_s = 25 * (attempt + 1)
                    print(f"    Rate limit (429), sleeping {wait_s}s...")
                    time.sleep(wait_s)
                    continue
                if use_grounding:
                    print("    Search-grounding quota hit (429); falling back to standard Gemini JSON call...")
                    return query_gemini_once(api_key, query_text, use_grounding=False)
            if use_grounding and e.code in (400, 403):
                return query_gemini_once(api_key, query_text, use_grounding=False)
            raise RuntimeError(f"HTTP {e.code}: {err_body[:220]}") from e
    raise RuntimeError("Exhausted retries")


def main():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("ERROR: GEMINI_API_KEY environment variable is empty. Add it under GitHub Settings -> Secrets -> Actions.")
        sys.exit(1)

    repeats = max(1, min(5, int(os.environ.get("DRIFT_REPEATS", "3"))))
    base_queries = json.loads(CONSUMER_PATH.read_text(encoding="utf-8"))["platforms"]["gemini"]["rows"]

    print(f"Running weekly drift audit across {len(base_queries)} queries x {repeats} repeats...")
    all_trials = []
    per_query_summary = {}
    grounding_used = False

    for idx, q in enumerate(base_queries, 1):
        qid = q["query_id"]
        q_trials = []
        for rep in range(repeats):
            parsed, used_g = query_gemini_once(api_key, q["query"], use_grounding=True)
            grounding_used = grounding_used or used_g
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
            time.sleep(6.5)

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

    snapshot = {
        "date": today_iso,
        "label": f"{today_lbl} (Automated run)",
        "engine": "gemini-2.5-flash, Google Search grounding" if grounding_used else "gemini-2.5-flash API",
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
    print(f"Saved snapshot {today_iso}: TWT #1 = {snapshot['first_all']['pct']}% ({snapshot['first_all']['n']}/{snapshot['first_all']['of']})")


if __name__ == "__main__":
    main()
