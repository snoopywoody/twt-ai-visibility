# The Whole Truth in AI search: Field Audit, 4-Ecosystem L4 & A100-80GB GPU Wind-Tunnel, and Behavioral Lab

**Live site:** https://snoopywoody.github.io/twt-ai-visibility/

A four-stage empirical system (`6,036` total AI shopping decisions) auditing how AI shopping assistants evaluate **The Whole Truth Foods** across whey protein and protein bars in India, diagnosing *why* it wins or loses across closed consumer platforms and **all 4 major open-weights GPU ecosystems**, and proving before launch which product-page and SKU changes flip runner-up finishes to #1:

1. **Stage 1, Field Audit (90 live consumer web searches):** 30 buyer questions (20 whey, 10 bars) audited on 30 Dec 2026 across **ChatGPT** (Thinking mode, web search on), **Google Gemini** (Gemini Neon, medium effort, Google India search on), and **Claude** (Claude Sonnet 5.6, medium effort, web search on), capturing verbatim rankings, reasoning, and 331 cited links.
2. **Stage 2, 4-Ecosystem Diagnostic & Causal GPU Wind-Tunnel (4,773 `NVIDIA L4 22GB` runs + 495 `NVIDIA A100-SXM4-80GB` Meta Llama 4 Scout 109B runs):** Batched `vLLM` runs across **all 4 open-weights ecosystems** (**Meta `Llama 4 Scout 17B-16E 109B W4A16`**, **OpenAI `gpt-oss-20b MXFP4`**, **Alibaba `Qwen 3 14B AWQ` Thinking OFF & ON**, and **Google `Gemma 3 12B W4A16`**) testing cold parametric memory (`3.3%` on Gemma 3 & Qwen OFF, `10.0%` on Llama 4 Scout 109B, `23.3%` on `gpt-oss-20b`) vs. live search lift (`46.7%` to `90.6%`), reasoning effort penalties (`90.6% -> 42.3%`), 8 simulated Indian buyer personas, and 1,260 leave-one-out source removals.
3. **Stage 3, Paired Before-vs-After Product Page Counterfactuals (672 prompts on Google Colab `NVIDIA A100-SXM4-80GB`):** Tested 5 concrete SKU and product-page interventions against real scraped competitor pages across `Qwen 3 14B`, `Gemma 3 12B`, `gpt-oss-20b`, and `Meta Llama 4 Scout 109B` on the 21 lost/contested queries, lifting 3-model benchmark win rate from **52.0% to 81.0% (+78 flips, plus +14 additional flips on Meta Llama 4 Scout 109B = 92 total GPU flips)**, paired with an interactive browser **Live Copy Sandbox** (`gemini-3.5-flash`) and an **Automated Weekly Monday Drift Tracker**.
4. **Stage 4, 4 Behavioral & Multimodal Lab Discoveries (Closed Gemini 4 + All 4 Open-Weights GPU Families):**
   - **Front-of-Pack Camera Vision Test (12 multimodal runs on official packaging photos):** Reveals where TWT's front wrapper wins clean-ingredient checks (`4/4`) vs. backfires (`0/8`) on strict fat-loss cuts, beginner certification-badge checks, severe lactose checks (`<0.5 g lactose` & bromelain without lactase), and a live social-preview bug where the 20g Double Cocoa URL serves a 13g (`52g`) `og:image`.
   - **Where AI Lies About TWT (8 verbatim forensic receipts across 331 cited URLs):** Exposes `+61%` wrong-SKU price inflation (Claude matching rivals' unflavoured concentrate against TWT's Rs 4,749 flavoured blend), `1/331` crawlability of `twtprotein.notion.site` (`0/60` on ChatGPT & Claude), Seychelles (`desertcart.sc`) & Dubai (`sporter.com/en-ae/`) scraper leaks, and MuscleBlaze's parent blog (`healthkart.com/connect`) cited as neutral press.
   - **6-Model Price & Calorie Tipping-Point Cliffs (342 blind step-function trials across Gemini 4 + Llama 4 109B + gpt-oss-20b + Gemma 3 + Qwen 3):** Both closed and open-weights models confirm a flat **Margin-Burn Dead Zone** on 1 kg whey from `Rs 3,428/kg` down to `Rs 2,480/kg`, and a **100.0% (`16 of 16`) 6-model convergence** at `232 kcal` on 20g protein bars.
   - **5-Model Turn-2 Buyer Pushback Survival (40 stateful 3-turn dialogues = 120 turns):** Across Gemini 4, Gemma 3, `gpt-oss-20b`, and Qwen 3, AI drops TWT from `100.0% (18/18)` on Turn 1 to `31.6% (6/19)` on Turn-2 price/calorie pushbacks, while rivals collapse `95.0% (19/20)` (`10.5% -> 95.0%`) the instant a shopper asks one follow-up about maltitol or sucralose.

