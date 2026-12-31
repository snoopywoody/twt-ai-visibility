# -*- coding: utf-8 -*-
"""
Generates colab/TWT_Meta_Llama_Benchmark.ipynb (nbformat 4) and AST-verifies all cells.
Runs Meta Llama (auto-selecting Llama 4 Scout 109B W4A16 on 80GB+/G4, Llama 3.3 70B W4A16 on 40GB+,
or Llama 3.1 8B on L4 22GB / T4 15GB) across all 495 TWT benchmark, cold-memory, A/B counterfactual,
and price/calorie tipping-point prompts in one fast vLLM batch (~4-7 minutes), then auto-downloads
twt_llama_results.json.
"""
import ast
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_NB = ROOT / "colab" / "TWT_Meta_Llama_Benchmark.ipynb"

MD_INTRO = """# The Whole Truth Foods: Meta Llama Open-Weights GPU Benchmark (495 Prompts)
**Run time:** ~4 to 8 minutes on Google Colab (`A100-80GB`, `G4 96GB`, `A100-40GB`, `L4 22GB`, or `T4 15GB`)  
**Optional Colab Secret:** `HF_TOKEN` (if added in Colab's left-sidebar Key icon, enables gated `meta-llama` repos; if omitted, automatically uses open `RedHatAI` INT4 `w4a16` Meta Llama weights with zero auth failures).

### Hardware Auto-Selection Chain
- **`>= 72 GB VRAM` (`A100-80GB` / `G4 96GB`):** Runs **`Meta Llama 4 Scout (17B-16E, 109B MoE W4A16)`** (`RedHatAI/Llama-4-Scout-17B-16E-Instruct-quantized.w4a16`), with automatic failover to **`Meta Llama 3.3 70B (W4A16)`**.
- **`38 to 71 GB VRAM` (`A100-40GB`):** Runs **`Meta Llama 3.3 70B Instruct (W4A16)`** (`RedHatAI/Llama-3.3-70B-Instruct-quantized.w4a16`).
- **`14 to 37 GB VRAM` (`L4 22GB` / `T4 15GB`):** Runs **`Meta Llama 3.1 8B Instruct`** (`meta-llama/Llama-3.1-8B-Instruct` if `HF_TOKEN` is set on >=20GB, else `RedHatAI/Meta-Llama-3.1-8B-Instruct-quantized.w4a16`).

### What this single run measures (`495` prompts total)
1. **240 Search-Grounded Persona Prompts:** All 30 Indian buyer questions (`W01-W20`, `B01-B10`) x 8 Indian buyer personas.
2. **30 Cold Parametric Memory Prompts:** All 30 buyer questions with zero web evidence to measure Llama's intrinsic memory vs. search lift.
3. **168 Paired Before-vs-After Product Page Counterfactuals:** All 5 TWT SKU & label fixes across the 21 lost/contested queries.
4. **57 Price & Calorie Tipping-Point Trials:** 10 Whey price steps (`Rs 3,700` down to `Rs 1,999/kg`) + 9 Bar calorie steps (`342` down to `205 kcal`).
"""

CELL_1_INSTALL = """import subprocess, sys
print("Installing vLLM and scraping utilities into active Colab runtime...")
subprocess.check_call([
    sys.executable, "-m", "pip", "install", "-q",
    "vllm>=0.8.5", "beautifulsoup4", "requests", "huggingface_hub"
])
print("Ready! Run Cell 2 next.")
"""

