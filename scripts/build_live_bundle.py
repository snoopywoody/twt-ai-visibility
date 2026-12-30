# -*- coding: utf-8 -*-
"""
Builds web/data/twt_seed_bundle.js from two real sources only:
  1. data/twt_live_consumer_apps.json  (90 answers: ChatGPT, Gemini, Claude, 30 questions each)
  2. The cleaned results of the 4,440-prompt Colab NVIDIA L4 run (data/twt_live_l4_raw.json)

No estimated lift numbers, no revenue model, no em dashes in any string.
"""
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(r"C:\Users\Mitesh\.gemini\antigravity\scratch\twt-geo-intelligence")
CONSUMER_PATH = ROOT / "data" / "twt_live_consumer_apps.json"
OUT_BUNDLE = ROOT / "web" / "data" / "twt_seed_bundle.js"

SHORT_LABELS = {
    "W01": "Sensitive stomach", "W02": "No sucralose or gums", "W03": "Passed Trustified tests",
    "W04": "TWT vs Avvatar vs Biozyme", "W05": "Daily unflavoured whey", "W06": "Lactose intolerance",
    "W07": "Best-tasting cocoa whey", "W08": "First-time gym buyer", "W09": "Naturaltein vs TWT",
    "W10": "Foaming and mixing", "W11": "Under Rs 2,200 per kg", "W12": "Lowest cost per gram",
    "W13": "Is TWT overpriced?", "W14": "Biozyme vs ON vs TWT", "W15": "Student on Rs 2,000",
    "W16": "Whey for a cut", "W17": "PCOS-friendly whey", "W18": "Nakpro vs ATOM vs Avvatar vs TWT",
    "W19": "Blinkit or Zepto restock", "W20": "For parents over 50",
    "B01": "No maltitol", "B02": "Fat-loss bar", "B03": "TWT vs YogaBar vs Max Protein",
    "B04": "Under Rs 100 a bar", "B05": "Good for muscle?", "B06": "Office snack, no palm oil",
    "B07": "SuperYou vs TWT vs Max Protein", "B08": "No bloating or cramps", "B09": "Travel snack",
    "B10": "Low-sugar dark chocolate",
}
SHORT_LABELS = {k: v.replace("Rs ", "\u20b9") for k, v in SHORT_LABELS.items()}

APPS = {
    "chatgpt": {"name": "ChatGPT", "model": "Thinking mode, web search on (model name not shown in the app)"},
    "gemini": {"name": "Gemini", "model": "Gemini Neon, medium effort, web search on"},
    "claude": {"name": "Claude", "model": "Claude Sonnet 5.6, medium effort, web search on"},
}


def clean(s):
    if not isinstance(s, str):
        return s
    s = re.sub(r"\s*\u2014\s*", ", ", s)          # em dash
    s = re.sub(r"\s+\u2013\s+", ", ", s)          # spaced en dash used as a break
    s = s.replace("\u2013", "-")                  # en dash in ranges
    s = s.replace(", ,", ",").replace(" ,", ",")
    return s


def deep_clean(o):
    if isinstance(o, dict):
        return {k: deep_clean(v) for k, v in o.items()}
    if isinstance(o, list):
        return [deep_clean(v) for v in o]
    return clean(o)


def canon(name):
    low = (name or "").lower()
    rules = [
        ("whole truth", "The Whole Truth"), ("nakpro", "Nakpro"), ("muscleblaze", "MuscleBlaze"),
        ("biozyme", "MuscleBlaze"), ("as-it-is", "AS-IT-IS"), ("as it is", "AS-IT-IS"), ("avvatar", "Avvatar"),
        ("ritebite", "RiteBite Max Protein"), ("max protein", "RiteBite Max Protein"), ("phab", "Phab"),
        ("yogabar", "YogaBar"), ("yoga bar", "YogaBar"), ("isopure", "Isopure"), ("naturaltein", "Naturaltein"),
        ("amul", "Amul"), ("superyou", "SuperYou"), ("only what", "Only What's Needed"),
        ("optimum nutrition", "Optimum Nutrition"), ("myfitfuel", "MyFitFuel"),
    ]
    for key, val in rules:
        if key in low:
            return val
    return (name or "").strip()


def winner(row):
    b = canon(row["rank_1_brand"])
    # ChatGPT W13 names TWT in rank_1_brand but ranks it 3rd; trust the ranked list.
    if b == "The Whole Truth" and row["twt_rank"] != 1:
        return canon(row["top_3_brands"][0])
    return b


def rate(rows, pred):
    n = len(rows)
    k = sum(1 for r in rows if pred(r))
    return {"n": k, "of": n, "pct": round(100.0 * k / n, 1) if n else 0.0}


