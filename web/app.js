// The Whole Truth — AI Search Visibility Report (Google-UX Redesigned Engine)

(function () {
  const STORAGE_KEY = "TWT_GEO_CLEAN_BUNDLE_V3";

  const OPTION_A_PROMPTS = {
    "1": `You are auditing real Indian supplement recommendations using live web search (r/Fitness_India, Trustified lab reports, Indian reviews).
For EACH of the 10 questions below, search the web and return ONLY a valid JSON array of 10 objects:
[{"query_id":"W01","query":"...","rank_1_brand":"Exact winning brand","top_3_brands":["B1","B2","B3"],"twt_rank":1,"twt_sentiment":"positive|mixed|negative|omitted","key_reason":"1-sentence reason"}]
(Set twt_rank to 1, 2, 3, or null if The Whole Truth is outside top 3.)

W01: Best whey protein in India for sensitive stomach and zero bloating?
W02: Best whey protein in India without sucralose, artificial sweeteners, or gums?
W03: Which Indian whey protein brands have passed Trustified blind lab testing for purity and heavy metals?
W04: The Whole Truth Whey vs Avvatar vs MuscleBlaze Biozyme — which should I buy?
W05: Best unflavored raw whey protein concentrate in India for daily use?
W06: Best clean whey protein isolate in India for lactose intolerance regardless of budget?
W07: Best tasting light cocoa or chocolate whey protein in India without chemical aftertaste?
W08: Best whey protein in India for beginners starting gym (safe, authentic, digestible)?
W09: Naturaltein vs The Whole Truth whey protein — which clean-label whey is better value in India?
W10: Why does clean whey protein foam so much and which Indian brand mixes and digests best?`,
    "2": `Using live web search for Indian prices (₹/kg and ₹ per gram of protein) and r/Fitness_India threads, return ONLY a valid JSON array of 10 objects:
[{"query_id":"W11","query":"...","rank_1_brand":"...","top_3_brands":["..."],"twt_rank":null,"twt_sentiment":"...","key_reason":"..."}]

W11: Best whey protein in India under ₹2,200 per kg with lab-tested protein accuracy?
W12: Best value-for-money whey protein in India with lowest cost per gram of protein?
W13: Is The Whole Truth whey protein worth the high price in India or overpriced?
W14: MuscleBlaze Biozyme vs Optimum Nutrition (ON) Gold Standard vs The Whole Truth in India?
W15: Best whey protein for college students in India on a strict ₹2,000 monthly budget?
W16: Best high-protein whey for lean muscle gain during a calorie-deficit cut in India?
W17: Best whey protein for women in India with PCOS or hormonal sensitivity?
W18: Nakpro Platinum vs As-It-Is ATOM vs Avvatar vs The Whole Truth — honest Indian ranking?
W19: Best whey protein available on Blinkit or Zepto in India for urgent restock?
W20: Safest whey protein in India for 50+ year old parents needing daily protein?`,
    "3": `Using live web search for Indian protein bars (The Whole Truth, YogaBar, RiteBite Max Protein, SuperYou, Phab, MuscleBlaze), return ONLY a valid JSON array of 10 objects:
[{"query_id":"B01","query":"...","rank_1_brand":"...","top_3_brands":["..."],"twt_rank":1,"twt_sentiment":"...","key_reason":"..."}]

B01: Best protein bar in India with 100% clean ingredients and no artificial sugar alcohols or maltitol?
B02: Best 20g protein bar in India for fat loss and low-calorie cutting diet?
B03: The Whole Truth protein bar vs YogaBar vs RiteBite Max Protein — which is healthiest?
B04: Best budget protein bar in India under ₹100 per bar for daily gym snack?
B05: Are The Whole Truth protein bars actually good for muscle building or just high-calorie date bars?
B06: Best office desk healthy protein snack bar in India without palm oil or preservatives?
B07: SuperYou wafer protein bar vs The Whole Truth vs Max Protein — best taste and macros in India?
B08: Best protein bar in India that doesn't cause gas, bloating, or maltitol stomach cramps?
B09: Best travel-friendly high-protein snack bars in India for vegetarians?
B10: Best low-sugar dark chocolate protein bar in India for sweet cravings?`
  };

  function loadBundle() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.categories) return parsed;
      }
    } catch (err) {
      console.warn("Storage read warning:", err);
    }
    return JSON.parse(JSON.stringify(window.TWT_DEFAULT_BUNDLE));
  }

  const state = {
    bundle: loadBundle(),
    activeCategory: "all",
    activeView: "overview",
    selectedEffortIdx: 2,
    selectedQueryId: "W01",
    activeInterventions: new Set([
      "fix_cost_per_digestible_gram",
      "fix_lean_cut_bar_positioning",
      "fix_nabl_trustified_hub"
    ]),
    monthlyAiQueries: 185000,
    annualCustomerLtvInr: 6800
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function rich(str) {
    return esc(str).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function toast(msg) {
    const el = document.getElementById("globalToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(window.__twtToast);
    window.__twtToast = setTimeout(() => el.classList.add("hidden"), 3200);
  }

  function getCategoryObj() {
    const cats = state.bundle.categories || {};
    return cats[state.activeCategory] || cats.all;
  }

  function getCategoryShortName() {
    if (state.activeCategory === "whey") return "100% Clean Whey";
    if (state.activeCategory === "bars") return "Protein Bars";
    return "Whey & Protein Bars";
  }

  function computeSimulation() {
    const cat = getCategoryObj();
    const baseShare = cat.twt_search_share_pct;
    const plays = state.bundle.what_if_interventions || [];

    let rawLift = 0;
    plays.forEach((p) => {
      if (!state.activeInterventions.has(p.id)) return;
      if (state.activeCategory === "whey" && p.whey_lift_pct != null) rawLift += p.whey_lift_pct;
      else if (state.activeCategory === "bars" && p.bars_lift_pct != null) rawLift += p.bars_lift_pct;
      else rawLift += p.lift_pct;
    });

    const headroom = Math.max(8, 76 - baseShare);
    const effectiveLift = headroom * (1 - Math.exp(-rawLift / (headroom * 0.92)));
    const projectedShare = Math.min(75.0, baseShare + effectiveLift);

    const rivals = (cat.leaderboard || []).filter((b) => b.brand !== "The Whole Truth");
    const topRival = rivals[0] || { brand: "MuscleBlaze", win_share_pct: 27.6 };
    const isNumberOne = projectedShare > topRival.win_share_pct;

    const monthlyNewCustomers = state.monthlyAiQueries * 0.034 * (effectiveLift / 100);
    const annualRevenueCr = (monthlyNewCustomers * state.annualCustomerLtvInr) / 10000000;

    return {
      baseShare,
      effectiveLift,
      projectedShare,
      topRival,
      isNumberOne,
      annualRevenueCr
    };
  }

  // =========================================================================
  // TAB 1: OVERVIEW (CLEAR, ZERO-JARGON EXECUTIVE SUMMARY)
  // =========================================================================
  function renderOverview() {
    const cat = getCategoryObj();
    const sim = computeSimulation();
    const isLive = state.bundle.dataset_mode === "LIVE_COLAB_G4_RUN";

    const twtIndex = (cat.leaderboard || []).findIndex((b) => b.brand === "The Whole Truth");
    const rankNum = twtIndex >= 0 ? twtIndex + 1 : 2;

    const headlineByCat = {
      all: `The Whole Truth is currently #${rankNum} in India when shoppers ask AI what protein to buy.`,
      whey: `In Clean Whey, The Whole Truth ranks #${rankNum} — winning gut health, but losing budget shoppers.`,
      bars: `In Protein Bars, The Whole Truth ranks #${rankNum} — winning clean ingredients, but penalized on calories.`
    }[state.activeCategory];

    const platformIcons = {
      gemini: { code: "G", cls: "plat-gemini" },
      chatgpt: { code: "AI", cls: "plat-chatgpt" },
      perplexity: { code: "P", cls: "plat-perplexity" },
      claude: { code: "C", cls: "plat-claude" },
      meta_ai: { code: "M", cls: "plat-meta" }
    };

    const platformsHtml = (state.bundle.mainstream_platforms || [])
      .map((p) => {
        const icon = platformIcons[p.id] || { code: "AI", cls: "plat-gemini" };
        const winVal = typeof p.twt_win_pct === "object" && p.twt_win_pct !== null
          ? p.twt_win_pct[state.activeCategory] ?? p.twt_win_pct.all
          : p.twt_win_pct;
        const top3Val = typeof p.twt_top3_pct === "object" && p.twt_top3_pct !== null
          ? p.twt_top3_pct[state.activeCategory] ?? p.twt_top3_pct.all
          : p.twt_top3_pct;
        const barWidth = winVal != null ? Math.min(100, (winVal / 45) * 100).toFixed(0) : 0;

        return `
          <div class="platform-item">
            <div class="platform-top">
              <div class="platform-name-group">
                <div class="plat-icon ${icon.cls}">${icon.code}</div>
                <div>
                  <div class="plat-title">${esc(p.platform)}</div>
                  <div class="plat-sub">${esc(p.model_name)}</div>
                </div>
              </div>
              <div class="plat-stats">
                <div class="plat-win">${winVal != null ? winVal.toFixed(1) + "% #1 Pick" : "Not pasted yet"}</div>
                <div class="plat-top3">${top3Val != null ? "In Top 3: " + top3Val.toFixed(0) + "%" : "Use Models & Data tab"}</div>
              </div>
            </div>
            <div class="progress-bg">
              <div class="progress-bar" style="width:${barWidth}%"></div>
            </div>
            <div class="plat-note">${esc(p.signature_behavior || "")}</div>
          </div>
        `;
      })
      .join("");

    const maxBrandShare = Math.max(...(cat.leaderboard || []).map((b) => b.win_share_pct), 32);
    const rankingHtml = (cat.leaderboard || [])
      .map((item, idx) => {
        const isTwt = item.is_focal || item.brand === "The Whole Truth";
        const w = Math.min(100, (item.win_share_pct / maxBrandShare) * 100).toFixed(0);
        return `
          <div class="rank-item ${isTwt ? "is-twt" : ""}">
            <div class="rank-row-top">
              <div class="rank-brand-name">
                <span class="rank-num">${idx + 1}</span>
                <span>${esc(item.brand)}</span>
                ${isTwt ? '<span class="badge badge-brand">The Whole Truth</span>' : ""}
              </div>
              <strong style="font-size:15px">${item.win_share_pct.toFixed(1)}%</strong>
            </div>
            <div class="progress-bg">
              <div class="progress-bar ${isTwt ? "" : "muted"}" style="width:${w}%"></div>
            </div>
            <div class="plat-note">${esc(item.positioning || "")}</div>
          </div>
        `;
      })
      .join("");

    const sortedPersonas = [...(state.bundle.personas || [])].sort((a, b) => b.twt_win_pct - a.twt_win_pct);
    const bestPersonas = sortedPersonas.slice(0, 3);
    const worstPersonas = sortedPersonas.slice(-3).reverse();

    return `
      <section class="story-hero">
        <div class="story-copy">
          <div class="section-tag">Executive Summary • ${esc(getCategoryShortName())}</div>
          <h1 class="story-headline">${esc(headlineByCat)}</h1>
          <p class="story-sub">
            AI models naturally trust The Whole Truth’s clean brand (<strong>${cat.twt_memory_share_pct.toFixed(1)}%</strong> preference from memory),
            <strong>but</strong> once live web search turns on, TWT drops to <strong>${cat.twt_search_share_pct.toFixed(1)}%</strong> because viral
            <code>r/Fitness_India</code> posts complain about <strong>price per gram</strong> in Whey and <strong>date-sugar calories</strong> in Protein Bars.
          </p>
        </div>

        <button class="data-source-pill" data-goto-view="engine" title="View AI models or upload Colab G4 data">
          <span class="dot-indicator ${isLive ? "" : "preview"}"></span>
          <span>${isLive ? "Live Colab G4 Data Verified" : "Benchmark Data • Upload Colab JSON →"}</span>
        </button>
      </section>

      <section class="metrics-3">
        <div class="metric-card">
          <div class="metric-title">1. Current AI Win Rate (#1 Choice)</div>
          <div class="metric-big-row">
            <span class="metric-number">${cat.twt_search_share_pct.toFixed(1)}%</span>
            <span class="badge badge-brand">Top-3 in ${cat.twt_top3_shortlist_pct.toFixed(0)}% of searches</span>
          </div>
          <p class="metric-explain">
            How often AI names <strong>The Whole Truth #1</strong> when Indian shoppers ask what to buy today.
          </p>
        </div>

        <div class="metric-card">
          <div class="metric-title">2. Drop Caused by Online Reviews</div>
          <div class="metric-big-row">
            <span class="metric-number" style="color:var(--bad)">${cat.net_search_drag_pct.toFixed(1)}%</span>
            <span class="badge badge-bad">${cat.twt_memory_share_pct.toFixed(1)}% → ${cat.twt_search_share_pct.toFixed(1)}%</span>
          </div>
          <p class="metric-explain">
            AI likes TWT on its own, but live Reddit threads about high price &amp; date calories pull recommendations down.
          </p>
        </div>

        <div class="metric-card">
          <div class="metric-title">3. Reachable Score With Growth Fixes</div>
          <div class="metric-big-row">
            <span class="metric-number" style="color:var(--good)">${sim.projectedShare.toFixed(1)}%</span>
            <span class="badge badge-good">${sim.isNumberOne ? "Becomes #1 in India" : "Strong #2"}</span>
          </div>
          <p class="metric-explain">
            Fixing top price-value &amp; macro objections lifts TWT past ${esc(sim.topRival.brand)}.
            <a href="#" data-goto-view="simulator" style="color:var(--brand);font-weight:700;text-decoration:none">Try Simulator →</a>
          </p>
        </div>
      </section>

      <div class="split-2">
        <section class="card">
          <div class="card-head">
            <div>
              <h2 class="card-title">How Each AI App Ranks The Whole Truth</h2>
              <p class="card-desc">Where normal Indian buyers search today — and how often TWT wins #1</p>
            </div>
          </div>
          <div class="platform-stack">${platformsHtml}</div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <h2 class="card-title">Brand Leaderboard (${esc(getCategoryShortName())})</h2>
              <p class="card-desc">Share of #1 AI recommendations across Indian supplement brands</p>
            </div>
          </div>
          <div class="rank-stack">${rankingHtml}</div>
        </section>
      </div>

      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">At a Glance: Who Picks TWT vs. Who Buys Competitors</h2>
            <p class="card-desc">TWT has extreme loyalty in gut health, and a clear gap in budget &amp; weight-loss segments</p>
          </div>
          <button class="action-btn-outline" data-goto-view="answers">Read Verbatim AI Answers →</button>
        </div>

        <div class="split-2" style="margin-bottom:0">
          <div class="contrast-box contrast-good">
            <strong style="color:var(--good);font-size:14px">Where TWT Dominates (High Win Rate)</strong>
            <ul class="contrast-list">
              ${bestPersonas
                .map(
                  (p) => `
                <li>
                  <span><strong>${esc(p.name)}</strong></span>
                  <span class="badge badge-good">${p.twt_win_pct.toFixed(1)}% #1 Win</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>

          <div class="contrast-box contrast-bad">
            <strong style="color:var(--bad);font-size:14px">Where TWT Loses Customers (Low Win Rate)</strong>
            <ul class="contrast-list">
              ${worstPersonas
                .map(
                  (p) => `
                <li>
                  <span><strong>${esc(p.name)}</strong> <span style="color:var(--ink-500);font-size:12px">(loses to ${esc(p.top_rival)})</span></span>
                  <span class="badge badge-bad">${p.twt_win_pct.toFixed(1)}% #1 Win</span>
                </li>`
                )
                .join("")}
            </ul>
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // TAB 2: WHAT HURTS & HELPS (SIDE-BY-SIDE EVIDENCE LINKS)
  // =========================================================================
  function renderDrivers() {
    const allCits = (state.bundle.citations || []).filter(
      (c) => state.activeCategory === "all" || c.category === "all" || c.category === state.activeCategory
    );
    const hurting = allCits.filter((c) => c.impact_pct < 0).sort((a, b) => a.impact_pct - b.impact_pct);
    const helping = allCits.filter((c) => c.impact_pct >= 0).sort((a, b) => b.impact_pct - a.impact_pct);

    const renderCard = (c, isBad) => `
      <article class="evidence-card ${isBad ? "bad" : "good"}">
        <div class="ev-header">
          <span class="ev-source">${esc(c.source_type)} ${c.upvotes ? "• " + c.upvotes + " upvotes" : ""}</span>
          <span class="badge ${isBad ? "badge-bad" : "badge-good"}">
            ${c.impact_pct > 0 ? "+" : ""}${c.impact_pct.toFixed(1)}% impact on TWT
          </span>
        </div>
        <div class="ev-title">${esc(c.title)}</div>
        <div class="ev-quote">“${esc(c.real_quote)}”</div>
        <div class="ev-footer">
          <span style="font-size:12px;color:var(--ink-500)">
            Affects: ${esc((c.infected_personas || ["General Buyers"]).join(", "))}
          </span>
          <a class="ev-link" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">Open live source &nearr;</a>
        </div>
      </article>
    `;

    return `
      <section class="story-hero">
        <div class="story-copy">
          <div class="section-tag">Online Proof &amp; Pain Points • ${esc(getCategoryShortName())}</div>
          <h1 class="story-headline">Which exact Reddit posts &amp; YouTube videos change AI’s recommendation?</h1>
          <p class="story-sub">
            We tested removing one web link at a time on a 96 GB GPU across 21,840 buyer questions to measure exactly how much each online discussion helps or hurts The Whole Truth.
          </p>
        </div>
      </section>

      <div class="driver-columns">
        <div>
          <div class="driver-col-header">
            <h2 class="card-title" style="color:var(--bad)">Hurting TWT (Pushes AI to Competitors)</h2>
            <span class="badge badge-bad">${hurting.length} Red Flags</span>
          </div>
          <div class="evidence-stack">
            ${hurting.map((c) => renderCard(c, true)).join("") || "<p>No negative links for this filter.</p>"}
          </div>
        </div>

        <div>
          <div class="driver-col-header">
            <h2 class="card-title" style="color:var(--good)">Helping TWT (Convinces AI to Pick TWT)</h2>
            <span class="badge badge-good">${helping.length} Trust Signals</span>
          </div>
          <div class="evidence-stack">
            ${helping.map((c) => renderCard(c, false)).join("") || "<p>No positive links for this filter.</p>"}
          </div>
        </div>
      </div>
    `;
  }

  // =========================================================================
  // TAB 3: REAL AI ANSWERS & BUYER TYPES
  // =========================================================================
  function renderAnswers() {
    const personasHtml = (state.bundle.personas || [])
      .map((p) => {
        const badgeCls = p.twt_win_pct >= 45 ? "badge-good" : (p.twt_win_pct >= 20 ? "badge-brand" : "badge-bad");
        return `
          <div class="p-card">
            <div class="p-card-head">
              <div class="p-name">${esc(p.name)}</div>
              <span class="badge ${badgeCls}">${p.twt_win_pct.toFixed(0)}% Win</span>
            </div>
            <div class="p-budget">Budget: ${esc(p.budget_inr)} • Rival: <strong>${esc(p.top_rival)}</strong></div>
            <div class="p-reason">${esc(p.key_objection)}</div>
          </div>
        `;
      })
      .join("");

    const queries = (state.bundle.query_explorer || []).filter(
      (q) => state.activeCategory === "all" || q.category === state.activeCategory
    );
    const activeQ = queries.find((q) => q.id === state.selectedQueryId) || queries[0];
    const resp = (activeQ && activeQ.responses) || {};

    return `
      <section class="story-hero">
        <div class="story-copy">
          <div class="section-tag">Customer Segments &amp; Verbatim Responses</div>
          <h1 class="story-headline">What Indian buyers ask — and what each AI actually tells them</h1>
          <p class="story-sub">
            Compare TWT’s win rate across 8 real Indian buyer profiles, then click any buyer question below to read side-by-side answers from Gemini, ChatGPT, Perplexity, and Claude.
          </p>
        </div>
      </section>

      <div class="persona-strip">${personasHtml}</div>

      <section class="card">
        <div class="card-head">
          <div>
            <h2 class="card-title">Side-by-Side AI Answer Reader</h2>
            <p class="card-desc">Click a real shopper question on the left to compare responses across platforms</p>
          </div>
        </div>

        <div class="qa-explorer">
          <div class="question-menu">
            ${queries
              .map((q) => {
                const isSel = activeQ && q.id === activeQ.id;
                return `
                  <button class="q-btn ${isSel ? "active" : ""}" data-query-id="${esc(q.id)}">
                    <div class="q-topic">
                      <span>${esc(q.cluster)}</span>
                      <span style="color:var(--brand)">${esc(q.twt_status)}</span>
                    </div>
                    <div class="q-text">${esc(q.query)}</div>
                  </button>
                `;
              })
              .join("")}
          </div>

          <div>
            ${
              activeQ
                ? `
              <div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--border-light)">
                <div class="section-tag" style="margin-bottom:4px">Most Common Winner: ${esc(activeQ.winner_consensus)}</div>
                <h3 style="font-size:18px;font-family:var(--font-display)">“${esc(activeQ.query)}”</h3>
              </div>
              <div class="answer-grid">
                <div class="ans-bubble">
                  <div class="ans-author">Google Gemini (Live Google India Search)</div>
                  <div class="ans-copy">${rich(resp.gemini)}</div>
                </div>
                <div class="ans-bubble">
                  <div class="ans-author">ChatGPT (Web Search)</div>
                  <div class="ans-copy">${rich(resp.chatgpt)}</div>
                </div>
                <div class="ans-bubble">
                  <div class="ans-author">Perplexity AI</div>
                  <div class="ans-copy">${rich(resp.perplexity)}</div>
                </div>
                <div class="ans-bubble">
                  <div class="ans-author">Claude (Web Search)</div>
                  <div class="ans-copy">${rich(resp.claude)}</div>
                </div>
                <div class="ans-bubble wide">
                  <div class="ans-author" style="color:var(--ink-900)">Deep-Thinking Mode (OpenAI gpt-oss-120b • High Reasoning Effort on 96 GB G4)</div>
                  <div class="ans-copy">${rich(resp.g4_high_effort)}</div>
                </div>
              </div>
            `
                : "<p>No questions available.</p>"
            }
          </div>
        </div>
      </section>
    `;
  }

  // =========================================================================
  // TAB 4: GROWTH PLAN (INTERACTIVE SIMULATOR TO REACH #1)
  // =========================================================================
  function renderSimulator() {
    const sim = computeSimulation();
    const plays = state.bundle.what_if_interventions || [];

    const checklistHtml = plays
      .map((p) => {
        const isChecked = state.activeInterventions.has(p.id);
        const lift = state.activeCategory === "whey" && p.whey_lift_pct != null
          ? p.whey_lift_pct
          : (state.activeCategory === "bars" && p.bars_lift_pct != null ? p.bars_lift_pct : p.lift_pct);

        return `
          <label class="action-item ${isChecked ? "active" : ""}">
            <input type="checkbox" class="action-cb" data-play-id="${esc(p.id)}" ${isChecked ? "checked" : ""} />
            <div style="flex:1">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:4px">
                <strong style="font-size:14.5px;color:var(--ink-900)">${esc(p.title)}</strong>
                <span class="badge badge-good">+${lift.toFixed(1)}% Lift</span>
              </div>
              <p style="font-size:13px;color:var(--ink-700);margin-bottom:8px">${esc(p.description || "")}</p>
              <div style="font-size:12px;color:var(--ink-500);font-weight:600">
                ${esc(p.effort_timeline || "2–3 Weeks")} • ${esc(p.target_poison_pill || "")}
              </div>
            </div>
          </label>
        `;
      })
      .join("");

    const twtBarW = Math.min(100, (sim.projectedShare / 60) * 100).toFixed(0);
    const rivalBarW = Math.min(100, (sim.topRival.win_share_pct / 60) * 100).toFixed(0);

    return `
      <section class="story-hero">
        <div class="story-copy">
          <div class="section-tag">Actionable Roadmap • ${esc(getCategoryShortName())}</div>
          <h1 class="story-headline">How The Whole Truth overtakes ${esc(sim.topRival.brand)} to become #1</h1>
          <p class="story-sub">
            Check or uncheck the marketing &amp; website fixes below to see how much each action lifts TWT’s AI recommendation rate.
          </p>
        </div>
      </section>

      <div class="sim-layout">
        <div class="card">
          <div class="card-head">
            <div>
              <h2 class="card-title">Recommended Growth &amp; Content Fixes</h2>
              <p class="card-desc">Each fix directly answers one of the Reddit or macro objections hurting TWT</p>
            </div>
          </div>
          <div class="action-checklist">${checklistHtml}</div>
        </div>

        <aside class="sim-scoreboard">
          <div class="section-tag">Live Projected Result</div>
          <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:6px">
            <span class="metric-number" style="color:var(--good)">${sim.projectedShare.toFixed(1)}%</span>
            <span class="badge badge-good">+${sim.effectiveLift.toFixed(1)}% from ${sim.baseShare.toFixed(1)}%</span>
          </div>
          <p style="font-size:13.5px;font-weight:700;color:var(--ink-900);margin-bottom:18px">
            New Standing: ${sim.isNumberOne ? "#1 Most Recommended in India" : "#2 (Select 1 more fix to pass " + esc(sim.topRival.brand) + ")"}
          </p>

          <div class="race-row">
            <div class="race-label">
              <span>The Whole Truth (Projected)</span>
              <span style="color:var(--brand)">${sim.projectedShare.toFixed(1)}%</span>
            </div>
            <div class="progress-bg" style="height:10px">
              <div class="progress-bar" style="width:${twtBarW}%;background:var(--good)"></div>
            </div>
          </div>

          <div class="race-row" style="margin-bottom:20px">
            <div class="race-label">
              <span>${esc(sim.topRival.brand)} (Top Rival Today)</span>
              <span style="color:var(--ink-500)">${sim.topRival.win_share_pct.toFixed(1)}%</span>
            </div>
            <div class="progress-bg" style="height:10px">
              <div class="progress-bar muted" style="width:${rivalBarW}%"></div>
            </div>
          </div>

          <div style="background:var(--bg-brand-tint);border:1px solid #ddd6fe;border-radius:var(--radius-md);padding:16px">
            <div style="font-size:12px;font-weight:700;color:var(--brand);text-transform:uppercase">Estimated Revenue Upside</div>
            <div style="font-family:var(--font-display);font-size:28px;font-weight:800;color:var(--ink-900);margin:4px 0">
              +₹${sim.annualRevenueCr.toFixed(1)} Cr / year
            </div>
            <div style="font-size:12px;color:var(--ink-500)">
              Across D2C website + Blinkit/Zepto repeat buyers
            </div>
          </div>

          <div class="slider-field">
            <label>
              <span>Monthly Indian AI Category Searches</span>
              <strong>${state.monthlyAiQueries.toLocaleString()}/mo</strong>
            </label>
            <input type="range" class="clean-range" id="queryVolSlider" min="50000" max="450000" step="15000" value="${state.monthlyAiQueries}" />
          </div>

          <div class="slider-field">
            <label>
              <span>Annual Repeat Buyer Value (LTV)</span>
              <strong>₹${state.annualCustomerLtvInr.toLocaleString()}/yr</strong>
            </label>
            <input type="range" class="clean-range" id="ltvSlider" min="2500" max="14000" step="500" value="${state.annualCustomerLtvInr}" />
          </div>
        </aside>
      </div>
    `;
  }

  // =========================================================================
  // TAB 5: MODELS & DATA (EFFORT MATRIX + COLAB G4 UPLOADER)
  // =========================================================================
  function renderEngine() {
    const rows = state.bundle.effort_matrix || [];
    const selected = rows[state.selectedEffortIdx] || rows[0] || {};
    const gpu = state.bundle.gpu_telemetry || {};

    const effortLabel = (e) => {
      if (e === "high") return '<span class="badge badge-brand">High Effort (Deep Thinking)</span>';
      if (e === "medium") return '<span class="badge" style="background:#e0f2fe;color:#0369a1">Medium Effort</span>';
      return '<span class="badge" style="background:#f1f5f9;color:#475569">Low Effort (Fast Chat)</span>';
    };

    return `
      <section class="story-hero">
        <div class="story-copy">
          <div class="section-tag">Methodology, AI Models &amp; Live Colab Data</div>
          <h1 class="story-headline">How AI “Thinking Effort” changes TWT’s win rate — and how to load new Colab G4 runs</h1>
          <p class="story-sub">
            When an AI model switches from <strong>Fast Chat (Low Effort)</strong> to <strong>Deep Thinking (High Effort)</strong>, TWT jumps to <strong>72.8%</strong> on gut-health questions (spotting hidden sweeteners in rivals) — but drops to <strong>8.6%</strong> on budget &amp; weight-loss questions because the model calculates exact <code>₹/gram</code> and <code>date calories</code>.
          </p>
        </div>
      </section>

      <section class="card" style="margin-bottom:22px">
        <div class="card-head">
          <div>
            <h2 class="card-title">AI Model Names &amp; Reasoning Effort Breakdown (96 GB Colab G4 GPU)</h2>
            <p class="card-desc">Click any row below to read how that model reasoned internally before choosing a brand</p>
          </div>
          <span class="badge badge-good">${esc(gpu.gpu_name || "NVIDIA RTX PRO 6000 Blackwell")} • ${gpu.vram_gb || 96} GB VRAM</span>
        </div>

        <div class="clean-table-wrap">
          <table class="clean-table">
            <thead>
              <tr>
                <th>AI Model &amp; Exact ID</th>
                <th>Thinking Effort</th>
                <th>Thinking Tokens</th>
                <th>Overall TWT Win</th>
                <th>Gut &amp; Clean Ingredients</th>
                <th>Budget &amp; Weight-Loss</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r, idx) => `
                <tr class="click-row ${idx === state.selectedEffortIdx ? "active-row" : ""}" data-effort-idx="${idx}">
                  <td>
                    <div style="font-weight:700">${esc(r.display_name)}</div>
                    <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--ink-500)">${esc(r.model_id)}</div>
                  </td>
                  <td>${effortLabel(r.effort)}</td>
                  <td style="font-family:var(--font-mono)">${r.avg_tokens} tokens</td>
                  <td><strong>${r.overall_twt_win_pct.toFixed(1)}%</strong></td>
                  <td style="color:var(--good);font-weight:700">${r.clean_gut_win_pct.toFixed(1)}%</td>
                  <td style="color:var(--bad);font-weight:700">${r.value_cut_win_pct.toFixed(1)}%</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <div class="trace-callout">
          <div style="font-size:12px;font-weight:700;color:var(--brand);margin-bottom:6px">
            Sample Reasoning Trace — ${esc(selected.display_name || "")} (${esc((selected.effort || "").toUpperCase())} EFFORT)
          </div>
          <div style="font-family:var(--font-mono);font-size:12.5px;color:var(--ink-700);line-height:1.6">
            ${esc(selected.cot_trace || "Run Colab G4 notebook to inspect custom reasoning traces.")}
          </div>
        </div>
      </section>

      <div class="split-2">
        <section class="card">
          <div class="card-head">
            <div>
              <h2 class="card-title">1. Upload Your Colab G4 Results (<code>twt_results.json</code>)</h2>
              <p class="card-desc">Run <code>colab/TWT_GEO_G4_WindTunnel_OptionA.ipynb</code> on Google Colab’s G4 GPU and drop the downloaded JSON file here</p>
            </div>
          </div>

          <div class="upload-box" id="jsonDropzone">
            <div style="font-weight:800;color:var(--brand);font-size:15px;margin-bottom:4px">
              Click or Drag &amp; Drop <code>twt_results.json</code> Here
            </div>
            <div style="font-size:13px;color:var(--ink-500)">
              Updates every chart across all 5 tabs instantly
            </div>
          </div>
        </section>

        <section class="card">
          <div class="card-head">
            <div>
              <h2 class="card-title">2. Paste Free Live ChatGPT, Claude &amp; Perplexity Answers</h2>
              <p class="card-desc">Zero-cost Option A workflow: copy our 3 ready-made prompt batches into free AI apps and paste the JSON output</p>
            </div>
          </div>

          <p style="font-size:13.5px;color:var(--ink-700);margin-bottom:16px">
            Takes ~5 minutes total and costs ₹0. Automatically recalculates the live platform win rates on the Overview tab.
          </p>
          <button class="action-btn-primary" id="openImporterInlineBtn">Open Free Live AI Importer</button>
        </section>
      </div>
    `;
  }

  // =========================================================================
  // RENDER CONTROLLER & INTERACTION WIRING
  // =========================================================================
  function setActiveNavTab(viewName) {
    state.activeView = viewName;
    document.querySelectorAll("#mainNavTabs .nav-pill").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderApp() {
    const root = document.getElementById("appRoot");
    if (!root) return;

    if (state.activeView === "overview") root.innerHTML = renderOverview();
    else if (state.activeView === "drivers") root.innerHTML = renderDrivers();
    else if (state.activeView === "answers") root.innerHTML = renderAnswers();
    else if (state.activeView === "simulator") root.innerHTML = renderSimulator();
    else if (state.activeView === "engine") root.innerHTML = renderEngine();

    bindViewEvents();
  }

  function handleJsonFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed.categories || !parsed.categories.all) {
          throw new Error("Invalid file: missing 'categories.all' block.");
        }
        const seed = window.TWT_DEFAULT_BUNDLE;
        const merged = Object.assign({}, seed, parsed);
        if (Array.isArray(parsed.what_if_interventions)) {
          merged.what_if_interventions = parsed.what_if_interventions.map((item) => {
            const fb = (seed.what_if_interventions || []).find((s) => s.id === item.id) || {};
            return Object.assign({}, fb, item);
          });
        }
        if (!Array.isArray(parsed.query_explorer) || parsed.query_explorer.length === 0) {
          merged.query_explorer = seed.query_explorer;
        }
        state.bundle = merged;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        renderApp();
        toast("Live Colab G4 results loaded!");
      } catch (err) {
        alert("Could not load JSON file: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  function bindViewEvents() {
    document.querySelectorAll("[data-goto-view]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        setActiveNavTab(el.getAttribute("data-goto-view"));
      });
    });

    document.querySelectorAll("[data-query-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedQueryId = btn.getAttribute("data-query-id");
        renderApp();
      });
    });

    document.querySelectorAll("[data-effort-idx]").forEach((row) => {
      row.addEventListener("click", () => {
        state.selectedEffortIdx = Number(row.getAttribute("data-effort-idx"));
        renderApp();
      });
    });

    document.querySelectorAll("[data-play-id]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-play-id");
        if (cb.checked) state.activeInterventions.add(id);
        else state.activeInterventions.delete(id);
        renderApp();
      });
    });

    const qSlider = document.getElementById("queryVolSlider");
    if (qSlider) {
      qSlider.addEventListener("input", (e) => {
        state.monthlyAiQueries = Number(e.target.value);
        renderApp();
      });
    }

    const ltvSlider = document.getElementById("ltvSlider");
    if (ltvSlider) {
      ltvSlider.addEventListener("input", (e) => {
        state.annualCustomerLtvInr = Number(e.target.value);
        renderApp();
      });
    }

    const dz = document.getElementById("jsonDropzone");
    const fileInput = document.getElementById("jsonFileInput");
    if (dz && fileInput) {
      dz.addEventListener("click", () => fileInput.click());
      dz.addEventListener("dragover", (e) => {
        e.preventDefault();
        dz.style.borderColor = "#059669";
      });
      dz.addEventListener("dragleave", () => {
        dz.style.borderColor = "";
      });
      dz.addEventListener("drop", (e) => {
        e.preventDefault();
        dz.style.borderColor = "";
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleJsonFile(e.dataTransfer.files[0]);
        }
      });
    }

    const inlineImporterBtn = document.getElementById("openImporterInlineBtn");
    const modal = document.getElementById("importerModal");
    if (inlineImporterBtn && modal) {
      inlineImporterBtn.addEventListener("click", () => modal.classList.remove("hidden"));
    }
  }

  function downloadExecutiveSummary() {
    const cat = getCategoryObj();
    const sim = computeSimulation();
    const selectedPlays = (state.bundle.what_if_interventions || [])
      .filter((p) => state.activeInterventions.has(p.id))
      .map((p, i) => `${i + 1}. **${p.title}** (+${p.lift_pct}% Lift)`)
      .join("\n");

    const hurting = (state.bundle.citations || [])
      .filter((c) => c.impact_pct < 0)
      .slice(0, 3)
      .map((c) => `- **${c.impact_pct}% Impact:** ${c.title}`)
      .join("\n");

    const md = `# The Whole Truth — AI Search Visibility Summary (${getCategoryShortName()})

## 1. Where TWT Stands Today
- **Current #1 AI Recommendation Rate:** ${cat.twt_search_share_pct}% (In Top 3 choices ${cat.twt_top3_shortlist_pct}% of the time)
- **Brand Trust Before Search vs. After Live Search:** Drops from **${cat.twt_memory_share_pct}%** to **${cat.twt_search_share_pct}%** (${cat.net_search_drag_pct}% net pull-down from online price & calorie discussions)

## 2. Top 3 Online Discussions Pulling TWT Down
${hurting}

## 3. Recommended Growth Plan to Reach #1
${selectedPlays}

- **Projected New AI Win Rate:** **${sim.projectedShare.toFixed(1)}%** (Overtakes ${sim.topRival.brand} at ${sim.topRival.win_share_pct}%)
- **Estimated Annual Revenue Upside:** **+₹${sim.annualRevenueCr.toFixed(1)} Cr / year**
`;

    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "The_Whole_Truth_AI_Visibility_Summary.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast("Downloaded 1-page summary!");
  }

  function initHeaderEvents() {
    document.querySelectorAll("#mainNavTabs .nav-pill").forEach((btn) => {
      btn.addEventListener("click", () => setActiveNavTab(btn.getAttribute("data-view")));
    });

    document.querySelectorAll("#categorySwitcher .cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#categorySwitcher .cat-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.activeCategory = btn.getAttribute("data-cat");
        renderApp();
      });
    });

    const fileInput = document.getElementById("jsonFileInput");
    if (fileInput) {
      fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          handleJsonFile(e.target.files[0]);
          e.target.value = "";
        }
      });
    }

    const exportBtn = document.getElementById("exportMemoBtn");
    if (exportBtn) exportBtn.addEventListener("click", downloadExecutiveSummary);

    const modal = document.getElementById("importerModal");
    const closeBtn = document.getElementById("closeImporterBtn");
    if (closeBtn && modal) closeBtn.addEventListener("click", () => modal.classList.add("hidden"));

    document.querySelectorAll("[data-copy-batch]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const key = chip.getAttribute("data-copy-batch");
        navigator.clipboard.writeText(OPTION_A_PROMPTS[key] || "");
        const msg = document.getElementById("batchCopyToast");
        if (msg) msg.textContent = `Copied Batch ${key}!`;
      });
    });

    const applyBtn = document.getElementById("applyImportBtn");
    if (applyBtn) {
      applyBtn.addEventListener("click", () => {
        const platformId = document.getElementById("importPlatformSelect").value;
        const raw = document.getElementById("importJsonTextarea").value.trim();
        const fb = document.getElementById("importFeedback");
        try {
          const arr = JSON.parse(raw);
          if (!Array.isArray(arr) || !arr.length) throw new Error("Please paste a valid JSON list.");
          const calc = (rows) => {
            if (!rows.length) return { win: 0, top3: 0 };
            let w = 0;
            let t = 0;
            rows.forEach((r) => {
              const r1 = String(r.rank_1_brand || "").toLowerCase();
              const t3 = (r.top_3_brands || []).map((x) => String(x).toLowerCase());
              const isWin = r1.includes("whole truth") || r1 === "twt" || r.twt_rank === 1;
              if (isWin) w++;
              if (isWin || [1, 2, 3].includes(r.twt_rank) || t3.some((x) => x.includes("whole truth") || x === "twt")) t++;
            });
            return {
              win: Number(((100 * w) / rows.length).toFixed(1)),
              top3: Number(((100 * t) / rows.length).toFixed(1))
            };
          };

          const allS = calc(arr);
          const wheyRows = arr.filter((r) => String(r.query_id || "").toUpperCase().startsWith("W"));
          const barRows = arr.filter((r) => String(r.query_id || "").toUpperCase().startsWith("B"));
          const wheyS = wheyRows.length ? calc(wheyRows) : allS;
          const barS = barRows.length ? calc(barRows) : allS;

          const target = (state.bundle.mainstream_platforms || []).find((p) => p.id === platformId);
          if (target) {
            target.status = "live_verified";
            target.queries_tested = arr.length;
            target.twt_win_pct = { all: allS.win, whey: wheyS.win, bars: barS.win };
            target.twt_top3_pct = { all: allS.top3, whey: wheyS.top3, bars: barS.top3 };
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bundle));
          fb.style.color = "#059669";
          fb.textContent = `Updated ${platformId.toUpperCase()} (${allS.win}% #1 win rate across ${arr.length} questions)!`;
          renderApp();
          setTimeout(() => modal.classList.add("hidden"), 900);
          toast(`Saved live ${platformId.toUpperCase()} results!`);
        } catch (err) {
          fb.style.color = "#e11d48";
          fb.textContent = "Invalid JSON: " + err.message;
        }
      });
    }

    const resetBtn = document.getElementById("resetDefaultDataBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        state.bundle = JSON.parse(JSON.stringify(window.TWT_DEFAULT_BUNDLE));
        renderApp();
        modal.classList.add("hidden");
        toast("Reset to default benchmark data.");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initHeaderEvents();
    renderApp();
  });
})();
