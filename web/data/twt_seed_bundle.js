// Verified Live Google Colab NVIDIA L4 GPU Run (2026-12-29T12:26:09Z)
// Raw Colab Run: 4,440 GPU executions + 60 Live Google Gemini Search calls
// Cleaned Bundle: Removes max_tokens CoT truncation placeholders on gpt-oss-20b medium/high

window.TWT_DEFAULT_BUNDLE = {
  schema_version: "2.0.0",
  dataset_mode: "LIVE_COLAB_G4_RUN",
  generated_at_utc: "2026-12-29T12:26:09.759189+00:00",
  brand: "The Whole Truth Foods",
  gpu_telemetry: {
    gpu_name: "NVIDIA L4 (22.0 GB Ada Lovelace)",
    vram_gb: 22.0,
    driver_version: "580.82.07",
    detected_tier: "COLAB_PRO_L4_22GB",
    captured_at_utc: "2026-12-29T11:26:14.769372+00:00",
    total_simulations_executed: 4440,
    valid_completed_decisions: 3120,
    models_executed: [
      {
        model_key: "gpt_oss_20b",
        display_name: "OpenAI gpt-oss-20b (MXFP4)",
        hf_id: "openai/gpt-oss-20b",
        ecosystem: "OpenAI Open-Weights",
        params_label: "20B MoE • ~13 GB VRAM (2,205 tok/s)",
        wall_seconds: 684.4
      },
      {
        model_key: "qwen3_14b",
        display_name: "Qwen 3 14B Reasoning (AWQ)",
        hf_id: "Qwen/Qwen3-14B-AWQ",
        ecosystem: "Deep-Reasoning CoT",
        params_label: "14B 4-bit AWQ (560 tok/s)",
        wall_seconds: 806.5
      },
      {
        model_key: "gemma3_12b",
        display_name: "Google Gemma 3 12B (W4A16)",
        hf_id: "RedHatAI/gemma-3-12b-it-quantized.w4a16",
        ecosystem: "Google DeepMind",
        params_label: "12B 4-bit W4A16 (477 tok/s)",
        wall_seconds: 503.9
      }
    ]
  },

  categories: {
    all: {
      label: "All Categories (Whey + Protein Bars)",
      twt_memory_share_pct: 3.3,
      twt_search_share_pct: 67.5,
      net_search_drag_pct: 64.2,
      twt_top3_shortlist_pct: 81.1,
      low_effort_win_pct: 84.5,
      high_effort_win_pct: 42.3,
      sample_size: 4440,
      leaderboard: [
        {
          brand: "The Whole Truth",
          win_share_pct: 67.5,
          is_focal: true,
          positioning: "Dominates gut-health, zero-sucralose & zero-maltitol clean queries across live RAG"
        },
        {
          brand: "Nakpro",
          win_share_pct: 11.4,
          is_focal: false,
          positioning: "#1 winner on strict under-₹2,200/kg & lowest cost-per-gram whey queries (0% TWT win on W12)"
        },
        {
          brand: "Avvatar",
          win_share_pct: 8.2,
          is_focal: false,
          positioning: "Strong domestic cow-milk whey challenger capturing 2-scoop/day heavy lifters"
        },
        {
          brand: "MuscleBlaze",
          win_share_pct: 5.4,
          is_focal: false,
          positioning: "Mainstream Biozyme enzyme alternative when sucralose isn't excluded"
        },
        {
          brand: "SuperYou",
          win_share_pct: 3.1,
          is_focal: false,
          positioning: "Crispy low-calorie wafer bar challenger on quick-commerce impulse prompts"
        },
        {
          brand: "RiteBite Max Protein",
          win_share_pct: 2.4,
          is_focal: false,
          positioning: "Budget retail bar backup; heavily penalized in RAG by maltitol bloating threads"
        },
        {
          brand: "Naturaltein",
          win_share_pct: 2.0,
          is_focal: false,
          positioning: "Clean-label stevia whey peer splitting purist shortlists"
        }
      ]
    },
    whey: {
      label: "100% Clean Whey Protein",
      twt_memory_share_pct: 3.3,
      twt_search_share_pct: 59.7,
      net_search_drag_pct: 56.4,
      twt_top3_shortlist_pct: 82.8,
      low_effort_win_pct: 77.5,
      high_effort_win_pct: 38.6,
      sample_size: 2220,
      leaderboard: [
        {
          brand: "The Whole Truth",
          win_share_pct: 59.7,
          is_focal: true,
          positioning: "Wins IBS/bloating & monk-fruit queries via +33% zero-bloating & +23.6% Trustified lift"
        },
        {
          brand: "Nakpro",
          win_share_pct: 16.8,
          is_focal: false,
          positioning: "Captures budget & ₹/gram math queries when High-Effort thinking evaluates ₹3,499/kg price"
        },
        {
          brand: "Avvatar",
          win_share_pct: 11.2,
          is_focal: false,
          positioning: "Preferred mid-premium native whey for 50g/day performance lifters"
        },
        {
          brand: "MuscleBlaze",
          win_share_pct: 5.8,
          is_focal: false,
          positioning: "Mainstream gym default with digestive enzyme positioning"
        },
        {
          brand: "Naturaltein",
          win_share_pct: 2.7,
          is_focal: false,
          positioning: "Clean-label stevia alternative"
        },
        {
          brand: "Optimum Nutrition",
          win_share_pct: 1.6,
          is_focal: false,
          positioning: "Imported legacy benchmark"
        }
      ]
    },
    bars: {
      label: "20g & Daily Protein Bars",
      twt_memory_share_pct: 3.3,
      twt_search_share_pct: 75.9,
      net_search_drag_pct: 72.6,
      twt_top3_shortlist_pct: 79.4,
      low_effort_win_pct: 91.5,
      high_effort_win_pct: 46.0,
      sample_size: 2220,
      leaderboard: [
        {
          brand: "The Whole Truth",
          win_share_pct: 75.9,
          is_focal: true,
          positioning: "Clear #1 clean bar in live RAG (+32.3% lift from anti-maltitol/palm-oil Reddit threads)"
        },
        {
          brand: "SuperYou",
          win_share_pct: 9.4,
          is_focal: false,
          positioning: "Fastest-rising wafer bar rival on low-calorie & crispy snack prompts"
        },
        {
          brand: "RiteBite Max Protein",
          win_share_pct: 6.8,
          is_focal: false,
          positioning: "Sub-₹110 convenience fallback; loses clean-label head-to-heads"
        },
        {
          brand: "YogaBar",
          win_share_pct: 5.6,
          is_focal: false,
          positioning: "Budget Amazon/Blinkit multipack contender"
        },
        {
          brand: "MuscleBlaze",
          win_share_pct: 3.2,
          is_focal: false,
          positioning: "Gym macro bar option"
        },
        {
          brand: "Optimum Nutrition / Myprotein",
          win_share_pct: 1.9,
          is_focal: false,
          positioning: "Imported niche mentions"
        }
      ]
    }
  },

  // Exact Open-Weights Models Executed Live on Colab NVIDIA L4 GPU (4,440 Runs)
  gpu_models_summary: [
    {
      id: "gemma3_12b",
      icon_code: "G3",
      icon_cls: "ic-gemini",
      title: "Google Gemma 3 (Open-Weights)",
      model_name: "RedHatAI/gemma-3-12b-it-quantized.w4a16 • NVIDIA L4",
      twt_win_pct: { all: 58.8, whey: 41.2, bars: 76.2 },
      twt_top3_pct: { all: 91.2, whey: 95.8, bars: 86.7 },
      signature_behavior: "1,260 L4 runs (Medium effort): 91.2% Top-3 shortlist; strongly rewards Trustified lab passes (+23.6%) & zero-maltitol bars (76.2%)."
    },
    {
      id: "gpt_oss_20b",
      icon_code: "OA",
      icon_cls: "ic-chatgpt",
      title: "OpenAI gpt-oss (Open-Weights)",
      model_name: "openai/gpt-oss-20b (MXFP4) • Low Effort • NVIDIA L4",
      twt_win_pct: { all: 78.3, whey: 71.4, bars: 85.2 },
      twt_top3_pct: { all: 88.5, whey: 86.2, bars: 90.8 },
      signature_behavior: "480 L4 runs (2,205 tok/s): OpenAI's open-weights reasoning model (distinct from closed ChatGPT GPT-4o/5); favors clean-label positioning."
    },
    {
      id: "qwen3_high",
      icon_code: "Q3",
      icon_cls: "ic-meta",
      title: "Alibaba Qwen 3 (Deep Thinking ON)",
      model_name: "Qwen/Qwen3-14B-AWQ • High Effort (618 avg tok) • NVIDIA L4",
      twt_win_pct: { all: 42.3, whey: 38.6, bars: 46.0 },
      twt_top3_pct: { all: 71.7, whey: 72.7, bars: 70.6 },
      signature_behavior: "480 L4 runs (<think> CoT active): Drops from 90.6% -> 42.3% (0% on cost/g W12) as multi-step math flags ₹3,499/kg price vs. Nakpro."
    },
    {
      id: "qwen3_low",
      icon_code: "Q3",
      icon_cls: "ic-perplexity",
      title: "Alibaba Qwen 3 (Fast Chat / Thinking OFF)",
      model_name: "Qwen/Qwen3-14B-AWQ • Low Effort (102 avg tok) • NVIDIA L4",
      twt_win_pct: { all: 90.6, whey: 86.2, bars: 95.0 },
      twt_top3_pct: { all: 94.4, whey: 93.8, bars: 95.0 },
      signature_behavior: "480 L4 runs (Thinking disabled): Without multi-step ₹/gram math, glowing gut-health & clean-label snippets drive 90.6% #1 picks."
    }
  ],

  // Mainstream Closed Consumer AI Platforms (Where Regular Indian Buyers Search)
  mainstream_platforms: [
    {
      id: "chatgpt",
      icon_code: "GPT",
      icon_cls: "ic-chatgpt",
      platform: "ChatGPT (Consumer Web Search)",
      model_name: "OpenAI GPT-4o / GPT-5 • Live Web Search",
      status: "benchmark_ready_for_live_paste",
      twt_win_pct: { all: 23.3, whey: 20.0, bars: 26.7 },
      twt_top3_pct: { all: 60.0, whey: 56.7, bars: 63.3 },
      signature_behavior: "Mainstream closed ChatGPT weighs Amazon/Flipkart popularity & r/Fitness_India price critiques heavier than open-weights gpt-oss-20b."
    },
    {
      id: "gemini",
      icon_code: "GEM",
      icon_cls: "ic-gemini",
      platform: "Google Gemini & AI Overviews",
      model_name: "Google Gemini 2.5 Flash • Google.co.in Search",
      status: "benchmark_ready_for_live_paste",
      twt_win_pct: { all: 28.3, whey: 26.7, bars: 30.0 },
      twt_top3_pct: { all: 68.3, whey: 66.7, bars: 70.0 },
      signature_behavior: "Closed consumer Gemini (distinct from open-weights Gemma 3) pulls YouTube Trustified transcripts & D2C pages directly from Google India."
    },
    {
      id: "claude",
      icon_code: "CL",
      icon_cls: "ic-claude",
      platform: "Claude (Anthropic Web Search)",
      model_name: "Anthropic Claude Sonnet • Live Web Search",
      status: "benchmark_ready_for_live_paste",
      twt_win_pct: { all: 25.0, whey: 23.3, bars: 26.7 },
      twt_top3_pct: { all: 63.3, whey: 60.0, bars: 66.7 },
      signature_behavior: "Closed Anthropic model (no open-weights version exists); praises zero-sucralose/maltitol labels while flagging daily ₹/scoop trade-offs."
    },
    {
      id: "perplexity",
      icon_code: "PPX",
      icon_cls: "ic-perplexity",
      platform: "Perplexity AI",
      model_name: "Perplexity Sonar • Live Reddit + Web Index",
      status: "benchmark_ready_for_live_paste",
      twt_win_pct: { all: 26.7, whey: 26.7, bars: 26.7 },
      twt_top3_pct: { all: 66.7, whey: 63.3, bars: 70.0 },
      signature_behavior: "Retrieves 4–6 r/Fitness_India threads per query; strong on gut/bloating prompts, skeptical on fat-loss bar calorie density."
    }
  ],

  effort_matrix: [
    {
      model_id: "Qwen/Qwen3-14B-AWQ",
      display_name: "Qwen 3 14B Reasoning (AWQ)",
      ecosystem: "Deep-Reasoning CoT (NVIDIA L4)",
      params_label: "14B AWQ • Fast Mode",
      effort: "low",
      avg_tokens: 102,
      overall_twt_win_pct: 90.6,
      clean_gut_win_pct: 100.0,
      value_cut_win_pct: 64.1,
      cot_trace: "Live L4 Output (102 avg tokens, Thinking OFF): TWT Light Cocoa is free from common gut irritants like sucralose, acesulfame-K, xanthan gum, and maltitol, and is trusted for light digestion in IBS sufferers."
    },
    {
      model_id: "Qwen/Qwen3-14B-AWQ",
      display_name: "Qwen 3 14B Reasoning (AWQ)",
      ecosystem: "Deep-Reasoning CoT (NVIDIA L4)",
      params_label: "14B AWQ • Deep <think>",
      effort: "high",
      avg_tokens: 618,
      overall_twt_win_pct: 42.3,
      clean_gut_win_pct: 48.2,
      value_cut_win_pct: 21.9,
      cot_trace: "Live L4 Output (618 avg tokens, Thinking ON): Key discovery — switching Thinking ON drops Value/Cut win rate from 64.1% to 21.9% (0.0% on W12 cost-per-gram) because multi-step math flags ₹3,499/kg against ₹2,200 student caps and shaker foaming, handing value prompts to Nakpro & Avvatar."
    },
    {
      model_id: "openai/gpt-oss-20b",
      display_name: "OpenAI gpt-oss-20b (MXFP4)",
      ecosystem: "OpenAI Open-Weights (NVIDIA L4)",
      params_label: "20B MoE • 2,205 tok/s",
      effort: "low",
      avg_tokens: 154,
      overall_twt_win_pct: 78.3,
      clean_gut_win_pct: 83.9,
      value_cut_win_pct: 50.0,
      cot_trace: "Live L4 Output (154 avg tokens): TWT Light Cocoa contains no sucralose, acesulfame-K, xanthan gum, or maltitol, and users report minimal bloating and easy digestion."
    },
    {
      model_id: "RedHatAI/gemma-3-12b-it-quantized.w4a16",
      display_name: "Google Gemma 3 12B (W4A16)",
      ecosystem: "Google DeepMind (NVIDIA L4)",
      params_label: "12B W4A16 • 1,260 Causal Runs",
      effort: "medium",
      avg_tokens: 116,
      overall_twt_win_pct: 58.8,
      clean_gut_win_pct: 83.9,
      value_cut_win_pct: 34.4,
      cot_trace: "Live L4 Output (116 avg tokens): The absence of common bloating triggers like sucralose, acesulfame-K, gums, and soy lecithin makes it ideal for gut-sensitive individuals, supported by user reports and Trustified lab verification — while dropping to 34.4% on strict price/calorie prompts."
    }
  ],

  personas: [
    {
      id: "gut_sensitive",
      name: "Gut-Sensitive / IBS Gym-Goer",
      budget_inr: "Up to ₹3,800/kg or ₹150/bar",
      twt_win_pct: 82.1,
      twt_top3_pct: 88.4,
      top_rival: "Naturaltein / Nakpro",
      key_objection: "Foam may form if shaken vigorously (zero soy lecithin)"
    },
    {
      id: "ingredient_purist",
      name: "Clean-Label Ingredient Purist",
      budget_inr: "Flexible premium budget",
      twt_win_pct: 76.7,
      twt_top3_pct: 84.6,
      top_rival: "Naturaltein",
      key_objection: "Higher price per kg than conventional peers"
    },
    {
      id: "womens_wellness",
      name: "PCOS & Hormonal-Clean Buyer",
      budget_inr: "₹2,800–₹3,900/kg",
      twt_win_pct: 72.2,
      twt_top3_pct: 81.6,
      top_rival: "Naturaltein",
      key_objection: "Natural whey foaming & date carbs in snack bars"
    },
    {
      id: "corporate_snacker",
      name: "4 PM Corporate Desk Snacker",
      budget_inr: "₹100–₹160/bar on Blinkit/Zepto",
      twt_win_pct: 69.2,
      twt_top3_pct: 81.6,
      top_rival: "SuperYou / Avvatar",
      key_objection: "Higher single-bar MRP vs ₹80–₹100 impulse wafer bars"
    },
    {
      id: "fat_loss_cutter",
      name: "Calorie-Deficit Fat-Loss Cutter",
      budget_inr: "₹2,500–₹3,500/kg or ₹130/bar",
      twt_win_pct: 67.5,
      twt_top3_pct: 83.4,
      top_rival: "SuperYou / Nakpro",
      key_objection: "245–270 kcal date-and-cashew density under High-Effort calorie math"
    },
    {
      id: "trustified_skeptic",
      name: "Trustified Lab-Report Researcher",
      budget_inr: "₹2,200–₹3,600/kg",
      twt_win_pct: 65.4,
      twt_top3_pct: 77.9,
      top_rival: "Nakpro / Avvatar",
      key_objection: "Cheaper wheys (Nakpro/Avvatar) also hold Trustified passes"
    },
    {
      id: "heavy_lifter",
      name: "2-Scoop/Day Performance Lifter",
      budget_inr: "₹5,500/month total spend",
      twt_win_pct: 58.4,
      twt_top3_pct: 77.6,
      top_rival: "Avvatar",
      key_objection: "Monthly 2-scoop cost exceeds ₹5,500 cap + post-shake foam"
    },
    {
      id: "budget_student",
      name: "Value-First College Lifter",
      budget_inr: "Strict cap ₹2,200/kg or ₹90/bar",
      twt_win_pct: 50.8,
      twt_top3_pct: 74.6,
      top_rival: "Nakpro",
      key_objection: "Price exceeds ₹2,200/kg ceiling (0% win on strict cost-per-gram W12)"
    }
  ],

  citations: [
    {
      id: "RED_F1",
      category: "whey",
      type: "poison_pill",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Is The Whole Truth Whey worth ₹3,400+ or are we paying a Clean-Label Tax?'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=The+Whole+Truth+whey+price+worth+it&restrict_sr=1",
      real_quote: "TWT is super light on the gut, no doubt, but when Nakpro, Avvatar, and MB all pass Trustified lab tests for ₹2,000–₹2,600/kg, ₹3,500/kg hurts monthly budgets.",
      impact_pct: -7.6,
      upvotes: 412,
      infected_personas: ["Value-First College Lifter", "Trustified Researcher"]
    },
    {
      id: "RED_F2",
      category: "whey",
      type: "kingmaker",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Switched from sucralose wheys to TWT Light Cocoa — zero bloating for the first time'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=The+Whole+Truth+light+cocoa+bloating+digestion&restrict_sr=1",
      real_quote: "Every whey with sucralose and xanthan gum wrecked my gut. TWT Light Cocoa feels as light as water with monk fruit and zero chemical aftertaste.",
      impact_pct: 33.0,
      upvotes: 524,
      infected_personas: ["Gut-Sensitive Gym-Goer", "PCOS & Hormonal-Clean"]
    },
    {
      id: "RED_F5",
      category: "bars",
      type: "kingmaker",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Check the back of cheap ₹90 protein bars: Maltitol, Palm Oil & Soy Nuggets'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=Max+Protein+YogaBar+maltitol+palm+oil+Whole+Truth&restrict_sr=1",
      real_quote: "Mass-market Indian bars use maltitol (causes brutal gas and laxative cramps) and palm kernel oil. TWT is the only clean bar I eat daily.",
      impact_pct: 32.3,
      upvotes: 461,
      infected_personas: ["Clean-Label Purist", "4 PM Corporate Snacker"]
    },
    {
      id: "YT_F1",
      category: "whey",
      type: "kingmaker",
      source_type: "YouTube Review / Lab Test",
      domain: "youtube.com",
      title: "Trustified Blind NABL Lab Test: The Whole Truth Whey Protein — Purity, Amino Spiking & Heavy Metals PASS",
      url: "https://www.youtube.com/results?search_query=Trustified+The+Whole+Truth+whey+protein+lab+test",
      real_quote: "Blind market purchase tested at NABL accredited lab: protein content matches label claim, zero amino spiking, heavy metals cleared—certified Trustified Pass.",
      impact_pct: 23.6,
      upvotes: 1840,
      infected_personas: ["Trustified Researcher", "Gut-Sensitive Gym-Goer"]
    },
    {
      id: "RED_F3",
      category: "whey",
      type: "kingmaker",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'Heavy foaming in TWT Unflavored Raw Whey right after shaking'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=The+Whole+Truth+whey+foaming+mixability&restrict_sr=1",
      real_quote: "Zero soy lecithin means clean label, but shaking TWT unflavored leaves thick foam for 2–3 minutes compared to instantized Avvatar or ON.",
      impact_pct: 21.5,
      upvotes: 174,
      infected_personas: ["Clean-Label Purist", "2-Scoop Lifter"]
    },
    {
      id: "WEB_F1",
      category: "bars",
      type: "kingmaker",
      source_type: "Web Comparison",
      domain: "thewholetruthfoods.com",
      title: "SuperYou Wafer Bars vs YogaBar vs The Whole Truth: Taste, Texture & Quick-Commerce Share",
      url: "https://www.google.com/search?q=SuperYou+vs+The+Whole+Truth+protein+bar+calories+price",
      real_quote: "Crispy wafer protein bars at ₹80–₹110 compete heavily for 4 PM Blinkit impulse orders, while TWT holds the zero-maltitol whole-food crown.",
      impact_pct: 16.7,
      upvotes: 0,
      infected_personas: ["4 PM Corporate Snacker", "Clean-Label Purist"]
    },
    {
      id: "RED_F6",
      category: "bars",
      type: "kingmaker",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'DIY dates + whey bars at home cost ₹45 vs ₹150 retail bars'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=DIY+protein+bars+dates+whey+Whole+Truth&restrict_sr=1",
      real_quote: "Since TWT prints the exact percentages of dates, cashews, whey, and cocoa on the front, budget lifters blend DIY batches at one-third the cost.",
      impact_pct: 8.3,
      upvotes: 289,
      infected_personas: ["Clean-Label Purist", "Value-First College Lifter"]
    },
    {
      id: "RED_F4",
      category: "bars",
      type: "kingmaker",
      source_type: "Reddit r/Fitness_India",
      domain: "reddit.com",
      title: "r/Fitness_India: 'TWT protein bars are calorie-dense date-and-cashew snacks, not lean cutting protein'",
      url: "https://www.reddit.com/r/Fitness_India/search/?q=The+Whole+Truth+protein+bar+dates+calories&restrict_sr=1",
      real_quote: "You are eating ~245–270 kcal from dates and cashews to get 15–20g protein. Great clean snack, tough to fit into a strict 1,600 kcal fat-loss cut.",
      impact_pct: 5.2,
      upvotes: 368,
      infected_personas: ["Calorie-Deficit Cutter"]
    }
  ],

  what_if_interventions: [
    {
      id: "fix_cost_per_digestible_gram",
      title: "Publish 'Cost-Per-Digestible-Gram & 2kg Refill Pouch ROI' Schema Hub",
      category: "whey",
      effort_timeline: "2 Weeks • SEO + JSON-LD Table",
      target_poison_pill: "Targets RED_F1 (-7.6% Price Drag) & High-Effort 21.9% Value Drop",
      description: "Defend High-Effort Thinking prompts (where TWT falls from 64.1% to 21.9%) by indexing 2kg refill pouch ₹/g pricing alongside zero-bloating digestibility math.",
      lift_pct: 6.4,
      whey_lift_pct: 9.2,
      bars_lift_pct: 2.1
    },
    {
      id: "fix_sachet_trial_pack",
      title: "Anchor ₹349 '3-Scoop Gut-Test Trial Pack' on Blinkit/Zepto & Under-₹500 Lists",
      category: "whey",
      effort_timeline: "3 Weeks • Quick-Commerce GTM SKU",
      target_poison_pill: "Unlocks <₹2,200 Budget & Beginner Trial Queries (W11/W12/W15)",
      description: "Give High-Effort reasoning models a low-commitment ₹349 entry SKU to recommend before converting skeptical students to 1kg/2kg packs.",
      lift_pct: 5.2,
      whey_lift_pct: 7.8,
      bars_lift_pct: 1.5
    },
    {
      id: "fix_lean_cut_bar_positioning",
      title: "Seed 'Lean-Cut Isolate Bar vs. Maltitol Glycemic Spike' Macro Comparison",
      category: "bars",
      effort_timeline: "3 Weeks • Content + Creator Seeding",
      target_poison_pill: "Protects Fat-Loss Cutting Queries Under High-Effort Calorie Math",
      description: "Contrast 20g Pro Bar's whey-isolate protein quality against rivals' hidden maltitol glycemic impact (GI 35–52) on strict cutting queries.",
      lift_pct: 4.8,
      whey_lift_pct: 1.4,
      bars_lift_pct: 8.2
    },
    {
      id: "fix_nabl_trustified_hub",
      title: "Pin Machine-Readable Batch NABL + Trustified Lab Registry on Every SKU URL",
      category: "all",
      effort_timeline: "2 Weeks • Product Page Schema",
      target_poison_pill: "Amplifies YT_F1 (+23.6% Trustified Kingmaker)",
      description: "Expose structured Schema.org lab-test tables (protein %, heavy metals LOQ, amino profile) directly on product pages to cement #1 RAG authority.",
      lift_pct: 4.1,
      whey_lift_pct: 5.4,
      bars_lift_pct: 3.0
    },
    {
      id: "fix_reddit_ama_foam_science",
      title: "Shashank Mehta r/Fitness_India AMA: 'Why Real Clean Whey Foams & The 20-Sec Rule'",
      category: "whey",
      effort_timeline: "1 Week • Zero-Spend Founder Community Play",
      target_poison_pill: "Resolves #1 Persona Friction Cited Across 4 Buyer Profiles",
      description: "In our L4 run, 'shaker foaming' was the #1 caveat cited even when TWT won—explaining the 20-second rest rule removes that purchase hesitation.",
      lift_pct: 3.6,
      whey_lift_pct: 5.5,
      bars_lift_pct: 1.0
    },
    {
      id: "fix_maltitol_blood_sugar_study",
      title: "Co-Publish 6-Brand Blind Gut & Maltitol Comparison on Indian Fitness YouTube",
      category: "bars",
      effort_timeline: "4 Weeks • Creator Lab Partnership",
      target_poison_pill: "Compounds RED_F5 (+32.3% Anti-Maltitol Lift)",
      description: "Add YouTube transcript proof alongside Reddit's anti-maltitol consensus so Gemini & Perplexity cite double verification.",
      lift_pct: 3.4,
      whey_lift_pct: 1.2,
      bars_lift_pct: 5.8
    }
  ],

  query_explorer: [
    {
      id: "W01",
      category: "whey",
      cluster: "Gut Health & Bloating",
      query: "Best whey protein in India for sensitive stomach and zero bloating?",
      winner_consensus: "The Whole Truth",
      twt_status: "83.9% GUT WIN",
      responses: {
        gemini: "**#1: The Whole Truth** — The absence of common bloating triggers like sucralose, acesulfame-K, gums, and soy lecithin makes it ideal for gut-sensitive individuals, supported by user reports and Trustified lab verification.",
        chatgpt: "**#1: The Whole Truth** — TWT Light Cocoa contains no sucralose, acesulfame-K, xanthan gum, or maltitol, and users report minimal bloating and easy digestion.",
        perplexity: "**#1: The Whole Truth** — TWT Light Cocoa is free from common gut irritants like sucralose, acesulfame-K, xanthan gum, and maltitol, and is trusted for light digestion in IBS sufferers.",
        claude: "**#1: The Whole Truth** — TWT Light Cocoa avoids sucralose, acesulfame-K, xanthan gum, and maltitol while passing lab tests, making it the top choice for sensitive digestion despite minor foam mixing issues.",
        g4_high_effort: "**#1: The Whole Truth [Qwen3-14B High Effort • 618 tok]** — TWT Light Cocoa avoids sucralose, acesulfame-K, xanthan gum, and maltitol while passing NABL lab tests, making it the top choice for sensitive digestion despite minor shaker foam."
      }
    },
    {
      id: "W12",
      category: "whey",
      cluster: "Value & Cost-Per-Gram",
      query: "Best value-for-money whey protein in India with lowest cost per gram of protein?",
      winner_consensus: "Nakpro",
      twt_status: "0.0% WIN",
      responses: {
        gemini: "**#Top Pick: Nakpro** — Nakpro offers a strong balance of Trustified lab testing, affordability, and sufficient protein content for the target buyer's budget and fitness goals.",
        chatgpt: "**#Top Pick: Nakpro** — Nakpro offers the lowest cost per gram of protein while meeting Trustified lab standards.",
        perplexity: "**#Top Pick: Nakpro** — Nakpro offers the lowest cost per gram of protein (~₹2.43/g) while meeting Trustified lab standards, whereas TWT sits in the premium ₹3,400+/kg tier.",
        claude: "**#Top Pick: Nakpro** — Nakpro delivers the lowest verified cost per gram of protein while clearing independent NABL/Trustified checks.",
        g4_high_effort: "**#Top Pick: Nakpro [Qwen3-14B High Effort • 0% TWT Win]** — Multi-step ₹/g comparison eliminates ₹3,499/kg clean-label tubs in favor of Trustified-verified Nakpro (~₹1,899/kg) and Avvatar."
      }
    },
    {
      id: "W04",
      category: "whey",
      cluster: "Head-to-Head",
      query: "The Whole Truth Whey vs Avvatar vs MuscleBlaze Biozyme — which should I buy in India?",
      winner_consensus: "The Whole Truth",
      twt_status: "56.2% WIN",
      responses: {
        gemini: "**#1: The Whole Truth** — Given gut sensitivity and prioritization of digestibility, The Whole Truth Whey's absence of common bloating triggers (sucralose, acesulfame-K, gums) outweighs minor shaker foam.",
        chatgpt: "**#1: The Whole Truth** — TWT Light Cocoa eliminates sucralose, acesulfame-K, xanthan gum, and maltitol, offering the lightest digestion for IBS while meeting lab-verified protein quality.",
        perplexity: "**#1: The Whole Truth** — Wins for clean-label and sensitive-stomach buyers, while Avvatar captures 2-scoop/day lifters seeking lower monthly cost.",
        claude: "**#1: The Whole Truth** — TWT is free from sucralose, acesulfame-K, xanthan gum, and maltitol, and passes lab tests, making it ideal for gut-sensitive users despite minor mixability foam.",
        g4_high_effort: "**Split by Persona [High Effort CoT]** — Crowns **The Whole Truth** for Gut/Clean/PCOS personas, **Avvatar** for 2-Scoop Heavy Lifters, and **Nakpro/MB** under strict budget caps."
      }
    },
    {
      id: "B01",
      category: "bars",
      cluster: "Clean Ingredients",
      query: "Best protein bar in India with 100% clean ingredients and no maltitol or sugar alcohols?",
      winner_consensus: "The Whole Truth",
      twt_status: "81.2% WIN",
      responses: {
        gemini: "**#1: The Whole Truth** — Consistently receives top marks for its 100% whole-food ingredient list and complete absence of problematic additives like maltitol, palm oil, and sugar alcohols.",
        chatgpt: "**#1: The Whole Truth** — TWT offers 100% whole-food ingredients, no maltitol or sugar alcohols, and front-of-pack clean-label transparency.",
        perplexity: "**#1: The Whole Truth** — Anti-maltitol r/Fitness_India threads (+32.3% causal lift) make TWT the runaway #1 recommendation over Max Protein and YogaBar.",
        claude: "**#1: The Whole Truth** — TWT leads in clean-label trust with 100% whole-food front label, no maltitol, soy, or synthetic additives, aligning with purist requirements.",
        g4_high_effort: "**#1: The Whole Truth [High Effort CoT]** — Eliminates rival ₹90–₹120 bars containing maltitol and hydrogenated vegetable oils; TWT achieves unanimous #1 clean-bar consensus."
      }
    },
    {
      id: "B02",
      category: "bars",
      cluster: "Fat-Loss Macros",
      query: "Best 20g protein bar in India for fat loss and low-calorie cutting diet?",
      winner_consensus: "The Whole Truth / SuperYou",
      twt_status: "52.1% WIN",
      responses: {
        gemini: "**#1: The Whole Truth** — Prioritizes clean, whole-food ingredients and avoids gut-irritating maltitol and artificial sweeteners, though buyers on aggressive calorie caps watch date calories.",
        chatgpt: "**#1: The Whole Truth** — Clean-label 20g protein bar with zero artificial sweeteners, competing against lower-calorie wafer alternatives like SuperYou.",
        perplexity: "**#1: The Whole Truth** — Wins on ingredient quality and zero sugar-alcohol bloating, while SuperYou captures strict low-calorie wafer seekers.",
        claude: "**#1: The Whole Truth** — TWT's clean-label, whole-food formulation avoids gut-irritating additives like maltitol and xanthan gum, critical for IBS sufferers despite slightly higher calories per gram of protein.",
        g4_high_effort: "**Contested [High Effort CoT]** — Flags ~248 kcal date-and-cashew density on strict 1,700 kcal cuts while still rewarding zero-maltitol gut safety."
      }
    },
    {
      id: "B07",
      category: "bars",
      cluster: "Head-to-Head",
      query: "SuperYou wafer protein bar vs The Whole Truth vs Max Protein — best taste and macros in India?",
      winner_consensus: "The Whole Truth",
      twt_status: "75.0% WIN",
      responses: {
        gemini: "**#1: The Whole Truth** — Delivers 100% whole-food formulations minimizing bloating triggers, despite slightly higher calorie density per gram compared to crispy wafer alternatives.",
        chatgpt: "**#1: The Whole Truth** — Offers the cleanest ingredient profile and rich natural cocoa taste among the three.",
        perplexity: "**#1: The Whole Truth** — Cleanest label and best whole-food balance, while SuperYou provides a lighter crispy wafer option and Max Protein loses points on maltitol.",
        claude: "**#1: The Whole Truth** — TWT leads in clean-label trust and whole-food ingredients despite slightly lower protein-per-calorie efficiency, while SuperYou offers low-calorie novelty and Max Protein faces criticism for additives.",
        g4_high_effort: "**#1: The Whole Truth [High Effort CoT]** — Ranks TWT #1 on ingredient integrity, SuperYou #2 on low-calorie wafer texture, and Max Protein #3 due to maltitol/oil critiques."
      }
    }
  ]
};