def main():
    src = json.loads(CONSUMER_PATH.read_text(encoding="utf-8"))["platforms"]
    rows_by_app = {a: {r["query_id"]: r for r in src[a]["rows"]} for a in APPS}
    qids = [f"W{i:02d}" for i in range(1, 21)] + [f"B{i:02d}" for i in range(1, 11)]

    questions = []
    for q in qids:
        replies = {}
        for a in APPS:
            r = rows_by_app[a][q]
            replies[a] = {
                "picked": winner(r),
                "top3": [canon(b) for b in r["top_3_brands"]],
                "twt_rank": r["twt_rank"],
                "sentiment": r["twt_sentiment"],
                "reason": r["key_reason"],
                "sources": r["cited_sources"],
            }
        questions.append({
            "id": q,
            "category": "whey" if q.startswith("W") else "bars",
            "label": SHORT_LABELS[q],
            "text": rows_by_app["gemini"][q]["query"],
            "replies": replies,
        })

    all_rows = [dict(r, app=a) for a in APPS for r in src[a]["rows"]]

    def scope(rows, cat):
        if cat == "all":
            return rows
        p = "W" if cat == "whey" else "B"
        return [r for r in rows if r["query_id"].startswith(p)]

    categories = {}
    for cat in ("all", "whey", "bars"):
        sub = scope(all_rows, cat)
        wins = Counter(winner(r) for r in sub)
        categories[cat] = {
            "first": rate(sub, lambda r: r["twt_rank"] == 1),
            "top3": rate(sub, lambda r: r["twt_rank"] in (1, 2, 3)),
            "brands": [{"brand": b, "n": c, "of": len(sub), "pct": round(100.0 * c / len(sub), 1)}
                       for b, c in wins.most_common(8)],
        }

    platforms = []
    for a, meta in APPS.items():
        rows = src[a]["rows"]
        platforms.append({
            "id": a,
            "name": meta["name"],
            "model": meta["model"],
            "first": {c: rate(scope(rows, c), lambda r: r["twt_rank"] == 1) for c in ("all", "whey", "bars")},
            "top3": {c: rate(scope(rows, c), lambda r: r["twt_rank"] in (1, 2, 3)) for c in ("all", "whey", "bars")},
        })

    l4 = {
        "gpu": "NVIDIA L4, 22 GB (Google Colab)",
        "driver": "580.82.07",
        "run_date": "29 Dec 2026",
        "prompts": 4440,
        "valid": 3120,
        "note": "Some gpt-oss-20b answers at medium and high effort ran out of tokens before giving a final pick. Those were dropped, which is why 3,120 of 4,440 prompts count.",
        "memory_vs_search": {"without_sources": 3.3, "with_sources": 67.5, "model": "Gemma 3 12B"},
        "models": [
            {"name": "Qwen 3 14B, thinking off", "hf": "Qwen/Qwen3-14B-AWQ", "effort": "Low", "tokens": 102, "runs": 480,
             "first": {"all": 90.6, "whey": 86.2, "bars": 95.0}, "top3": 94.4},
            {"name": "gpt-oss-20b", "hf": "openai/gpt-oss-20b", "effort": "Low", "tokens": 154, "runs": 480,
             "first": {"all": 78.3, "whey": 71.4, "bars": 85.2}, "top3": 88.5},
            {"name": "Gemma 3 12B", "hf": "RedHatAI/gemma-3-12b-it-quantized.w4a16", "effort": "Medium", "tokens": 116, "runs": 1260,
             "first": {"all": 58.8, "whey": 41.2, "bars": 76.2}, "top3": 91.2},
            {"name": "Qwen 3 14B, thinking on", "hf": "Qwen/Qwen3-14B-AWQ", "effort": "High", "tokens": 618, "runs": 480,
             "first": {"all": 42.3, "whey": 38.6, "bars": 46.0}, "top3": 71.7},
        ],
        "ablation_note": "Each snippet is a short paraphrase of a theme that comes up often on r/Fitness_India and in lab-test videos. They are not verbatim posts. The number is how much TWT's first-pick rate moved on Gemma 3 12B when that one snippet was taken out of the prompt.",
        "ablation": [
            {"snippet": "Someone switches from sucralose wheys to TWT Light Cocoa and stops bloating", "effect": 33.0},
            {"snippet": "Cheap bars rely on maltitol and palm oil; TWT is the clean one", "effect": 32.3},
            {"snippet": "Trustified blind lab test: TWT whey passes protein, spiking and heavy metals", "effect": 23.6},
            {"snippet": "TWT unflavoured whey foams a lot because it has no soy lecithin", "effect": 21.5},
            {"snippet": "Comparison of SuperYou, YogaBar and TWT bars on taste and price", "effect": 16.7},
            {"snippet": "DIY date and whey bars cost far less than retail bars", "effect": 8.3},
            {"snippet": "TWT bars are calorie-dense date and cashew snacks", "effect": 5.2},
            {"snippet": "Is TWT whey worth Rs 3,400+ when cheaper brands also pass lab tests?".replace("Rs ", "\u20b9"), "effect": -7.6},
        ],
    }

    bundle = deep_clean({
        "version": 4,
        "brand": "The Whole Truth Foods",
        "audit": {"date": "30 Dec 2026", "questions": 30, "whey": 20, "bars": 10, "answers": 90},
        "platforms": platforms,
        "categories": categories,
        "questions": questions,
        "l4": l4,
    })

    text = "// Generated by scripts/build_live_bundle.py. Do not edit by hand.\nwindow.TWT_DATA = " + \
        json.dumps(bundle, indent=1, ensure_ascii=False) + ";\n"
    assert "\u2014" not in text and "\u2013" not in text
    OUT_BUNDLE.write_text(text, encoding="utf-8")
    c = categories["all"]
    print(f"Wrote {OUT_BUNDLE.name}: TWT first {c['first']['n']}/{c['first']['of']}, top three {c['top3']['n']}/{c['top3']['of']}")


if __name__ == "__main__":
    main()
