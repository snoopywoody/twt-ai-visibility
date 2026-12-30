# The Whole Truth in AI search: Field Audit, GPU Wind-Tunnel & Live Copy Sandbox

**Live site:** https://snoopywoody.github.io/twt-ai-visibility/

A two-stage system auditing how AI shopping assistants evaluate **The Whole Truth Foods** across whey protein and protein bars in India, and testing which product-page or SKU changes flip runner-up finishes to #1:

1. **Stage 1, Field Audit (90 live consumer web searches):** 30 buyer questions (20 whey, 10 bars) audited across **ChatGPT** (Thinking mode, web search on), **Google Gemini** (Gemini Neon, medium effort, Google India search on), and **Claude** (Claude Sonnet 5.6, medium effort, web search on), capturing verbatim rankings, reasoning, and 319 cited links.
2. **Stage 2, Controlled GPU Wind-Tunnel (4,440 prompts on Google Colab `NVIDIA L4, 22 GB`):** Batched `vLLM` runs across `Qwen/Qwen3-14B-AWQ` (thinking off vs. thinking on), `openai/gpt-oss-20b`, and `RedHatAI/gemma-3-12b-it-quantized.w4a16` testing cold memory vs. search snippets, reasoning effort penalties, 8 simulated Indian buyer personas, and 1,260 leave-one-out source removals.
3. **Pre-Launch Product Copy & SKU Counterfactuals:**
   - **Browser Live Copy Sandbox:** Edit TWT's product page copy on lost audit questions (`W01, W06, W12, W14, B02`) and run 3x paired Control vs. Treatment evaluations live in the browser via `gemini-2.5-flash`.
   - **Colab Paired A/B Notebook (`colab/TWT_Before_After_AB_Counterfactual.ipynb`):** Scrapes the real competitor and TWT URLs cited in Stage 1 and runs paired Control vs. Treatment GPU evaluations across open-weights models.
4. **Automated Weekly Drift Tracker (`.github/workflows/weekly_gemini_drift.yml`):** Scheduled GitHub Action running every Monday at 09:00 IST (`gemini-2.5-flash` with Google Search grounding, 3 repeats per question) and auto-committing dated rank-drift snapshots to GitHub Pages.

## Key empirical findings

- **#1 overall in live consumer AI search (32 of 90 first picks, 35.6%; 69 of 90 top three, 76.7%):** ChatGPT picked TWT first 12/30 times (40.0%), Gemini 11/30 (36.7%), and Claude 9/30 (30.0%), ahead of Nakpro (13/90), MuscleBlaze (10/90), RiteBite Max Protein (7/90), and Phab (6/90).
- **Why fast RAG overestimates share, and how GPU reasoning predicted consumer apps:** Without search snippets, Gemma 3 12B picked TWT first on only 3.3% of prompts (jumping to 67.5% once Indian Reddit and Trustified snippets loaded). With reasoning off, Qwen 3 14B picked TWT first 90.6% of the time; turning reasoning on dropped it to 42.3% (and 21.9% on budget/cutting prompts), closely matching real consumer thinking apps (35.6%) once Rs/gram and 342 kcal bar math ran.
- **Fixable front-label gap on gut and lactose queries (`W01` and `W06`):** TWT made the top three in 6 of 6 answers on sensitive-stomach and lactose-intolerance queries yet won 0 of 6 first picks because Isopure prints an explicit "Lactose-Free" claim and MuscleBlaze Biozyme foregrounds clinical digestive enzymes.

## Repository layout

- `web/` and `docs/`: Zero-build static frontend (served from `docs/` on GitHub Pages).
- `data/twt_live_consumer_apps.json`: Raw archive of all 90 consumer answers and cited URLs.
- `data/twt_live_l4_raw.json`: Raw output from the 4,440-prompt Google Colab `NVIDIA L4` run.
- `data/twt_weekly_drift_history.json`: Append-only weekly drift history initialized from the 30 Dec 2026 baseline.
- `colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb`: Main 4,440-prompt multi-model Colab GPU wind-tunnel notebook.
- `colab/TWT_Before_After_AB_Counterfactual.ipynb`: Paired Control-vs-Treatment product-page A/B Colab GPU notebook.
- `scripts/run_weekly_drift.py` & `.github/workflows/weekly_gemini_drift.yml`: Zero-dependency weekly drift runner and GitHub Actions workflow.
