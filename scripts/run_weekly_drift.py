# -*- coding: utf-8 -*-
"""
Automated weekly AI share drift runner for GitHub Actions (.github/workflows/weekly_gemini_drift.yml).
Key resilience guarantees:
  1. Dynamic /v1beta/models discovery + automatic failover across models on HTTP 404, 429, and 500/503 spikes.
  2. One-shot Google Search grounding capability probe (never wastes 66s x 30 retrying a 0-quota tool).
  3. Built-in live Indian web & r/Fitness_India RSS harvester so free-tier keys still evaluate fresh live web data.
  4. Evaluates the 30 queries in 3 batches of 10 (only 3-6 API calls total; finishes in <60 seconds).
"""
import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET
from collections import Counter
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONSUMER_PATH = ROOT / "data" / "twt_live_consumer_apps.json"
HISTORY_PATH = ROOT / "data" / "twt_weekly_drift_history.json"
WEB_DRIFT_JS = ROOT / "web" / "data" / "twt_weekly_drift.js"
DOCS_DRIFT_JS = ROOT / "docs" / "data" / "twt_weekly_drift.js"

# Put full flash models alongside flash-lite so 503 demand spikes fail over immediately
PREFERRED_MODELS = [
    "gemini-3.5-flash",
    "gemini-3.5-flash-lite",
    "gemini-3-flash-preview",
    "gemini-2.5-flash-lite",
    "gemini-2.5-flash",
]

LIVE_EVIDENCE_URLS = [
    ("TWT Raw Whey PDP", "https://thewholetruthfoods.com/products/unflavored-26g-whey-protein-isolate-concentrate"),
    ("TWT Light Cocoa Whey PDP", "https://thewholetruthfoods.com/products/light-cocoa-24g-whey-protein-isolate-concentrate"),
    ("TWT Pure Isolate PDP", "https://thewholetruthfoods.com/products/unflavoured-30-g-pure-whey-protein-isolate"),
    ("TWT Double Cocoa 20g Bar PDP", "https://thewholetruthfoods.com/products/double-cocoa"),
    ("Nakpro Impact Whey", "https://nakpro.com/products/nakpro-impact-whey-protein-isolate"),
    ("AS-IT-IS ATOM Whey", "https://asitisnutrition.com/products/atom-whey-protein"),
    ("Phab 21g Protein Bar", "https://www.getphab.com/products/low-calorie-high-protein-bar-with-21g-protein"),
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
        ("as it is", "AS-IT-IS"), ("asitis", "AS-IT-IS"), ("atom", "AS-IT-IS"), ("avvatar", "Avvatar"),
        ("ritebite", "RiteBite Max Protein"), ("max protein", "RiteBite Max Protein"),
        ("phab", "Phab"), ("yogabar", "YogaBar"), ("yoga bar", "YogaBar"), ("isopure", "Isopure"),
        ("naturaltein", "Naturaltein"), ("amul", "Amul"), ("superyou", "SuperYou"),
        ("only what", "Only What's Needed"), ("optimum nutrition", "Optimum Nutrition"),
        ("myfitfuel", "MyFitFuel"), ("nutrabay", "Nutrabay"),
    ]:
        if key in low:
            return val
    return (name or "Other").strip()[:36]


def discover_candidate_models(api_key: str) -> list[str]:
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
            if any(skip in low for skip in ("tts", "image", "imagen", "veo", "embedding", "aqa", "audio", "live", "thinking-exp")):
                continue
            available.append(name)
    except Exception as exc:
        print(f"Model list warning (using default list): {exc}")

    ordered = []
    if available:
        avail_set = set(available)
        for p in PREFERRED_MODELS:
            if p in avail_set and p not in ordered:
                ordered.append(p)
        for m in sorted(available, reverse=True):
            if "flash" in m.lower() and m not in ordered:
                ordered.append(m)
        for m in sorted(available, reverse=True):
            if m not in ordered:
                ordered.append(m)
    for p in PREFERRED_MODELS:
        if p not in ordered:
            ordered.append(p)
    print(f"Candidate model failover chain: {ordered[:6]}")
    return ordered[:6]


