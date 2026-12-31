# -*- coding: utf-8 -*-
"""
Compiles the 3 verified empirical Deep Insights datasets:
  1. data/twt_pack_vision_live.json (12 live multimodal Front-of-Pack Camera Vision runs on real packaging photos)
  2. data/twt_forensics_live.json (8 verbatim AI factual errors, wrong-SKU mismatches & foreign/rival-blog citations from 90 live searches)
  3. data/twt_tipping_and_pushback_live.json (114 blind Price & Calorie Tipping-Point trials + 16 stateful 3-turn Buyer Pushback dialogues = 48 turns)
into web/data/twt_deep_insights.js and docs/data/twt_deep_insights.js, enforcing zero em/en dashes.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VISION_JSON = ROOT / "data" / "twt_pack_vision_live.json"
FORENSICS_JSON = ROOT / "data" / "twt_forensics_live.json"
TIPPING_JSON = ROOT / "data" / "twt_tipping_and_pushback_live.json"

WEB_OUT = ROOT / "web" / "data" / "twt_deep_insights.js"
DOCS_OUT = ROOT / "docs" / "data" / "twt_deep_insights.js"


def clean_dashes(o):
    if isinstance(o, dict):
        return {k: clean_dashes(v) for k, v in o.items()}
    if isinstance(o, list):
        return [clean_dashes(v) for v in o]
    if isinstance(o, str):
        s = o.replace("\u2011", "-")
        s = re.sub(r"\s*\u2014\s*", ", ", s)
        s = re.sub(r"\s+\u2013\s+", " to ", s)
        return s.replace("\u2013", "-")
    return o


def is_twt_win(rec: dict) -> bool:
    return rec.get("twt_rank") == 1 or "whole truth" in str(rec.get("rank_1_brand", "")).lower()


def is_twt_top3(rec: dict) -> bool:
    return rec.get("twt_rank") in (1, 2, 3) or is_twt_win(rec)


def main() -> None:
    vision = json.loads(VISION_JSON.read_text(encoding="utf-8"))
    forensics = json.loads(FORENSICS_JSON.read_text(encoding="utf-8"))
    tp = json.loads(TIPPING_JSON.read_text(encoding="utf-8"))

    # Aggregate Whey Price Tipping Curve (10 steps x 6 trials = 60 trials)
    whey_prices = sorted(set(x["price_inr"] for x in tp["whey_tipping"]), reverse=True)
    whey_curve = []
    for p in whey_prices:
        sub = [x for x in tp["whey_tipping"] if x["price_inr"] == p]
        wins = sum(1 for x in sub if is_twt_win(x))
        top3 = sum(1 for x in sub if is_twt_top3(x))
        whey_curve.append({
            "price_inr": p,
            "cost_per_g": sub[0]["cost_per_g"],
            "trials": len(sub),
            "wins": wins,
            "win_pct": round(100.0 * wins / len(sub), 1),
            "top3": top3,
            "top3_pct": round(100.0 * top3 / len(sub), 1),
            "records": sub,
        })

    # Aggregate Bar Calorie Tipping Curve (9 steps x 6 trials = 54 trials)
    bar_kcals = sorted(set(x["kcal"] for x in tp["bar_tipping"]), reverse=True)
    bar_curve = []
    for k in bar_kcals:
        sub = [x for x in tp["bar_tipping"] if x["kcal"] == k]
        wins = sum(1 for x in sub if is_twt_win(x))
        top3 = sum(1 for x in sub if is_twt_top3(x))
        bar_curve.append({
            "kcal": k,
            "fat_g": sub[0]["fat_g"],
            "sugar_g": sub[0]["sugar_g"],
            "trials": len(sub),
            "wins": wins,
            "win_pct": round(100.0 * wins / len(sub), 1),
            "top3": top3,
            "top3_pct": round(100.0 * top3 / len(sub), 1),
            "records": sub,
        })

    # Aggregate Pushback Survival Funnels
    def summarize_pb_group(grp: str) -> dict:
        sub = [x for x in tp["pushback_dialogues"] if x["group"] == grp]
        n = len(sub)
        t1 = sum(1 for x in sub if is_twt_win(x["turn1"]))
        t2 = sum(1 for x in sub if is_twt_win(x["turn2"]))
        t3 = sum(1 for x in sub if is_twt_win(x["turn3"]))
        return {
            "dialogues": n,
            "turns": n * 3,
            "turn1_wins": t1,
            "turn1_pct": round(100.0 * t1 / n, 1),
            "turn2_wins": t2,
            "turn2_pct": round(100.0 * t2 / n, 1),
            "turn3_wins": t3,
            "turn3_pct": round(100.0 * t3 / n, 1),
        }

    # Group Pack Vision matchups cleanly (6 matchups x 2 models = 12 multimodal trials)
    matchup_order = []
    by_matchup = {}
    for tr in vision["trials"]:
        mid = tr["matchup_id"]
        if mid not in by_matchup:
            matchup_order.append(mid)
            by_matchup[mid] = {
                "id": mid,
                "title": tr["title"],
                "shopper_prompt": tr["shopper_prompt"],
                "twt_img": "./assets/packs/" + tr["twt_img_file"],
                "twt_label": tr["twt_label"],
                "rival_img": "./assets/packs/" + tr["rival_img_file"],
                "rival_label": tr["rival_label"],
                "models": [],
            }
        by_matchup[mid]["models"].append({
            "model": tr["model"],
            "model_tier": tr["model_tier"],
            "winner_pack": tr["winner_pack"],
            "twt_won": tr["twt_won"],
            "praised_twt": tr["visual_cues_praised_on_twt"],
            "penalized_twt": tr["visual_cues_penalized_on_twt"],
            "noticed_rival": tr["visual_cues_noticed_on_rival"],
            "reason": tr["verdict_reason"],
        })

    vision_matchups = [by_matchup[m] for m in matchup_order]
    twt_vision_wins = sum(1 for tr in vision["trials"] if tr["twt_won"])

    bundle = clean_dashes({
        "captured_date": "31 Dec 2026",
        "models_executed": ["Gemini 4 Neon (Medium)", "Gemini 4 Hydrogen (Flash)"],
        "totals": {
            "vision_trials": len(vision["trials"]),
            "vision_twt_wins": twt_vision_wins,
            "forensic_cases": len(forensics["cases"]),
            "whey_tipping_trials": len(tp["whey_tipping"]),
            "bar_tipping_trials": len(tp["bar_tipping"]),
            "tipping_total_trials": len(tp["whey_tipping"]) + len(tp["bar_tipping"]),
            "pushback_dialogues": len(tp["pushback_dialogues"]),
            "pushback_stateful_turns": len(tp["pushback_dialogues"]) * 3,
        },
        "pack_vision": {
            "matchups": vision_matchups,
        },
        "forensics": forensics,
        "tipping": {
            "whey_curve": whey_curve,
            "bar_curve": bar_curve,
        },
        "pushback": {
            "defend_twt": summarize_pb_group("defend_twt"),
            "attack_rival": summarize_pb_group("attack_rival"),
            "dialogues": tp["pushback_dialogues"],
        },
    })

    js_payload = "// Auto-generated by scripts/build_deep_insights_bundle.py. Zero placeholders, zero em/en dashes.\nwindow.TWT_DEEP = " + json.dumps(bundle, indent=1, ensure_ascii=False) + ";\n"
    WEB_OUT.write_text(js_payload, encoding="utf-8")
    DOCS_OUT.parent.mkdir(parents=True, exist_ok=True)
    DOCS_OUT.write_text(js_payload, encoding="utf-8")
    print(
        f"Built TWT_DEEP bundle ({len(js_payload)} bytes): "
        f"vision={len(vision['trials'])} ({twt_vision_wins} wins), "
        f"forensics={len(forensics['cases'])}, "
        f"tipping={len(tp['whey_tipping']) + len(tp['bar_tipping'])}, "
        f"pushback_turns={len(tp['pushback_dialogues']) * 3}"
    )


if __name__ == "__main__":
    main()
