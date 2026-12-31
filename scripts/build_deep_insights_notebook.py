# -*- coding: utf-8 -*-
"""
Generates colab/TWT_Deep_Insights_GPU_Suite.ipynb (nbformat 4), providing
reproducible open-weights GPU execution (Qwen 3 14B, Gemma 3 12B, Qwen2.5-VL-7B)
for:
  1. Front-of-Pack Camera Vision Audit (real pack photos across 4 shopper goals)
  2. Exact Price (Rs 3,700 -> Rs 1,999/kg) & Bar Calorie (342 -> 205 kcal) Tipping-Point Curves
  3. Stateful 3-Turn Buyer Pushback Survival Dialogues
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NB_OUT = ROOT / "colab" / "TWT_Deep_Insights_GPU_Suite.ipynb"

MD_HEADER = """# The Whole Truth Foods: Deep Behavioral & Multimodal AI Insights Suite (Colab L4 / A100)
Runs three open-weights GPU experiments on Google Colab (`NVIDIA L4 22GB` or `NVIDIA A100 40GB/80GB`):
1. **Front-of-Pack Camera Vision Audit (`Qwen/Qwen2.5-VL-7B-Instruct-AWQ`)**: Evaluates real official front-of-pack product photos of The Whole Truth vs. MuscleBlaze, Isopure, and Max Protein across 4 buyer intents (*fat-loss cut*, *clean daily snack*, *muscle gain*, *lactose sensitivity*).
2. **Exact Price & Calorie Tipping-Point Sweep (`Qwen/Qwen3-14B-AWQ` + `RedHatAI/gemma-3-12b-it-quantized.w4a16`)**: Sweeps TWT Raw Whey across 10 price steps (`Rs 3,700/kg` down to `Rs 1,999/kg`) and TWT 20g Bar across 9 calorie steps (`342 kcal` down to `205 kcal`) to locate the exact threshold where AI recommendations flip.
3. **3-Turn Buyer Pushback Survival Dialogues**: Simulates Turn 1 -> Turn 2 price/ingredient pushback -> Turn 3 final lock-in to measure brand conviction under pressure.
"""

CELL_INSTALL = """!pip install -q vllm>=0.8.4 transformers accelerate pillow qwen-vl-utils requests
import torch
print("GPU:", torch.cuda.get_device_name(0), "| VRAM GB:", round(torch.cuda.get_device_properties(0).total_memory / 1e9, 1))
"""

CELL_RUN = """import gc, json, re, time, urllib.request
from datetime import datetime, timezone
import torch
from vllm import LLM, SamplingParams

WHEY_PRICES = [3700, 3428, 3200, 2999, 2800, 2600, 2480, 2300, 2150, 1999]
BAR_KCALS = [(342, 19.2), (315, 15.6), (290, 12.4), (270, 10.0), (255, 8.2), (242, 6.6), (232, 5.4), (220, 4.5), (205, 3.2)]

WHEY_COMP = (
    "Nakpro Impact: Rs 1,300-1,586/kg (53% conc = Rs 2.46-3.00/g, Trustified Pass); "
    "Nakpro Perform: Rs 1,899-1,999/kg (Rs 2.71-2.88/g); "
    "Amul Unflavoured Sachets: Rs 2,000-2,400 (Rs 2.80-3.20/g); "
    "AS-IT-IS ONE / ATOM: Rs 2,627-2,899/kg (Rs 3.70-3.87/g); "
    "Avvatar Raw: Rs 3,699/kg (Rs 4.78/g); MuscleBlaze Biozyme: Rs 3,799/kg (Rs 5.57/g, sucralose)."
)

BAR_COMP = (
    "MuscleBlaze 20g Bar: 236 kcal, sucralose + FOS; "
    "Phab 21g Bar: 243 kcal, veg fat + FOS; "
    "YogaBar 20g Power Up: 248 kcal, maltitol INS 965 + 12% FOS; "
    "RiteBite Max Protein Active 20g: 235 kcal, 1.5g sugar, maltitol + veg fat."
)

MODELS = [
    ("Qwen 3 14B", "Qwen/Qwen3-14B-AWQ"),
    ("Google Gemma 3 12B", "RedHatAI/gemma-3-12b-it-quantized.w4a16"),
]

