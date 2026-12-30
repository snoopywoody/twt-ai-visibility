# The Whole Truth Foods — AI Search Visibility (GEO) & GPU Causal Wind-Tunnel

**Live Interactive Report:** [https://snoopywoody.github.io/twt-ai-visibility/](https://snoopywoody.github.io/twt-ai-visibility/)  
**Author:** Mitesh &middot; **Dual-Layer Empirical Dataset (Zero Placeholders):**
1. **90 Live Mainstream Consumer AI Web-Search Audits** (`30` Indian Buyer Queries &times; `3` Platforms: **ChatGPT Thinking**, **Google Gemini Neon Medium**, and **Anthropic Claude Sonnet 5.6 Medium**)
2. **4,440 Controlled Google Colab `NVIDIA L4 (22.0 GB Ada Lovelace)` GPU Runs** (`openai/gpt-oss-20b`, `Qwen/Qwen3-14B-AWQ` Fast vs. Deep `<think>`, and `RedHatAI/gemma-3-12b-it-quantized.w4a16` Leave-One-Out Citation Ablations)

---

## Key Empirical Findings

1. **Mainstream Consumer AI Share (`35.6%` #1 Win &middot; `76.7%` Top-3 Shortlist Across 90 Live Searches):**
   * **ChatGPT (`Thinking • Live Web Search`):** **`40.0%`** #1 win (`12/30` — `35.0%` Whey, `50.0%` Bars &middot; `83.3%` Top-3)
   * **Google Gemini (`Neon Medium • Google India Search`):** **`36.7%`** #1 win (`11/30` — `35.0%` Whey, `40.0%` Bars &middot; `70.0%` Top-3)
   * **Claude (`Claude Sonnet 5.6 Medium • Live Web Search`):** **`30.0%`** #1 win (`9/30` — `25.0%` Whey, `40.0%` Bars &middot; `76.7%` Top-3)
   * *The Whole Truth* ranks **#1 overall in India** (ahead of **Nakpro `14.4%`**, **MuscleBlaze `11.1%`**, **RiteBite Max Protein `7.8%`**, and **Phab `6.7%`**), sweeping `12/12` zero-maltitol & clean-bar queries (`B01, B03, B06, B08`) and `9/9` clean cocoa, PCOS & 50+ senior whey queries (`W07, W17, W20`).

2. **Why Fast RAG Overestimates Share — And How L4 Deep-Thinking (`42.3%`) Predicted Real Consumer Thinking Models (`35.6%`):**
   * On `NVIDIA L4`, cold parametric memory recalls TWT only **`3.3%`** of the time; adding live `r/Fitness_India` and *Trustified* citations boosts fast single-pass RAG to **`78.3%–90.6%`**.
   * However, toggling **Deep Thinking (`High Effort`, ~618 tokens)** on `Qwen 3 14B` drops TWT from **`90.6%` &rarr; `42.3%`**—closely predicting real consumer Thinking apps (**`35.6%`**)—because multi-step unit math penalizes TWT’s Dec 2026 whey prices (`₹3,428–₹6,400/kg` = `₹4.29–₹7.29/g` vs. **Nakpro `₹2.46–₹2.88/g`** & **Amul `₹2.80/g`**, resulting in **`0/18` wins** on budget/value whey) and `336.6–342 kcal` 67g Double Cocoa Pro bar density (resulting in **`0/12` wins** on cutting/low-sugar bars vs. `235–243 kcal` **MuscleBlaze / Phab / YogaBar**).

3. **Hidden Quick-Win Uncovered in Verbatim Consumer Replies (`W01` & `W06`):**
   * TWT achieved **`6/6` Top-3 shortlists but `0/6` #1 wins** on sensitive-stomach (`W01`) and lactose-intolerance (`W06`) prompts solely because **Isopure** prints an explicit front-label *"Lactose-Free"* claim and **MuscleBlaze Biozyme** foregrounds clinical digestive enzymes, whereas TWT’s `99.4% WPI + 0.6% bromelain` isolate lacks an NABL `<0.1g lactose-free` front-of-PDP certification.

---

## Repository Architecture

* [`docs/`](./docs/) & [`web/`](./web/) — Zero-dependency, `<15ms` Apple-inspired interactive frontend with `<1ms` pre-mounted tab switching, sliding capsule gliders, all **90 verbatim consumer AI replies & clickable cited URLs**, and a 120fps counterfactual growth simulator.
* [`data/twt_live_consumer_apps.json`](./data/twt_live_consumer_apps.json) — Archived raw JSON of all **90 live consumer AI web-search audits** (`W01–W20` + `B01–B10` across ChatGPT Thinking, Gemini Neon Medium, and Claude Sonnet 5.6 Medium).
* [`data/twt_live_l4_raw.json`](./data/twt_live_l4_raw.json) — Archived raw JSON telemetry exported directly from the **4,440-simulation** Google Colab `NVIDIA L4` run.
* [`colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb`](./colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb) — Turnkey 2-cell Google Colab GPU pipeline (`vLLM` with automatic prefix caching and 3-tier hardware auto-scaling across `G4 96GB`, `A100`, `L4 24GB`, and `T4 15GB`).
