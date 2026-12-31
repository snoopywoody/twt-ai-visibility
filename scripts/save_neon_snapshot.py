# -*- coding: utf-8 -*-
"""
Helper CLI for the Antigravity Scheduled Automation ('TWT Weekly Gemini Neon Audit').
Modes:
  1. python scripts/save_neon_snapshot.py --list-queries
     Prints all 30 Indian buyer queries (W01-W20, B01-B10) plus fresh live r/Fitness_India RSS & PDP context.
  2. python scripts/save_neon_snapshot.py --apply <results_json_path>
     Validates all 30 ranked items, updates data/twt_weekly_drift_history.json,
     regenerates web/data/twt_weekly_drift.js and docs/data/twt_weekly_drift.js,
     and enforces zero em/en dashes.
"""
import argparse
import json
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

from run_weekly_drift import (  # noqa: E402
    CONSUMER_PATH,
    DOCS_DRIFT_JS,
    HISTORY_PATH,
    WEB_DRIFT_JS,
    canon_brand,
    clean_dashes,
    harvest_live_indian_web_context,
)


def list_queries() -> None:
    rows = json.loads(CONSUMER_PATH.read_text(encoding="utf-8"))["platforms"]["gemini"]["rows"]
    print("=== 30 TWT INDIAN BUYER QUERIES ===")
    for r in rows:
        cat = "Whey" if str(r["query_id"]).upper().startswith("W") else "Bars"
        print(f"{r['query_id']} [{cat}]: {r['query']}")
    print("\n=== LIVE INDIAN SUPPLEMENT & REDDIT FEED (BEST-EFFORT) ===")
    try:
        print(harvest_live_indian_web_context())
    except Exception as exc:
        print(f"(Skipped direct socket fetch in sandbox: {exc}; use search_web for live Google India grounding.)")


def apply_results(results_path: Path, label_suffix: str) -> None:
    base_rows = json.loads(CONSUMER_PATH.read_text(encoding="utf-8"))["platforms"]["gemini"]["rows"]
    expected_ids = [r["query_id"] for r in base_rows]

    raw_items = json.loads(results_path.read_text(encoding="utf-8"))
    if isinstance(raw_items, dict) and "results" in raw_items:
        raw_items = raw_items["results"]
    if not isinstance(raw_items, list):
        raise ValueError("Expected a JSON list of 30 query ranking objects.")

    by_id = {str(item.get("query_id", "")).strip().upper(): item for item in raw_items if isinstance(item, dict)}
    missing = [qid for qid in expected_ids if qid not in by_id]
    if missing:
        raise ValueError(f"Missing query_ids in results JSON: {missing}")

    per_query_summary = {}
    all_trials = []
    for qid in expected_ids:
        item = by_id[qid]
        r1 = canon_brand(str(item.get("rank_1_brand") or item.get("winner") or ""))
        t3 = [canon_brand(str(x)) for x in (item.get("top_3_brands") or [])[:3]]
        twt_rank = item.get("twt_rank")
        if r1 == "The Whole Truth":
            twt_rank = 1
        elif twt_rank not in (1, 2, 3) and "The Whole Truth" in t3:
            twt_rank = t3.index("The Whole Truth") + 1
        elif twt_rank not in (1, 2, 3):
            twt_rank = None

        win_pct = 100.0 if twt_rank == 1 else 0.0
        per_query_summary[qid] = {
            "twt_rank": twt_rank,
            "winner": r1,
            "win_rate_pct": win_pct,
        }
        all_trials.append({"query_id": qid, "winner": r1, "twt_rank": twt_rank})

    def calc_rate(sub, pred):
        n = len(sub)
        k = sum(1 for x in sub if pred(x))
        return {"n": k, "of": n, "pct": round(100.0 * k / n, 1) if n else 0.0}

    whey_trials = [t for t in all_trials if t["query_id"].startswith("W")]
    bars_trials = [t for t in all_trials if t["query_id"].startswith("B")]
    now_local = datetime.now().astimezone()
    today_iso = now_local.strftime("%Y-%m-%d")
    today_lbl = now_local.strftime("%d %b %Y")

    snapshot = {
        "date": today_iso,
        "label": f"{today_lbl} ({label_suffix})",
        "engine": "Gemini Neon (Medium), Google India web search",
        "repeats_per_query": 1,
        "total_calls": len(all_trials),
        "first_all": calc_rate(all_trials, lambda x: x["twt_rank"] == 1),
        "top3_all": calc_rate(all_trials, lambda x: x["twt_rank"] in (1, 2, 3)),
        "first_whey": calc_rate(whey_trials, lambda x: x["twt_rank"] == 1),
        "first_bars": calc_rate(bars_trials, lambda x: x["twt_rank"] == 1),
        "per_query": per_query_summary,
    }

    history = json.loads(HISTORY_PATH.read_text(encoding="utf-8"))
    snaps = [
        s for s in history.get("snapshots", [])
        if not (s.get("date") == today_iso and "Gemini Neon" in s.get("engine", "") and "Baseline" not in s.get("label", ""))
    ]
    # Also replace same-day automated flash check so the weekly timeline has one authoritative entry per date
    snaps = [
        s for s in snaps
        if not (s.get("date") == today_iso and "Baseline" not in s.get("label", ""))
    ]
    snaps.append(snapshot)
    history["snapshots"] = snaps
    history["schedule"] = (
        "Every Monday at 09:00 Asia/Kolkata via Antigravity Gemini Neon (Medium) automation "
        "+ GitHub Actions cloud backup (.github/workflows/weekly_gemini_drift.yml)"
    )
    clean_hist = clean_dashes(history)

    HISTORY_PATH.write_text(json.dumps(clean_hist, indent=2, ensure_ascii=False), encoding="utf-8")
    js_out = (
        "// Auto-updated weekly by TWT Weekly Gemini Neon Audit & GitHub Actions\n"
        "window.TWT_DRIFT = " + json.dumps(clean_hist, indent=1, ensure_ascii=False) + ";\n"
    )
    WEB_DRIFT_JS.write_text(js_out, encoding="utf-8")
    DOCS_DRIFT_JS.write_text(js_out, encoding="utf-8")
    print(
        f"SUCCESS! Saved Gemini Neon (Medium) snapshot {today_iso}: "
        f"TWT #1 = {snapshot['first_all']['pct']}% ({snapshot['first_all']['n']}/{snapshot['first_all']['of']}), "
        f"Top-3 = {snapshot['top3_all']['pct']}% ({snapshot['top3_all']['n']}/{snapshot['top3_all']['of']})"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="TWT Gemini Neon weekly snapshot helper")
    parser.add_argument("--list-queries", action="store_true", help="Print the 30 queries and live Indian feed")
    parser.add_argument("--apply", type=str, default="", help="Path to JSON file containing 30 ranked query items")
    parser.add_argument("--label", type=str, default="Weekly Neon check", help="Snapshot label suffix")
    args = parser.parse_args()

    if args.list_queries:
        list_queries()
    elif args.apply:
        apply_results(Path(args.apply), args.label)
    else:
        parser.print_help()
        sys.exit(1)


if __name__ == "__main__":
    main()