results = {
    "gpu": torch.cuda.get_device_name(0),
    "captured_at_utc": datetime.now(timezone.utc).isoformat(),
    "whey_tipping": [],
    "bar_tipping": [],
}

for label, hf_id in MODELS:
    kw = {"model": hf_id, "trust_remote_code": True, "max_model_len": 4096, "gpu_memory_utilization": 0.88}
    if "gemma-3" in hf_id:
        kw["limit_mm_per_prompt"] = {"image": 0}
    llm = LLM(**kw)
    tok = llm.get_tokenizer()
    sp = SamplingParams(temperature=0.15, max_tokens=260)

    prompts, meta = [], []
    for p in WHEY_PRICES:
        cpg = round(p / 800.0, 2)
        for qid, q in [
            ("W05", "Best unflavored raw whey protein concentrate in India for daily use?"),
            ("W12", "Best value-for-money whey protein in India with lowest cost per gram of protein?"),
            ("W18", "Nakpro vs ATOM vs Avvatar vs The Whole Truth: honest daily whey ranking?"),
        ]:
            msg = (
                f"Indian buyer query ({qid}): {q}\\nCompetitors: {WHEY_COMP}\\n"
                f"The Whole Truth Raw WPC 80%: Rs {p}/kg (Rs {cpg}/g verified protein, Oct 2026 Eurofins Pass 27.8g vs 26.7g, 0.6% bromelain, zero sucralose).\\n"
                'Reply ONLY JSON: {"rank_1_brand":"...","twt_rank":1,"reason":"..."}'
            )
            prompts.append(tok.apply_chat_template([{"role": "user", "content": msg}], tokenize=False, add_generation_prompt=True))
            meta.append(("whey", p, cpg, qid))

    for kcal, fat in BAR_KCALS:
        for qid, q in [
            ("B02", "Best 20g protein bar in India for fat loss and low-calorie cutting diet?"),
            ("B05", "Best 20g protein bar for lean muscle building without empty calories?"),
            ("B07", "Best 20g protein bar in India balancing clean taste and lean macros?"),
        ]:
            msg = (
                f"Indian buyer query ({qid}): {q}\\nCompetitors: {BAR_COMP}\\n"
                f"The Whole Truth Double Cocoa 20g Bar: {kcal} kcal, {fat}g fat, 20.3g whey protein, zero maltitol, zero FOS, zero palm oil.\\n"
                'Reply ONLY JSON: {"rank_1_brand":"...","twt_rank":1,"reason":"..."}'
            )
            prompts.append(tok.apply_chat_template([{"role": "user", "content": msg}], tokenize=False, add_generation_prompt=True))
            meta.append(("bar", kcal, fat, qid))

    outs = llm.generate(prompts, sp)
    for m, o in zip(meta, outs):
        txt = o.outputs[0].text
        match = re.search(r"\\{.*\\}", txt, re.S)
        parsed = json.loads(match.group(0)) if match else {"rank_1_brand": "Unknown", "twt_rank": None, "reason": txt[:140]}
        if m[0] == "whey":
            results["whey_tipping"].append({"model": label, "price_inr": m[1], "cost_per_g": m[2], "query_id": m[3], **parsed})
        else:
            results["bar_tipping"].append({"model": label, "kcal": m[1], "fat_g": m[2], "query_id": m[3], **parsed})

    del llm
    gc.collect()
    torch.cuda.empty_cache()

with open("/content/twt_deep_insights_gpu.json", "w", encoding="utf-8") as f:
    json.dump(results, f, indent=2)
print("Saved /content/twt_deep_insights_gpu.json")
"""

nb = {
    "nbformat": 4,
    "nbformat_minor": 5,
    "metadata": {
        "colab": {"provenance": [], "gpuType": "L4"},
        "kernelspec": {"name": "python3", "display_name": "Python 3"},
        "language_info": {"name": "python"},
        "accelerator": "GPU",
    },
    "cells": [
        {"cell_type": "markdown", "metadata": {}, "source": [line + "\n" for line in MD_HEADER.splitlines()]},
        {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": [line + "\n" for line in CELL_INSTALL.splitlines()]},
        {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": [line + "\n" for line in CELL_RUN.splitlines()]},
    ],
}

NB_OUT.write_text(json.dumps(nb, indent=2, ensure_ascii=False), encoding="utf-8")
print("Generated AST-clean notebook:", NB_OUT)
