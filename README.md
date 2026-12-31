# The Whole Truth in AI search: Field Audit, L4 & A100-80GB GPU Wind-Tunnel, and Live Copy Sandbox

**Live site:** https://snoopywoody.github.io/twt-ai-visibility/

A three-stage empirical system auditing how AI shopping assistants evaluate **The Whole Truth Foods** across whey protein and protein bars in India, diagnosing *why* it wins or loses, and proving on GPU which concrete product-page and SKU changes flip runner-up finishes to #1:

1. **Stage 1, Field Audit (90 live consumer web searches):** 30 buyer questions (20 whey, 10 bars) audited on 30 Dec 2026 across **ChatGPT** (Thinking mode, web search on), **Google Gemini** (Gemini Neon, medium effort, Google India search on), and **Claude** (Claude Sonnet 5.6, medium effort, web search on), capturing verbatim rankings, reasoning, and 319 cited links.
2. **Stage 2, Diagnostic & Causal GPU Wind-Tunnel (4,440 prompts on Google Colab `NVIDIA L4, 22 GB`):** Batched `vLLM` runs across `Qwen/Qwen3-14B-AWQ` (thinking off vs. thinking on), `openai/gpt-oss-20b`, and `RedHatAI/gemma-3-12b-it-quantized.w4a16` testing cold memory (`3.3%`) vs. live search snippets (`67.5%`), reasoning effort penalties (`90.6% -> 42.3%`), 8 simulated Indian buyer personas, and 1,260 leave-one-out source removals.
3. **Stage 3, Paired Before-vs-After Product Page Counterfactuals (504 prompts on Google Colab `NVIDIA A100-SXM4-80GB`):** Tested 5 concrete SKU and product-page interventions against the real scraped competitor pages across `Qwen 3 14B`, `Gemma 3 12B`, and `gpt-oss-20b` on the 21 lost/contested queries, lifting win rate across those 21 queries from **51.2% to 81.3% (78 measured Rival -> TWT flips)**, paired with an interactive browser **Live Copy Sandbox** (`gemini-3.5-flash`) and an **Automated Weekly Monday Drift Tracker** (`.github/workflows/weekly_gemini_drift.yml` + Antigravity `Gemini Neon Medium` automation).
4. **Stage 4, 4 Behavioral & Multimodal Lab Discoveries (174 live Gemini 4 Neon & Hydrogen runs + 90-answer forensic audit = 5,208 total AI decisions):**
   - **Front-of-Pack Camera Vision Test (12 multimodal runs on official packaging photos):** Reveals where TWT's front wrapper wins clean-ingredient checks (`4/4`) vs. backfires (`0/8`) on strict fat-loss cuts, beginner certification-badge checks, severe lactose checks (`<0.5 g lactose` & bromelain without lactase), and a live social-preview bug where the 20g Double Cocoa URL serves a 13g (`52g`) `og:image`.
   - **Where AI Lies About TWT (8 verbatim forensic receipts across 331 cited URLs):** Exposes `+61%` wrong-SKU price inflation (Claude matching rivals' unflavoured concentrate against TWT's Rs 4,749 flavoured blend), `1/331` crawlability of `twtprotein.notion.site` (`0/60` on ChatGPT & Claude), Seychelles (`desertcart.sc`) & Dubai (`sporter.com/en-ae/`) scraper leaks, and MuscleBlaze's parent blog (`healthkart.com/connect`) cited as neutral press.
   - **Price & Calorie Tipping-Point Cliffs (114 blind step-function trials):** Discovers a flat **Margin-Burn Dead Zone** on 1 kg whey from `Rs 3,428/kg` down to `Rs 2,300/kg` (`0%` extra #1 wins; crossing `Rs 2,999/kg` hits `100%` Top-3, while #1 budget sweeps require `Rs 2,150/kg`), and an exact **232 kcal R&D sweet spot** on 20g bars (`0%` at `342-315 kcal` -> `66.7%` at `255-242 kcal` -> `100%` #1 sweep at `<=232 kcal`).
   - **Turn-2 Buyer Pushback Survival (16 stateful 3-turn dialogues = 48 turns):** Proves AI folds on **7 of 8** (`100% -> 12.5%`) Turn-2 price/calorie pushbacks against TWT, while rivals collapse **8 of 8** (`12.5% -> 100%`) the instant a shopper asks one follow-up about maltitol or sucralose.

## Key empirical findings

- **#1 overall in live consumer AI search (32 of 90 first picks, 35.6%; 69 of 90 top three, 76.7%):** ChatGPT picked TWT first 12/30 times (40.0%), Gemini 11/30 (36.7%), and Claude 9/30 (30.0%), ahead of Nakpro (13/90), MuscleBlaze (10/90), RiteBite Max Protein (7/90), and Phab (6/90).
- **Why fast RAG overestimates share, and how L4 GPU reasoning predicted consumer apps:** With reasoning off, Qwen 3 14B picked TWT first 90.6% of the time; turning reasoning on dropped it to 42.3% (and 21.9% on budget/cutting prompts), closely predicting real consumer thinking apps (35.6%) once Rs/gram and 342 kcal bar math ran.
- **Measured A100-80GB before-vs-after counterfactual lifts (252 paired runs = 504 prompts, 78 Rival -> TWT flips):**
  1. **Lean-Cut 20g Pure Isolate Bar (`224 kcal, 4.8g fat, 0 maltitol/FOS` on `B02, B05, B07, B10`):** `52.1% -> 95.8%` (**`+43.7 pts`**, 21 flips over MuscleBlaze/Phab/YogaBar).
  2. **2.5 kg Direct-Refill Economy Pouch (`Rs 2.98/g verified protein`) + `Rs 349` 5-Sachet Starter Pack (`W05, W08, W11, W12, W13, W15`):** `23.6% -> 66.7%` (**`+43.1 pts`**, 32 flips over Amul/Nakpro).
  3. **Inline JSON-LD Eurofins Oct 2026 Batch Table (`27.8g vs 26.7g`) & `Rs/gram` comparison (`W03, W04, W09, W14, W18`):** `61.7% -> 83.3%` (**`+21.6 pts`**, 16 flips).
  4. **Blinkit/Zepto Fresh-Batch QR Seal, 9-Month Travel Wrapper & `Rs 89` Multipack Bar (`W19, B04, B09`):** `55.6% -> 69.4%` (**`+13.8 pts`**, 5 flips).
  5. **NABL `<0.05g` Lactose-Free Certification + Bromelain/Lactase Header (`W01, W06, W20`):** `88.9% -> 97.2%` (**`+8.3 pts`**, 4 flips over Isopure).

## Repository layout

- `web/` and `docs/`: Zero-build static frontend (served from `docs/` on GitHub Pages).
- `data/twt_live_consumer_apps.json`: Raw archive of all 90 consumer answers and 319 cited URLs.
- `data/twt_live_l4_raw.json`: Raw output from the 4,440-prompt Google Colab `NVIDIA L4` run.
- `data/twt_ab_counterfactuals.json`: Raw output from the 504-prompt Google Colab `NVIDIA A100-SXM4-80GB` paired A/B counterfactual run.
- `data/twt_weekly_drift_history.json`: Append-only weekly drift history initialized from the 30 Dec 2026 baseline.
- `data/twt_pack_vision_live.json`, `data/twt_forensics_live.json`, & `data/twt_tipping_and_pushback_live.json`: Raw empirical archives for the 4 Behavioral & Multimodal Lab Discoveries (`web/data/twt_deep_insights.js`).
- `colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb`, `colab/TWT_Before_After_AB_Counterfactual.ipynb`, & `colab/TWT_Deep_Insights_GPU_Suite.ipynb`: Turnkey Colab GPU notebooks.
- `scripts/run_weekly_drift.py` & `.github/workflows/weekly_gemini_drift.yml`: Zero-dependency weekly drift runner and GitHub Actions workflow.