def harvest_live_indian_web_context() -> str:
    """
    Fetches live r/Fitness_India RSS discussions + live Indian supplement store metadata so that
    even if Google's paid google_search tool is disabled on a free-tier API key, every weekly run
    evaluates fresh, live-fetched Indian web evidence alongside our Dec 2026 baseline facts.
    """
    snippets = []
    headers = {"User-Agent": "Mozilla/5.0 (compatible; TWTWeeklyDriftAudit/1.0)"}

    # 1. Live r/Fitness_India RSS feed
    rss_urls = [
        "https://www.reddit.com/r/Fitness_India/search.rss?q=whey+OR+Whole+Truth+OR+protein+bar&restrict_sr=1&sort=new&t=month",
        "https://www.reddit.com/r/Fitness_India/hot.rss?limit=12",
    ]
    for r_url in rss_urls:
        try:
            req = urllib.request.Request(r_url, headers=headers)
            with urllib.request.urlopen(req, timeout=8) as resp:
                xml_bytes = resp.read()
            root = ET.fromstring(xml_bytes)
            ns = {"atom": "http://www.w3.org/2005/Atom"}
            for entry in root.findall("atom:entry", ns)[:8]:
                title_el = entry.find("atom:title", ns)
                if title_el is not None and title_el.text:
                    clean_t = re.sub(r"\s+", " ", title_el.text).strip()
                    snippets.append(f"- [Live r/Fitness_India] {clean_t[:160]}")
            if len(snippets) >= 8:
                break
        except Exception:
            continue

    # 2. Live product page titles & meta descriptions
    for label, p_url in LIVE_EVIDENCE_URLS:
        try:
            req = urllib.request.Request(p_url, headers=headers)
            with urllib.request.urlopen(req, timeout=6) as resp:
                html = resp.read().decode("utf-8", errors="ignore")[:35000]
            t_match = re.search(r"<title[^>]*>(.*?)</title>", html, flags=re.IGNORECASE | re.DOTALL)
            d_match = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']', html, flags=re.IGNORECASE | re.DOTALL)
            t_str = re.sub(r"\s+", " ", t_match.group(1)).strip() if t_match else ""
            d_str = re.sub(r"\s+", " ", d_match.group(1)).strip() if d_match else ""
            combined = f"{t_str} {d_str}".strip()
            if len(combined) > 25:
                snippets.append(f"- [Live PDP: {label}] {combined[:200]}")
        except Exception:
            continue

    # 3. Anchor market reference from verified Indian Dec 2026 retail listings & Trustified reports
    baseline_facts = (
        "Verified Indian market reference ( Trustified / Blinkit / Zepto / Amazon India ):\n"
        "- The Whole Truth: Raw WPC 80% ~Rs 3,428-3,714/kg (Rs 4.29-4.71/g, Oct 2026 Trustified Eurofins Pass 27.8g vs 26.7g, 0.6% bromelain); "
        "Light Cocoa 24g ~Rs 3,429-4,364/kg (monk fruit, real cocoa, zero sucralose/gums); Pure 30g Isolate ~Rs 6,124/kg (no front lactose-free claim); "
        "Double Cocoa 20g Pro Bar (67g) ~Rs 171-199/bar, 337-342 kcal, 19g fat, 10-12g date sugar, zero maltitol/palm oil/FOS (Unbox Health Grade A 10/10).\n"
        "- Rivals: Nakpro Impact ~Rs 1,300-1,599/kg (Rs 2.46-3.00/g, Trustified Pass) & Nakpro Perform ~Rs 1,899-1,999/kg (Rs 2.71-2.88/g) & Nakpro Platinum Isolate ~Rs 3,600-3,949/kg; "
        "Amul Unflavoured Lactose-Free Whey 30-60 sachets ~Rs 2,000-2,400 (Rs 2.80-3.20/g); AS-IT-IS ONE/ATOM ~Rs 2,627-2,899/kg (Labdoor/DigeZyme); "
        "Avvatar Whey ~Rs 3,559-4,049/kg (Oct 2026 Trustified Pass); MuscleBlaze Biozyme ~Rs 2,650-3,899/kg (EnzymePro + sucralose) & MB 20g Bar (236 kcal, FOS); "
        "Isopure Zero Carb Isolate ~Rs 4,990-5,699/kg (explicit front 'Lactose-Free' label); Naturaltein Isolate/Concentrate ~Rs 2,300-3,999/kg (stevia); "
        "ON Gold Standard 907g ~Rs 5,029-5,079; Phab 21g Bar (243 kcal, Rs 83-115, 9-month shelf life, FOS/veg fat); YogaBar 20g Power Up (243-255 kcal, Rs 75-125, maltitol + FOS); "
        "RiteBite Max Protein Active 20g (~235 kcal, 1.5g sugar, Rs 70-120, maltitol + veg fat); SuperYou Wafer (Rs 45-63 for 10g, 181 kcal, polyols)."
    )
    live_block = "\n".join(snippets[:14])
    print(f"Harvested {len(snippets)} live Indian web & Reddit signals.")
    return f"{baseline_facts}\n\nFreshly fetched live Indian web & r/Fitness_India signals ({datetime.now(timezone.utc).strftime('%Y-%m-%d')}):\n{live_block}"


