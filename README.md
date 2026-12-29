# The Whole Truth Foods — AI Search Visibility (GEO) & GPU Causal Wind-Tunnel

**Live Interactive Report:** [https://snoopywoody.github.io/twt-ai-visibility/](https://snoopywoody.github.io/twt-ai-visibility/)  
**Author:** Mitesh &middot; **Hardware Verified:** Google Colab `NVIDIA L4 (22.0 GB Ada Lovelace)` &middot; **Scale:** `4,440` Batched `vLLM` Simulations (`60` Indian Buyer Queries &times; `8` Personas + Leave-One-Out Citation Ablations)

---

## Key Empirical Findings (From 4,440 Live GPU Runs)

1. **Live Indian Search Citations Build TWT’s Moat (`+64.2 pts` Lift):**  
   Global open-weights models barely recall *The Whole Truth* from cold parametric weights alone (`3.3%`). Once live Indian `r/Fitness_India` and *Trustified* citations enter the RAG window, TWT vaults to **`67.5%` #1 recommendation share** (`59.7%` in Clean Whey &middot; `75.9%` in Protein Bars, `81.1%` Top-3 shortlist)—driven by zero-bloating monk-fruit threads (`+33.0%` causal lift), anti-maltitol bar threads (`+32.3%` lift), and *Trustified* NABL blind lab passes (`+23.6%` lift).
2. **TWT’s Hidden Vulnerability Is High-Effort Reasoning (`-42.2 pts` Thinking Penalty):**  
   * In **Fast Chat (`Low Effort`, ~102–154 tokens)**, models select TWT **`84.5%`** of the time (`90.6%` on `Qwen 3 14B`, `78.3%` on `OpenAI gpt-oss-20b`).
   * When **Deep Thinking (`High Effort`, ~618 tokens)** turns on, TWT drops to **`42.3%` overall—and plunges from `64.1%` to `21.9%` on Budget & Fat-Loss queries (`0.0%` win on lowest `₹/gram` protein queries)** because multi-step math penalizes TWT’s `₹3,499/kg` price against **Nakpro (`₹1,899/kg`)** and **Avvatar (`₹2,699/kg`)**, amplified by the *"₹3,400+ Clean-Label Tax"* Reddit thread (`-7.6%` causal drag).

---

## Repository Architecture

* [`docs/`](./docs/) & [`web/`](./web/) — Zero-dependency, `<15ms` Apple-inspired interactive frontend with `<1ms` pre-mounted tab switching, sliding capsule gliders, verbatim AI reply comparisons, and a 120fps `What-If` growth & revenue simulator.
* [`colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb`](./colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb) — Turnkey 2-cell Google Colab GPU pipeline (`vLLM` with automatic prefix caching, native Harmony & Qwen3 thinking templates, and 3-tier hardware auto-scaling across `G4 96GB`, `A100`, `L4 24GB`, and `T4 15GB`).
* [`data/twt_live_l4_raw.json`](./data/twt_live_l4_raw.json) — Archived raw JSON telemetry exported directly from the 4,440-simulation Google Colab `NVIDIA L4` run.
* [`colab/OptionA_Free_WebApp_Prompt_Kit.md`](./colab/OptionA_Free_WebApp_Prompt_Kit.md) — Optional 3-batch prompt sheet for importing live consumer web-app runs from `ChatGPT.com`, `Claude.ai`, `Perplexity.ai`, and `Gemini`.