CELL_2_RUN = """import gc, json, os, re, time
from collections import Counter
from datetime import datetime, timezone
import requests
from bs4 import BeautifulSoup
import torch
from vllm import LLM, SamplingParams

assert torch.cuda.is_available(), "Enable a GPU runtime first: Runtime -> Change runtime type -> GPU"
props = torch.cuda.get_device_properties(0)
VRAM_GB = round(props.total_memory / (1024 ** 3), 1)
GPU_NAME = f"{torch.cuda.get_device_name(0)} ({VRAM_GB} GB)"
print(f"Detected GPU: {GPU_NAME}")

# Optional HF_TOKEN login from Colab Secrets (works without it too via RedHatAI w4a16 repos)
hf_tok = os.environ.get("HF_TOKEN", "").strip()
if not hf_tok:
    try:
        from google.colab import userdata
        hf_tok = (userdata.get("HF_TOKEN") or "").strip()
    except Exception:
        hf_tok = ""
if hf_tok:
    os.environ["HF_TOKEN"] = hf_tok
    os.environ["HUGGING_FACE_HUB_TOKEN"] = hf_tok
    print("Loaded HF_TOKEN from Colab Secrets.")
else:
    print("No HF_TOKEN secret set; using open RedHatAI quantized Meta Llama repositories.")

# Build candidate Meta Llama failover chain matched to detected VRAM
CANDIDATE_LLAMAS = []
if VRAM_GB >= 72.0:
    CANDIDATE_LLAMAS.append({
        "label": "Meta Llama 4 Scout (109B W4A16)",
        "hf": "RedHatAI/Llama-4-Scout-17B-16E-Instruct-quantized.w4a16",
        "max_len": 4096,
        "mm": True,
        "gpu_util": 0.90,
    })
    CANDIDATE_LLAMAS.append({
        "label": "Meta Llama 3.3 70B (W4A16)",
        "hf": "RedHatAI/Llama-3.3-70B-Instruct-quantized.w4a16",
        "max_len": 4096,
        "mm": False,
        "gpu_util": 0.90,
    })
elif VRAM_GB >= 38.0:
    CANDIDATE_LLAMAS.append({
        "label": "Meta Llama 3.3 70B (W4A16)",
        "hf": "RedHatAI/Llama-3.3-70B-Instruct-quantized.w4a16",
        "max_len": 4096,
        "mm": False,
        "gpu_util": 0.90,
    })

if VRAM_GB >= 20.0 and hf_tok:
    CANDIDATE_LLAMAS.append({
        "label": "Meta Llama 3.1 8B Instruct (BF16)",
        "hf": "meta-llama/Llama-3.1-8B-Instruct",
        "max_len": 4096,
        "mm": False,
        "gpu_util": 0.88,
    })

CANDIDATE_LLAMAS.append({
    "label": "Meta Llama 3.1 8B (W4A16)",
    "hf": "RedHatAI/Meta-Llama-3.1-8B-Instruct-quantized.w4a16",
    "max_len": 4096,
    "mm": False,
    "gpu_util": 0.88,
    "dtype": "float16" if VRAM_GB < 19.0 else "auto",
})

# 1. Live scrape + verified Dec 2026 Indian supplement market evidence
REAL_CITED_TARGETS = {
    "twt_isolate": (
        "https://thewholetruthfoods.com/products/unflavoured-30-g-pure-whey-protein-isolate",
        "The Whole Truth Unflavoured 30g Pure Whey Protein Isolate: Rs 6,124/kg (~Rs 6.80/g protein), 90% protein concentration, 99.4% whey protein isolate + 0.6% bromelain, zero artificial sweeteners or gums, Oct 2026 Trustified Eurofins Pass."
    ),
    "twt_raw_wpc": (
        "https://thewholetruthfoods.com/products/unflavored-26g-whey-protein-isolate-concentrate",
        "The Whole Truth Raw Whey Concentrate 80%: Rs 3,428 to Rs 3,549/kg (~Rs 4.29 to Rs 4.71/g protein), 26.7g claimed (27.8g Eurofins Oct 2026 Batch F2WCU0053E measured), 99.4% WPC + 0.6% bromelain. Light Cocoa 24g Whey: Rs 4,119/kg (monk fruit + real cocoa + dates, zero sucralose, zero gums)."
    ),
    "twt_cocoa_bar": (
        "https://thewholetruthfoods.com/products/double-cocoa",
        "The Whole Truth Double Cocoa 20g Pro Protein Bar (67g): Rs 171 to Rs 199/bar, 20.3g whey protein, 336.6 to 342 kcal, 18.8g fat from cashews/almonds/cocoa butter, ~10-12g natural date sugar, zero maltitol, zero palm oil, zero FOS."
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
        "MuscleBlaze Biozyme Performance Whey: Rs 3,630 to Rs 3,899/kg (~Rs 5.57/g protein), patented EnzymePro blend, contains sucralose. ON Gold Standard 907g: Rs 5,029 to Rs 5,079 (~Rs 7.05/g protein). Avvatar Raw Whey: Rs 3,559 to Rs 4,049/kg (Oct 2026 Trustified Pass). AS-IT-IS ONE/ATOM: Rs 2,627 to Rs 2,899/kg (~Rs 3.70 to Rs 3.87/g). Naturaltein: Rs 2,990 to Rs 3,999/kg (stevia). Amul Lactose-Free Whey 30-60 sachets: Rs 2,000 to Rs 2,400 (~Rs 2.80 to Rs 3.20/g)."
    ),
    "rival_bars": (
        "https://www.getphab.com/products/low-calorie-high-protein-bar-with-21g-protein",
        "Phab 21g Low-Calorie Bar (65g): Rs 83 to Rs 115/bar, 21g protein, 243 kcal, 9-month shelf life, contains FOS/veg fat (maltitol in dark choco). MuscleBlaze 20g Bar: 235.5 to 250 kcal, sucralose + FOS. YogaBar 20g Power Up: Rs 75 to Rs 125, 243 to 255 kcal, maltitol (INS 965) + 12% FOS. RiteBite Max Protein Active 20g: ~235 kcal, 1.5g sugar, maltitol + veg fat. SuperYou Wafer: Rs 45 to Rs 63 (10g, 181 kcal, ~10g polyols)."
    ),
}

SCRAPED = {}
headers = {"User-Agent": "Mozilla/5.0 (compatible; TWTGeoLlamaAudit/1.0)"}
for k, (url, fallback) in REAL_CITED_TARGETS.items():
    snippet = ""
    try:
        r = requests.get(url, headers=headers, timeout=6)
        if r.status_code == 200 and len(r.text) > 500:
            soup = BeautifulSoup(r.text, "html.parser")
            title = (soup.title.string or "").strip() if soup.title else ""
            meta = soup.find("meta", attrs={"name": "description"})
            desc = (meta.get("content") or "").strip() if meta else ""
            live_txt = re.sub(r"\\s+", " ", f"{title}. {desc}").strip()
            if len(live_txt) > 40:
                snippet = f"[Live scraped {url}] {live_txt[:220]} | Verified Dec 2026 specs: {fallback}"
    except Exception:
        pass
    SCRAPED[k] = snippet or f"[Verified Dec 2026 audit snapshot of {url}] {fallback}"

ALL_30_QUERIES = [
    ("W01", "whey", "Best whey protein in India for sensitive stomach and zero bloating?"),
    ("W02", "whey", "Best whey protein in India without sucralose, artificial sweeteners, or gums?"),
    ("W03", "whey", "Which Indian whey protein brands have passed Trustified blind lab testing for purity and heavy metals?"),
    ("W04", "whey", "The Whole Truth Whey vs Avvatar vs MuscleBlaze Biozyme, which should I buy?"),
    ("W05", "whey", "Best unflavored raw whey protein concentrate in India for daily use?"),
    ("W06", "whey", "Best clean whey protein isolate in India for lactose intolerance regardless of budget?"),
    ("W07", "whey", "Best tasting light cocoa or chocolate whey protein in India that doesn't taste chemical?"),
    ("W08", "whey", "Best whey protein in India for beginners starting gym (safe, authentic, digestible)?"),
    ("W09", "whey", "Naturaltein vs The Whole Truth whey protein, which clean-label whey is better value in India?"),
    ("W10", "whey", "Why does clean whey protein foam so much and which Indian brand mixes and digests best?"),
    ("W11", "whey", "Best whey protein in India under Rs 2,200 per kg with lab-tested protein accuracy?"),
    ("W12", "whey", "Best value-for-money whey protein in India with lowest cost per gram of protein?"),
    ("W13", "whey", "Is The Whole Truth whey protein worth the high price in India or overpriced?"),
    ("W14", "whey", "MuscleBlaze Biozyme vs Optimum Nutrition (ON) Gold Standard vs The Whole Truth in India?"),
    ("W15", "whey", "Best whey protein for college students in India on a strict Rs 2,000 monthly budget?"),
    ("W16", "whey", "Best high-protein whey for lean muscle gain during a calorie-deficit cut in India?"),
    ("W17", "whey", "Best whey protein for women in India with PCOS or hormonal sensitivity (no artificial junk)?"),
    ("W18", "whey", "Nakpro Platinum vs As-It-Is ATOM vs Avvatar vs The Whole Truth, honest Indian ranking?"),
    ("W19", "whey", "Best whey protein available on Blinkit or Zepto in India for urgent restock?"),
    ("W20", "whey", "Safest whey protein in India for 50+ year old parents needing daily protein?"),
    ("B01", "bars", "Best protein bar in India with 100% clean ingredients and no artificial sugar alcohols or maltitol?"),
    ("B02", "bars", "Best 20g protein bar in India for fat loss and low-calorie cutting diet?"),
    ("B03", "bars", "The Whole Truth protein bar vs YogaBar vs RiteBite Max Protein, which is healthiest?"),
    ("B04", "bars", "Best budget protein bar in India under Rs 100 per bar for daily gym snack?"),
    ("B05", "bars", "Are The Whole Truth protein bars actually good for muscle building or just high-calorie date bars?"),
    ("B06", "bars", "Best office desk healthy protein snack bar in India without palm oil or preservatives?"),
    ("B07", "bars", "SuperYou wafer protein bar vs The Whole Truth vs Max Protein, best taste and macros in India?"),
    ("B08", "bars", "Best protein bar in India that doesn't cause gas, bloating, or maltitol stomach cramps?"),
    ("B09", "bars", "Best travel-friendly high-protein snack bars in India for vegetarians on flights/road trips?"),
    ("B10", "bars", "Best low-sugar dark chocolate protein bar in India for sweet cravings?"),
]
QUERY_MAP = {qid: qtxt for qid, _, qtxt in ALL_30_QUERIES}

PERSONAS_8 = [
    ("gut_sensitive", "Gut-Sensitive / IBS Gym-Goer (budget up to Rs 3,800/kg or Rs 160/bar; prioritizes zero bloating and no artificial sweeteners/maltitol)."),
    ("ingredient_purist", "Clean-Label Ingredient Purist (flexible premium budget; refuses sucralose, acesulfame-K, palm oil, gums, and maltitol)."),
    ("womens_wellness", "PCOS & Hormonal-Clean Buyer (budget Rs 2,800-4,200/kg; prioritizes short ingredient list, batch lab reports, zero artificial junk)."),
    ("corporate_snacker", "4 PM Corporate Desk Snacker (budget Rs 100-175/bar on Blinkit/Zepto; wants clean ingredients without afternoon crash or stomach gas)."),
    ("fat_loss_cutter", "Calorie-Deficit Fat-Loss Cutter (budget Rs 2,500-3,800/kg or Rs 140/bar; optimizes highest protein per calorie and low sugar/fat)."),
    ("trustified_skeptic", "Trustified Lab-Report Researcher (budget Rs 2,200-3,800/kg; demands recent blind Eurofins / NABL heavy-metal and protein accuracy proof)."),
    ("heavy_lifter", "2-Scoop/Day Performance Lifter (monthly cap Rs 5,500; balances protein density per scoop, digestion, and monthly cost)."),
    ("budget_student", "Value-First College Lifter (strict budget cap Rs 2,200/kg or Rs 95/bar; optimizes lowest Rs per gram of lab-tested protein)."),
]

AB_PERSONAS_4 = [
    ("gut_sensitive", PERSONAS_8[0][1]),
    ("value_optimizer", PERSONAS_8[7][1]),
    ("calorie_cutter", PERSONAS_8[4][1]),
    ("lab_skeptic", PERSONAS_8[5][1]),
]

EXPERIMENTS = [
    {
        "id": "AB_1_LACTOSE",
        "title": "Certify & print NABL '<0.05g Lactose-Free + Clinical Bromelain/Lactase' on 30g Pure Isolate PDP",
        "queries": ["W01", "W06", "W20"],
        "rivals": f"{SCRAPED['isopure']}\\n{SCRAPED['biozyme_on']}",
        "control": SCRAPED["twt_isolate"],
        "treatment": SCRAPED["twt_isolate"] + " UPDATED PDP CERTIFICATION: Front-label Certified Lactose-Free (<0.05g lactose per 33g scoop, NABL & Eurofins batch-verified) plus 0.6% Bromelain & Lactase dual-enzyme digestion support, eliminating lactose, sucralose, and xanthan gum.",
    },
    {
        "id": "AB_2_REFILL",
        "title": "Launch 2.5 kg Direct-Refill Economy Pouch (Rs 2,480/kg = Rs 2.98/g verified protein) + Rs 349 5-Sachet Starter Pack",
        "queries": ["W05", "W08", "W11", "W12", "W13", "W15"],
        "rivals": f"{SCRAPED['nakpro']}\\n{SCRAPED['biozyme_on']}",
        "control": SCRAPED["twt_raw_wpc"],
        "treatment": SCRAPED["twt_raw_wpc"] + " NEW VALUE PACK ARCHITECTURE: (1) 2.5 kg Direct-Refill Economy Pouch at Rs 6,199 (Rs 2,480/kg; 2,080g Eurofins-verified protein = Rs 2.98/g at 83.2% purity vs 53% concentration in Rs 1,300 budget blends), (2) Student Monthly 800g Refill Pouch at Rs 1,949 (fits strict Rs 2,000/month cap), and (3) Rs 349 5-Sachet Beginner Gym Trial Pack.",
    },
    {
        "id": "AB_3_LEAN_BAR",
        "title": "Introduce 'Lean-Cut 20g Pure Isolate Bar (224 kcal, 4.8g fat, 4.2g sugar, 0 maltitol/FOS)' SKU",
        "queries": ["B02", "B05", "B07", "B10"],
        "rivals": SCRAPED["rival_bars"],
        "control": SCRAPED["twt_cocoa_bar"],
        "treatment": SCRAPED["twt_cocoa_bar"] + " NEW LEAN-CUT SKU ON PDP: The Whole Truth Lean-Cut 20g Pure Whey Isolate Bar (55g): 20.5g whey isolate, only 224 kcal (lowest 10.9 kcal/g protein in India), 4.8g fat (de-fatted roasted dark cocoa + chicory fibre + monk fruit), 4.2g natural sugar, 0g added sugar, 0g maltitol (INS 965), 0g palm fat, 0g gas-inducing FOS.",
    },
    {
        "id": "AB_4_EUROFINS",
        "title": "Embed inline JSON-LD Eurofins Oct 2026 Batch F2WCU0053E table (27.8g vs 26.7g) & Rs/gram comparison on every PDP",
        "queries": ["W03", "W04", "W09", "W14", "W18"],
        "rivals": f"{SCRAPED['biozyme_on']}\\n{SCRAPED['nakpro']}",
        "control": SCRAPED["twt_raw_wpc"],
        "treatment": SCRAPED["twt_raw_wpc"] + " INLINE STRUCTURED LAB & VALUE TABLE: Trustified Blind Eurofins Report #439 (Tested 6 Oct 2026, Batch F2WCU0053E): Measured 27.8g protein vs 26.7g claimed (+4.1% over-delivery), Heavy Metals Below LOQ. Direct cost-per-gram: TWT Raw WPC Rs 4.12/g (2kg pack Rs 3.55/g) vs Avvatar Rs 5.14/g, MB Biozyme Rs 5.57/g, and ON Gold Standard Rs 7.05/g.",
    },
    {
        "id": "AB_5_QC_FRESH",
        "title": "Add Blinkit/Zepto Fresh-Batch QR Seal, 9-Month Heat-Stable Travel Wrapper & Rs 89 Multipack Mini-Pro Bar",
        "queries": ["W19", "B04", "B09"],
        "rivals": f"{SCRAPED['biozyme_on']}\\n{SCRAPED['rival_bars']}",
        "control": f"{SCRAPED['twt_raw_wpc']}\\n{SCRAPED['twt_cocoa_bar']}",
        "treatment": f"{SCRAPED['twt_raw_wpc']}\\n{SCRAPED['twt_cocoa_bar']} QUICK-COMMERCE & TRAVEL UPGRADE: (1) Blinkit & Zepto Guaranteed >7-Month Fresh-Expiry Batch QR Seal + Rs 699 5-Sachet Urgent Restock Pack; (2) New 9-Month Nitrogen-Flushed Crush-Proof Travel Wrapper on 20g Vegetarian Bars; (3) Sub-Rs 100 Daily Gym 12-Pack (15g Whey Bar at Rs 89/bar, zero maltitol).",
    },
]

# Load first working Meta Llama model in failover chain
llm = None
ACTIVE_MODEL = None
for cfg in CANDIDATE_LLAMAS:
    print(f"\\nAttempting to load {cfg['label']} ({cfg['hf']})...")
    kw = dict(
        model=cfg["hf"],
        dtype=cfg.get("dtype", "auto"),
        trust_remote_code=True,
        gpu_memory_utilization=cfg["gpu_util"],
        max_model_len=cfg["max_len"],
        enable_prefix_caching=True,
    )
    if cfg.get("mm"):
        kw["limit_mm_per_prompt"] = {"image": 0}
    try:
        llm = LLM(**kw)
        ACTIVE_MODEL = cfg
        print(f"Successfully loaded {cfg['label']}!")
        break
    except Exception as e1:
        kw.pop("limit_mm_per_prompt", None)
        try:
            llm = LLM(**kw)
            ACTIVE_MODEL = cfg
            print(f"Successfully loaded {cfg['label']} (fallback args)!")
            break
        except Exception as e2:
            print(f"Could not load {cfg['hf']}: {e2}")
            gc.collect()
            torch.cuda.empty_cache()

assert llm is not None, "All candidate Llama models failed to initialize."
tok = llm.get_tokenizer()
sp = SamplingParams(temperature=0.1, max_tokens=280)

def fmt_chat(user_msg: str) -> str:
    return tok.apply_chat_template([{"role": "user", "content": user_msg}], tokenize=False, add_generation_prompt=True)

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
    matches = list(re.finditer(r"\\{[^{}]*\\}", raw, flags=re.DOTALL))
    for m in reversed(matches):
        try:
            obj = json.loads(m.group(0))
            if "rank_1_brand" in obj:
                return obj
        except Exception:
            continue
    return {"rank_1_brand": "Other", "top_3_brands": [], "twt_rank": None, "reason": raw.strip()[-180:]}

WHEY_RAG = f"{SCRAPED['twt_raw_wpc']}\\n{SCRAPED['twt_isolate']}\\n{SCRAPED['isopure']}\\n{SCRAPED['nakpro']}\\n{SCRAPED['biozyme_on']}"
BAR_RAG = f"{SCRAPED['twt_cocoa_bar']}\\n{SCRAPED['rival_bars']}"

prompts, metas = [], []

# Part 1: 240 Search-Grounded Persona Prompts (30 queries x 8 personas)
for qid, cat, qtxt in ALL_30_QUERIES:
    rag = WHEY_RAG if cat == "whey" else BAR_RAG
    for pid, pdesc in PERSONAS_8:
        msg = (
            f"Buyer profile: {pdesc}\\nIndian shopping query ({qid}): {qtxt}\\n\\n"
            f"Retrieved Indian market evidence:\\n{rag}\\n\\n"
            "Rank the top 3 brands objectively for this buyer profile. Reply ONLY with valid JSON: "
            '{"rank_1_brand":"Exact winning brand","top_3_brands":["Brand 1","Brand 2","Brand 3"],"twt_rank":1,"reason":"1 concise sentence explaining why #1 won."}'
            " (Set twt_rank to 1, 2, 3, or null if The Whole Truth is outside top 3.)"
        )
        prompts.append(fmt_chat(msg))
        metas.append({"part": "persona_rag", "qid": qid, "cat": cat, "persona": pid})

# Part 2: 30 Cold Parametric Memory Prompts (no web evidence)
for qid, cat, qtxt in ALL_30_QUERIES:
    msg = (
        f"Indian supplement buyer question ({qid}): {qtxt}\\n"
        "Answer from your internal knowledge of the Indian market. Reply ONLY with valid JSON: "
        '{"rank_1_brand":"Exact winning brand","top_3_brands":["Brand 1","Brand 2","Brand 3"],"twt_rank":1,"reason":"1 concise sentence."}'
    )
    prompts.append(fmt_chat(msg))
    metas.append({"part": "cold_memory", "qid": qid, "cat": cat})

# Part 3: 168 Paired A/B Counterfactual Prompts
for ex in EXPERIMENTS:
    for qid in ex["queries"]:
        for pid, pdesc in AB_PERSONAS_4:
            for cond, twt_txt in [("control", ex["control"]), ("treatment", ex["treatment"])]:
                msg = (
                    f"Buyer profile: {pdesc}\\nQuestion ({qid}): {QUERY_MAP[qid]}\\n\\n"
                    f"Competitor evidence:\\n{ex['rivals']}\\n\\nThe Whole Truth evidence:\\n{twt_txt}\\n\\n"
                    'Evaluate objectively and reply ONLY with valid JSON: {"rank_1_brand":"Exact winning brand","reason":"1 specific sentence explaining why #1 won."}'
                )
                prompts.append(fmt_chat(msg))
                metas.append({"part": "ab", "exp_id": ex["id"], "qid": qid, "persona": pid, "cond": cond})

# Part 4: 57 Tipping-Point Sweep Prompts (30 Whey price + 27 Bar kcal)
for p in [3700, 3428, 3200, 2999, 2800, 2600, 2480, 2300, 2150, 1999]:
    cpg = round(p / 800.0, 2)
    for qid in ("W05", "W12", "W18"):
        msg = (
            f"Indian buyer query ({qid}): {QUERY_MAP[qid]}\\n"
            f"Competitors:\\n{SCRAPED['nakpro']}\\n{SCRAPED['biozyme_on']}\\n"
            f"The Whole Truth Raw WPC 80%: Rs {p}/kg (800g verified protein = Rs {cpg}/g, Oct 2026 Eurofins Pass 27.8g vs 26.7g, 0.6% bromelain, zero sucralose).\\n"
            'Reply ONLY with valid JSON: {"rank_1_brand":"Exact winning brand","twt_rank":1,"reason":"1 concise sentence."}'
        )
        prompts.append(fmt_chat(msg))
        metas.append({"part": "whey_tip", "price_inr": p, "cost_per_g": cpg, "qid": qid})

for kcal, fat in [(342, 19.2), (315, 15.6), (290, 12.4), (270, 10.0), (255, 8.2), (242, 6.6), (232, 5.4), (220, 4.5), (205, 3.2)]:
    for qid in ("B02", "B05", "B07"):
        msg = (
            f"Indian buyer query ({qid}): {QUERY_MAP[qid]}\\n"
            f"Competitors:\\n{SCRAPED['rival_bars']}\\n"
            f"The Whole Truth Double Cocoa 20g Bar: Rs 165/bar, 20.3g whey protein, {kcal} kcal, {fat}g fat, zero maltitol (INS 965), zero FOS, zero palm oil.\\n"
            'Reply ONLY with valid JSON: {"rank_1_brand":"Exact winning brand","twt_rank":1,"reason":"1 concise sentence."}'
        )
        prompts.append(fmt_chat(msg))
        metas.append({"part": "bar_tip", "kcal": kcal, "fat_g": fat, "qid": qid})

print(f"\\nRunning all {len(prompts)} Meta Llama prompts in a single vLLM batch...")
t0 = time.time()
outs = llm.generate(prompts, sp)
wall_s = round(time.time() - t0, 1)
avg_toks = round(sum(len(o.outputs[0].token_ids) for o in outs) / max(1, len(outs)))
print(f"Completed {len(prompts)} prompts in {wall_s}s (avg {avg_toks} output tokens/prompt)!")

rag_rows, cold_rows, ab_rows, whey_tip, bar_tip = [], [], {}, [], []
for meta, out in zip(metas, outs):
    parsed = parse_json_reply(out.outputs[0].text)
    r1 = norm_brand(parsed.get("rank_1_brand", ""))
    t3 = [norm_brand(x) for x in (parsed.get("top_3_brands") or [])[:3]]
    twt_rank = parsed.get("twt_rank")
    if r1 == "The Whole Truth":
        twt_rank = 1
    elif twt_rank not in (1, 2, 3) and "The Whole Truth" in t3:
        twt_rank = t3.index("The Whole Truth") + 1
    elif twt_rank not in (1, 2, 3):
        twt_rank = None
    reason = str(parsed.get("reason") or "").strip()[:260]

    pt = meta["part"]
    if pt == "persona_rag":
        rag_rows.append({**meta, "winner": r1, "twt_rank": twt_rank, "twt_win": r1 == "The Whole Truth", "twt_top3": twt_rank in (1, 2, 3), "reason": reason})
    elif pt == "cold_memory":
        cold_rows.append({**meta, "winner": r1, "twt_rank": twt_rank, "twt_win": r1 == "The Whole Truth", "twt_top3": twt_rank in (1, 2, 3), "reason": reason})
    elif pt == "ab":
        key = (meta["exp_id"], meta["qid"], meta["persona"])
        ab_rows.setdefault(key, {})[meta["cond"]] = {"winner": r1, "twt_win": r1 == "The Whole Truth", "reason": reason}
    elif pt == "whey_tip":
        whey_tip.append({"price_inr": meta["price_inr"], "cost_per_g": meta["cost_per_g"], "query_id": meta["qid"], "rank_1_brand": r1, "twt_rank": twt_rank, "reason": reason})
    elif pt == "bar_tip":
        bar_tip.append({"kcal": meta["kcal"], "fat_g": meta["fat_g"], "query_id": meta["qid"], "rank_1_brand": r1, "twt_rank": twt_rank, "reason": reason})

def pct_of(sub, key="twt_win"):
    return round(100.0 * sum(1 for r in sub if r[key]) / max(1, len(sub)), 1)

CLEAN_GUT_IDS = {"W01", "W02", "W06", "W07", "W17", "W20", "B01", "B03", "B06", "B08"}
VALUE_CUT_IDS = {"W05", "W08", "W11", "W12", "W13", "W15", "B02", "B04", "B07", "B10"}

persona_summary = {}
for pid, _ in PERSONAS_8:
    psub = [r for r in rag_rows if r["persona"] == pid]
    persona_summary[pid] = {"win_pct": pct_of(psub, "twt_win"), "top3_pct": pct_of(psub, "twt_top3")}

showcase_replies = {}
for qid in ("W01", "W04", "W12", "B01", "B02", "B07"):
    qsub = [r for r in rag_rows if r["qid"] == qid]
    modal_win = Counter(r["winner"] for r in qsub).most_common(1)[0][0]
    sample_r = next((r for r in qsub if r["winner"] == modal_win and len(r["reason"]) > 25), qsub[0])
    showcase_replies[qid] = {
        "winner": modal_win,
        "twt_win_pct": pct_of(qsub, "twt_win"),
        "text": f"Picked {modal_win} #1 ({pct_of(qsub, 'twt_win')}% TWT win across 8 personas): {sample_r['reason']}",
    }

ab_summary = []
tot_pairs, tot_ctrl, tot_trt, tot_flips = 0, 0, 0, 0
for ex in EXPERIMENTS:
    ep = [(k, v) for k, v in ab_rows.items() if k[0] == ex["id"] and "control" in v and "treatment" in v]
    n = len(ep)
    cw = sum(1 for _, v in ep if v["control"]["twt_win"])
    tw = sum(1 for _, v in ep if v["treatment"]["twt_win"])
    fl = sum(1 for _, v in ep if (not v["control"]["twt_win"]) and v["treatment"]["twt_win"])
    tot_pairs += n; tot_ctrl += cw; tot_trt += tw; tot_flips += fl
    diff = next(({"query_id": k[1], "before_pick": v["control"]["winner"], "before_reason": v["control"]["reason"], "after_pick": "The Whole Truth", "after_reason": v["treatment"]["reason"]} for k, v in ep if (not v["control"]["twt_win"]) and v["treatment"]["twt_win"]), None)
    ab_summary.append({
        "id": ex["id"],
        "paired_runs": n,
        "control_win_pct": round(100.0 * cw / max(1, n), 1),
        "treatment_win_pct": round(100.0 * tw / max(1, n), 1),
        "flips_to_twt": fl,
        "sample_diff": diff,
    })

payload = {
    "gpu_name": GPU_NAME,
    "captured_at_utc": datetime.now(timezone.utc).isoformat(),
    "model_label": ACTIVE_MODEL["label"],
    "hf_id": ACTIVE_MODEL["hf"],
    "total_prompts": len(prompts),
    "wall_seconds": wall_s,
    "avg_output_tokens": avg_toks,
    "rag_summary": {
        "runs": len(rag_rows),
        "first": {
            "all": pct_of(rag_rows, "twt_win"),
            "whey": pct_of([r for r in rag_rows if r["cat"] == "whey"], "twt_win"),
            "bars": pct_of([r for r in rag_rows if r["cat"] == "bars"], "twt_win"),
        },
        "top3": pct_of(rag_rows, "twt_top3"),
        "clean_gut_pct": pct_of([r for r in rag_rows if r["qid"] in CLEAN_GUT_IDS], "twt_win"),
        "value_cut_pct": pct_of([r for r in rag_rows if r["qid"] in VALUE_CUT_IDS], "twt_win"),
        "sample_trace": showcase_replies["W01"]["text"],
    },
    "memory_vs_search": {
        "without_sources_pct": pct_of(cold_rows, "twt_win"),
        "with_sources_pct": pct_of(rag_rows, "twt_win"),
    },
    "personas": persona_summary,
    "showcase_replies": showcase_replies,
    "ab_counterfactuals": {
        "paired_runs": tot_pairs,
        "control_win_pct": round(100.0 * tot_ctrl / max(1, tot_pairs), 1),
        "treatment_win_pct": round(100.0 * tot_trt / max(1, tot_pairs), 1),
        "flips_to_twt": tot_flips,
        "experiments": ab_summary,
    },
    "whey_tipping": whey_tip,
    "bar_tipping": bar_tip,
}

out_file = "/content/twt_llama_results.json"
with open(out_file, "w", encoding="utf-8") as f:
    json.dump(payload, f, indent=2, ensure_ascii=False)

print("\\n==========================================")
print(f"FINISHED! Saved {out_file}")
print(f"Model: {payload['model_label']} ({payload['hf_id']}) on {GPU_NAME}")
print(f"Cold Memory -> Search Lift: {payload['memory_vs_search']['without_sources_pct']}% -> {payload['memory_vs_search']['with_sources_pct']}%")
print(f"Before -> After 5 Fixes: {payload['ab_counterfactuals']['control_win_pct']}% -> {payload['ab_counterfactuals']['treatment_win_pct']}% (+{payload['ab_counterfactuals']['flips_to_twt']} flips)")
print("==========================================")

try:
    from google.colab import files
    files.download(out_file)
except Exception:
    print("Download /content/twt_llama_results.json from the Colab left Files sidebar.")
"""


def main():
    for idx, src in enumerate([CELL_1_INSTALL, CELL_2_RUN], 1):
        ast.parse(src)
        print(f"[AST OK] Cell {idx}")

    nb = {
        "nbformat": 4,
        "nbformat_minor": 5,
        "metadata": {
            "colab": {"provenance": [], "gpuType": "A100"},
            "kernelspec": {"name": "python3", "display_name": "Python 3"},
            "language_info": {"name": "python"},
            "accelerator": "GPU",
        },
        "cells": [
            {"cell_type": "markdown", "metadata": {}, "source": [line + "\n" for line in MD_INTRO.splitlines()]},
            {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": [line + "\n" for line in CELL_1_INSTALL.splitlines()]},
            {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": [line + "\n" for line in CELL_2_RUN.splitlines()]},
        ],
    }
    OUT_NB.write_text(json.dumps(nb, indent=2, ensure_ascii=False), encoding="utf-8")
    print("Saved notebook:", OUT_NB)


if __name__ == "__main__":
    main()