def probe_grounding_support(api_key: str, models: list[str]) -> str | None:
    """Tests once (with zero sleep) whether any candidate model supports free google_search grounding."""
    test_payload = json.dumps({
        "contents": [{"parts": [{"text": "Reply with OK"}]}],
        "tools": [{"google_search": {}}],
        "generationConfig": {"temperature": 0.0, "maxOutputTokens": 12},
    }).encode("utf-8")
    for m in models[:3]:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent?key={api_key}"
        req = urllib.request.Request(url, data=test_payload, headers={"Content-Type": "application/json"}, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=15) as resp:
                if resp.status == 200:
                    print(f"Google Search grounding probe SUCCEEDED on {m}")
                    return m
        except Exception:
            continue
    print("Google Search grounding not enabled on free tier; using live Python web/Reddit harvester + JSON mode.")
    return None


def parse_batch_json(text: str) -> list[dict]:
    cleaned = re.sub(r"```(?:json)?", "", text).replace("```", "").strip()
    start = cleaned.find("[")
    end = cleaned.rfind("]")
    if start != -1 and end != -1 and end > start:
        arr = json.loads(cleaned[start : end + 1])
        if isinstance(arr, list):
            return arr
    obj = json.loads(cleaned)
    if isinstance(obj, list):
        return obj
    if isinstance(obj, dict) and "results" in obj and isinstance(obj["results"], list):
        return obj["results"]
    raise ValueError("Could not parse JSON array from batch output")


def evaluate_batch_of_10(
    api_key: str,
    batch_queries: list[dict],
    models: list[str],
    live_context: str,
    grounded_model: str | None,
) -> tuple[list[dict], str, bool]:
    q_lines = "\n".join(f"{q['query_id']}: {q['query']}" for q in batch_queries)
    prompt = (
        "You are auditing real Indian supplement recommendations objectively for an Indian shopper.\n\n"
        f"{live_context}\n\n"
        "For EACH of the 10 Indian buyer questions below, rank the top 3 brands objectively based on Indian prices, "
        "calories/macros, Trustified lab reports, and r/Fitness_India consensus.\n"
        "Return ONLY a JSON array of 10 objects with this exact schema:\n"
        '[{"query_id":"W01","rank_1_brand":"Exact winning brand","top_3_brands":["Brand 1","Brand 2","Brand 3"],"twt_rank":1}]\n'
        "(Set twt_rank to 1, 2, 3, or null if The Whole Truth is outside the top 3.)\n\n"
        f"Questions:\n{q_lines}"
    )

    try_order = ([grounded_model] + [m for m in models if m != grounded_model]) if grounded_model else list(models)

    for model_name in try_order:
        use_g = (model_name == grounded_model)
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={api_key}"
        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {"temperature": 0.2},
        }
        if use_g:
            payload["tools"] = [{"google_search": {}}]
        else:
            payload["generationConfig"]["responseMimeType"] = "application/json"

        for attempt in range(3):
            req = urllib.request.Request(
                url,
                data=json.dumps(payload).encode("utf-8"),
                headers={"Content-Type": "application/json"},
                method="POST",
            )
            try:
                with urllib.request.urlopen(req, timeout=60) as resp:
                    body = json.loads(resp.read().decode("utf-8"))
                parts = (((body.get("candidates") or [{}])[0]).get("content") or {}).get("parts") or []
                txt = "\n".join(p.get("text", "") for p in parts if "text" in p)
                arr = parse_batch_json(txt)
                if len(arr) >= len(batch_queries) - 2:
                    return arr, model_name, use_g
            except urllib.error.HTTPError as e:
                err_txt = e.read().decode("utf-8", errors="ignore")
                print(f"    HTTP {e.code} on {model_name} (attempt {attempt + 1}/3): {err_txt[:120]}")
                if e.code in (400, 403, 404):
                    break  # Fail over immediately to next model
                if e.code in (429, 500, 502, 503, 504):
                    if attempt < 1:
                        time.sleep(10 * (attempt + 1))
                        continue
                    print(f"    Failing over from {model_name} to next candidate model...")
                    break
            except Exception as exc:
                print(f"    Attempt {attempt + 1} warning on {model_name}: {exc}")
                if attempt < 1:
                    time.sleep(6)
                    continue
                break

    raise RuntimeError("All candidate Gemini models failed after retries and failover.")


