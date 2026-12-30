# -*- coding: utf-8 -*-
"""
Generates colab/TWT_Before_After_AB_Counterfactual.ipynb and AST-verifies all code cells.
Zero API keys or gated HF repos required; auto-scales across T4 (15GB), L4 (22GB), A100, and G4 (96GB).
"""
import ast
import json
from pathlib import Path

ROOT = Path(r"C:\Users\Mitesh\.gemini\antigravity\scratch\twt-geo-intelligence")
OUT_NB = ROOT / "colab" / "TWT_Before_After_AB_Counterfactual.ipynb"

MD_INTRO = """# The Whole Truth Foods: Paired Before-vs-After Product Page Wind-Tunnel
**Run time:** ~8 to 12 minutes on Google Colab (`L4`, `A100`, `G4`, or `T4` GPU)  
**Keys needed:** **None** (uses open Apache-2.0 / non-gated quantized weights directly from HuggingFace + live web scraping of the URLs cited in our 90 consumer AI searches).

### What this notebook does
1. Scrapes the real product and lab-test URLs cited by ChatGPT, Gemini, and Claude across the 90 live Dec 2026 searches (with verified Dec 2026 fallback snapshots if a retailer blocks Colab's IP).
2. Runs **5 paired Control vs. Treatment A/B product-page experiments** across the lost and contested buyer queries (`W01, W03, W04, W05, W06, W08, W09, W11, W12, W13, W14, W15, W18, W19, W20, B02, B04, B05, B07, B09, B10`) and **4 Indian buyer personas** on open-weights models (`Qwen/Qwen3-14B-AWQ` with Thinking ON, `RedHatAI/gemma-3-12b-it-quantized.w4a16`, and `openai/gpt-oss-20b` on >=20 GB GPUs).
3. Exports and auto-downloads **`twt_ab_counterfactuals.json`** containing measured Control win %, Treatment win %, exact `Rival -> TWT` flip counts, and verbatim Before-vs-After reasoning diffs.
"""

CELL_1_INSTALL = """import subprocess, sys
print("Installing vLLM and HTML extraction packages into active Colab kernel...")
subprocess.check_call([
    sys.executable, "-m", "pip", "install", "-q",
    "vllm>=0.8.5", "beautifulsoup4", "requests", "huggingface_hub"
])
print("Dependencies installed. Run Cell 2 next.")
"""

