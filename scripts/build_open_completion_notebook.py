# -*- coding: utf-8 -*-
"""
Generates colab/TWT_Open_Models_Completion.ipynb (nbformat 4) and AST-verifies all cells.
Completes every remaining open-weights test across Qwen 3 14B, Google Gemma 3 12B,
OpenAI gpt-oss-20b, and Meta Llama, then auto-downloads twt_open_models_completion.json.
"""
import ast
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT_NB = ROOT / "colab" / "TWT_Open_Models_Completion.ipynb"
SRC_SCRIPT = Path(r"C:\Users\Mitesh\.gemini\antigravity\brain\926c07b1-f4ab-456b-8f56-18bacf4c71f5\scratch\verify_colab_completion_cell.py")

MD_INTRO = """# The Whole Truth Foods: Open-Weights Completion Pass (All 4 Families)
**1-Click Run:** Click **`Runtime` -> `Run all`**.  
Completes every remaining experiment across **Qwen 3 14B**, **Google Gemma 3 12B**, **OpenAI gpt-oss-20b**, and **Meta Llama**:
1. **Cold-Memory Baselines (`90` prompts):** `Qwen 3 14B` (Thinking OFF & Thinking ON) + `OpenAI gpt-oss-20b`.
2. **Price & Calorie Tipping-Point Sweeps (`171` prompts):** All `10` Whey prices (`Rs 3,700` to `Rs 1,999/kg`) + `9` Bar calories (`342` to `205 kcal`) across `Qwen 3 14B`, `Google Gemma 3 12B`, and `OpenAI gpt-oss-20b`.
3. **Stateful 3-Turn Buyer Pushback Dialogues (`32` dialogues = `96` turns):** All `8` 3-turn pushback scenarios across **all 4 open-weights models** (`Qwen 3 14B`, `Google Gemma 3 12B`, `OpenAI gpt-oss-20b`, and `Meta Llama`).

At the end, **`twt_open_models_completion.json`** downloads automatically to your computer.
"""

CELL_1_INSTALL = """import subprocess, sys
print("Installing vLLM and Hugging Face utilities into active Colab runtime...")
subprocess.check_call([
    sys.executable, "-m", "pip", "install", "-q",
    "vllm>=0.8.5", "requests", "huggingface_hub"
])
print("Dependencies ready. Running Cell 2 next...")
"""


def main():
    ns = {}
    exec(SRC_SCRIPT.read_text(encoding="utf-8"), ns)
    cell_2_code = ns["CODE"]

    for idx, src in enumerate([CELL_1_INSTALL, cell_2_code], 1):
        ast.parse(src)
        print(f"[AST OK] Cell {idx} ({len(src.splitlines())} lines)")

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
            {"cell_type": "code", "execution_count": None, "metadata": {}, "outputs": [], "source": [line + "\n" for line in cell_2_code.splitlines()]},
        ],
    }
    OUT_NB.write_text(json.dumps(nb, indent=2, ensure_ascii=False), encoding="utf-8")
    print("Saved notebook:", OUT_NB)


if __name__ == "__main__":
    main()
