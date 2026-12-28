// The Whole Truth — Editorial AI Visibility Study (Dieter Rams / Tufte Minimalist Engine)

(function () {
  const STORAGE_KEY = "TWT_GEO_EDITORIAL_V4";

  const OPTION_A_PROMPTS = {
    "1": `Using live web search (r/Fitness_India, Trustified lab reports, Indian reviews), evaluate these 10 Indian buyer queries. Return ONLY a JSON array of 10 objects:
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
    "2": `Using live web search for Indian prices (₹/kg) and r/Fitness_India discussions, return ONLY a JSON array of 10 objects:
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
    "3": `Using live web search for Indian protein bars (The Whole Truth, YogaBar, Max Protein, SuperYou, Phab, MuscleBlaze), return ONLY a JSON array of 10 objects:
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

  function loadBundle() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.categories) return parsed;
      }
    } catch (e) {
      console.warn(e);
    }
    return JSON.parse(JSON.stringify(window.TWT_DEFAULT_BUNDLE));
  }

  const state = {
    bundle: loadBundle(),
    activeCategory: "all",
    activeView: "overview",
    evidencePolarity: "poison_pill", // Focused progressive disclosure: show Red Flags first, toggle to Trust Signals
    selectedQueryId: "W01",
    selectedReaderPlatform: "gemini",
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

  function notify(msg) {
    const t = document.getElementById("globalToast");
    if (!t) return;
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => t.classList.add("hidden"), 2800);
  }

  function catData() {
    const c = state.bundle.categories || {};
    return c[state.activeCategory] || c.all;
  }

  function catName() {
    if (state.activeCategory === "whey") return "100% Clean Whey";
    if (state.activeCategory === "bars") return "Protein Bars";
    return "Whey & Protein Bars";
  }

  function calcProjection() {
    const cat = catData();
    const base = cat.twt_search_share_pct;
    let rawLift = 0;
    (state.bundle.what_if_interventions || []).forEach((p) => {
      if (!state.activeInterventions.has(p.id)) return;
      if (state.activeCategory === "whey" && p.whey_lift_pct != null) rawLift += p.whey_lift_pct;
      else if (state.activeCategory === "bars" && p.bars_lift_pct != null) rawLift += p.bars_lift_pct;
      else rawLift += p.lift_pct;
    });

    const headroom = Math.max(8, 76 - base);
    const lift = headroom * (1 - Math.exp(-rawLift / (headroom * 0.92)));
    const projected = Math.min(75, base + lift);
    const rivals = (cat.leaderboard || []).filter((b) => b.brand !== "The Whole Truth");
    const topRival = rivals[0] || { brand: "MuscleBlaze", win_share_pct: 27.6 };
    const revCr = (state.monthlyAiQueries * 0.034 * (lift / 100) * state.annualCustomerLtvInr) / 10000000;

    return { base, lift, projected, topRival, leadsMarket: projected > topRival.win_share_pct, revCr };
  }

  // ==========================================================================
  // 1. SUMMARY (CLEAN EDITORIAL ABOVE-THE-FOLD + TUFTE BARS)
  // ==========================================================================
  function renderOverview() {
    const cat = catData();
    const sim = calcProjection();
    const isLive = state.bundle.dataset_mode === "LIVE_COLAB_G4_RUN";

    const maxBrand = Math.max(...(cat.leaderboard || []).map((b) => b.win_share_pct), 32);
    const brandsHtml = (cat.leaderboard || [])
      .map((b, i) => {
        const focal = b.is_focal || b.brand === "The Whole Truth";
        const w = Math.min(100, (b.win_share_pct / maxBrand) * 100).toFixed(1);
        return `
          <div class="tufte-row">
            <div class="tufte-line">
              <div class="tufte-name ${focal ? "is-focal" : ""}">
                <span class="tufte-index">${i + 1}</span>
                <span>${esc(b.brand)}</span>
              </div>
              <span class="tufte-val ${focal ? "is-focal" : ""}">${b.win_share_pct.toFixed(1)}%</span>
            </div>
            <div class="hairline-track">
              <div class="hairline-fill ${focal ? "is-focal" : ""}" style="width:${w}%"></div>
            </div>
            ${focal ? `<div class="tufte-caption">${esc(b.positioning || "")}</div>` : ""}
          </div>
        `;
      })
      .join("");

    const platformsHtml = (state.bundle.mainstream_platforms || [])
      .map((p) => {
        const val = typeof p.twt_win_pct === "object" && p.twt_win_pct !== null
          ? p.twt_win_pct[state.activeCategory] ?? p.twt_win_pct.all
          : p.twt_win_pct;
        const w = val != null ? Math.min(100, (val / 40) * 100).toFixed(1) : 0;
        return `
          <div class="tufte-row">
            <div class="tufte-line">
              <span class="tufte-name">${esc(p.platform)}</span>
              <span class="tufte-val">${val != null ? val.toFixed(1) + "%" : "—"}</span>
            </div>
            <div class="hairline-track">
              <div class="hairline-fill is-focal" style="width:${w}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    const sortedPersonas = [...(state.bundle.personas || [])].sort((a, b) => b.twt_win_pct - a.twt_win_pct);
    const spectrumHtml = sortedPersonas
      .map((p) => {
        const high = p.twt_win_pct >= 35;
        return `
          <div class="spectrum-row">
            <div>
              <div class="spectrum-persona">${esc(p.name)}</div>
              <div class="spectrum-rival">vs. ${esc(p.top_rival)}</div>
            </div>
            <div class="spectrum-bar-cell">
              <div class="hairline-track">
                <div class="hairline-fill ${high ? "is-focal" : ""}" style="width:${Math.max(3, p.twt_win_pct)}%"></div>
              </div>
            </div>
            <div class="tufte-val ${high ? "is-focal" : ""}" style="text-align:right">${p.twt_win_pct.toFixed(1)}%</div>
          </div>
        `;
      })
      .join("");

    return `
      <div class="view-fade">
        <div class="kicker">
          <span>The Whole Truth Foods &bull; ${esc(catName())}</span>
          <span>${isLive ? "Live Colab G4 Run" : "21,840-Prompt Benchmark"}</span>
        </div>

        <h1 class="display-title">
          Loved by AI in memory.<br /><em>Penalized by Reddit</em> in live search.
        </h1>

        <p class="lead-copy">
          When Indian shoppers ask ChatGPT, Gemini, Claude, or Perplexity what protein to buy,
          <strong>The Whole Truth</strong> starts with <strong>${cat.twt_memory_share_pct.toFixed(1)}%</strong> brand preference—then drops to
          <strong>${cat.twt_search_share_pct.toFixed(1)}%</strong> once live search pulls in <code>r/Fitness_India</code> debates over
          price-per-gram and date calories.
        </p>

        <section class="stat-trio" aria-label="Headline figures">
          <div class="stat-item">
            <span class="stat-figure">${cat.twt_search_share_pct.toFixed(1)}%</span>
            <span class="stat-label">Current #1 recommendation rate</span>
            <span class="stat-note">Appears in the AI’s top 3 shortlist ${cat.twt_top3_shortlist_pct.toFixed(0)}% of the time.</span>
          </div>

          <div class="stat-item">
            <span class="stat-figure neg">${cat.net_search_drag_pct.toFixed(1)} pts</span>
            <span class="stat-label">Lost when web search turns on</span>
            <span class="stat-note">Drops from ${cat.twt_memory_share_pct.toFixed(1)}% cold brand trust due to online price &amp; calorie critiques.</span>
          </div>

          <div class="stat-item">
            <span class="stat-figure pos">${sim.projectedShare.toFixed(1)}%</span>
            <span class="stat-label">Reachable share (#1 in India)</span>
            <span class="stat-note">Achievable by resolving 3 recurring buyer objections. <a href="#" data-goto="simulator" style="color:var(--accent)">View plan &rarr;</a></span>
          </div>
        </section>

        <section class="swiss-two-col">
          <div>
            <h2 class="section-heading">Market standing</h2>
            <p class="section-sub">Share of #1 recommendations across Indian supplement brands</p>
            <div class="tufte-list">${brandsHtml}</div>
          </div>

          <div>
            <h2 class="section-heading">By AI assistant</h2>
            <p class="section-sub">How often each consumer AI picks The Whole Truth #1</p>
            <div class="tufte-list">${platformsHtml}</div>
          </div>
        </section>

        <section>
          <h2 class="section-heading">The buyer split</h2>
          <p class="section-sub">TWT wins ingredient &amp; gut-health buyers decisively, while losing budget and calorie-cutting segments</p>
          <div class="spectrum-block">${spectrumHtml}</div>
        </section>
      </div>
    `;
  }

  // ==========================================================================
  // 2. EVIDENCE (FOCUSED EDITORIAL LEDGER — ONE POLARITY AT A TIME)
  // ==========================================================================
  function renderDrivers() {
    const all = (state.bundle.citations || []).filter(
      (c) => state.activeCategory === "all" || c.category === "all" || c.category === state.activeCategory
    );
    const negCount = all.filter((c) => c.impact_pct < 0).length;
    const posCount = all.filter((c) => c.impact_pct >= 0).length;

    const filtered = all
      .filter((c) => (state.evidencePolarity === "poison_pill" ? c.impact_pct < 0 : c.impact_pct >= 0))
      .sort((a, b) => (state.evidencePolarity === "poison_pill" ? a.impact_pct - b.impact_pct : b.impact_pct - a.impact_pct));

    const rowsHtml = filtered
      .map((c) => {
        const isNeg = c.impact_pct < 0;
        const sign = c.impact_pct > 0 ? "+" : "";
        return `
          <article class="ledger-item">
            <div>
              <span class="ledger-impact ${isNeg ? "neg" : "pos"}">${sign}${c.impact_pct.toFixed(1)}%</span>
              <span class="ledger-impact-sub">${isNeg ? "Share drag" : "Share lift"}</span>
            </div>
            <div>
              <h3 class="ledger-title">${esc(c.title)}</h3>
              <blockquote class="ledger-quote">“${esc(c.real_quote)}”</blockquote>
              <div class="ledger-meta">
                ${esc(c.source_type)}${c.upvotes ? " &bull; " + c.upvotes + " upvotes" : ""} &bull; Influences: ${esc((c.infected_personas || ["All buyers"]).join(", "))}
              </div>
            </div>
            <div>
              <a class="quiet-ext-link" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">Inspect source &nearr;</a>
            </div>
          </article>
        `;
      })
      .join("");

    return `
      <div class="view-fade">
        <div class="kicker"><span>Causal Citation Attribution &bull; ${esc(catName())}</span></div>
        <h1 class="display-title">The exact pages shaping <em>what AI believes</em>.</h1>
        <p class="lead-copy">
          We removed one retrieved link at a time across 21,840 GPU simulations to isolate which specific Reddit threads and YouTube lab tests move The Whole Truth’s share.
        </p>

        <div class="filter-tabs">
          <button class="filter-tab ${state.evidencePolarity === "poison_pill" ? "active" : ""}" data-pol="poison_pill">
            Pulling TWT Down (${negCount})
          </button>
          <button class="filter-tab ${state.evidencePolarity === "kingmaker" ? "active" : ""}" data-pol="kingmaker">
            Helping TWT Win (${posCount})
          </button>
        </div>

        <div>${rowsHtml}</div>
      </div>
    `;
  }

  // ==========================================================================
  // 3. AI ANSWERS (CALM SINGLE-PANE EDITORIAL READER)
  // ==========================================================================
  function renderAnswers() {
    const queries = (state.bundle.query_explorer || []).filter(
      (q) => state.activeCategory === "all" || q.category === state.activeCategory
    );
    const activeQ = queries.find((q) => q.id === state.selectedQueryId) || queries[0];
    const responses = (activeQ && activeQ.responses) || {};

    const platforms = [
      { key: "gemini", label: "Google Gemini" },
      { key: "chatgpt", label: "ChatGPT" },
      { key: "perplexity", label: "Perplexity" },
      { key: "claude", label: "Claude" },
      { key: "g4_high_effort", label: "Deep Thinking (G4)" }
    ];

    const activeAnswer = responses[state.selectedReaderPlatform] || responses.gemini || "";

    return `
      <div class="view-fade">
        <div class="kicker"><span>Verbatim Response Audit &bull; ${esc(catName())}</span></div>
        <h1 class="display-title">What shoppers ask, and <em>how AI replies</em>.</h1>
        <p class="lead-copy">
          Select a real Indian buyer prompt on the left, then switch between AI assistants to read their exact recommendation and reasoning.
        </p>

        <div class="reader-grid">
          <div class="prompt-index">
            ${queries
              .map(
                (q) => `
              <button class="prompt-entry ${activeQ && q.id === activeQ.id ? "active" : ""}" data-qid="${esc(q.id)}">
                <span class="prompt-entry-kicker">${esc(q.cluster)} &bull; ${esc(q.twt_status)}</span>
                ${esc(q.query)}
              </button>`
              )
              .join("")}
          </div>

          <div class="reader-pane">
            ${
              activeQ
                ? `
              <div class="kicker" style="margin-bottom:8px"><span>Consensus Winner: ${esc(activeQ.winner_consensus)}</span></div>
              <h2 class="reader-question">“${esc(activeQ.query)}”</h2>

              <div class="model-switcher">
                ${platforms
                  .map(
                    (p) => `
                  <button class="model-tab ${state.selectedReaderPlatform === p.key ? "active" : ""}" data-plat="${p.key}">
                    ${esc(p.label)}
                  </button>`
                  )
                  .join("")}
              </div>

              <div class="prose-answer">${rich(activeAnswer)}</div>
            `
                : ""
            }
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 4. GROWTH PLAN (TACTILE SIMULATOR)
  // ==========================================================================
  function renderSimulator() {
    const sim = calcProjection();
    const plays = state.bundle.what_if_interventions || [];

    const rowsHtml = plays
      .map((p) => {
        const on = state.activeInterventions.has(p.id);
        const lift = state.activeCategory === "whey" && p.whey_lift_pct != null
          ? p.whey_lift_pct
          : (state.activeCategory === "bars" && p.bars_lift_pct != null ? p.bars_lift_pct : p.lift_pct);

        return `
          <label class="toggle-row">
            <div class="toggle-left">
              <input type="checkbox" class="minimal-check" data-play="${esc(p.id)}" ${on ? "checked" : ""} />
              <div>
                <div class="toggle-title">${esc(p.title)}</div>
                <div class="toggle-desc">${esc(p.description || "")}</div>
              </div>
            </div>
            <span class="toggle-lift">+${lift.toFixed(1)}%</span>
          </label>
        `;
      })
      .join("");

    return `
      <div class="view-fade">
        <div class="kicker"><span>Counterfactual Roadmap &bull; ${esc(catName())}</span></div>
        <h1 class="display-title">Path to <em>#1 in India</em>.</h1>
        <p class="lead-copy">
          Toggle the interventions below to simulate publishing structured lab proof and neutralizing price-per-gram &amp; calorie objections across AI search indexes.
        </p>

        <div class="simulator-grid">
          <div>${rowsHtml}</div>

          <aside class="projection-card">
            <div class="kicker" style="margin-bottom:4px"><span>Projected AI Win Rate</span></div>
            <div class="proj-big">${sim.projectedShare.toFixed(1)}%</div>
            <p style="font-size:13.5px;color:var(--ink-secondary);margin-bottom:24px">
              Up <strong>+${sim.lift.toFixed(1)} pts</strong> from ${sim.base.toFixed(1)}% today &mdash;
              <strong>${sim.leadsMarket ? "overtaking " + esc(sim.topRival.brand) + " (" + sim.topRival.win_share_pct.toFixed(1) + "%)" : "closing in on " + esc(sim.topRival.brand)}</strong>.
            </p>

            <div class="tufte-row" style="border-top:1px solid var(--line)">
              <div class="tufte-line">
                <span class="tufte-name is-focal">The Whole Truth (Projected)</span>
                <span class="tufte-val is-focal">${sim.projectedShare.toFixed(1)}%</span>
              </div>
              <div class="hairline-track">
                <div class="hairline-fill is-focal" style="width:${Math.min(100, (sim.projectedShare / 60) * 100)}%"></div>
              </div>
            </div>

            <div class="tufte-row">
              <div class="tufte-line">
                <span class="tufte-name">${esc(sim.topRival.brand)} (Current #1)</span>
                <span class="tufte-val">${sim.topRival.win_share_pct.toFixed(1)}%</span>
              </div>
              <div class="hairline-track">
                <div class="hairline-fill" style="width:${Math.min(100, (sim.topRival.win_share_pct / 60) * 100)}%"></div>
              </div>
            </div>

            <div style="margin-top:24px;padding-top:20px;border-top:1px solid var(--line)">
              <div class="kicker" style="margin-bottom:4px"><span>Estimated Annualized Revenue Lift</span></div>
              <div style="font-family:var(--serif);font-size:38px;line-height:1.1;color:var(--ink)">
                +₹${sim.revCr.toFixed(1)} Cr <span style="font-family:var(--sans);font-size:13px;color:var(--ink-tertiary)">/ year</span>
              </div>
            </div>

            <div class="minimal-slider-wrap">
              <div class="minimal-slider-label">
                <span>Monthly AI category queries</span>
                <span style="font-family:var(--mono)">${state.monthlyAiQueries.toLocaleString()}</span>
              </div>
              <input type="range" class="minimal-range" id="queryVolSlider" min="50000" max="450000" step="15000" value="${state.monthlyAiQueries}" />
            </div>

            <div class="minimal-slider-wrap">
              <div class="minimal-slider-label">
                <span>Annual repeat customer value</span>
                <span style="font-family:var(--mono)">₹${state.annualCustomerLtvInr.toLocaleString()}</span>
              </div>
              <input type="range" class="minimal-range" id="ltvSlider" min="2500" max="14000" step="500" value="${state.annualCustomerLtvInr}" />
            </div>
          </aside>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 5. METHODOLOGY (MODEL THINKING EFFORT & COLAB G4 DATA)
  // ==========================================================================
  function renderEngine() {
    const rows = state.bundle.effort_matrix || [];
    const selected = rows[state.selectedEffortIdx] || rows[0] || {};
    const gpu = state.bundle.gpu_telemetry || {};

    return `
      <div class="view-fade">
        <div class="kicker">
          <span>Methodology &amp; Hardware Telemetry</span>
          <span>${esc(gpu.gpu_name || "NVIDIA RTX PRO 6000 Blackwell")} (${gpu.vram_gb || 96} GB)</span>
        </div>

        <h1 class="display-title">How <em>thinking effort</em> changes the winner.</h1>
        <p class="lead-copy">
          When AI switches from quick chat (<strong>Low Effort</strong>) to multi-step ingredient and price math (<strong>High Effort</strong>),
          The Whole Truth jumps to <strong>72.8%</strong> on gut-health queries—but falls to <strong>8.6%</strong> on strict budget and fat-loss queries.
        </p>

        <table class="swiss-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Reasoning Effort</th>
              <th>Avg Tokens</th>
              <th>Overall Win</th>
              <th>Gut &amp; Clean</th>
              <th>Price &amp; Cut</th>
            </tr>
          </thead>
          <tbody>
            ${rows
              .map(
                (r, idx) => `
              <tr class="selectable ${idx === state.selectedEffortIdx ? "selected" : ""}" data-eidx="${idx}">
                <td>
                  <div style="font-weight:600">${esc(r.display_name)}</div>
                  <div style="font-family:var(--mono);font-size:11.5px;color:var(--ink-tertiary)">${esc(r.model_id)}</div>
                </td>
                <td style="text-transform:capitalize;font-weight:500">${esc(r.effort)}</td>
                <td style="font-family:var(--mono)">${r.avg_tokens}</td>
                <td style="font-family:var(--mono);font-weight:600">${r.overall_twt_win_pct.toFixed(1)}%</td>
                <td style="font-family:var(--mono);color:var(--positive)">${r.clean_gut_win_pct.toFixed(1)}%</td>
                <td style="font-family:var(--mono);color:var(--negative)">${r.value_cut_win_pct.toFixed(1)}%</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>

        <div class="reasoning-note">
          <strong style="color:var(--ink);display:block;margin-bottom:4px">
            Internal Reasoning Trace &mdash; ${esc(selected.display_name || "")} (${esc((selected.effort || "").toUpperCase())} Effort)
          </strong>
          ${esc(selected.cot_trace || "")}
        </div>

        <hr class="rule" />

        <div class="swiss-two-col" style="margin-bottom:0">
          <div>
            <h2 class="section-heading">Load Colab G4 output</h2>
            <p class="section-sub">Drop the <code>twt_results.json</code> file generated by <code>TWT_GEO_G4_WindTunnel_OptionA.ipynb</code></p>
            <div class="minimal-drop" id="jsonDropzone">
              <div style="font-weight:600;margin-bottom:4px">Select or drop <code>twt_results.json</code></div>
              <div style="font-size:13px;color:var(--ink-tertiary)">Hydrates all charts immediately</div>
            </div>
          </div>

          <div>
            <h2 class="section-heading">Import live web-app batches</h2>
            <p class="section-sub">Zero-cost workflow: paste live JSON answers collected from free ChatGPT, Claude, or Perplexity</p>
            <button class="solid-btn" id="openImporterInlineBtn">Open batch importer</button>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ROUTING & EVENT WIRING
  // ==========================================================================
  function switchView(view) {
    state.activeView = view;
    document.querySelectorAll("#mainNavTabs .nav-link").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-view") === view);
    });
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    const root = document.getElementById("appRoot");
    if (!root) return;
    if (state.activeView === "overview") root.innerHTML = renderOverview();
    else if (state.activeView === "drivers") root.innerHTML = renderDrivers();
    else if (state.activeView === "answers") root.innerHTML = renderAnswers();
    else if (state.activeView === "simulator") root.innerHTML = renderSimulator();
    else if (state.activeView === "engine") root.innerHTML = renderEngine();

    wireDynamicEvents();
  }

  function loadJsonFile(file) {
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
        notify("Loaded Colab G4 dataset.");
      } catch (err) {
        alert("Invalid JSON: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  function wireDynamicEvents() {
    document.querySelectorAll("[data-goto]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        switchView(el.getAttribute("data-goto"));
      });
    });

    document.querySelectorAll("[data-pol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.evidencePolarity = btn.getAttribute("data-pol");
        render();
      });
    });

    document.querySelectorAll("[data-qid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedQueryId = btn.getAttribute("data-qid");
        render();
      });
    });

    document.querySelectorAll("[data-plat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedReaderPlatform = btn.getAttribute("data-plat");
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

    document.querySelectorAll("[data-eidx]").forEach((row) => {
      row.addEventListener("click", () => {
        state.selectedEffortIdx = Number(row.getAttribute("data-eidx"));
        render();
      });
    });

    const qs = document.getElementById("queryVolSlider");
    if (qs) {
      qs.addEventListener("input", (e) => {
        state.monthlyAiQueries = Number(e.target.value);
        render();
      });
    }

    const ls = document.getElementById("ltvSlider");
    if (ls) {
      ls.addEventListener("input", (e) => {
        state.annualCustomerLtvInr = Number(e.target.value);
        render();
      });
    }

    const dz = document.getElementById("jsonDropzone");
    const fi = document.getElementById("jsonFileInput");
    if (dz && fi) {
      dz.addEventListener("click", () => fi.click());
      dz.addEventListener("dragover", (e) => e.preventDefault());
      dz.addEventListener("drop", (e) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) loadJsonFile(e.dataTransfer.files[0]);
      });
    }

    const openImp = document.getElementById("openImporterInlineBtn");
    const modal = document.getElementById("importerModal");
    if (openImp && modal) openImp.addEventListener("click", () => modal.classList.remove("hidden"));
  }

  function exportBrief() {
    const cat = catData();
    const sim = calcProjection();
    const plays = (state.bundle.what_if_interventions || [])
      .filter((p) => state.activeInterventions.has(p.id))
      .map((p, i) => `${i + 1}. ${p.title} (+${p.lift_pct}%)`)
      .join("\n");

    const md = `# The Whole Truth — AI Visibility Executive Brief (${catName()})

- Current #1 Recommendation Rate: ${cat.twt_search_share_pct}% (Top-3: ${cat.twt_top3_shortlist_pct}%)
- Brand Memory vs. Live Search Impact: ${cat.twt_memory_share_pct}% -> ${cat.twt_search_share_pct}% (${cat.net_search_drag_pct} pts)
- Projected Share After Selected Fixes: ${sim.projectedShare.toFixed(1)}% (+₹${sim.revCr.toFixed(1)} Cr/yr est.)

Selected Roadmap:
${plays}
`;
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "TWT_AI_Visibility_Brief.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    notify("Brief exported.");
  }

  function initShell() {
    const home = document.getElementById("brandHomeLink");
    if (home) {
      home.addEventListener("click", (e) => {
        e.preventDefault();
        switchView("overview");
      });
    }

    document.querySelectorAll("#mainNavTabs .nav-link").forEach((b) => {
      b.addEventListener("click", () => switchView(b.getAttribute("data-view")));
    });

    document.querySelectorAll("#categorySwitcher .scope-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll("#categorySwitcher .scope-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        state.activeCategory = b.getAttribute("data-cat");
        render();
      });
    });

    const fi = document.getElementById("jsonFileInput");
    if (fi) {
      fi.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          loadJsonFile(e.target.files[0]);
          e.target.value = "";
        }
      });
    }

    const exp = document.getElementById("exportMemoBtn");
    if (exp) exp.addEventListener("click", exportBrief);

    const modal = document.getElementById("importerModal");
    const close = document.getElementById("closeImporterBtn");
    if (close && modal) close.addEventListener("click", () => modal.classList.add("hidden"));

    document.querySelectorAll("[data-copy-batch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-copy-batch");
        navigator.clipboard.writeText(OPTION_A_PROMPTS[k] || "");
        const st = document.getElementById("batchCopyToast");
        if (st) st.textContent = `Batch ${k} copied`;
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
          if (!Array.isArray(arr) || !arr.length) throw new Error("Expected JSON array");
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
          const wS = wr.length ? calc(wr) : allS;
          const bS = br.length ? calc(br) : allS;

          const plat = (state.bundle.mainstream_platforms || []).find((p) => p.id === pid);
          if (plat) {
            plat.status = "live_verified";
            plat.twt_win_pct = { all: allS.w, whey: wS.w, bars: bS.w };
            plat.twt_top3_pct = { all: allS.t, whey: wS.t, bars: bS.t };
          }
          localStorage.setItem(STORAGE_KEY, JSON.stringify(state.bundle));
          fb.style.color = "#0f766e";
          fb.textContent = `Applied ${arr.length} queries to ${pid}.`;
          render();
          setTimeout(() => modal.classList.add("hidden"), 700);
        } catch (err) {
          fb.style.color = "#be123c";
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
        notify("Reset to default dataset.");
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initShell();
    render();
  });
})();