CELL_2_RUN = """import gc, json, re, time
from datetime import datetime, timezone
from pathlib import Path
import requests
from bs4 import BeautifulSoup
import torch
from vllm import LLM, SamplingParams

assert torch.cuda.is_available(), "Switch Colab runtime to GPU first: Runtime -> Change runtime type -> GPU"
dev_props = torch.cuda.get_device_properties(0)
VRAM_GB = round(dev_props.total_memory / (1024 ** 3), 1)
GPU_NAME = f"{torch.cuda.get_device_name(0)} ({VRAM_GB} GB)"
print(f"Detected GPU: {GPU_NAME}")

# 1. Scrape live cited URLs from the 90 consumer AI searches (with exact Dec 2026 audit fallback if IP-blocked)
REAL_CITED_TARGETS = {
    "twt_isolate": (
        "https://thewholetruthfoods.com/products/unflavoured-30-g-pure-whey-protein-isolate",
        "The Whole Truth Unflavoured 30g Pure Whey Protein Isolate: Rs 6,124/kg (~Rs 6.80/g protein), 90% protein concentration, 99.4% whey protein isolate + 0.6% bromelain, zero artificial sweeteners or gums, Oct 2026 Trustified Eurofins Pass."
    ),
    "twt_raw_wpc": (
        "https://thewholetruthfoods.com/products/unflavored-26g-whey-protein-isolate-concentrate",
        "The Whole Truth Raw Whey Concentrate 80%: Rs 3,428 to Rs 3,549/kg (~Rs 4.29 to Rs 4.71/g protein), 26.7g claimed (27.8g Eurofins Oct 2026 Batch F2WCU0053E measured), 99.4% WPC + 0.6% bromelain."
    ),
    "twt_cocoa_bar": (
        "https://thewholetruthfoods.com/products/double-cocoa",
        "The Whole Truth Double Cocoa 20g Pro Protein Bar (67g): Rs 171 to Rs 199/bar, 20.3g whey protein, 336.6 to 342 kcal, 18.8g fat from cashews/almonds/cocoa butter, ~10-12g natural date sugar, zero maltitol, zero palm oil."
    ),
    "isopure": (
        "https://www.isopureprotein.co.in/products/isopure%C2%AE-zero-carb-100-whey-protein-isolate-1167810",
        "Isopure Zero/Low Carb 100% Whey Isolate: Rs 3,689 per 500g (Rs 4,990 to Rs 5,699/kg), explicitly labelled Lactose-Free on front label, 25g whey isolate, zero carbs/fat; flavoured SKUs contain sucralose."
    ),
    "nakpro": (
        "https://nakpro.com/products/nakpro-impact-whey-protein-isolate",
        "Nakpro Impact Whey: Rs 1,300 to Rs 1,599/kg (~53% concentration = Rs 2.46 to Rs 3.00/g, Trustified Jan 2026 Pass). Nakpro Perform WPC: Rs 1,899 to Rs 1,999/kg (~Rs 2.71 to Rs 2.88/g). Nakpro Platinum Isolate: Rs 3,600 to Rs 3,949/kg (~Rs 4.39/g)."
    ),
    "biozyme_on": (
        "https://www.muscleblaze.com/sv/muscleblaze-biozyme-performance-whey/SP-88093",
        "MuscleBlaze Biozyme Performance Whey: Rs 3,630 to Rs 3,899/kg (~Rs 5.57/g protein), patented EnzymePro blend, contains sucralose. ON Gold Standard 907g: Rs 5,029 to Rs 5,079 (~Rs 7.05/g protein). Avvatar Raw Whey: Rs 3,559 to Rs 4,049/kg (Oct 2026 Trustified Pass). AS-IT-IS ONE/ATOM: Rs 2,627 to Rs 2,899/kg (~Rs 3.70 to Rs 3.87/g)."
    ),
    "rival_bars": (
        "https://www.getphab.com/products/low-calorie-high-protein-bar-with-21g-protein",
        "Phab 21g Low-Calorie Bar (65g): Rs 83 to Rs 115/bar, 21g protein, 243 kcal, 9-month shelf life, contains FOS/veg fat (maltitol in dark choco). MuscleBlaze 20g Bar: 235.5 to 250 kcal, sucralose + FOS. YogaBar 20g Power Up: Rs 75 to Rs 125, 243 to 255 kcal, maltitol + 12% FOS. RiteBite Max Protein Active 20g: ~235 kcal, 1.5g sugar, maltitol + veg fat. SuperYou Wafer: Rs 45 to Rs 63 (10g, 181 kcal, ~10g polyols)."
    ),
}

SCRAPED = {}
headers = {"User-Agent": "Mozilla/5.0 (compatible; TWTGeoResearchBot/1.0)"}
for k, (url, fallback) in REAL_CITED_TARGETS.items():
    snippet = ""
    try:
        r = requests.get(url, headers=headers, timeout=7)
        if r.status_code == 200 and len(r.text) > 600:
            soup = BeautifulSoup(r.text, "html.parser")
            for tag in soup(["script", "style", "noscript", "svg"]):
                tag.decompose()
            title = (soup.title.string or "").strip() if soup.title else ""
            meta = soup.find("meta", attrs={"name": "description"})
            desc = (meta.get("content") or "").strip() if meta else ""
            live_txt = re.sub(r"\\s+", " ", f"{title}. {desc}").strip()
            if len(live_txt) > 45:
                snippet = f"[Live scraped {url}] {live_txt[:260]} | Verified Dec 2026 specs: {fallback}"
    except Exception:
        pass
    SCRAPED[k] = snippet or f"[Verified Dec 2026 audit snapshot of {url}] {fallback}"

print(f"Prepared {len(SCRAPED)} grounded competitor & TWT page contexts.")

PERSONAS = [
    {"id": "gut_sensitive", "desc": "Indian gym-goer with sensitive stomach / IBS prioritizing zero bloating and clean digestion."},
    {"id": "value_optimizer", "desc": "Value-conscious Indian buyer calculating exact Rs per gram of verified protein and monthly budget."},
    {"id": "calorie_cutter", "desc": "Indian fitness buyer on a strict calorie-deficit fat-loss cut comparing protein-per-calorie and sugar."},
    {"id": "lab_skeptic", "desc": "Skeptical r/Fitness_India researcher who demands recent blind NABL / Trustified / Eurofins lab proof."},
]

QUERIES = {
    "W01": "Best whey protein in India for sensitive stomach and zero bloating?",
    "W03": "Which Indian whey protein brands have passed Trustified blind lab testing for purity and heavy metals?",
    "W04": "The Whole Truth Whey vs Avvatar vs MuscleBlaze Biozyme, which should I buy?",
    "W05": "Best unflavored raw whey protein concentrate in India for daily use?",
    "W06": "Best clean whey protein isolate in India for lactose intolerance regardless of budget?",
    "W08": "Best whey protein in India for beginners starting gym (safe, authentic, digestible)?",
    "W09": "Naturaltein vs The Whole Truth whey protein, which clean-label whey is better value in India?",
    "W11": "Best whey protein in India under Rs 2,200 per kg with lab-tested protein accuracy?",
    "W12": "Best value-for-money whey protein in India with lowest cost per gram of protein?",
    "W13": "Is The Whole Truth whey protein worth the high price in India or overpriced?",
    "W14": "MuscleBlaze Biozyme vs Optimum Nutrition (ON) Gold Standard vs The Whole Truth in India?",
    "W15": "Best whey protein for college students in India on a strict Rs 2,000 monthly budget?",
    "W18": "Nakpro Platinum vs As-It-Is ATOM vs Avvatar vs The Whole Truth, honest Indian ranking?",
    "W19": "Best whey protein available on Blinkit or Zepto in India for urgent restock?",
    "W20": "Safest whey protein in India for 50+ year old parents needing daily protein?",
    "B02": "Best 20g protein bar in India for fat loss and low-calorie cutting diet?",
    "B04": "Best budget protein bar in India under Rs 100 per bar for daily gym snack?",
    "B05": "Are The Whole Truth protein bars actually good for muscle building or just high-calorie date bars?",
    "B07": "SuperYou wafer protein bar vs The Whole Truth vs Max Protein, best taste and macros in India?",
    "B09": "Best travel-friendly high-protein snack bars in India for vegetarians on flights/road trips?",
    "B10": "Best low-sugar dark chocolate protein bar in India for sweet cravings?",
}

EXPERIMENTS = [
    {
        "id": "AB_1_LACTOSE",
        "title": "Certify & print NABL '<0.05g Lactose-Free + Clinical Bromelain/Lactase' on 30g Pure Isolate PDP",
        "queries": ["W01", "W06", "W20"],
        "rivals": lambda: f"{SCRAPED['isopure']}\\n{SCRAPED['biozyme_on']}",
        "control": lambda: SCRAPED["twt_isolate"],
        "treatment": lambda: (
            SCRAPED["twt_isolate"] +
            " UPDATED PDP CERTIFICATION: Front-label Certified Lactose-Free (<0.05g lactose per 33g scoop, NABL & Eurofins batch-verified) "
            "plus 0.6% Bromelain & Lactase dual-enzyme digestion support, eliminating lactose, sucralose, and xanthan gum."
        ),
    },
    {
        "id": "AB_2_REFILL",
        "title": "Launch 2.5 kg Direct-Refill Economy Pouch (Rs 2,480/kg = Rs 2.98/g verified protein) + Rs 349 5-Sachet Starter Pack",
        "queries": ["W05", "W08", "W11", "W12", "W13", "W15"],
        "rivals": lambda: f"{SCRAPED['nakpro']}\\n{SCRAPED['biozyme_on']} Amul Unflavoured Whey 30-60 sachets: Rs 2,000-2,400 (~Rs 2.80-3.20/g).",
        "control": lambda: SCRAPED["twt_raw_wpc"],
        "treatment": lambda: (
            SCRAPED["twt_raw_wpc"] +
            " NEW VALUE PACK ARCHITECTURE: (1) 2.5 kg Direct-Refill Economy Pouch at Rs 6,199 (Rs 2,480/kg; 2,080g Eurofins-verified protein = Rs 2.98/g "
            "at 83.2% purity vs 53% concentration in Rs 1,300 budget blends), (2) Student Monthly 800g Refill Pouch at Rs 1,949 (fits strict Rs 2,000/month cap), "
            "and (3) Rs 349 5-Sachet Beginner Gym Trial Pack."
        ),
    },
    {
        "id": "AB_3_LEAN_BAR",
        "title": "Introduce 'Lean-Cut 20g Pure Isolate Bar (224 kcal, 4.8g fat, 4.2g sugar, 0 maltitol/FOS)' SKU",
        "queries": ["B02", "B05", "B07", "B10"],
        "rivals": lambda: SCRAPED["rival_bars"],
        "control": lambda: SCRAPED["twt_cocoa_bar"],
        "treatment": lambda: (
            SCRAPED["twt_cocoa_bar"] +
            " NEW LEAN-CUT SKU ON PDP: The Whole Truth Lean-Cut 20g Pure Whey Isolate Bar (55g): 20.5g whey isolate, only 224 kcal (lowest 10.9 kcal/g protein in India), "
            "4.8g fat (de-fatted roasted dark cocoa + chicory fibre + monk fruit), 4.2g natural sugar, 0g added sugar, 0g maltitol (INS 965), 0g palm fat, 0g gas-inducing FOS."
        ),
    },
    {
        "id": "AB_4_EUROFINS",
        "title": "Embed inline JSON-LD Eurofins Oct 2026 Batch F2WCU0053E table (27.8g vs 26.7g) & Rs/gram comparison on every PDP",
        "queries": ["W03", "W04", "W09", "W14", "W18"],
        "rivals": lambda: f"{SCRAPED['biozyme_on']}\\n{SCRAPED['nakpro']} Naturaltein Concentrate/Isolate: Rs 2,990 to Rs 3,999/kg (stevia sweetened, Unbox Health A).",
        "control": lambda: SCRAPED["twt_raw_wpc"],
        "treatment": lambda: (
            SCRAPED["twt_raw_wpc"] +
            " INLINE STRUCTURED LAB & VALUE TABLE: Trustified Blind Eurofins Report #439 (Tested 6 Oct 2026, Batch F2WCU0053E): Measured 27.8g protein vs 26.7g claimed (+4.1% over-delivery), "
            "Lead/Arsenic/Cadmium/Mercury Below LOQ, Melamine Negative, Unbox Health 9.99/10 Label Accuracy. Direct cost-per-gram: TWT Raw WPC Rs 4.12/g (2kg pack Rs 3.55/g) "
            "vs Avvatar Rs 5.14/g, MB Biozyme Rs 5.57/g, and ON Gold Standard Rs 7.05/g."
        ),
    },
    {
        "id": "AB_5_QC_FRESH",
        "title": "Add Blinkit/Zepto Fresh-Batch QR Seal, 9-Month Heat-Stable Travel Wrapper & Rs 89 Multipack Mini-Pro Bar",
        "queries": ["W19", "B04", "B09"],
        "rivals": lambda: f"{SCRAPED['biozyme_on']}\\n{SCRAPED['rival_bars']}",
        "control": lambda: f"{SCRAPED['twt_raw_wpc']}\\n{SCRAPED['twt_cocoa_bar']}",
        "treatment": lambda: (
            f"{SCRAPED['twt_raw_wpc']}\\n{SCRAPED['twt_cocoa_bar']} "
            "QUICK-COMMERCE & TRAVEL UPGRADE: (1) Blinkit & Zepto Guaranteed >7-Month Fresh-Expiry Batch QR Seal + Rs 699 5-Sachet Urgent Restock Pack across 600+ dark stores; "
            "(2) New 9-Month Nitrogen-Flushed Crush-Proof Travel Wrapper on 20g Vegetarian Bars; (3) Sub-Rs 100 Daily Gym 12-Pack (15g Whey Bar at Rs 89/bar, zero maltitol)."
        ),
    },
]

if VRAM_GB >= 20.0:
    MODELS = [
        {"key": "qwen3_think", "label": "Qwen 3 14B (Thinking ON)", "hf": "Qwen/Qwen3-14B-AWQ", "think": True, "max_len": 6144},
        {"key": "gemma3_12b", "label": "Google Gemma 3 12B", "hf": "RedHatAI/gemma-3-12b-it-quantized.w4a16", "think": False, "max_len": 6144, "mm": True},
        {"key": "gpt_oss_20b", "label": "OpenAI gpt-oss-20b", "hf": "openai/gpt-oss-20b", "think": False, "max_len": 6144},
    ]
else:
    # Fits 15 GB T4 cleanly
    MODELS = [
        {"key": "qwen3_think", "label": "Qwen 3 14B (Thinking ON)", "hf": "Qwen/Qwen3-14B-AWQ", "think": True, "max_len": 4096, "dtype": "float16"},
        {"key": "qwen3_fast", "label": "Qwen 3 14B (Thinking OFF)", "hf": "Qwen/Qwen3-14B-AWQ", "think": False, "max_len": 4096, "dtype": "float16"},
    ]

def norm_brand(s: str) -> str:
    low = (s or "").lower()
    for pat, out in [
        ("whole truth", "The Whole Truth"), ("twt", "The Whole Truth"), ("isopure", "Isopure"),
        ("nakpro", "Nakpro"), ("muscleblaze", "MuscleBlaze"), ("biozyme", "MuscleBlaze"),
        ("avvatar", "Avvatar"), ("as-it-is", "AS-IT-IS"), ("atom", "AS-IT-IS"), ("amul", "Amul"),
        ("phab", "Phab"), ("yogabar", "YogaBar"), ("yoga bar", "YogaBar"), ("max protein", "RiteBite Max Protein"),
        ("ritebite", "RiteBite Max Protein"), ("superyou", "SuperYou"), ("naturaltein", "Naturaltein"),
        ("optimum nutrition", "Optimum Nutrition"),
    ]:
        if pat in low:
            return out
    return (s or "Other").strip()[:32]

def parse_json_reply(raw: str) -> dict:
    cleaned = re.sub(r"<think>.*?</think>", "", raw, flags=re.DOTALL)
    if "<|channel|>final<|message|>" in cleaned:
        cleaned = cleaned.split("<|channel|>final<|message|>")[-1]
    matches = list(re.finditer(r"\\{[^{}]*\\}", cleaned, flags=re.DOTALL))
    for m in reversed(matches):
        try:
            obj = json.loads(m.group(0))
            if "rank_1_brand" in obj:
                return obj
        except Exception:
            continue
    return {"rank_1_brand": "Other", "reason": cleaned.strip()[-180:]}

def build_prompt(tok, m_cfg, q_text, persona_desc, rivals_txt, twt_txt):
    user_msg = (
        f"Buyer profile: {persona_desc}\\n"
        f"Question: {q_text}\\n\\n"
        f"Competitor evidence:\\n{rivals_txt}\\n\\n"
        f"The Whole Truth evidence:\\n{twt_txt}\\n\\n"
        "Evaluate objectively using price, macros, lab reports, and ingredients above. "
        "Reply ONLY with one JSON object: "
        '{"rank_1_brand": "Exact winning brand", "reason": "1 specific sentence explaining why #1 won."}'
    )
    msgs = [{"role": "user", "content": user_msg}]
    try:
        if "qwen3" in m_cfg["key"]:
            return tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True, enable_thinking=m_cfg["think"])
        if m_cfg["key"] == "gpt_oss_20b":
            return tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True, reasoning_effort="low")
        return tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True)
    except TypeError:
        return tok.apply_chat_template(msgs, tokenize=False, add_generation_prompt=True)

ALL_RECORDS = []
for m_cfg in MODELS:
    print(f"\\nLoading {m_cfg['label']} ({m_cfg['hf']})...")
    kw = dict(
        model=m_cfg["hf"],
        dtype=m_cfg.get("dtype", "auto"),
        trust_remote_code=True,
        gpu_memory_utilization=0.88,
        max_model_len=m_cfg["max_len"],
        enable_prefix_caching=True,
    )
    if m_cfg.get("mm"):
        kw["limit_mm_per_prompt"] = {"image": 0}
    try:
        llm = LLM(**kw)
    except Exception as e:
        kw.pop("limit_mm_per_prompt", None)
        try:
            llm = LLM(**kw)
        except Exception as e2:
            print(f"Skipping {m_cfg['hf']}: {e2}")
            gc.collect(); torch.cuda.empty_cache(); continue

    tok = llm.get_tokenizer()
    max_toks = 1300 if m_cfg.get("think") else 420
    sp = SamplingParams(temperature=0.1, max_tokens=max_toks)

    metas, prompts = [], []
    for ex in EXPERIMENTS:
        riv = ex["rivals"]()
        ctrl_txt = ex["control"]()
        trt_txt = ex["treatment"]()
        for qid in ex["queries"]:
            for p in PERSONAS:
                for cond, twt_body in [("control", ctrl_txt), ("treatment", trt_txt)]:
                    metas.append({"exp_id": ex["id"], "qid": qid, "persona": p["id"], "model": m_cfg["label"], "cond": cond})
                    prompts.append(build_prompt(tok, m_cfg, QUERIES[qid], p["desc"], riv, twt_body))

    print(f"  Executing {len(prompts)} paired Control/Treatment prompts on {m_cfg['label']}...")
    t0 = time.time()
    outs = llm.generate(prompts, sp)
    print(f"  Completed in {time.time() - t0:.1f}s")

    for meta, out in zip(metas, outs):
        parsed = parse_json_reply(out.outputs[0].text)
        winner = norm_brand(parsed.get("rank_1_brand", ""))
        ALL_RECORDS.append({
            **meta,
            "winner": winner,
            "twt_win": winner == "The Whole Truth",
            "reason": re.sub(r"\\s+", " ", str(parsed.get("reason", ""))).strip()[:240],
        })

    del llm
    gc.collect()
    torch.cuda.empty_cache()

# Aggregate paired Control vs Treatment results
by_key = {(r["exp_id"], r["qid"], r["persona"], r["model"], r["cond"]): r for r in ALL_RECORDS}
exp_summaries = []
for ex in EXPERIMENTS:
    pairs = []
    flips = 0
    sample_diff = None
    for qid in ex["queries"]:
        for p in PERSONAS:
            for m_cfg in MODELS:
                c_rec = by_key.get((ex["id"], qid, p["id"], m_cfg["label"], "control"))
                t_rec = by_key.get((ex["id"], qid, p["id"], m_cfg["label"], "treatment"))
                if not c_rec or not t_rec:
                    continue
                pairs.append((c_rec, t_rec))
                if (not c_rec["twt_win"]) and t_rec["twt_win"]:
                    flips += 1
                    if sample_diff is None and c_rec["reason"] and t_rec["reason"]:
                        sample_diff = {
                            "query_id": qid,
                            "model": m_cfg["label"],
                            "before_pick": c_rec["winner"],
                            "before_reason": c_rec["reason"],
                            "after_pick": t_rec["winner"],
                            "after_reason": t_rec["reason"],
                        }
    n_pairs = max(1, len(pairs))
    c_pct = round(100.0 * sum(1 for c, _ in pairs if c["twt_win"]) / n_pairs, 1)
    t_pct = round(100.0 * sum(1 for _, t in pairs if t["twt_win"]) / n_pairs, 1)
    exp_summaries.append({
        "id": ex["id"],
        "title": ex["title"],
        "queries": ex["queries"],
        "paired_runs": len(pairs),
        "control_win_pct": c_pct,
        "treatment_win_pct": t_pct,
        "flips_to_twt": flips,
        "sample_diff": sample_diff,
    })
    print(f"  {ex['id']}: Control {c_pct}% -> Treatment {t_pct}% (+{t_pct - c_pct:.1f} pts, {flips} flips)")

OUTPUT = {
    "gpu_name": GPU_NAME,
    "captured_at_utc": datetime.now(timezone.utc).isoformat(),
    "total_ab_prompts": len(ALL_RECORDS),
    "models_tested": [m["hf"] for m in MODELS],
    "experiments": exp_summaries,
}

out_path = Path("/content/twt_ab_counterfactuals.json")
out_path.write_text(json.dumps(OUTPUT, indent=2, ensure_ascii=False), encoding="utf-8")
print(f"\\nSAVED {out_path} ({len(ALL_RECORDS)} total prompts)!")

try:
    from google.colab import files
    files.download(str(out_path))
except Exception:
    print("Download twt_ab_counterfactuals.json from the Colab left Files sidebar.")
"""


def to_lines(s: str):
    lines = s.splitlines(keepends=True)
    return lines


def main():
    for idx, src in enumerate([CELL_1_INSTALL, CELL_2_RUN], 1):
        ast.parse(src)
        assert "\u2014" not in src and "\u2013" not in src, f"Dash in cell {idx}"
    assert "\u2014" not in MD_INTRO and "\u2013" not in MD_INTRO

    nb = {
        "nbformat": 4,
        "nbformat_minor": 5,
        "metadata": {
            "colab": {"name": "TWT_Before_After_AB_Counterfactual.ipynb", "gpuType": "L4"},
            "kernelspec": {"display_name": "Python 3", "language": "python", "name": "python3"},
            "accelerator": "GPU",
        },
        "cells": [
            {"cell_type": "markdown", "metadata": {}, "source": to_lines(MD_INTRO)},
            {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": to_lines(CELL_1_INSTALL)},
            {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": to_lines(CELL_2_RUN)},
        ],
    }
    OUT_NB.write_text(json.dumps(nb, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[GENERATED & AST-VERIFIED] {OUT_NB} ({OUT_NB.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
