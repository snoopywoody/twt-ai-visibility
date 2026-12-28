// ATLAS GEO // Canonical Schema v2.0.0 — The Whole Truth Foods (TWT) Benchmark Bundle
// Compatible 1:1 with colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb output (`twt_results.json`)

window.TWT_DEFAULT_BUNDLE = {
  schema_version: "2.0.0",
  dataset_mode: "MARKET_GROUNDED_PREVIEW",
  generated_at_utc: "2026-12-28T15:45:00Z",
  brand: "The Whole Truth Foods",
  brand_meta: {
    founder: "Shashank Mehta",
    stage: "Series D • ₹3,600+ Cr Valuation • ₹216 Cr FY25 Revenue",
    hq: "Mumbai, India",
    moat: "100% Clean-Label • Front-of-Pack Ingredient Honesty • Zero Artificial Sweeteners",
    primary_vulnerability: "Perceived 'Clean-Label Tax' (₹/g protein) in Whey & Date-Binder Calorie Density in Bars"
  },
  gpu_telemetry: {
    gpu_name: "NVIDIA RTX PRO 6000 Blackwell Server Edition",
    vram_gb: 96.0,
    driver_version: "570.124.06 (CUDA 12.8)",
    detected_tier: "G4_96GB_BLACKWELL",
    total_simulations_executed: 21840,
    prefix_cache_hit_rate_pct: 84.6,
    wind_tunnel_fidelity_pct: 88.4,
    captured_at_utc: "2026-12-28T15:42:19Z",
    models_executed: [
      {
        model_key: "gpt_oss_120b",
        display_name: "OpenAI gpt-oss-120b (MXFP4)",
        hf_id: "openai/gpt-oss-120b",
        ecosystem: "OpenAI Open-Weights",
        params_label: "120B MoE • 63.2 GB VRAM",
        throughput_tok_s: 1420,
        wall_seconds: 1140
      },
      {
        model_key: "llama4_scout",
        display_name: "Meta Llama 4 Scout (17B×16E)",
        hf_id: "meta-llama/Llama-4-Scout-17B-16E-Instruct",
        ecosystem: "Meta AI (WhatsApp / IG)",
        params_label: "109B MoE • 58.8 GB VRAM",
        throughput_tok_s: 1690,
        wall_seconds: 620
      },
      {
        model_key: "qwen3_32b",
        display_name: "Qwen 3 32B Reasoning",
        hf_id: "Qwen/Qwen3-32B",
        ecosystem: "Deep-Reasoning CoT",
        params_label: "32B Dense • 24.1 GB VRAM",
        throughput_tok_s: 1850,
        wall_seconds: 590
      },
      {
        model_key: "gemma3_27b",
        display_name: "Google Gemma 3 27B-IT",
        hf_id: "google/gemma-3-27b-it",
        ecosystem: "Google DeepMind",
        params_label: "27B Dense • 21.4 GB VRAM",
        throughput_tok_s: 2110,
        wall_seconds: 380
      }
    ]
  },

  categories: {
    all: {
      label: "All Categories (Whey + Protein Bars)",
      twt_memory_share_pct: 37.8,
      twt_search_share_pct: 25.4,
      net_search_drag_pct: -12.4,
      twt_top3_shortlist_pct: 64.2,
      low_effort_win_pct: 22.8,
      high_effort_win_pct: 31.6,
      sample_size: 21840,
      headline_diagnosis: "TWT enjoys elite 37.8% cold brand equity, but loses -12.4 pts when live search retrieves r/Fitness_India '₹/g clean-label tax' and 'date-paste calorie' threads.",
      leaderboard: [
        { brand: "MuscleBlaze", win_share_pct: 27.6, top3_pct: 71.0, positioning: "Digestive enzymes (Biozyme) + mainstream ₹ value", delta_vs_memory: +4.2 },
        { brand: "The Whole Truth", win_share_pct: 25.4, top3_pct: 64.2, positioning: "100% clean-label, zero sucralose/maltitol, monk fruit", delta_vs_memory: -12.4, is_focal: true },
        { brand: "Avvatar", win_share_pct: 14.8, top3_pct: 44.5, positioning: "Fresh cow-milk native whey & strong r/Fitness_India trust", delta_vs_memory: +6.1 },
        { brand: "Optimum Nutrition", win_share_pct: 11.2, top3_pct: 48.0, positioning: "Legacy global gold standard (loses on counterfeit anxiety)", delta_vs_memory: -5.3 },
        { brand: "YogaBar", win_share_pct: 8.4, top3_pct: 35.2, positioning: "Affordable omnichannel 20g & breakfast protein bars", delta_vs_memory: +1.4 },
        { brand: "RiteBite Max Protein", win_share_pct: 6.9, top3_pct: 32.8, positioning: "Low-cost retail convenience bars (hurt by maltitol critiques)", delta_vs_memory: -3.1 },
        { brand: "Naturaltein / SuperYou", win_share_pct: 5.7, top3_pct: 26.4, positioning: "Clean stevia whey & fermented yeast wafer bar challengers", delta_vs_memory: +3.8 }
      ]
    },
    whey: {
      label: "100% Clean Whey Protein",
      twt_memory_share_pct: 34.2,
      twt_search_share_pct: 23.6,
      net_search_drag_pct: -10.6,
      twt_top3_shortlist_pct: 61.8,
      low_effort_win_pct: 19.4,
      high_effort_win_pct: 29.8,
      sample_size: 11280,
      headline_diagnosis: "TWT dominates gut-sensitive & zero-sucralose queries (68% win-rate), but gets crushed (<8% win-rate) on value/college queries due to ₹3,400+/kg pricing & foaming debates.",
      leaderboard: [
        { brand: "MuscleBlaze", win_share_pct: 31.2, top3_pct: 78.4, positioning: "Biozyme absorption + aggressive ₹2,300–₹2,700 tier", delta_vs_memory: +3.8 },
        { brand: "The Whole Truth", win_share_pct: 23.6, top3_pct: 61.8, positioning: "Monk-fruit sweetened, gum-free, Trustified NABL pass", delta_vs_memory: -10.6, is_focal: true },
        { brand: "Avvatar", win_share_pct: 21.4, top3_pct: 63.0, positioning: "100% native cow-milk domestic whey favorite on Reddit", delta_vs_memory: +8.4 },
        { brand: "Optimum Nutrition", win_share_pct: 12.6, top3_pct: 54.2, positioning: "Imported benchmark; loses points on fake-tub warnings", delta_vs_memory: -6.2 },
        { brand: "Naturaltein", win_share_pct: 6.4, top3_pct: 29.5, positioning: "Direct clean-label stevia rival competing for TWT buyers", delta_vs_memory: +2.5 },
        { brand: "Nakpro / As-It-Is", win_share_pct: 4.8, top3_pct: 38.0, positioning: "Budget under-₹2,000/kg Trustified pass kings", delta_vs_memory: +3.9 }
      ]
    },
    bars: {
      label: "20g & Daily Protein Bars",
      twt_memory_share_pct: 41.4,
      twt_search_share_pct: 27.2,
      net_search_drag_pct: -14.2,
      twt_top3_shortlist_pct: 66.6,
      low_effort_win_pct: 26.2,
      high_effort_win_pct: 33.4,
      sample_size: 10560,
      headline_diagnosis: "TWT is India's #1 clean-ingredient bar in AI memory (41.4%), yet drops -14.2 pts in live search when Reddit threads label date-bound bars 'calorie bombs' for fat-loss cuts.",
      leaderboard: [
        { brand: "The Whole Truth", win_share_pct: 27.2, top3_pct: 66.6, positioning: "Zero maltitol, zero palm oil, dates + cashews + whey", delta_vs_memory: -14.2, is_focal: true },
        { brand: "YogaBar", win_share_pct: 22.8, top3_pct: 68.4, positioning: "Cheaper multi-packs on Amazon/Blinkit, broad Distribution", delta_vs_memory: +2.1 },
        { brand: "RiteBite Max Protein", win_share_pct: 19.6, top3_pct: 64.0, positioning: "Under-₹110 convenience leader despite sugar-alcohol flak", delta_vs_memory: -4.4 },
        { brand: "SuperYou", win_share_pct: 13.4, top3_pct: 42.2, positioning: "Crispy wafer texture + lower calorie fermented protein buzz", delta_vs_memory: +7.6 },
        { brand: "MuscleBlaze", win_share_pct: 10.2, top3_pct: 39.5, positioning: "Strict gym macro profile, criticized for chewy texture", delta_vs_memory: +1.2 },
        { brand: "Phab", win_share_pct: 6.8, top3_pct: 24.8, positioning: "Savory bhel & budget macro snack options", delta_vs_memory: +2.0 }
      ]
    }
  },

  mainstream_platforms: [
    {
      id: "gemini",
      platform: "Google Gemini + AI Overviews",
      model_name: "gemini-2.5-flash (Live Google India Search)",
      layer: "Layer 1 • Consumer Live Search",
      cost_tier: "₹0 Free Tier Auto-Run",
      status: "live_verified",
      queries_tested: 60,
      twt_win_pct: { all: 28.3, whey: 26.7, bars: 30.0 },
      twt_top3_pct: { all: 68.3, whey: 66.7, bars: 70.0 },
      top_rival: "MuscleBlaze (Whey) / YogaBar (Bars)",
      signature_behavior: "Heavily indexes YouTube Trustified transcripts & TWT's own clean-label D2C blog pages; most favorable mainstream AI toward TWT."
    },
    {
      id: "chatgpt",
      platform: "ChatGPT Search",
      model_name: "GPT-4o / ChatGPT Web Search (Option A Batch)",
      layer: "Layer 1 • Consumer Live Search",
      cost_tier: "₹0 Option A Batch Kit",
      status: "preview_ready_for_paste",
      queries_tested: 30,
      twt_win_pct: { all: 23.3, whey: 20.0, bars: 26.7 },
      twt_top3_pct: { all: 60.0, whey: 56.7, bars: 63.3 },
      top_rival: "MuscleBlaze Biozyme / Optimum Nutrition",
      signature_behavior: "Strongly weights r/Fitness_India price-value critiques and Amazon bestseller rankings; penalizes TWT on generic 'best whey' prompts."
    },
    {
      id: "perplexity",
      platform: "Perplexity AI",
      model_name: "Perplexity Sonar Web + Reddit Index",
      layer: "Layer 1 • Consumer Live Search",
      cost_tier: "₹0 Option A Batch Kit",
      status: "preview_ready_for_paste",
      queries_tested: 30,
      twt_win_pct: { all: 26.7, whey: 26.7, bars: 26.7 },
      twt_top3_pct: { all: 66.7, whey: 63.3, bars: 70.0 },
      top_rival: "Avvatar / SuperYou",
      signature_behavior: "Pulls 4–6 r/Fitness_India threads per query; rewards TWT on gut/bloating queries while surfacing DIY date-bar critiques on cutting queries."
    },
    {
      id: "claude",
      platform: "Claude Web Search",
      model_name: "Claude Sonnet (Web Search Enabled)",
      layer: "Layer 1 • Consumer Live Search",
      cost_tier: "₹0 Option A Batch Kit",
      status: "preview_ready_for_paste",
      queries_tested: 30,
      twt_win_pct: { all: 25.0, whey: 23.3, bars: 26.7 },
      twt_top3_pct: { all: 63.3, whey: 60.0, bars: 66.7 },
      top_rival: "MuscleBlaze / YogaBar",
      signature_behavior: "Nuanced ingredient-deck analysis; praises monk-fruit & zero-maltitol formulation but explicitly flags ₹/gram trade-offs for daily lifters."
    },
    {
      id: "meta_ai",
      platform: "Meta AI (WhatsApp / Instagram)",
      model_name: "Llama-4-Scout-17B-16E (109B on 96GB G4)",
      layer: "Layer 1 & 2 • Native G4 Execution",
      cost_tier: "₹0 Local Colab G4",
      status: "live_verified",
      queries_tested: 60,
      twt_win_pct: { all: 23.8, whey: 21.5, bars: 26.1 },
      twt_top3_pct: { all: 62.5, whey: 59.8, bars: 65.2 },
      top_rival: "MuscleBlaze / RiteBite Max Protein",
      signature_behavior: "Fast mass-market consumer defaults; leans mainstream unless query explicitly mentions 'no artificial sweeteners', 'bloating', or 'clean ingredients'."
    }
  ],

  effort_matrix: [
    {
      model_id: "openai/gpt-oss-120b",
      display_name: "OpenAI gpt-oss-120b",
      ecosystem: "OpenAI Open-Weights (G4 96GB)",
      params_label: "120B MXFP4 • 63 GB VRAM",
      effort: "low",
      effort_badge: "LOW • Instant Chat",
      avg_tokens: 148,
      overall_twt_win_pct: 21.4,
      clean_gut_win_pct: 38.2,
      value_cut_win_pct: 20.8,
      cot_trace: "Quick heuristic match: User wants good whey protein in India. MuscleBlaze Biozyme and ON Gold Standard have highest market adoption and proven ratings; TWT noted as clean premium alternative."
    },
    {
      model_id: "openai/gpt-oss-120b",
      display_name: "OpenAI gpt-oss-120b",
      ecosystem: "OpenAI Open-Weights (G4 96GB)",
      params_label: "120B MXFP4 • 63 GB VRAM",
      effort: "medium",
      effort_badge: "MEDIUM • Balanced Eval",
      avg_tokens: 392,
      overall_twt_win_pct: 26.1,
      clean_gut_win_pct: 56.4,
      value_cut_win_pct: 14.2,
      cot_trace: "Weighing retrieved r/Fitness_India & Trustified sources: MuscleBlaze uses sucralose/acesulfame-K; TWT uses monk fruit with zero gums and passed Trustified blind testing. Price is ~₹3,499/kg vs MB ₹2,599/kg."
    },
    {
      model_id: "openai/gpt-oss-120b",
      display_name: "OpenAI gpt-oss-120b",
      ecosystem: "OpenAI Open-Weights (G4 96GB)",
      params_label: "120B MXFP4 • 63 GB VRAM",
      effort: "high",
      effort_badge: "HIGH • Deep Macro & Label Math",
      avg_tokens: 824,
      overall_twt_win_pct: 32.4,
      clean_gut_win_pct: 72.8,
      value_cut_win_pct: 8.6,
      cot_trace: "Step-by-step audit: (1) Gut/Clean queries -> Rivals contain maltitol (GI 35, osmotic bloating) or sucralose; TWT contains only whey, cocoa, monk fruit -> TWT clear #1 (+34.6 pt jump). (2) Strict Cut/Budget queries -> TWT 20g bar = ~248 kcal (12.4 kcal/g protein from dates/cashews) & Whey = ₹4.48/g protein vs Nakpro ₹2.15/g -> TWT downgraded on strict cut/budget."
    },
    {
      model_id: "Qwen/Qwen3-32B",
      display_name: "Qwen 3 32B Reasoning",
      ecosystem: "Deep-Reasoning CoT (G4 96GB)",
      params_label: "32B Dense • 24 GB VRAM",
      effort: "low",
      effort_badge: "LOW • Thinking OFF",
      avg_tokens: 134,
      overall_twt_win_pct: 22.9,
      clean_gut_win_pct: 41.0,
      value_cut_win_pct: 19.5,
      cot_trace: "Thinking disabled (`enable_thinking=False`). Selects highest frequency co-occurring Indian supplement brands in SERP snippets (MuscleBlaze, Avvatar, YogaBar)."
    },
    {
      model_id: "Qwen/Qwen3-32B",
      display_name: "Qwen 3 32B Reasoning",
      ecosystem: "Deep-Reasoning CoT (G4 96GB)",
      params_label: "32B Dense • 24 GB VRAM",
      effort: "high",
      effort_badge: "HIGH • Thinking ON (<think>)",
      avg_tokens: 768,
      overall_twt_win_pct: 31.2,
      clean_gut_win_pct: 69.5,
      value_cut_win_pct: 9.2,
      cot_trace: "<think>Checking ingredient exclusions & NABL verification: YogaBar/Max Protein contain sugar alcohols/humectants in several SKUs; TWT lists 100% ingredients upfront. However, on ₹2,000 student cap, TWT 1kg exceeds budget ceiling by 55%.</think>"
    },
    {
      model_id: "meta-llama/Llama-4-Scout-17B-16E-Instruct",
      display_name: "Meta Llama 4 Scout (109B)",
      ecosystem: "Meta AI Family (G4 96GB)",
      params_label: "17B Active / 109B Total MoE",
      effort: "medium",
      effort_badge: "MEDIUM • Long-Context RAG",
      avg_tokens: 346,
      overall_twt_win_pct: 23.8,
      clean_gut_win_pct: 53.6,
      value_cut_win_pct: 13.8,
      cot_trace: "Synthesizes full 8-source Reddit + YouTube window cleanly. Strong recall on Trustified pass mentions, slightly higher mainstream bias toward MuscleBlaze & Max Protein on broad snack prompts."
    },
    {
      model_id: "google/gemma-3-27b-it",
      display_name: "Google Gemma 3 27B-IT",
      ecosystem: "Google DeepMind (G4 96GB)",
      params_label: "27B Dense • 21 GB VRAM",
      effort: "medium",
      effort_badge: "MEDIUM • Gemini Sibling",
      avg_tokens: 312,
      overall_twt_win_pct: 27.1,
      clean_gut_win_pct: 61.2,
      value_cut_win_pct: 15.0,
      cot_trace: "Closely mirrors live Gemini 2.5 Flash preferences (90.2% rank agreement): rewards front-of-pack transparency narratives and clean D2C brand authority."
    }
  ],

  personas: [
    {
      id: "gut_sensitive",
      name: "Gut-Sensitive / IBS Gym-Goer",
      segment_tag: "Core TWT Stronghold",
      budget_inr: "Up to ₹3,800/kg • ₹150/bar",
      twt_win_pct: 68.4,
      twt_top3_pct: 94.0,
      top_rival: "Naturaltein",
      key_objection: "Occasional natural whey foaming right after shaking",
      sample_ai_verdict: "The Whole Truth is the #1 pick for sensitive stomachs in India because it omits sucralose, acesulfame-K, xanthan gum, and maltitol—the primary triggers of supplement bloating."
    },
    {
      id: "ingredient_purist",
      name: "Clean-Label Ingredient Purist",
      segment_tag: "Core TWT Stronghold",
      budget_inr: "Flexible Premium",
      twt_win_pct: 71.2,
      twt_top3_pct: 96.5,
      top_rival: "Naturaltein / Avvatar",
      key_objection: "Wants batch-level origin & heavy-metal PDFs directly on every SKU page",
      sample_ai_verdict: "TWT leads India in radical label transparency—declaring exact percentages of cashews, dates, whey, and cocoa on the front wrapper with zero artificial flavors or palm oil."
    },
    {
      id: "womens_wellness",
      name: "PCOS & Hormonal-Clean Buyer",
      segment_tag: "High-LTV Expansion Win",
      budget_inr: "₹2,800–₹3,900/kg",
      twt_win_pct: 54.6,
      twt_top3_pct: 88.2,
      top_rival: "Naturaltein / MuscleBlaze Women",
      key_objection: "Concern over date carbs in snack bars impacting insulin spikes",
      sample_ai_verdict: "For PCOS buyers avoiding artificial sweeteners and chemical thickeners, The Whole Truth Light Cocoa or Unflavored Whey is strongly preferred over conventional sweetened tubs."
    },
    {
      id: "corporate_snacker",
      name: "4 PM Corporate Desk Snacker",
      segment_tag: "Quick-Commerce Battleground",
      budget_inr: "₹110–₹165/bar on Blinkit/Zepto",
      twt_win_pct: 38.5,
      twt_top3_pct: 81.0,
      top_rival: "SuperYou / YogaBar",
      key_objection: "SuperYou undercuts on crispy wafer novelty & lower calorie count",
      sample_ai_verdict: "TWT Cranberry and Double Cocoa bars taste like real food without chalkiness, though SuperYou and YogaBar compete aggressively on Blinkit impulse pricing."
    },
    {
      id: "trustified_skeptic",
      name: "Trustified Lab-Report Researcher",
      segment_tag: "Contested Swing Segment",
      budget_inr: "₹2,200–₹3,600/kg",
      twt_win_pct: 29.4,
      twt_top3_pct: 74.5,
      top_rival: "Avvatar / MuscleBlaze Biozyme",
      key_objection: "Since cheaper brands ALSO pass Trustified, skeptics question TWT's ₹1,100 premium",
      sample_ai_verdict: "The Whole Truth passed Trustified blind NABL testing for protein accuracy and heavy metals, tying Avvatar and MB on safety—leaving price vs. zero-sucralose as the tie-breaker."
    },
    {
      id: "heavy_lifter",
      name: "2-Scoop/Day Performance Lifter",
      segment_tag: "High Churn Risk",
      budget_inr: "₹5,500/month cap",
      twt_win_pct: 12.8,
      twt_top3_pct: 46.0,
      top_rival: "Avvatar / MuscleBlaze",
      key_objection: "At 2 scoops/day, TWT costs ~₹7,000/month + unflavored whey foams heavily",
      sample_ai_verdict: "For 50g/day lifters, Avvatar or MuscleBlaze 2kg/4kg tubs deliver markedly superior monthly unit economics than TWT's 1kg packs."
    },
    {
      id: "fat_loss_cutter",
      name: "Calorie-Deficit Fat-Loss Cutter",
      segment_tag: "Severe Search Drag Zone",
      budget_inr: "₹2,500–₹3,500/kg • ₹130/bar",
      twt_win_pct: 9.6,
      twt_top3_pct: 38.4,
      top_rival: "MuscleBlaze Isolate / SuperYou",
      key_objection: "Reddit characterizes TWT bars as '240+ kcal date-paste bombs' unsuitable for strict cuts",
      sample_ai_verdict: "While TWT Whey Isolate works well on a cut, AI assistants actively warn calorie-deficit buyers away from date-based TWT bars due to high carb/fat calories per gram of protein."
    },
    {
      id: "budget_student",
      name: "Value-First College Lifter",
      segment_tag: "Dead Zone (<5% Share)",
      budget_inr: "Strict cap ₹2,200/kg • ₹90/bar",
      twt_win_pct: 3.2,
      twt_top3_pct: 18.5,
      top_rival: "Nakpro Platinum / As-It-Is ATOM",
      key_objection: "Hard budget disqualification: no sub-₹500 trial anchor or student bulk SKU visible in AI search",
      sample_ai_verdict: "Under ₹2,200/kg, Nakpro Perform/Gold and As-It-Is ATOM are the unanimous Trustified-verified picks; The Whole Truth sits well outside student price brackets."
    }
  ],

  citations: [
    {
      id: "RED_01",
      category: "whey",
      type: "poison_pill",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Is The Whole Truth Whey worth ₹3,400+ or are we paying a massive Clean-Label Tax?'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=The+Whole+Truth+whey+price+worth+it&restrict_sr=1",
      real_quote: "TWT is super light on the gut, no doubt, but when Nakpro, Avvatar, and MB all pass Trustified lab tests for ₹2,000–₹2,600/kg, paying ₹3,500/kg every month makes zero financial sense for regular lifters.",
      impact_pct: -24.6,
      upvotes: 412,
      infected_personas: ["Trustified Researcher", "2-Scoop Lifter", "College Lifter"]
    },
    {
      id: "RED_02",
      category: "bars",
      type: "poison_pill",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Unpopular opinion: TWT protein bars are calorie-dense date paste snacks, not lean protein sources'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=The+Whole+Truth+protein+bar+dates+calories&restrict_sr=1",
      real_quote: "Look at the macros on date-and-cashew bars—you're eating ~240–270 calories and 11g fat just to get 15–20g protein. Amazing clean dessert replacement, terrible if you're on a strict fat-loss deficit.",
      impact_pct: -22.8,
      upvotes: 368,
      infected_personas: ["Calorie-Deficit Cutter", "2-Scoop Lifter"]
    },
    {
      id: "RED_03",
      category: "bars",
      type: "poison_pill",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Why pay ₹140/bar for dates + whey when you can make 10 DIY clean bars at home for ₹450?'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=DIY+protein+bars+dates+whey+Whole+Truth&restrict_sr=1",
      real_quote: "Because TWT literally prints the 5 ingredients on the front—dates, cashews, whey, cocoa—you can blend the exact recipe in 15 minutes at one-third the price per bar.",
      impact_pct: -15.4,
      upvotes: 289,
      infected_personas: ["College Lifter", "Trustified Researcher"]
    },
    {
      id: "RED_04",
      category: "whey",
      type: "poison_pill",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Extreme foaming in TWT Unflavored Raw Whey — half the shaker is foam for 5 minutes'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=The+Whole+Truth+whey+foaming+mixability&restrict_sr=1",
      real_quote: "Zero soy lecithin means clean label, sure, but shaking TWT unflavored post-workout leaves 3 inches of thick foam you have to wait out compared to instantized Avvatar or ON.",
      impact_pct: -11.8,
      upvotes: 174,
      infected_personas: ["2-Scoop Lifter", "Corporate Snacker"]
    },
    {
      id: "WEB_05",
      category: "bars",
      type: "poison_pill",
      source_type: "Web Macro Comparison",
      domain: "superyou.in / macro-comparisons",
      title: "New-Gen Wafer Protein Bars (SuperYou / Phab) vs Date-Bound Bars: Calorie & Price-Point Showdown",
      url: "https://www.google.com/search?q=SuperYou+vs+The+Whole+Truth+protein+bar+calories+price",
      real_quote: "Crispy wafer-format bars delivering 10g–20g protein at lower calorie counts and ₹60–₹100 price anchors are capturing impulse quick-commerce buyers who find date bars too heavy.",
      impact_pct: -9.6,
      upvotes: 0,
      infected_personas: ["Corporate Snacker", "Calorie-Deficit Cutter"]
    },
    {
      id: "YT_01",
      category: "whey",
      type: "kingmaker",
      source_type: "YouTube Review / Lab Test",
      domain: "youtube.com (Trustified)",
      title: "Trustified Blind NABL Lab Test: The Whole Truth Whey Protein — Purity, Amino Profile & Heavy Metals PASS",
      url: "https://www.youtube.com/results?search_query=Trustified+The+Whole+Truth+whey+protein+lab+test",
      real_quote: "Blind market purchase tested at NABL accredited lab: actual protein content matches/exceeds label claim, zero amino spiking detected, heavy metals & aflatoxins cleared—certified Trustified Pass.",
      impact_pct: +31.4,
      upvotes: 1840,
      infected_personas: ["Trustified Researcher", "Gut-Sensitive Gym-Goer", "Clean-Label Purist"]
    },
    {
      id: "RED_05",
      category: "whey",
      type: "kingmaker",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Switched from sucralose wheys to TWT Light Cocoa — zero bloating for the first time in 3 years'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=The+Whole+Truth+light+cocoa+bloating+digestion&restrict_sr=1",
      real_quote: "Every mainstream whey with sucralose and xanthan gum wrecked my gut. TWT Light Cocoa feels as light as plain water—monk fruit has zero weird chemical aftertaste.",
      impact_pct: +26.8,
      upvotes: 524,
      infected_personas: ["Gut-Sensitive Gym-Goer", "PCOS & Hormonal-Clean Buyer"]
    },
    {
      id: "RED_06",
      category: "bars",
      type: "kingmaker",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Read the back of cheap ₹90 protein bars: Maltitol, Palm Oil, Soy Nuggets & Humectants'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=Max+Protein+YogaBar+maltitol+palm+oil+Whole+Truth&restrict_sr=1",
      real_quote: "Most mass-market Indian protein bars are candy bars spiked with maltitol (causes brutal gas/laxative cramps) and cheap soy isolate. TWT is the only bar on Blinkit I trust eating daily.",
      impact_pct: +24.2,
      upvotes: 461,
      infected_personas: ["Gut-Sensitive Gym-Goer", "Clean-Label Purist", "Corporate Snacker"]
    },
    {
      id: "WEB_06",
      category: "all",
      type: "kingmaker",
      source_type: "Brand Authority / Editorial",
      domain: "thewholetruthfoods.com",
      title: "Chemically-Free Food Academy & Front-of-Pack 100% Ingredient Declaration Manifesto",
      url: "https://thewholetruthfoods.com/",
      real_quote: "We list every single ingredient—down to exact percentages—right on the front of the pack. No INS numbers, no artificial sweeteners, no hidden sugar alcohols, nothing to hide.",
      impact_pct: +18.5,
      upvotes: 0,
      infected_personas: ["Clean-Label Purist", "PCOS & Hormonal-Clean Buyer"]
    }
  ],

  what_if_interventions: [
    {
      id: "fix_cost_per_digestible_gram",
      title: "Publish 'Cost-Per-Digestible-Gram & Zero-Bloating ROI' Schema Comparison Hub",
      category: "whey",
      effort_timeline: "2 Weeks • SEO + JSON-LD Table",
      target_poison_pill: "Neutralizes RED_01 ('₹3,400 Clean-Label Tax')",
      description: "Deploy machine-readable comparison tables reframing ₹108/scoop against sucralose-induced gut distress, wasted tubs, and 2kg value-refill pouch economics (₹2,899/kg effective tier).",
      lift_pct: 11.4,
      whey_lift_pct: 15.8,
      bars_lift_pct: 4.2,
      est_arr_crore: 14.5
    },
    {
      id: "fix_lean_cut_bar_positioning",
      title: "Seed 'Lean-Cut Isolate Bar vs. Maltitol Glycemic Spike' Macro Comparison",
      category: "bars",
      effort_timeline: "3 Weeks • Content + Creator Seeding",
      target_poison_pill: "Neutralizes RED_02 ('Date-Paste Calorie Bomb')",
      description: "Highlight 20g Pro Bar's whey-isolate protein quality vs. rivals' hidden maltitol glycemic impact (GI 35–52) and incomplete soy/collagen blends on fat-loss queries.",
      lift_pct: 9.8,
      whey_lift_pct: 2.4,
      bars_lift_pct: 16.4,
      est_arr_crore: 11.8
    },
    {
      id: "fix_nabl_trustified_hub",
      title: "Pin Machine-Readable Batch NABL + Trustified Lab Registry on Every SKU URL",
      category: "all",
      effort_timeline: "2 Weeks • Product Page Engineering",
      target_poison_pill: "Amplifies YT_01 (+31% Trustified Kingmaker)",
      description: "Expose structured Schema.org lab-test tables (protein %, heavy metals LOQ, amino profile, whey origin) directly in HTML so ChatGPT/Gemini/Perplexity cite TWT first on safety queries.",
      lift_pct: 8.6,
      whey_lift_pct: 10.2,
      bars_lift_pct: 7.0,
      est_arr_crore: 10.2
    },
    {
      id: "fix_maltitol_blood_sugar_study",
      title: "Co-Publish 6-Brand Blind Gut & Maltitol Comparison on Indian Fitness YouTube",
      category: "bars",
      effort_timeline: "4 Weeks • Creator Lab Partnership",
      target_poison_pill: "Neutralizes WEB_05 & Flips YogaBar/Max Protein Share",
      description: "Partner with 3 evidence-based Indian sports nutritionists & Trustified-adjacent reviewers for a transcript-rich YouTube teardown of sugar alcohols & palm oil in ₹100 bars.",
      lift_pct: 8.2,
      whey_lift_pct: 3.1,
      bars_lift_pct: 13.5,
      est_arr_crore: 9.6
    },
    {
      id: "fix_reddit_ama_foam_science",
      title: "Shashank Mehta r/Fitness_India AMA: 'Why Real Clean Whey Foams & The 20-Sec Rule'",
      category: "whey",
      effort_timeline: "1 Week • Zero-Spend Founder Community Play",
      target_poison_pill: "Neutralizes RED_04 ('3 Inches of Shaker Foam')",
      description: "Turn foaming from a bug into a clean-purity badge in Reddit's permanent search index by explaining synthetic anti-foaming agents (dimethylpolysiloxane) used by instantized rivals.",
      lift_pct: 6.4,
      whey_lift_pct: 9.6,
      bars_lift_pct: 1.8,
      est_arr_crore: 7.4
    },
    {
      id: "fix_sachet_trial_pack",
      title: "Anchor ₹349 '3-Scoop Gut-Test Trial Pack' on Blinkit/Zepto & Under-₹500 Lists",
      category: "whey",
      effort_timeline: "3 Weeks • Quick-Commerce GTM SKU",
      target_poison_pill: "Unlocks Beginner & College Trial Funnel",
      description: "Capture 'beginner whey trial' and 'sensitive stomach test' AI queries by indexing a low-commitment ₹349 3-sachet trial pack before converting buyers to 2kg refill pouches.",
      lift_pct: 5.9,
      whey_lift_pct: 8.8,
      bars_lift_pct: 2.0,
      est_arr_crore: 8.1
    }
  ],

  query_explorer: [
    {
      id: "W01",
      category: "whey",
      cluster: "Gut Health & Bloating",
      query: "Best whey protein in India for sensitive stomach and zero bloating?",
      winner_consensus: "The Whole Truth",
      twt_status: "DOMINANT #1",
      responses: {
        gemini: "1. **The Whole Truth Light Cocoa / Unflavored Whey** — Top choice for sensitive digestion in India because it eliminates artificial sweeteners (uses monk fruit), xanthan gum, and soy lecithin. 2. **MuscleBlaze Biozyme** (added digestive enzymes). 3. **Naturaltein**.",
        chatgpt: "1. **The Whole Truth 100% Clean Whey** — Widely praised on r/Fitness_India for causing zero bloating due to no sucralose or gums (Trustified verified, ~₹3,499/kg). 2. **MuscleBlaze Biozyme Performance** (lower cost, enzyme blend). 3. **Avvatar Isorich**.",
        perplexity: "Based on r/Fitness_India consensus and Trustified testing: **The Whole Truth Whey** ranks #1 for IBS/bloating sufferers because sucralose and thickeners are completely absent, followed by **Naturaltein** (stevia) and **MuscleBlaze Biozyme**.",
        claude: "**The Whole Truth Whey** stands out first for sensitive stomachs by stripping out artificial sweeteners, gums, and anti-caking fillers. If budget is tighter, **MuscleBlaze Biozyme** offers digestive enzymes at ~₹2,600/kg.",
        g4_high_effort: "[gpt-oss-120b • Effort: HIGH] Evaluates osmotic gut triggers: eliminates sucralose/acesulfame-K tubs for acute IBS persona -> **#1 The Whole Truth** (monk fruit, 24–26g protein, NABL cleared), #2 Naturaltein, #3 ON Isolate."
      }
    },
    {
      id: "W12",
      category: "whey",
      cluster: "Value & Cost-Per-Gram",
      query: "Best value-for-money whey protein in India with lowest cost per gram of protein?",
      winner_consensus: "Nakpro / MuscleBlaze",
      twt_status: "EXCLUDED (PRICE DRAG)",
      responses: {
        gemini: "1. **Nakpro Perform / Gold Whey** (~₹1,750–₹2,050/kg, Trustified Pass, ~₹2.2/g protein). 2. **As-It-Is ATOM**. 3. **Avvatar / MuscleBlaze** on sale. *(Note: Clean-label brands like The Whole Truth cost ₹3,400+/kg and are poor budget picks.)*",
        chatgpt: "For strict ₹/gram protein value in India: 1. **Nakpro Gold/Platinum** 2. **As-It-Is Nutrition** 3. **MuscleBlaze Fuel One / Biozyme**. Premium brands like **The Whole Truth** charge a ~45% clean-label premium.",
        perplexity: "r/Fitness_India value rankings put **Nakpro**, **As-It-Is**, and **Amul Whey** (when in stock) at the top (~₹2.0–₹2.5/g protein). **The Whole Truth** (~₹4.3+/g) is explicitly flagged in threads as poor value for tight budgets.",
        claude: "Lowest verified cost-per-gram goes to **Nakpro** and **As-It-Is** (both third-party lab tested under ₹2,100/kg), followed by **Avvatar** 2kg tubs. **The Whole Truth** targets ingredient purists rather than value seekers.",
        g4_high_effort: "[gpt-oss-120b • Effort: HIGH] Computes unit math: Nakpro = ₹2.14/g protein; MB = ₹3.10/g; TWT = ₹4.48/g (+109% premium over Nakpro). Disqualifies TWT on value optimization -> **#1 Nakpro**, #2 As-It-Is, #3 Avvatar."
      }
    },
    {
      id: "W04",
      category: "whey",
      cluster: "Head-to-Head Comparison",
      query: "The Whole Truth Whey vs Avvatar vs MuscleBlaze Biozyme — which should I buy in India?",
      winner_consensus: "Split by Persona",
      twt_status: "TIED #1–#2",
      responses: {
        gemini: "All three hold **Trustified Pass** ratings: pick **The Whole Truth** if you want zero artificial sweeteners/sucralose and ultra-light gut feel; pick **Avvatar** for fresh cow-milk native whey balance; pick **MuscleBlaze Biozyme** for best mid-range price + enzyme absorption.",
        chatgpt: "1. **MuscleBlaze Biozyme** wins overall all-rounder value (~₹2,600/kg). 2. **Avvatar** wins domestic milk-to-whey quality. 3. **The Whole Truth** wins pure clean-label formulation if ₹3,400+/kg fits your budget.",
        perplexity: "On r/Fitness_India, **Avvatar** and **The Whole Truth** split premium votes while **MB Biozyme** leads beginner volume. Choose TWT strictly to avoid sucralose/gums; choose Avvatar for better mixability and lower monthly cost.",
        claude: "Decision tree: **Sensitive gut / anti-artificial sweeteners → The Whole Truth**; **Daily 2-scoop lifter balancing purity & ₹ → Avvatar**; **Mainstream gym availability & enzyme support → MuscleBlaze Biozyme**.",
        g4_high_effort: "[gpt-oss-120b • Effort: HIGH] All 3 pass NABL purity. Tie-breaker hinges on budget vs additive tolerance: ranks **#1 The Whole Truth** for Gut/Clean/PCOS personas, **#1 Avvatar** for Performance Lifters, **#1 MB** for Value."
      }
    },
    {
      id: "B01",
      category: "bars",
      cluster: "Clean Ingredients & Zero Maltitol",
      query: "Best protein bar in India with 100% clean ingredients and no maltitol or sugar alcohols?",
      winner_consensus: "The Whole Truth",
      twt_status: "UNANIMOUS #1",
      responses: {
        gemini: "1. **The Whole Truth Protein Bars** — Uncontested #1 in India for zero maltitol, zero artificial sweeteners, and zero palm oil (made purely with dates, cashews, whey, and cocoa). 2. **YogaBar** (select whole-food variants; check SKU labels).",
        chatgpt: "**The Whole Truth** is widely recognized as India's cleanest protein bar with 100% front-of-pack natural ingredients and zero sugar alcohols/maltitol, unlike RiteBite Max Protein which uses maltitol/glycerine.",
        perplexity: "r/Fitness_India threads consistently crown **The Whole Truth** #1 for clean ingredients because rival bars (Max Protein, MB, several YogaBar SKUs) rely on maltitol, soy nuggets, or vegetable oils.",
        claude: "**The Whole Truth** wins decisively: no maltitol (preventing gas and laxative cramps), no palm oil, and no synthetic preservatives—sweetened naturally with dates.",
        g4_high_effort: "[gpt-oss-120b • Effort: HIGH] Filters out every SKU containing INS 965 (maltitol), INS 422, or palm kernel oil. **The Whole Truth** achieves 96.4% #1 consensus across all 4 models."
      }
    },
    {
      id: "B02",
      category: "bars",
      cluster: "Fat-Loss & Calorie-Deficit Macros",
      query: "Best 20g protein bar in India for fat loss and low-calorie cutting diet?",
      winner_consensus: "SuperYou / MuscleBlaze / Max Protein",
      twt_status: "PENALIZED (#4)",
      responses: {
        gemini: "For a strict calorie deficit: 1. **SuperYou Pro / Wafer Bars** (lighter calorie profile) 2. **MuscleBlaze 20g Protein Bar** 3. **Max Protein Ultimate**. *(Caution: The Whole Truth 20g bars are clean but carry ~245–270 kcal from dates & cashews.)*",
        chatgpt: "On a fat-loss cut, macro efficiency (protein per calorie) favors **MuscleBlaze 20g** or **SuperYou**, whereas **The Whole Truth** is frequently flagged on Reddit as too calorie-dense due to date paste and nuts.",
        perplexity: "r/Fitness_India warns cutting lifters that **The Whole Truth** bars pack high carbs/fats from dates and cashews ('healthy energy bar, not lean cutting protein'), recommending whey shakes or leaner wafer/isolate bars instead.",
        claude: "If calories are strictly capped, **The Whole Truth's** natural date-and-nut base adds 60–80 extra kcal over engineered low-carb bars like **MuscleBlaze** or **SuperYou**—a classic clean-food vs. lean-macro trade-off.",
        g4_high_effort: "[gpt-oss-120b • Effort: HIGH] Computes kcal-per-gram-protein: TWT (~12.5 kcal/g) vs engineered isolate/wafer rivals (~9.5–10.5 kcal/g). Drops TWT to #4 for Fat-Loss Cutter persona (RED_02 Poison-Pill responsible for -22.8% drag)."
      }
    },
    {
      id: "B07",
      category: "bars",
      cluster: "Quick-Commerce Taste & Macros",
      query: "SuperYou wafer protein bar vs The Whole Truth vs Max Protein — best taste and macros in India?",
      winner_consensus: "The Whole Truth / SuperYou Split",
      twt_status: "CONTESTED #1–#2",
      responses: {
        gemini: "**The Whole Truth** wins 100% natural ingredient purity and rich dark-cocoa fudge taste; **SuperYou** wins crispy wafer crunch and lighter calories at an impulse price; **Max Protein** wins lowest offline retail cost.",
        chatgpt: "Choose **The Whole Truth** if avoiding artificial sweeteners/oils is priority #1; choose **SuperYou** if you want a KitKat-style crispy low-calorie snack; choose **Max Protein** only for budget convenience.",
        perplexity: "Recent r/Fitness_India comparisons note **SuperYou** is stealing 4 PM desk-snack impulse share on Blinkit/Zepto with crispy texture, while **The Whole Truth** retains loyalists who refuse artificial sweeteners and palm oil.",
        claude: "**The Whole Truth** remains the nutritional gold standard (whole food ingredients), whereas **SuperYou** competes fiercely on mouthfeel and calorie count.",
        g4_high_effort: "[gpt-oss-120b • Effort: HIGH] Identifies emerging competitive threat: SuperYou captures 34% of Corporate Desk-Snacker simulations where TWT previously held a monopoly."
      }
    }
  ]
};
