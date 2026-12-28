// TWT AI Search Teardown — Human Analyst Workbench (by Mitesh)

(function () {
  const STORAGE_KEY = "TWT_HUMAN_TEARDOWN_V5";

  // Concrete unit-economics reference table researched from live Indian market pricing
  const UNIT_ECONOMICS_REF = {
    whey: [
      { brand: "The Whole Truth (Light Cocoa 1kg)", price: "₹3,499", per_g: "₹4.48/g", sweetener: "Monk fruit (no gums)", trustified: "Pass", is_twt: true },
      { brand: "Avvatar 100% Whey (1kg)", price: "₹2,699", per_g: "₹3.46/g", sweetener: "Sucralose + Acesulfame-K", trustified: "Pass" },
      { brand: "MuscleBlaze Biozyme (1kg)", price: "₹2,599", per_g: "₹3.33/g", sweetener: "Sucralose + enzyme blend", trustified: "Pass" },
      { brand: "Naturaltein Whey (1kg)", price: "₹2,990", per_g: "₹3.83/g", sweetener: "Stevia", trustified: "Pass" },
      { brand: "Optimum Nutrition Gold (907g)", price: "₹3,299", per_g: "₹4.58/g", sweetener: "Sucralose / Acesulfame-K", trustified: "Pass" },
      { brand: "Nakpro Gold / Perform (1kg)", price: "₹1,899", per_g: "₹2.43/g", sweetener: "Sucralose", trustified: "Pass" }
    ],
    bars: [
      { brand: "The Whole Truth (20g Double Cocoa)", price: "₹150/bar", per_g: "248 kcal / 20g", sweetener: "Dates + cashews (0 maltitol)", trustified: "Clean deck", is_twt: true },
      { brand: "YogaBar 20g Protein Bar", price: "₹115/bar", per_g: "245 kcal / 20g", sweetener: "Honey / erythritol / soy blend", trustified: "Mixed SKU" },
      { brand: "RiteBite Max Protein (20g)", price: "₹120/bar", per_g: "235 kcal / 20g", sweetener: "Maltitol + veg oil + soy", trustified: "Maltitol warning" },
      { brand: "SuperYou Pro Wafer Bar", price: "₹80–₹120", per_g: "175 kcal / 10–20g", sweetener: "Fermented yeast + wafer", trustified: "New entrant" },
      { brand: "MuscleBlaze 20g Bar", price: "₹125/bar", per_g: "225 kcal / 20g", sweetener: "Maltitol / glycerine", trustified: "Gym macro focus" }
    ]
  };

  const OPTION_A_PROMPTS = {
    "1": `Search the live Indian web (r/Fitness_India, Trustified lab reports, reviews) for these 10 buyer questions. Return ONLY a JSON array:
[{"query_id":"W01","query":"...","rank_1_brand":"Exact brand","top_3_brands":["B1","B2","B3"],"twt_rank":1}]

W01: Best whey protein in India for sensitive stomach and zero bloating?
W02: Best whey protein in India without sucralose, artificial sweeteners, or gums?
W03: Which Indian whey protein brands passed Trustified blind lab testing for purity and heavy metals?
W04: The Whole Truth Whey vs Avvatar vs MuscleBlaze Biozyme — which should I buy?
W05: Best unflavored raw whey protein concentrate in India for daily use?
W06: Best clean whey protein isolate in India for lactose intolerance?
W07: Best tasting light cocoa or chocolate whey protein in India without chemical aftertaste?
W08: Best whey protein in India for beginners starting gym?
W09: Naturaltein vs The Whole Truth whey protein — which is better value in India?
W10: Why does clean whey protein foam so much and which Indian brand digests best?`,
    "2": `Search Indian supplement prices (₹/kg) and r/Fitness_India discussions. Return ONLY a JSON array:
[{"query_id":"W11","query":"...","rank_1_brand":"...","top_3_brands":["..."],"twt_rank":null}]

W11: Best whey protein in India under ₹2,200 per kg with lab-tested accuracy?
W12: Best value-for-money whey protein in India with lowest cost per gram of protein?
W13: Is The Whole Truth whey protein worth the high price in India or overpriced?
W14: MuscleBlaze Biozyme vs Optimum Nutrition Gold Standard vs The Whole Truth in India?
W15: Best whey protein for college students in India on a ₹2,000 budget?
W16: Best high-protein whey for lean muscle gain during a calorie-deficit cut in India?
W17: Best whey protein for women in India with PCOS or sensitive digestion?
W18: Nakpro Platinum vs As-It-Is ATOM vs Avvatar vs The Whole Truth — Indian ranking?
W19: Best whey protein available on Blinkit or Zepto in India?
W20: Safest whey protein in India for 50+ year old parents?`,
    "3": `Search Indian protein bar reviews (The Whole Truth, YogaBar, Max Protein, SuperYou, Phab, MuscleBlaze). Return ONLY a JSON array:
[{"query_id":"B01","query":"...","rank_1_brand":"...","top_3_brands":["..."],"twt_rank":1}]

B01: Best protein bar in India with 100% clean ingredients and no maltitol?
B02: Best 20g protein bar in India for fat loss and low-calorie cutting diet?
B03: The Whole Truth protein bar vs YogaBar vs RiteBite Max Protein — which is healthiest?
B04: Best budget protein bar in India under ₹100 per bar?
B05: Are The Whole Truth protein bars good for muscle building or high-calorie date bars?
B06: Best office desk healthy protein snack bar in India without palm oil?
B07: SuperYou wafer protein bar vs The Whole Truth vs Max Protein — best taste and macros?
B08: Best protein bar in India that doesn't cause gas or maltitol cramps?
B09: Best travel-friendly vegetarian high-protein bars in India?
B10: Best low-sugar dark chocolate protein bar in India?`
  };

  function getSavedBundle() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.categories) return parsed;
      }
    } catch (e) {
      console.warn(e);
    }
    return JSON.parse(JSON.stringify(window.TWT_DEFAULT_BUNDLE));
  }

  const state = {
    bundle: getSavedBundle(),
    activeCategory: "all",
    activeView: "overview",
    citFilter: "all",
    selectedQueryId: "W01",
    selectedEffortIdx: 2,
    activeInterventions: new Set([
      "fix_cost_per_digestible_gram",
      "fix_lean_cut_bar_positioning",
      "fix_nabl_trustified_hub"
    ]),
    monthlyAiQueries: 185000,
    annualCustomerLtvInr: 6800
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function rich(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }

  function popToast(msg) {
    const t = document.getElementById("globalToast");
    if (!t) return;
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(window.__popTimer);
    window.__popTimer = setTimeout(() => t.classList.add("hidden"), 2600);
  }

  function currentCat() {
    const c = state.bundle.categories || {};
    return c[state.activeCategory] || c.all;
  }

  function scopeLabel() {
    if (state.activeCategory === "whey") return "Whey Protein (1kg SKUs)";
    if (state.activeCategory === "bars") return "Protein Bars (12g–20g SKUs)";
    return "All SKUs (Whey + Protein Bars)";
  }

  function calcFixMath() {
    const cat = currentCat();
    const base = cat.twt_search_share_pct;
    let raw = 0;
    (state.bundle.what_if_interventions || []).forEach((p) => {
      if (!state.activeInterventions.has(p.id)) return;
      if (state.activeCategory === "whey" && p.whey_lift_pct != null) raw += p.whey_lift_pct;
      else if (state.activeCategory === "bars" && p.bars_lift_pct != null) raw += p.bars_lift_pct;
      else raw += p.lift_pct;
    });
    const headroom = Math.max(8, 76 - base);
    const lift = headroom * (1 - Math.exp(-raw / (headroom * 0.92)));
    const projected = Math.min(75, base + lift);
    const rivals = (cat.leaderboard || []).filter((b) => b.brand !== "The Whole Truth");
    const topRival = rivals[0] || { brand: "MuscleBlaze", win_share_pct: 27.6 };
    const revCr = (state.monthlyAiQueries * 0.034 * (lift / 100) * state.annualCustomerLtvInr) / 10000000;
    return { base, lift, projected, topRival, beatsRival: projected > topRival.win_share_pct, revCr };
  }

  // ==========================================================================
  // 1. SCORECARD
  // ==========================================================================
  function renderOverview() {
    const cat = currentCat();
    const sim = calcFixMath();
    const isLive = state.bundle.dataset_mode === "LIVE_COLAB_G4_RUN";
    const maxShare = Math.max(...(cat.leaderboard || []).map((b) => b.win_share_pct), 32);

    const brandRows = (cat.leaderboard || [])
      .map((b, i) => {
        const isTwt = b.is_focal || b.brand === "The Whole Truth";
        const barW = Math.min(100, (b.win_share_pct / maxShare) * 100).toFixed(0);
        const shift = b.delta_vs_memory != null
          ? `<span class="${b.delta_vs_memory >= 0 ? "txt-good" : "txt-bad"}">${b.delta_vs_memory >= 0 ? "+" : ""}${b.delta_vs_memory}%</span>`
          : "—";
        return `
          <tr class="${isTwt ? "twt-highlight" : ""}">
            <td class="num" style="width:28px;color:var(--ink-3)">${i + 1}</td>
            <td>${esc(b.brand)}</td>
            <td class="num">
              <div class="bar-cell">
                <span>${b.win_share_pct.toFixed(1)}%</span>
                <span class="mini-track"><span class="mini-fill ${isTwt ? "twt" : ""}" style="width:${barW}%"></span></span>
              </div>
            </td>
            <td class="num">${shift}</td>
          </tr>
        `;
      })
      .join("");

    const platformRows = (state.bundle.mainstream_platforms || [])
      .map((p) => {
        const win = typeof p.twt_win_pct === "object" && p.twt_win_pct !== null
          ? p.twt_win_pct[state.activeCategory] ?? p.twt_win_pct.all
          : p.twt_win_pct;
        const top3 = typeof p.twt_top3_pct === "object" && p.twt_top3_pct !== null
          ? p.twt_top3_pct[state.activeCategory] ?? p.twt_top3_pct.all
          : p.twt_top3_pct;
        const w = win != null ? Math.min(100, (win / 40) * 100).toFixed(0) : 0;
        return `
          <tr>
            <td>
              <strong>${esc(p.platform)}</strong>
              <div style="font-size:11.5px;color:var(--ink-3)">${esc(p.top_rival ? "Main rival: " + p.top_rival : p.model_name)}</div>
            </td>
            <td class="num">
              <div class="bar-cell">
                <strong class="txt-twt">${win != null ? win.toFixed(1) + "%" : "—"}</strong>
                <span class="mini-track"><span class="mini-fill twt" style="width:${w}%"></span></span>
              </div>
            </td>
            <td class="num">${top3 != null ? top3.toFixed(0) + "%" : "—"}</td>
          </tr>
        `;
      })
      .join("");

    const personaRows = (state.bundle.personas || [])
      .map((p) => {
        const tagCls = p.twt_win_pct >= 45 ? "tag-good" : (p.twt_win_pct >= 20 ? "tag-neutral" : "tag-bad");
        return `
          <tr>
            <td><strong>${esc(p.name)}</strong></td>
            <td style="font-family:var(--mono);font-size:12px;color:var(--ink-2)">${esc(p.budget_inr)}</td>
            <td class="num"><span class="tag-sq ${tagCls}">${p.twt_win_pct.toFixed(1)}%</span></td>
            <td>${esc(p.top_rival)}</td>
            <td style="color:var(--ink-2);font-size:12.5px">${esc(p.key_objection)}</td>
          </tr>
        `;
      })
      .join("");

    const econList = state.activeCategory === "bars" ? UNIT_ECONOMICS_REF.bars : UNIT_ECONOMICS_REF.whey;
    const econRows = econList
      .map(
        (e) => `
        <tr class="${e.is_twt ? "twt-highlight" : ""}">
          <td>${esc(e.brand)}</td>
          <td class="num">${esc(e.price)}</td>
          <td class="num">${esc(e.per_g)}</td>
          <td>${esc(e.sweetener)}</td>
          <td><span class="tag-sq ${e.trustified === "Pass" || e.is_twt ? "tag-good" : "tag-neutral"}">${esc(e.trustified)}</span></td>
        </tr>
      `
      )
      .join("");

    return `
      <section class="memo-box">
        <div class="memo-meta-row">
          <span>DOC: TWT-GEO-2026 &middot; SCOPE: ${esc(scopeLabel().toUpperCase())}</span>
          <span>DATA: ${isLive ? "LIVE COLAB G4 RUN LOADED" : "60 BUYER PROMPTS × 5 AI APPS + 21,840 G4 GPU TESTS"}</span>
        </div>
        <h1 class="memo-title">What happens when Indian buyers ask AI which protein to buy?</h1>
        <p class="memo-tldr">
          <strong>TL;DR:</strong> Without web search, AI models prefer The Whole Truth <strong>${cat.twt_memory_share_pct.toFixed(1)}%</strong> of the time.
          Once live web search turns on, TWT drops to <span class="hl">${cat.twt_search_share_pct.toFixed(1)}% (#2 behind MuscleBlaze)</span>.
          TWT wins nearly every gut-health &amp; zero-sucralose query (68–71%), but gets filtered out on budget (&lt;₹2,500/kg) and fat-loss queries because AI pulls 3 recurring <code>r/Fitness_India</code> threads on <strong>₹/gram cost</strong> and <strong>date calories</strong>.
        </p>
      </section>

      <section class="summary-strip">
        <div class="sum-cell">
          <div class="sum-lbl">TWT #1 WIN RATE (WITH SEARCH)</div>
          <div class="sum-val txt-twt">${cat.twt_search_share_pct.toFixed(1)}%</div>
          <div class="sum-sub">In top-3 shortlist ${cat.twt_top3_shortlist_pct.toFixed(0)}% of searches</div>
        </div>
        <div class="sum-cell">
          <div class="sum-lbl">BEFORE SEARCH → WITH SEARCH</div>
          <div class="sum-val txt-bad">${cat.net_search_drag_pct.toFixed(1)} pts</div>
          <div class="sum-sub">Drops from ${cat.twt_memory_share_pct.toFixed(1)}% once Reddit loads</div>
        </div>
        <div class="sum-cell">
          <div class="sum-lbl">FAST CHAT → DEEP THINKING</div>
          <div class="sum-val">+${((cat.high_effort_win_pct || 31.6) - (cat.low_effort_win_pct || 22.8)).toFixed(1)} pts</div>
          <div class="sum-sub">${(cat.low_effort_win_pct || 22.8).toFixed(1)}% (Low) vs ${(cat.high_effort_win_pct || 31.6).toFixed(1)}% (High effort)</div>
        </div>
        <div class="sum-cell">
          <div class="sum-lbl">PROJECTED AFTER 3 FIXES</div>
          <div class="sum-val txt-good">${sim.projectedShare.toFixed(1)}%</div>
          <div class="sum-sub"><a href="#" data-goto="simulator" style="color:var(--twt)">Open Fix Calculator &rarr;</a></div>
        </div>
      </section>

      <div class="two-col">
        <section class="sheet">
          <div class="sheet-head">
            <h2 class="sheet-title">Brand Share Leaderboard</h2>
            <span class="sheet-note">% of prompts ranked #1</span>
          </div>
          <div class="table-scroll">
            <table class="grid-table">
              <thead>
                <tr>
                  <th class="num">#</th>
                  <th>Brand</th>
                  <th class="num">#1 Win Share</th>
                  <th class="num">Search Shift</th>
                </tr>
              </thead>
              <tbody>${brandRows}</tbody>
            </table>
          </div>
          <div class="field-note">
            <strong>Analyst note:</strong> Avvatar (+6.1%) and MuscleBlaze (+4.2%) <em>gain</em> share when live search turns on because Reddit threads frame them as cheaper Trustified-certified alternatives to TWT.
          </div>
        </section>

        <section class="sheet">
          <div class="sheet-head">
            <h2 class="sheet-title">TWT Score by AI App</h2>
            <span class="sheet-note">60 Indian buyer prompts</span>
          </div>
          <div class="table-scroll">
            <table class="grid-table">
              <thead>
                <tr>
                  <th>AI Platform</th>
                  <th class="num">TWT #1</th>
                  <th class="num">Top 3</th>
                </tr>
              </thead>
              <tbody>${platformRows}</tbody>
            </table>
          </div>
          <div class="field-note">
            <strong>Why Gemini is highest (28.3%):</strong> Google Gemini heavily cites YouTube <em>Trustified</em> lab-test transcripts and TWT’s own ingredient articles. ChatGPT leans harder on price-value Reddit threads.
          </div>
        </section>
      </div>

      <section class="sheet" style="margin-bottom:18px">
        <div class="sheet-head">
          <h2 class="sheet-title">Win Rate by Indian Buyer Segment</h2>
          <span class="sheet-note">8 buyer profiles tested across all prompts</span>
        </div>
        <div class="table-scroll">
          <table class="grid-table">
            <thead>
              <tr>
                <th>Buyer Profile</th>
                <th>Typical Budget</th>
                <th class="num">TWT #1 Win</th>
                <th>Who Beats TWT</th>
                <th>Main Friction Cited by AI</th>
              </tr>
            </thead>
            <tbody>${personaRows}</tbody>
          </table>
        </div>
      </section>

      <section class="sheet">
        <div class="sheet-head">
          <h2 class="sheet-title">Reference: Actual Indian Market Unit Economics (${state.activeCategory === "bars" ? "20g Bars" : "1kg Whey"})</h2>
          <span class="sheet-note">Why AI flags price/calorie trade-offs in High-Effort mode</span>
        </div>
        <div class="table-scroll">
          <table class="grid-table">
            <thead>
              <tr>
                <th>SKU</th>
                <th class="num">Street Price</th>
                <th class="num">${state.activeCategory === "bars" ? "Calories / Protein" : "Cost / g Protein"}</th>
                <th>Sweetener / Base</th>
                <th>Lab / Label Status</th>
              </tr>
            </thead>
            <tbody>${econRows}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // 2. REDDIT & YOUTUBE LINKS (EVIDENCE LOG TABLE)
  // ==========================================================================
  function renderDrivers() {
    const cits = (state.bundle.citations || []).filter(
      (c) =>
        (state.activeCategory === "all" || c.category === "all" || c.category === state.activeCategory) &&
        (state.citFilter === "all" || c.type === state.citFilter)
    );

    const rows = cits
      .map((c) => {
        const neg = c.impact_pct < 0;
        const sign = c.impact_pct > 0 ? "+" : "";
        return `
          <tr>
            <td class="num" style="white-space:nowrap">
              <span class="tag-sq ${neg ? "tag-bad" : "tag-good"}">${sign}${c.impact_pct.toFixed(1)}%</span>
            </td>
            <td>
              <div style="font-weight:600;margin-bottom:4px">${esc(c.title)}</div>
              <div style="color:var(--ink-2);font-size:12.5px;margin-bottom:4px">“${esc(c.real_quote)}”</div>
              <div style="font-family:var(--mono);font-size:11px;color:var(--ink-3)">
                ${esc(c.source_type)}${c.upvotes ? " · " + c.upvotes + " upvotes" : ""} · Hits: ${esc((c.infected_personas || []).join(", "))}
              </div>
            </td>
            <td class="num" style="white-space:nowrap">
              <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" style="color:var(--twt);font-weight:600;text-decoration:none">Open link &nearr;</a>
            </td>
          </tr>
        `;
      })
      .join("");

    return `
      <section class="sheet">
        <div class="sheet-head">
          <div>
            <h2 class="sheet-title">Exact Reddit Threads, YouTube Lab Tests &amp; Pages Moving TWT’s Rank</h2>
            <div style="font-size:12.5px;color:var(--ink-3);margin-top:2px">
              Measured via leave-one-out link removal on Colab G4 (negative = hurts TWT when present; positive = helps TWT)
            </div>
          </div>
          <div class="inline-filters">
            <button class="f-btn ${state.citFilter === "all" ? "active" : ""}" data-cf="all">All</button>
            <button class="f-btn ${state.citFilter === "poison_pill" ? "active" : ""}" data-cf="poison_pill">Hurting TWT (-)</button>
            <button class="f-btn ${state.citFilter === "kingmaker" ? "active" : ""}" data-cf="kingmaker">Helping TWT (+)</button>
          </div>
        </div>

        <div class="table-scroll">
          <table class="grid-table">
            <thead>
              <tr>
                <th class="num" style="width:90px">Share Impact</th>
                <th>Discussion / Video &amp; Extracted Quote</th>
                <th class="num" style="width:95px">Source</th>
              </tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // 3. RAW AI REPLIES (QA TEST LOG)
  // ==========================================================================
  function renderAnswers() {
    const queries = (state.bundle.query_explorer || []).filter(
      (q) => state.activeCategory === "all" || q.category === state.activeCategory
    );
    const activeQ = queries.find((q) => q.id === state.selectedQueryId) || queries[0];
    const r = (activeQ && activeQ.responses) || {};

    return `
      <div class="qa-split">
        <div class="q-list">
          ${queries
            .map(
              (q) => `
            <button class="q-row-btn ${activeQ && q.id === activeQ.id ? "active" : ""}" data-qid="${esc(q.id)}">
              <div class="q-meta">
                <span>${esc(q.id)} &middot; ${esc(q.cluster)}</span>
                <strong>${esc(q.twt_status)}</strong>
              </div>
              <div class="q-label">${esc(q.query)}</div>
            </button>`
            )
            .join("")}
        </div>

        <section class="sheet">
          ${
            activeQ
              ? `
            <div class="sheet-head">
              <div>
                <h2 class="sheet-title">${esc(activeQ.query)}</h2>
                <div style="font-size:12px;color:var(--ink-3);margin-top:2px">Most frequent #1 pick: <strong>${esc(activeQ.winner_consensus)}</strong></div>
              </div>
              <span class="tag-sq tag-neutral">${esc(activeQ.twt_status)}</span>
            </div>

            <div class="reply-log">
              <div class="reply-row">
                <div class="reply-head"><span>Google Gemini (gemini-2.5-flash + Google India Search)</span><span>Live Search</span></div>
                <div class="reply-text">${rich(r.gemini)}</div>
              </div>
              <div class="reply-row">
                <div class="reply-head"><span>ChatGPT (Web Search ON)</span><span>Live Search</span></div>
                <div class="reply-text">${rich(r.chatgpt)}</div>
              </div>
              <div class="reply-row">
                <div class="reply-head"><span>Perplexity AI</span><span>Reddit + Web</span></div>
                <div class="reply-text">${rich(r.perplexity)}</div>
              </div>
              <div class="reply-row">
                <div class="reply-head"><span>Claude (Web Search ON)</span><span>Live Search</span></div>
                <div class="reply-text">${rich(r.claude)}</div>
              </div>
              <div class="reply-row g4">
                <div class="reply-head"><span class="txt-twt">Colab G4 Wind-Tunnel: openai/gpt-oss-120b (High Thinking Effort)</span><span>96 GB GPU</span></div>
                <div class="reply-text">${rich(r.g4_high_effort)}</div>
              </div>
            </div>
          `
              : ""
          }
        </section>
      </div>
    `;
  }

  // ==========================================================================
  // 4. FIX CALCULATOR
  // ==========================================================================
  function renderSimulator() {
    const sim = calcFixMath();
    const plays = state.bundle.what_if_interventions || [];

    const items = plays
      .map((p) => {
        const checked = state.activeInterventions.has(p.id);
        const lift = state.activeCategory === "whey" && p.whey_lift_pct != null
          ? p.whey_lift_pct
          : (state.activeCategory === "bars" && p.bars_lift_pct != null ? p.bars_lift_pct : p.lift_pct);
        return `
          <label class="fix-row">
            <div style="display:flex;gap:11px;align-items:flex-start">
              <input type="checkbox" class="fix-cb" data-play="${esc(p.id)}" ${checked ? "checked" : ""} />
              <div>
                <div style="font-weight:700;margin-bottom:3px">${esc(p.title)}</div>
                <div style="font-size:12.5px;color:var(--ink-2);margin-bottom:4px">${esc(p.description || "")}</div>
                <div style="font-family:var(--mono);font-size:11px;color:var(--ink-3)">${esc(p.effort_timeline || "")} &middot; ${esc(p.target_poison_pill || "")}</div>
              </div>
            </div>
            <span class="tag-sq tag-good">+${lift.toFixed(1)}%</span>
          </label>
        `;
      })
      .join("");

    return `
      <div class="calc-layout">
        <section class="sheet">
          <div class="sheet-head">
            <h2 class="sheet-title">6 Tested Content, Community &amp; SKU Fixes</h2>
            <span class="sheet-note">Check items to simulate impact</span>
          </div>
          <div>${items}</div>
        </section>

        <aside class="calc-box">
          <div style="font-family:var(--mono);font-size:11px;color:var(--ink-3);margin-bottom:4px">SIMULATED SHARE (${esc(scopeLabel().toUpperCase())})</div>
          <div style="display:flex;align-items:baseline;gap:10px;margin-bottom:6px">
            <span style="font-family:var(--mono);font-size:32px;font-weight:700" class="txt-good">${sim.projectedShare.toFixed(1)}%</span>
            <span class="tag-sq tag-good">+${sim.lift.toFixed(1)} pts vs ${sim.base.toFixed(1)}% today</span>
          </div>
          <div style="font-size:13px;font-weight:600;margin-bottom:14px">
            Standing: ${sim.beatsRival ? "#1 (passes " + esc(sim.topRival.brand) + " at " + sim.topRival.win_share_pct.toFixed(1) + "%)" : "#2 behind " + esc(sim.topRival.brand)}
          </div>

          <div style="border-top:1px solid var(--rule);padding-top:12px;margin-top:12px">
            <div style="font-family:var(--mono);font-size:11px;color:var(--ink-3)">EST. ANNUAL REVENUE IMPACT (3.4% CONV.)</div>
            <div style="font-family:var(--mono);font-size:24px;font-weight:700;margin:3px 0">+₹${sim.revCr.toFixed(1)} Cr / yr</div>
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span>Monthly Indian AI prompts</span>
              <strong style="font-family:var(--mono)">${state.monthlyAiQueries.toLocaleString()}</strong>
            </div>
            <input type="range" class="raw-slider" id="queryVolSlider" min="50000" max="450000" step="15000" value="${state.monthlyAiQueries}" />
          </div>

          <div class="slider-row">
            <div class="slider-top">
              <span>Annual repeat buyer LTV</span>
              <strong style="font-family:var(--mono)">₹${state.annualCustomerLtvInr.toLocaleString()}</strong>
            </div>
            <input type="range" class="raw-slider" id="ltvSlider" min="2500" max="14000" step="500" value="${state.annualCustomerLtvInr}" />
          </div>
        </aside>
      </div>
    `;
  }

  // ==========================================================================
  // 5. COLAB G4 & DATA
  // ==========================================================================
  function renderEngine() {
    const rows = state.bundle.effort_matrix || [];
    const sel = rows[state.selectedEffortIdx] || rows[0] || {};
    const gpu = state.bundle.gpu_telemetry || {};

    return `
      <section class="sheet" style="margin-bottom:18px">
        <div class="sheet-head">
          <div>
            <h2 class="sheet-title">Model &amp; Reasoning Effort Breakdown (Colab G4 96 GB VRAM)</h2>
            <div style="font-size:12px;color:var(--ink-3);margin-top:2px">Click any row to view its reasoning log</div>
          </div>
          <span class="sheet-note">${esc(gpu.gpu_name || "RTX PRO 6000 Blackwell")} &middot; ${(gpu.total_simulations_executed || 21840).toLocaleString()} runs</span>
        </div>

        <div class="table-scroll">
          <table class="grid-table">
            <thead>
              <tr>
                <th>Model ID</th>
                <th>Effort Setting</th>
                <th class="num">Avg Tokens</th>
                <th class="num">Overall TWT #1</th>
                <th class="num">Gut / Clean Prompts</th>
                <th class="num">Budget / Fat-Loss</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r, i) => `
                <tr class="row-click ${i === state.selectedEffortIdx ? "row-active" : ""}" data-eidx="${i}">
                  <td>
                    <strong>${esc(r.display_name)}</strong>
                    <div style="font-family:var(--mono);font-size:11px;color:var(--ink-3)">${esc(r.model_id)}</div>
                  </td>
                  <td style="font-family:var(--mono);text-transform:uppercase">${esc(r.effort)}</td>
                  <td class="num">${r.avg_tokens}</td>
                  <td class="num"><strong>${r.overall_twt_win_pct.toFixed(1)}%</strong></td>
                  <td class="num txt-good">${r.clean_gut_win_pct.toFixed(1)}%</td>
                  <td class="num txt-bad">${r.value_cut_win_pct.toFixed(1)}%</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <div class="field-note">
          <strong>Trace [${esc(sel.model_id || "")} &middot; ${esc((sel.effort || "").toUpperCase())}]:</strong>
          ${esc(sel.cot_trace || "")}
        </div>
      </section>

      <div class="two-col" style="margin-bottom:0">
        <section class="sheet">
          <div class="sheet-head">
            <h2 class="sheet-title">Load Colab G4 Output (<code>twt_results.json</code>)</h2>
            <span class="sheet-note">From TWT_GEO_G4_WindTunnel_OptionA.ipynb</span>
          </div>
          <div class="file-drop" id="jsonDropzone">
            <strong>Click or drop <code>twt_results.json</code> here</strong>
            <div style="font-size:12px;color:var(--ink-3);margin-top:4px">Replaces preview benchmark with your live Colab G4 run</div>
          </div>
        </section>

        <section class="sheet">
          <div class="sheet-head">
            <h2 class="sheet-title">Paste Free Live Web-App Batches</h2>
            <span class="sheet-note">Option A (₹0 workflow)</span>
          </div>
          <p style="font-size:13px;color:var(--ink-2);margin-bottom:12px">
            Run our 3 ten-question batches on ChatGPT.com, Claude.ai, or Perplexity.ai and paste the returned JSON list to update the live platform table.
          </p>
          <button class="btn-solid" id="openImporterInlineBtn">Open JSON Batch Importer</button>
        </section>
      </div>
    `;
  }

  // ==========================================================================
  // CONTROLLER
  // ==========================================================================
  function goView(v) {
    state.activeView = v;
    document.querySelectorAll("#mainNavTabs .tab-item").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-view") === v);
    });
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    const root = document.getElementById("appRoot");
    if (!root) return;
    if (state.activeView === "overview") root.innerHTML = renderOverview();
    else if (state.activeView === "drivers") root.innerHTML = renderDrivers();
    else if (state.activeView === "answers") root.innerHTML = renderAnswers();
    else if (state.activeView === "simulator") root.innerHTML = renderSimulator();
    else if (state.activeView === "engine") root.innerHTML = renderEngine();
    bindView();
  }

  function readUploadedJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed.categories || !parsed.categories.all) throw new Error("Missing categories.all");
        const seed = window.TWT_DEFAULT_BUNDLE;
        const merged = Object.assign({}, seed, parsed);
        if (Array.isArray(parsed.what_if_interventions)) {
          merged.what_if_interventions = parsed.what_if_interventions.map((it) => {
            const fb = (seed.what_if_interventions || []).find((s) => s.id === it.id) || {};
            return Object.assign({}, fb, it);
          });
        }
        if (!Array.isArray(parsed.query_explorer) || !parsed.query_explorer.length) {
          merged.query_explorer = seed.query_explorer;
        }
        state.bundle = merged;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
        render();
        popToast("Loaded twt_results.json");
      } catch (err) {
        alert("JSON error: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  function bindView() {
    document.querySelectorAll("[data-goto]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        goView(a.getAttribute("data-goto"));
      });
    });

    document.querySelectorAll("[data-cf]").forEach((b) => {
      b.addEventListener("click", () => {
        state.citFilter = b.getAttribute("data-cf");
        render();
      });
    });

    document.querySelectorAll("[data-qid]").forEach((b) => {
      b.addEventListener("click", () => {
        state.selectedQueryId = b.getAttribute("data-qid");
        render();
      });
    });

    document.querySelectorAll("[data-play]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const id = cb.getAttribute("data-play");
        if (cb.checked) state.activeInterventions.add(id);
        else state.activeInterventions.delete(id);
        render();
      });
    });

    document.querySelectorAll("[data-eidx]").forEach((tr) => {
      tr.addEventListener("click", () => {
        state.selectedEffortIdx = Number(tr.getAttribute("data-eidx"));
        render();
      });
    });

    const qs = document.getElementById("queryVolSlider");
    if (qs) qs.addEventListener("input", (e) => { state.monthlyAiQueries = Number(e.target.value); render(); });

    const ls = document.getElementById("ltvSlider");
    if (ls) ls.addEventListener("input", (e) => { state.annualCustomerLtvInr = Number(e.target.value); render(); });

    const dz = document.getElementById("jsonDropzone");
    const fi = document.getElementById("jsonFileInput");
    if (dz && fi) {
      dz.addEventListener("click", () => fi.click());
      dz.addEventListener("dragover", (e) => e.preventDefault());
      dz.addEventListener("drop", (e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) readUploadedJson(e.dataTransfer.files[0]);
      });
    }

    const openImp = document.getElementById("openImporterInlineBtn");
    const modal = document.getElementById("importerModal");
    if (openImp && modal) openImp.addEventListener("click", () => modal.classList.remove("hidden"));
  }

  function downloadMd() {
    const cat = currentCat();
    const sim = calcFixMath();
    const plays = (state.bundle.what_if_interventions || [])
      .filter((p) => state.activeInterventions.has(p.id))
      .map((p, i) => `${i + 1}. ${p.title} (+${p.lift_pct}%)`)
      .join("\n");

    const md = `# TWT AI Search Teardown (${scopeLabel()})
Prepared by Mitesh | Dec 2026

- TWT #1 Win Rate (Live Search): ${cat.twt_search_share_pct}% (Top 3: ${cat.twt_top3_shortlist_pct}%)
- Before Search vs Live Search: ${cat.twt_memory_share_pct}% -> ${cat.twt_search_share_pct}% (${cat.net_search_drag_pct} pts)
- Simulated Share with Selected Fixes: ${sim.projectedShare.toFixed(1)}% (+₹${sim.revCr.toFixed(1)} Cr/yr est.)

Selected Fixes:
${plays}
`;
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "TWT_AI_Teardown_Mitesh.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    popToast("Downloaded TWT_AI_Teardown_Mitesh.md");
  }

  function init() {
    const home = document.getElementById("brandHomeLink");
    if (home) home.addEventListener("click", (e) => { e.preventDefault(); goView("overview"); });

    document.querySelectorAll("#mainNavTabs .tab-item").forEach((b) => {
      b.addEventListener("click", () => goView(b.getAttribute("data-view")));
    });

    document.querySelectorAll("#categorySwitcher .sku-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll("#categorySwitcher .sku-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.activeCategory = b.getAttribute("data-cat");
        render();
      });
    });

    const fi = document.getElementById("jsonFileInput");
    if (fi) {
      fi.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          readUploadedJson(e.target.files[0]);
          e.target.value = "";
        }
      });
    }

    const exp = document.getElementById("exportMemoBtn");
    if (exp) exp.addEventListener("click", downloadMd);

    const modal = document.getElementById("importerModal");
    const close = document.getElementById("closeImporterBtn");
    if (close && modal) close.addEventListener("click", () => modal.classList.add("hidden"));

    document.querySelectorAll("[data-copy-batch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-copy-batch");
        navigator.clipboard.writeText(OPTION_A_PROMPTS[k] || "");
        const st = document.getElementById("batchCopyToast");
        if (st) st.textContent = `Copied batch ${k}`;
      });
    });

    const apply = document.getElementById("applyImportBtn");
    if (apply) {
      apply.addEventListener("click", () => {
        const pid = document.getElementById("importPlatformSelect").value;
        const raw = document.getElementById("importJsonTextarea").value.trim();
        const fb = document.getElementById("importFeedback");
        try {
          const arr = JSON.parse(raw);
          if (!Array.isArray(arr) || !arr.length) throw new Error("Paste a non-empty JSON array");
          const calc = (rows) => {
            if (!rows.length) return { w: 0, t: 0 };
            let w = 0, t = 0;
            rows.forEach((r) => {
              const r1 = String(r.rank_1_brand || "").toLowerCase();
              const t3 = (r.top_3_brands || []).map((x) => String(x).toLowerCase());
              const win = r1.includes("whole truth") || r1 === "twt" || r.twt_rank === 1;
              if (win) w++;
              if (win || [1, 2, 3].includes(r.twt_rank) || t3.some((x) => x.includes("whole truth") || x === "twt")) t++;
            });
            return { w: Number(((100 * w) / rows.length).toFixed(1)), t: Number(((100 * t) / rows.length).toFixed(1)) };
          };
          const allS = calc(arr);
          const wr = arr.filter((r) => String(r.query_id || "").toUpperCase().startsWith("W"));
          const br = arr.filter((r) => String(r.query_id || "").toUpperCase().startsWith("B"));
          const plat = (state.bundle.mainstream_platforms || []).find((p) => p.id === pid);
          if (plat) {
            plat.status = "live_verified";
            plat.twt_win_pct = { all: allS.w, whey: wr.length ? calc(wr).w : allS.w, bars: br.length ? calc(br).w : allS.w };
            plat.twt_top3_pct = { all: allS.t, whey: wr.length ? calc(wr).t : allS.t, bars: br.length ? calc(br).t : allS.t };
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bundle));
          fb.style.color = "#15803d";
          fb.textContent = `Merged ${arr.length} rows into ${pid}.`;
          render();
          setTimeout(() => modal.classList.add("hidden"), 700);
        } catch (err) {
          fb.style.color = "#b91c1c";
          fb.textContent = err.message;
        }
      });
    }

    const reset = document.getElementById("resetDefaultDataBtn");
    if (reset) {
      reset.addEventListener("click", () => {
        localStorage.removeItem(STORAGE_KEY);
        state.bundle = JSON.parse(JSON.stringify(window.TWT_DEFAULT_BUNDLE));
        render();
        modal.classList.add("hidden");
        popToast("Reset to defaults");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    init();
    render();
  });
})();
