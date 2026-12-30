# The Whole Truth and AI search

Live report: https://snoopywoody.github.io/twt-ai-visibility/

I asked ChatGPT, Gemini and Claude 30 questions that Indian buyers ask about whey protein and protein bars (20 on whey, 10 on bars), with web search turned on in all three apps. Each question was asked once per app on 30 December 2026, for 90 answers in total.

To see why the answers come out the way they do, I also ran 4,440 controlled prompts on open models using an NVIDIA L4 (22 GB) GPU on Google Colab, varying which sources were in the prompt and whether reasoning was turned on.

## Main takeaways

1. **The Whole Truth came first more often than any other brand (32 of 90 answers, 35.6%), and made the top three in 69 of 90 (76.7%).**
   - ChatGPT (Thinking mode, web search on): 12 of 30 first picks (40.0%), 25 of 30 in the top three.
   - Gemini (Gemini Neon, medium effort, web search on): 11 of 30 first picks (36.7%), 21 of 30 in the top three.
   - Claude (Claude Sonnet 5.6, medium effort, web search on): 9 of 30 first picks (30.0%), 23 of 30 in the top three.
   - Next most frequent first picks across all 90 answers: Nakpro (13), MuscleBlaze (10), RiteBite Max Protein (7) and Phab (6).

2. **It wins on clean ingredients and loses on price per gram and calories.**
   - On the four bar questions about maltitol, palm oil, stomach cramps and healthiest ingredients (B01, B03, B06, B08), TWT was picked first in 12 of 12 answers. On cocoa taste, PCOS and parents over 50 (W07, W17, W20), it won 9 of 9.
   - On the six whey questions about strict budgets, cost per gram or beginners (W05, W08, W11, W12, W13, W15), it won 0 of 18. On fat-loss, under-Rs 100, wafer macros and low-sugar bars (B02, B04, B07, B10), it won 0 of 12.
   - The Colab L4 run showed the same mechanism: with reasoning off, Qwen 3 14B picked TWT first 90.6% of the time; with reasoning on, it dropped to 42.3% once it calculated cost per gram and calories.

3. **A simple label gap showed up on sensitive-stomach and lactose questions (W01 and W06).**
   - TWT made the top three in all 6 answers across W01 and W06, yet won 0 of 6 first picks because Isopure prints an explicit "lactose-free" claim on the front label and MuscleBlaze Biozyme leads with digestive enzymes.

## Files in this repo

- `web/` and `docs/`: Static HTML, CSS and JS for the report (served from `docs/` on GitHub Pages, no build step).
- `data/twt_live_consumer_apps.json`: All 90 answers, rankings and cited URLs from ChatGPT, Gemini and Claude.
- `data/twt_live_l4_raw.json`: Raw output from the 4,440-prompt Google Colab NVIDIA L4 run.
- `scripts/build_live_bundle.py`: Builds `web/data/twt_seed_bundle.js` directly from the raw data files.
- `colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb`: The 2-cell Colab notebook used for the GPU experiments.