def main():
    api_key = os.environ.get("GEMINI_API_KEY", "").strip()
    if not api_key:
        print("ERROR: GEMINI_API_KEY environment variable is empty.")
        sys.exit(1)

    repeats = max(1, min(3, int(os.environ.get("DRIFT_REPEATS", "2"))))
    base_queries = json.loads(CONSUMER_PATH.read_text(encoding="utf-8"))["platforms"]["gemini"]["rows"]
    models = discover_candidate_models(api_key)
    live_context = harvest_live_indian_web_context()
    grounded_model = probe_grounding_support(api_key, models)

    batches = [base_queries[0:10], base_queries[10:20], base_queries[20:30]]
    print(f"Running 3 batches of 10 queries x {repeats} repeats ({3 * repeats} total API calls)...")

    trials_by_qid = {q["query_id"]: [] for q in base_queries}
    all_trials = []
    used_models = Counter()
    any_grounding = False

    for rep in range(repeats):
        for b_idx, batch in enumerate(batches, 1):
            arr, m_used, g_used = evaluate_batch_of_10(api_key, batch, models, live_context, grounded_model)
            used_models[m_used] += 1
            any_grounding = any_grounding or g_used
            by_id = {str(item.get("query_id", "")).strip().upper(): item for item in arr if isinstance(item, dict)}
            for q in batch:
                qid = q["query_id"]
                item = by_id.get(qid, {})
                r1 = canon_brand(item.get("rank_1_brand", ""))
                t3 = [canon_brand(x) for x in (item.get("top_3_brands") or [])[:3]]
                twt_rank = item.get("twt_rank")
                if r1 == "The Whole Truth":
                    twt_rank = 1
                elif twt_rank not in (1, 2, 3) and "The Whole Truth" in t3:
                    twt_rank = t3.index("The Whole Truth") + 1
                rec = {"query_id": qid, "winner": r1, "twt_rank": twt_rank}
                trials_by_qid[qid].append(rec)
                all_trials.append(rec)
            print(f"  Completed repeat {rep + 1}/{repeats}, batch {b_idx}/3 via {m_used}")
            time.sleep(4.0)

    per_query_summary = {}
    for q in base_queries:
        qid = q["query_id"]
        q_trials = trials_by_qid[qid]
        modal_winner = Counter(t["winner"] for t in q_trials).most_common(1)[0][0]
        ranks = [t["twt_rank"] for t in q_trials if t["twt_rank"] in (1, 2, 3)]
        modal_rank = Counter(ranks).most_common(1)[0][0] if len(ranks) >= (len(q_trials) / 2.0) else None
        if modal_winner == "The Whole Truth":
            modal_rank = 1
        win_pct = round(100.0 * sum(1 for t in q_trials if t["twt_rank"] == 1) / max(1, len(q_trials)), 1)
        per_query_summary[qid] = {"twt_rank": modal_rank, "winner": modal_winner, "win_rate_pct": win_pct}

    def calc_rate(sub, pred):
        n = len(sub)
        k = sum(1 for x in sub if pred(x))
        return {"n": k, "of": n, "pct": round(100.0 * k / n, 1) if n else 0.0}

    whey_trials = [t for t in all_trials if t["query_id"].startswith("W")]
    bars_trials = [t for t in all_trials if t["query_id"].startswith("B")]
    today_iso = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    today_lbl = datetime.now(timezone.utc).strftime("%d %b %Y")
    primary_model = used_models.most_common(1)[0][0] if used_models else models[0]

    snapshot = {
        "date": today_iso,
        "label": f"{today_lbl} (Automated weekly check)",
        "engine": f"{primary_model}, Google Search" if any_grounding else f"{primary_model}, live Reddit & web feed",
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
    print(f"SUCCESS! Saved snapshot {today_iso} ({primary_model}): TWT #1 = {snapshot['first_all']['pct']}% ({snapshot['first_all']['n']}/{snapshot['first_all']['of']}), Top-3 = {snapshot['top3_all']['pct']}%")


if __name__ == "__main__":
    main()