## Key empirical findings

- **#1 overall in live consumer AI search (32 of 90 first picks, 35.6%; 69 of 90 top three, 76.7%):** ChatGPT picked TWT first 12/30 times (40.0%), Gemini 11/30 (36.7%), and Claude 9/30 (30.0%), ahead of Nakpro (13/90), MuscleBlaze (10/90), RiteBite Max Protein (7/90), and Phab (6/90).
- **4-Ecosystem Open-Weights GPU Ranking Behavior:** `Qwen 3 14B` Thinking OFF (`90.6%`), `OpenAI gpt-oss-20b` (`78.3%`), `Google Gemma 3 12B` (`58.8%`), `Meta Llama 4 Scout 109B` (`46.7%` overall: `80.0%` bars vs. `30.0%` whey), and `Qwen 3 14B` Thinking ON (`42.3%`). Higher reasoning depth penalizes `Rs/gram` whey cost and `342 kcal` bar density, closely predicting real consumer thinking apps (`35.6%`).
- **Measured A100-80GB before-vs-after counterfactual lifts (672 total paired prompts across all 4 open-weights families, 92 total Rival -> TWT flips):**
  1. **Lean-Cut 20g Pure Isolate Bar (`224 kcal, 4.8g fat, 0 maltitol/FOS` on `B02, B05, B07, B10`):** `52.1% -> 95.8%` (**`+43.7 pts`**, 21 flips + 3 Llama 4 109B flips).
  2. **2.5 kg Direct-Refill Economy Pouch (`Rs 2.98/g verified protein`) + `Rs 349` 5-Sachet Starter Pack (`W05, W08, W11, W12, W13, W15`):** `23.6% -> 66.7%` (**`+43.1 pts`**, 32 flips).
  3. **Inline JSON-LD Eurofins Oct 2026 Batch Table (`27.8g vs 26.7g`) & `Rs/gram` comparison (`W03, W04, W09, W14, W18`):** `61.7% -> 83.3%` (**`+21.6 pts`**, 16 flips + 5 Llama 4 109B flips).
  4. **Blinkit/Zepto Fresh-Batch QR Seal, 9-Month Travel Wrapper & `Rs 89` Multipack Bar (`W19, B04, B09`):** `55.6% -> 69.4%` (**`+13.8 pts`**, 5 flips).
  5. **NABL `<0.05g` Lactose-Free Certification + Bromelain/Lactase Header (`W01, W06, W20`):** `88.9% -> 97.2%` (**`+8.3 pts`**, 4 flips + 6 Llama 4 109B flips [`0% -> 50%`]).

## Repository layout

- `web/` and `docs/`: Zero-build static frontend (served from `docs/` on GitHub Pages).
- `data/twt_live_consumer_apps.json`: Raw archive of all 90 consumer answers and 331 cited URLs.
- `data/twt_live_l4_raw.json`: Raw output from the 4,440-prompt Google Colab `NVIDIA L4` run.
- `data/twt_ab_counterfactuals.json`: Raw output from the 504-prompt Google Colab `NVIDIA A100-SXM4-80GB` paired A/B counterfactual run.
- `data/twt_llama_a100_raw.json` & `data/twt_open_models_completion_raw.json`: Raw archives from `Meta Llama 4 Scout (109B W4A16)` on `NVIDIA A100-SXM4-80GB` (495 prompts) and the 3-family `NVIDIA L4` completion pass (cold memory, tipping curves, and 3-turn pushback dialogues).
- `data/twt_pack_vision_live.json`, `data/twt_forensics_live.json`, & `data/twt_tipping_and_pushback_live.json`: Raw empirical archives for the 4 Behavioral & Multimodal Lab Discoveries (`web/data/twt_deep_insights.js`).
- `data/twt_weekly_drift_history.json`: Append-only weekly drift history initialized from the 30 Dec 2026 baseline.
- `colab/`: 5 AST-verified Colab GPU notebooks (`TWT_GEO_G4_WindTunnel_OptionA.ipynb`, `TWT_Before_After_AB_Counterfactual.ipynb`, `TWT_Meta_Llama_Benchmark.ipynb`, `TWT_Open_Models_Completion.ipynb`, `TWT_Deep_Insights_GPU_Suite.ipynb`).
- `scripts/run_weekly_drift.py` & `.github/workflows/weekly_gemini_drift.yml`: Zero-dependency weekly drift runner and GitHub Actions workflow.
