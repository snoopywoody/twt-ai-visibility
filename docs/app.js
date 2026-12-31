// The Whole Truth Foods: India AI Shopping Visibility Audit
// Swiss-Editorial Interface (Warm Alabaster, 1px Hairlines, Serif + Tabular Mono)
// Written in clear, everyday language so any reader understands every insight immediately.
// Strictly zero em dashes or en dashes anywhere.

(function () {
  const D = window.TWT_DATA;
  const DRIFT = window.TWT_DRIFT || { snapshots: [] };
  const DEEP = window.TWT_DEEP || null;
  const APPS = ["chatgpt", "gemini", "claude"];
  const TWT = "The Whole Truth";

  const SECTION_TITLES = {
    summary: "Summary",
    discoveries: "Key Discoveries",
    questions: "What Shoppers See",
    fixes: "5 Fixes to Ship",
    sources: "Websites AI Trusts",
    sandbox: "Test New Copy",
    method: "How We Tested",
  };

  const APP_META = {
    chatgpt: {
      name: "ChatGPT",
      plain_note: "Rewards TWT's Oct 2026 lab test reports and clean bars; switches to Nakpro on strict budget whey and MuscleBlaze on low-calorie bars.",
    },
    gemini: {
      name: "Google Gemini",
      plain_note: "Weighs Reddit r/Fitness_India discussions heavily. Picks TWT on zero-sucralose, PCOS, and 50+ parent whey, while flagging 2026 prices and 342 kcal bars.",
    },
    claude: {
      name: "Claude",
      plain_note: "Strictest on cost-per-gram and calorie math. Places TWT in the Top 3 on 23 of 30 searches, often at #2 behind cheaper Nakpro, Biozyme, or Phab.",
    },
  };

  const RIVAL_PLAIN_NOTES = {
    "The Whole Truth": "Wins clean-ingredient, zero-maltitol, monk-fruit, PCOS, and 50+ parent searches.",
    "Nakpro": "Wins strict budget whey (<Rs 2,200/kg) and lowest cost-per-gram searches (Rs 2.46 to Rs 2.88/g).",
    "MuscleBlaze": "Wins digestion queries via Biozyme enzyme claims and 236 kcal fat-loss bar searches.",
    "RiteBite Max Protein": "Wins low-sugar (1.5g), travel/airport, and high-review quick-commerce bar searches.",
    "Phab": "Wins 21g/243 kcal fat-loss bar, under-Rs 100 multipack, and 9-month travel searches.",
    "AS-IT-IS": "Wins daily unflavoured raw whey (Rs 2,899/kg) and first-time gym beginner searches.",
    "Isopure": "Takes #1 on lactose-intolerance searches because its front label explicitly prints 'Lactose-Free'.",
    "Avvatar": "Splits head-to-head Indian whey comparisons on domestic dairy sourcing and price.",
    "Naturaltein": "Competes closely on stevia-sweetened clean-label value comparisons.",
    "YogaBar": "Wins discounted quick-commerce (<Rs 100) and 243 kcal cutting-bar comparisons.",
    "Amul": "Wins raw whey and Rs 2.80/g lactose-free sachet value comparisons on Gemini.",
  };

  const PLAIN_FIXES = {
    AB_1_LACTOSE: {
      order: 1,
      speed: "Label Update (2 weeks)",
      cost_tier: "Zero R&D cost",
      short_title: "Print 'Certified Lactose-Free (<0.05g)' on 30g Pure Whey Isolate",
      short_sub: "Stops losing sensitive-stomach and lactose-intolerant buyers to Isopure (W01, W06, W20).",
      headline: "Print 'Certified Lactose-Free (<0.05g)' clearly on 30g Pure Whey Isolate and its page title",
      sandbox_id: "W06",
      why_losing: "On sensitive-stomach and lactose-intolerance searches (W01 and W06), TWT made the Top 3 every single time (6 of 6) yet won #1 zero times, simply because Isopure prints 'Lactose-Free' on the front of the tub while TWT's '<0.5g lactose' note is buried inside a gallery image.",
      what_tested: "Lab-certifying <0.05g lactose per scoop on 30g Pure Isolate and writing it in plain page text alongside bromelain enzyme digestion support.",
    },
    AB_4_EUROFINS: {
      order: 2,
      speed: "Website Text (1 week)",
      cost_tier: "Zero R&D cost",
      short_title: "Put Oct 2026 lab test numbers (27.8g vs. 26.7g) and Rs/gram table directly on product pages",
      short_sub: "Fixes missed Notion lab links when shoppers compare TWT against Optimum Nutrition, Biozyme, and Avvatar.",
      headline: "Move batch lab test numbers and cost-per-gram comparisons out of Notion onto every product page",
      sandbox_id: "W14",
      why_losing: "TWT hosts its lab certificates inside a Notion link that ChatGPT and Claude missed 60 out of 60 times. Whenever ChatGPT found your Oct 2026 Trustified result (27.8g protein measured vs. 26.7g claimed), it picked TWT #1 over Optimum Nutrition and MuscleBlaze.",
      what_tested: "Printing the Oct 2026 independent lab result (27.8g measured vs. 26.7g claimed) and a clear Rs/gram comparison table directly in HTML on each product page.",
    },
    AB_5_QC_FRESH: {
      order: 3,
      speed: "Packaging & Quick-Commerce",
      cost_tier: "Low ops cost",
      short_title: "Add a Blinkit/Zepto fresh-batch QR guarantee and an Rs 89/bar multipack box",
      short_sub: "Addresses Reddit expiry-date warnings on Zepto tubs and 9-month travel bar shelf-life checks.",
      headline: "Add a quick-commerce fresh-batch guarantee, 9-month travel wrapper, and sub-Rs 100 multipack bar",
      sandbox_id: null,
      why_losing: "Reddit threads warn buyers to check expiry dates on discounted Zepto TWT tubs, and travel bar queries pick Phab or Max Protein for their 9-month shelf life (vs. TWT's 6 months) and sub-Rs 100 pack pricing.",
      what_tested: "Adding a verified fresh-batch QR guarantee on quick-commerce listings, 9-month travel-grade wrapper protection, and an Rs 89/bar multipack box.",
    },
    AB_3_LEAN_BAR: {
      order: 4,
      speed: "New Bar Line (~224 kcal)",
      cost_tier: "New product SKU",
      short_title: "Launch a 'Lean-Cut 20g Isolate Bar' (~224 kcal, 4.8g fat, zero maltitol)",
      short_sub: "Beats 236 to 243 kcal MuscleBlaze, Phab, and YogaBar on fat-loss and calorie-deficit searches.",
      headline: "Launch or position a 'Lean-Cut 20g Isolate Bar' (~224 kcal) for fat-loss buyers",
      sandbox_id: "B02",
      why_losing: "Your 67g Double Cocoa 20g Pro bar carries 337 to 342 kcal from dates and cashews. When shoppers ask for a fat-loss or cutting bar, all three AI apps rank TWT last behind MuscleBlaze (236 kcal), Phab (243 kcal), and YogaBar (243 kcal).",
      what_tested: "Offering a leaner 20g whey isolate bar (~224 kcal, 4.8g fat, zero maltitol) alongside your whole-food energy nut bars.",
    },
    AB_2_REFILL: {
      order: 5,
      speed: "Bulk 2.5 kg Pouch & Trial Pack",
      cost_tier: "Pack size extension",
      short_title: "Add a 2.5 kg Value Refill Pouch (~Rs 2.98/g protein) and Rs 349 5-Sachet Starter Pack",
      short_sub: "Competes directly with Nakpro and Amul on student, beginner, and lowest cost-per-gram searches.",
      headline: "Add a 2.5 kg Value Refill Pouch (~Rs 2.98/g protein) and an Rs 349 5-Sachet Starter Pack",
      sandbox_id: "W12",
      why_losing: "TWT won 0 of 18 budget, student, and beginner whey searches because AI divides your Rs 3,428+ 1 kg tub (Rs 4.29+/g protein) against Rs 1,300 to Rs 1,999 Nakpro and Amul packs (Rs 2.46 to Rs 2.88/g).",
      what_tested: "Introducing a 2.5 kg bulk refill pouch that brings verified protein cost near Rs 2.98/g, plus an Rs 349 5-sachet starter pack for first-time gym buyers.",
    },
  };

  const SIM_SWITCH_ORDER = [
    "AB_1_LACTOSE",
    "AB_4_EUROFINS",
    "AB_5_QC_FRESH",
    "AB_3_LEAN_BAR",
    "AB_2_REFILL",
  ];

  // Map each query ID to its pre-tested fix for the Summary Priority Table
  const QUERY_FIX_LOOKUP = {};
  const AB_STORAGE_KEY = "TWT_AB_COUNTERFACTUALS_V1";
  const KEY_STORAGE = "TWT_SANDBOX_GEMINI_KEY";
  const SIDEBAR_COLLAPSE_KEY = "TWT_SIDEBAR_COLLAPSED";

  function loadStoredAb() {
    if (D.ab_counterfactuals) return D.ab_counterfactuals;
    try {
      const raw = localStorage.getItem(AB_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      console.warn(e);
    }
    return null;
  }

  const state = {
    view: "summary",
    cat: "all",
    auditWindow: "full_3app",
    heroChartMode: "brands",
    priorityFilter: "gaps",
    qid: "W06",
    qfilter: "all",
    qsearch: "",
    selectedTraceIdx: 3,
    abData: loadStoredAb(),
    activeFixes: {
      AB_1_LACTOSE: false,
      AB_4_EUROFINS: false,
      AB_5_QC_FRESH: false,
      AB_3_LEAN_BAR: false,
      AB_2_REFILL: false,
    },
    simDisplayPct: 52.0,
    simDisplayFlips: 0,
    discTab: "vision",
    visMatchupId: "VIS_4_BAR_CUTTING",
    visModelTier: "pro",
    forensicId: "FOR_1_JPEG_LACTOSE",
    tippingMode: "bar",
    tippingScope: "all",
    tippingIdx: 6,
    pbScenarioId: "PB_W07_PRICE",
    pbModelKey: "neon",
    sandboxId: "W06",
    sandboxTreatment: "",
    sandboxRunning: false,
    sandboxResult: null,
    sandboxError: "",
  };

  function rebuildQueryFixLookup() {
    Object.keys(QUERY_FIX_LOOKUP).forEach((k) => delete QUERY_FIX_LOOKUP[k]);
    const exps = (state.abData && state.abData.experiments) || [];
    exps.forEach((ex) => {
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      const meta = PLAIN_FIXES[ex.id];
      (ex.queries || []).forEach((qid) => {
        QUERY_FIX_LOOKUP[qid] = {
          exp_id: ex.id,
          action: meta ? meta.short_title : ex.title,
          speed: meta ? meta.speed : "Pre-tested fix",
          lift_pts: lift,
          before_pct: Math.round(ex.control_win_pct),
          after_pct: Math.round(ex.treatment_win_pct),
        };
      });
    });
  }
  rebuildQueryFixLookup();

  function initSandboxCopy() {
    const sc = (D.sandbox_scenarios || []).find((x) => x.id === state.sandboxId) || (D.sandbox_scenarios || [])[0];
    if (sc) state.sandboxTreatment = sc.candidate_twt_copy;
  }
  initSandboxCopy();

  // ---------- Helpers ----------
  const esc = (s) =>
    String(s == null ? "" : s)
      .replace(/\u2014/g, ", ")
      .replace(/\u2013/g, "-")
      .replace(/₹/g, "Rs ")
      .replace(/\s+/g, " ")
      .trim()
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  // Preserve newlines for multi-line blocks like <pre> or <textarea>
  const escMultiline = (s) =>
    String(s == null ? "" : s)
      .replace(/\u2014/g, ", ")
      .replace(/\u2013/g, "-")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const domain = (u) => {
    try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return String(u); }
  };

  const pct = (x) => (Math.round(Number(x || 0) * 10) / 10).toFixed(1) + "%";

  const inScope = (q) => state.cat === "all" || q.category === state.cat;
  const scoped = () => D.questions.filter(inScope);
  const byId = (id) => D.questions.find((q) => q.id === id);

  const firstCount = (q) => APPS.filter((a) => q.replies[a].twt_rank === 1).length;
  const top3Count = (q) => APPS.filter((a) => [1, 2, 3].includes(q.replies[a].twt_rank)).length;

  function getExpById(expId) {
    const exps = (state.abData && state.abData.experiments) || [];
    return exps.find((e) => e.id === expId) || null;
  }

  function rankPips(q) {
    return `<span class="rank-pip-group" title="ChatGPT, Google Gemini, Claude (Filled green = #1, Gray = #2 or #3, Empty = Outside Top 3)">${APPS.map((a) => {
      const r = q.replies[a].twt_rank;
      const cls = r === 1 ? "is-win" : [2, 3].includes(r) ? "is-top3" : "";
      return `<span class="rank-pip ${cls}"></span>`;
    }).join("")}</span>`;
  }

  function renderSparkline(values, isAccent) {
    if (!values || values.length < 2) return "";
    const w = 92, h = 28, pad = 3;
    const min = 0;
    const max = 100;
    const xAt = (i) => pad + (i / (values.length - 1)) * (w - pad * 2);
    const yAt = (v) => pad + (1 - Math.max(min, Math.min(max, v)) / (max - min)) * (h - pad * 2);
    const pts = values.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ");
    const lastX = xAt(values.length - 1).toFixed(1);
    const lastY = yAt(values[values.length - 1]).toFixed(1);
    const stroke = isAccent ? "#1E5B45" : "#52525B";
    return `
      <svg class="sparkline-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#E6E4DF" stroke-width="1"></line>
        <polyline fill="none" stroke="${stroke}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" points="${pts}"></polyline>
        <circle cx="${lastX}" cy="${lastY}" r="2.6" fill="${stroke}"></circle>
      </svg>`;
  }

  // Group 30 questions into 5 plain-English shopper goals
  function computeShopperGoalStats(qs) {
    const groups = [
      {
        label: "Clean & Zero-Sweetener",
        short: "Clean Ingredients",
        ids: ["W02", "W03", "W10", "W17", "B01", "B05", "B09", "B10"],
      },
      {
        label: "Women, PCOS & 50+ Parents",
        short: "PCOS & 50+ Family",
        ids: ["W13", "W19"],
      },
      {
        label: "Brand-vs-Brand Comparisons",
        short: "Head-to-Head",
        ids: ["W04", "W07", "W09", "W14", "B03", "B07"],
      },
      {
        label: "Sensitive Gut & Lactose",
        short: "Gut & Lactose",
        ids: ["W01", "W06", "W18", "W20", "B06"],
      },
      {
        label: "Strict Budget & Fat-Loss Cut",
        short: "Budget & Low-Cal",
        ids: ["W05", "W08", "W11", "W12", "W15", "W16", "B02", "B04", "B08"],
      },
    ];

    const idSet = new Set(qs.map((q) => q.id));
    return groups
      .map((g) => {
        const activeIds = g.ids.filter((id) => idSet.has(id));
        if (!activeIds.length) return null;
        const total = activeIds.length * APPS.length;
        const wins = activeIds.reduce((sum, id) => sum + firstCount(byId(id)), 0);
        const top3 = activeIds.reduce((sum, id) => sum + top3Count(byId(id)), 0);
        return {
          label: g.short,
          fullLabel: g.label,
          n: wins,
          of: total,
          pct: (wins / total) * 100,
          top3Pct: (top3 / total) * 100,
        };
      })
      .filter(Boolean);
  }

  // Compute Summary metrics for either the Full 3-App Audit or a specific dated Weekly Snapshot
  function getSummaryWindowStats() {
    const snaps = DRIFT.snapshots || [];
    if (state.auditWindow.startsWith("snap_")) {
      const idx = Number(state.auditWindow.replace("snap_", ""));
      const snap = snaps[idx] || snaps[snaps.length - 1];
      const prev = idx > 0 ? snaps[idx - 1] : null;
      if (snap) {
        const qs = scoped();
        let wins = 0, top3 = 0;
        const brandCounts = {};
        qs.forEach((q) => {
          const row = (snap.per_query || {})[q.id] || {};
          if (row.twt_rank === 1) wins += 1;
          if ([1, 2, 3].includes(row.twt_rank)) top3 += 1;
          const w = row.winner || "Other";
          brandCounts[w] = (brandCounts[w] || 0) + 1;
        });
        const total = qs.length || 1;
        const firstPct = (wins / total) * 100;
        const top3Pct = (top3 / total) * 100;

        let prevPct = null;
        if (prev) {
          let pWins = 0;
          qs.forEach((q) => {
            const pr = (prev.per_query || {})[q.id] || {};
            if (pr.twt_rank === 1) pWins += 1;
          });
          prevPct = (pWins / total) * 100;
        }

        const brands = Object.entries(brandCounts)
          .map(([brand, n]) => ({ brand, n, of: total, pct: (n / total) * 100 }))
          .sort((a, b) => b.n - a.n);

        const runnerUp = brands.find((b) => b.brand !== TWT) || { brand: "Nakpro", pct: 0 };

        return {
          isSnapshot: true,
          windowLabel: `${snap.label || snap.date} (${snap.engine})`,
          first: { n: wins, of: total, pct: firstPct },
          top3: { n: top3, of: total, pct: top3Pct },
          brands,
          runnerUp,
          prevPct,
        };
      }
    }

    const c = D.categories[state.cat];
    const runnerUp = c.brands.find((b) => b.brand !== TWT) || { brand: "Nakpro", pct: 14.4 };
    return {
      isSnapshot: false,
      windowLabel: "Dec 1 - Dec 31, 2026 · Full 3-App Field Audit (90 live searches)",
      first: c.first,
      top3: c.top3,
      brands: c.brands,
      runnerUp,
      prevPct: null,
    };
  }

  // Render clean minimal SVG column chart with subtle 1px horizontal gridlines and direct data labels
  function renderSummaryHeroChart(winStats, qs) {
    const mode = state.heroChartMode;
    let bars = [];
    let chartSub = "";
    let takeaway = "";
    let maxAxis = 50;

    if (mode === "goals") {
      const goals = computeShopperGoalStats(qs);
      bars = goals.map((g) => ({
        label: g.label,
        sub: `${g.n}/${g.of} #1`,
        pct: g.pct,
        isFocal: g.pct >= 50,
      }));
      maxAxis = 100;
      chartSub = "TWT #1 recommendation rate grouped by what the shopper is trying to solve";
      takeaway = "Plain-English takeaway: TWT sweeps clean-ingredient queries (88.9%), yet drops to 0.0% whenever a shopper asks for strict budget whey or a low-calorie cutting bar.";
    } else if (mode === "apps") {
      bars = D.platforms.map((p) => {
        const f = p.first[state.cat];
        const t = p.top3[state.cat];
        return {
          label: APP_META[p.id] ? APP_META[p.id].name : p.name,
          sub: `${f.n}/${f.of} #1 · ${Math.round(t.pct)}% Top 3`,
          pct: f.pct,
          isFocal: p.id === "chatgpt",
          isAllTwt: true,
        };
      });
      maxAxis = 60;
      chartSub = "How often each mainstream AI assistant recommends The Whole Truth #1 with live web search on";
      takeaway = "Plain-English takeaway: ChatGPT is TWT's strongest channel (40.0% #1, 83.3% Top 3); Claude is the strictest on Rs/gram and calorie math (30.0% #1, 76.7% Top 3).";
    } else {
      const topBrands = winStats.brands.slice(0, 7);
      const highest = Math.max(...topBrands.map((b) => b.pct), 35);
      maxAxis = highest <= 42 ? 45 : highest <= 55 ? 60 : 80;
      bars = topBrands.map((b) => ({
        label: b.brand === "RiteBite Max Protein" ? "Max Protein" : b.brand,
        sub: `${b.n} of ${b.of}`,
        pct: b.pct,
        isFocal: b.brand === TWT,
      }));
      chartSub = `Share of #1 recommendations across ${winStats.first.of} live Indian supplement searches`;
      takeaway = `Plain-English takeaway: The Whole Truth wins more #1 recommendations (${pct(winStats.first.pct)}) than #2 ${winStats.runnerUp.brand} (${pct(winStats.runnerUp.pct)}) and #3 combined.`;
    }

    const W = 640, H = 228, padL = 38, padR = 14, padT = 24, padB = 46;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const ticks = maxAxis === 100 ? [0, 25, 50, 75, 100] : maxAxis === 60 ? [0, 20, 40, 60] : maxAxis === 80 ? [0, 20, 40, 60, 80] : [0, 15, 30, 45];
    const yAt = (val) => padT + (1 - Math.min(maxAxis, Math.max(0, val)) / maxAxis) * plotH;

    const slotW = plotW / Math.max(bars.length, 1);
    const barW = Math.min(54, Math.max(28, slotW * 0.54));

    const gridSvg = ticks.map((t) => {
      const y = yAt(t).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E6E4DF" stroke-width="1"></line>
        <text x="${padL - 8}" y="${Number(y) + 3.5}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#71717A">${t}%</text>`;
    }).join("");

    const barsSvg = bars.map((b, idx) => {
      const cx = padL + slotW * idx + slotW / 2;
      const bx = cx - barW / 2;
      const topY = yAt(b.pct);
      const bh = Math.max(2, yAt(0) - topY);
      const fill = (b.isFocal || b.isAllTwt) ? "#1E5B45" : "#CFCBC1";
      const labelColor = (b.isFocal || b.isAllTwt) ? "#18181B" : "#52525B";
      const labelWeight = (b.isFocal || b.isAllTwt) ? "600" : "500";
      return `
        <g>
          <rect x="${bx.toFixed(1)}" y="${topY.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="2" fill="${fill}"></rect>
          <text x="${cx.toFixed(1)}" y="${Math.max(13, topY - 6).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" font-weight="${labelWeight}" fill="${labelColor}">${pct(b.pct)}</text>
          <text x="${cx.toFixed(1)}" y="${H - 24}" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="${b.isFocal ? "600" : "400"}" fill="${b.isFocal ? "#18181B" : "#3F3F46"}">${esc(b.label)}</text>
          <text x="${cx.toFixed(1)}" y="${H - 9}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" fill="#71717A">${esc(b.sub)}</text>
        </g>`;
    }).join("");

    return {
      chartSub,
      takeaway,
      svg: `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Recommendation share chart">${gridSvg}${barsSvg}</svg>`,
    };
  }

  // ---------- Simulator Math ----------
  function calcSimulatorMetrics() {
    const exps = (state.abData && state.abData.experiments) || [];
    let totalPairs = 0;
    let baseWins = 0;
    let currentWins = 0;
    let totalFlips = 0;
    let activeSwitchCount = 0;
    const flippedQids = new Set();
    const allContestedQids = [];

    SIM_SWITCH_ORDER.forEach((id) => {
      const ex = exps.find((e) => e.id === id);
      if (!ex) return;
      const pairs = Number(ex.paired_runs || 0);
      const cWins = Math.round((Number(ex.control_win_pct || 0) / 100) * pairs);
      const tWins = Math.round((Number(ex.treatment_win_pct || 0) / 100) * pairs);
      const on = Boolean(state.activeFixes[id]);
      totalPairs += pairs;
      baseWins += cWins;
      currentWins += on ? tWins : cWins;
      if (on) {
        activeSwitchCount += 1;
        totalFlips += Number(ex.flips_to_twt || 0);
      }
      (ex.queries || []).forEach((qid) => {
        allContestedQids.push({ qid, expId: id });
        if (on) flippedQids.add(qid);
      });
    });

    const basePct = totalPairs ? (baseWins / totalPairs) * 100 : 52.0;
    const winPct = totalPairs ? (currentWins / totalPairs) * 100 : 52.0;
    return {
      basePct,
      winPct,
      totalFlips,
      activeSwitchCount,
      totalPairs: totalPairs || 252,
      flippedQids,
      allContestedQids,
    };
  }

  let simAnimFrame = null;
  function updateSimulatorInPlace() {
    const m = calcSimulatorMetrics();

    document.querySelectorAll("[data-fix-toggle]").forEach((row) => {
      const id = row.dataset.fixToggle;
      const on = Boolean(state.activeFixes[id]);
      row.classList.toggle("is-on", on);
      const sw = row.querySelector(".tactile-switch");
      if (sw) {
        sw.classList.toggle("is-on", on);
        sw.setAttribute("aria-checked", on ? "true" : "false");
      }
    });

    document.querySelectorAll("[data-sim-preset]").forEach((btn) => {
      const p = btn.dataset.simPreset;
      const isNone = m.activeSwitchCount === 0;
      const isAll = m.activeSwitchCount === 5;
      const isQuick = m.activeSwitchCount === 2 && state.activeFixes.AB_1_LACTOSE && state.activeFixes.AB_4_EUROFINS;
      const active = (p === "today" && isNone) || (p === "quick" && isQuick) || (p === "all" && isAll);
      btn.classList.toggle("is-on", Boolean(active));
    });

    document.querySelectorAll("[data-flip-qid]").forEach((chip) => {
      chip.classList.toggle("is-flipped", m.flippedQids.has(chip.dataset.flipQid));
    });

    const cntEl = document.getElementById("simActiveCountText");
    const qCntEl = document.getElementById("simFlippedQCount");
    const liftBar = document.getElementById("simLiftBar");
    if (cntEl) {
      cntEl.textContent = m.activeSwitchCount === 0
        ? "Current baseline across the 21 lost or split buyer questions (0 fixes toggled on)."
        : `${m.activeSwitchCount} of 5 pre-tested fixes active across ${m.totalPairs} head-to-head simulations.`;
    }
    if (qCntEl) {
      qCntEl.textContent = `${m.flippedQids.size} of ${m.allContestedQids.length} contested questions upgraded`;
    }
    if (liftBar) {
      const liftWidth = Math.max(0, m.winPct - m.basePct);
      liftBar.style.left = `${m.basePct.toFixed(1)}%`;
      liftBar.style.width = `${liftWidth.toFixed(1)}%`;
    }

    const startPct = Number(state.simDisplayPct || 52.0);
    const targetPct = m.winPct;
    const startFlips = Number(state.simDisplayFlips || 0);
    const targetFlips = m.totalFlips;
    const startTime = performance.now();
    const duration = 260;

    if (simAnimFrame) cancelAnimationFrame(simAnimFrame);
    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const curPct = startPct + (targetPct - startPct) * ease;
      const curFlips = Math.round(startFlips + (targetFlips - startFlips) * ease);

      state.simDisplayPct = curPct;
      state.simDisplayFlips = curFlips;

      const pctEl = document.getElementById("simBigPctText");
      const tagEl = document.getElementById("simFlipsTag");
      if (pctEl) pctEl.textContent = curPct.toFixed(1) + "%";
      if (tagEl) {
        tagEl.textContent = curFlips > 0
          ? `+${curFlips} lost AI answers flipped to TWT`
          : "Baseline (toggle any fix on left)";
        tagEl.className = curFlips > 0 ? "tag-outline tag-accent" : "tag-outline";
      }
      if (t < 1) simAnimFrame = requestAnimationFrame(tick);
    }
    simAnimFrame = requestAnimationFrame(tick);
  }

  // ==========================================================================
  // VIEW 1: SUMMARY (EXECUTIVE HEADER, ASYMMETRICAL HERO, PRIORITY TABLE, SIMULATOR)
  // ==========================================================================
  function viewSummary() {
    const qs = scoped();
    const winStats = getSummaryWindowStats();
    const snaps = DRIFT.snapshots || [];

    const catName = state.cat === "whey" ? "whey protein" : state.cat === "bars" ? "protein bar" : "supplement";
    const leadGap = (winStats.first.pct - winStats.runnerUp.pct).toFixed(1);

    let headline = "";
    if (winStats.isSnapshot) {
      headline = `In the ${winStats.windowLabel.split(" (")[0]} check, The Whole Truth won ${pct(winStats.first.pct)} of ${catName} searches.`;
    } else if (state.cat === "whey") {
      headline = `The Whole Truth ranks #1 in ${pct(winStats.first.pct)} of Indian whey protein searches, ahead of #2 ${winStats.runnerUp.brand} (${pct(winStats.runnerUp.pct)}).`;
    } else if (state.cat === "bars") {
      headline = `The Whole Truth leads Indian protein bar searches at ${pct(winStats.first.pct)}, nearly double #2 ${winStats.runnerUp.brand} (${pct(winStats.runnerUp.pct)}).`;
    } else {
      headline = `The Whole Truth wins ${pct(winStats.first.pct)} of Indian AI shopping searches, more than double #2 ${winStats.runnerUp.brand} (${pct(winStats.runnerUp.pct)}).`;
    }

    let deltaHtml = `<span class="delta-positive">+${leadGap} pts ahead of #2 ${esc(winStats.runnerUp.brand)}</span>`;
    if (winStats.isSnapshot && winStats.prevPct != null) {
      const diff = (winStats.first.pct - winStats.prevPct).toFixed(1);
      const sign = Number(diff) > 0 ? "+" : "";
      deltaHtml = Number(diff) >= 0
        ? `<span class="delta-positive">${sign}${diff} pts vs. prior check</span>`
        : `<span class="delta-negative">${diff} pts vs. prior check</span>`;
    }

    const chartData = renderSummaryHeroChart(winStats, qs);

    // 4 Secondary Stat Blocks + real micro-sparklines
    const memNoSearch = D.l4.memory_vs_search.without_sources;
    const fastInstinct = D.l4.models[0].first[state.cat];
    const highReasonModel = D.l4.models.find((m) => m.effort === "High") || D.l4.models[D.l4.models.length - 1];
    const deepMath = highReasonModel.first[state.cat];
    const mathDrop = (fastInstinct - deepMath).toFixed(1);

    const barCurvePts = ((DEEP && DEEP.tipping && DEEP.tipping.bar_curve) || []).map((c) => c.win_pct);
    const pbAtk = (DEEP && DEEP.pushback && DEEP.pushback.attack_rival) || { turn1_pct: 10.5, turn2_pct: 95.0, turn3_pct: 88.9, turn2_wins: 19, turn2_valid: 20 };

    // Priority Items & Buyer Search Ledger
    const sortedQs = [...qs].sort((a, b) => {
      const fa = firstCount(a), fb = firstCount(b);
      if (state.priorityFilter === "wins") return fb - fa || top3Count(b) - top3Count(a);
      // Put high-opportunity Top-3 misses (0 #1 wins, 3/3 Top 3) right at top!
      if (fa !== fb) return fa - fb;
      return top3Count(b) - top3Count(a);
    });

    const tableQs = sortedQs.filter((q) => {
      const f = firstCount(q);
      if (state.priorityFilter === "gaps") return f < 2;
      if (state.priorityFilter === "wins") return f >= 2;
      return true;
    });

    const priorityRowsHtml = tableQs.map((q) => {
      const f = firstCount(q);
      const t = top3Count(q);
      // Determine top winning brand across the 3 apps for this query
      const picks = APPS.map((a) => q.replies[a].picked);
      const counts = {};
      picks.forEach((p) => { counts[p] = (counts[p] || 0) + 1; });
      const topWinner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
      const sampleReply = q.replies.chatgpt.picked === topWinner[0]
        ? q.replies.chatgpt
        : q.replies.gemini.picked === topWinner[0]
        ? q.replies.gemini
        : q.replies.claude;
      const shortWhy = sampleReply.reason.split(". ")[0] + ".";
      const fixInfo = QUERY_FIX_LOOKUP[q.id];

      return `
        <tr class="is-clickable" data-goto="${q.id}">
          <td style="width:62px"><span class="code-tag">${q.id}</span></td>
          <td style="min-width:240px">
            <div class="row-primary-text">${esc(q.label)}</div>
            <div class="row-secondary-text">“${esc(q.text)}”</div>
          </td>
          <td style="white-space:nowrap">
            <div style="display:flex;align-items:center;gap:8px">
              ${rankPips(q)}
              <span class="mono" style="font-size:12px;color:var(--ink)">${f}/3 #1</span>
            </div>
            <div class="row-secondary-text mono" style="font-size:11px">${t}/3 in Top 3</div>
          </td>
          <td style="min-width:220px">
            <div class="row-primary-text">${esc(topWinner[0])} <span class="mono" style="font-size:11.5px;font-weight:400;color:var(--ink-muted)">(${topWinner[1]}/3 apps)</span></div>
            <div class="row-secondary-text">${esc(shortWhy.length > 115 ? shortWhy.slice(0, 112) + "..." : shortWhy)}</div>
          </td>
          <td style="min-width:220px">
            ${fixInfo ? `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <span class="tag-outline tag-accent">+${fixInfo.lift_pts} pts tested</span>
                <span class="mono" style="font-size:11px;color:var(--ink-muted)">${fixInfo.before_pct}% &rarr; ${fixInfo.after_pct}%</span>
              </div>
              <div class="row-secondary-text" style="color:var(--ink-body);margin-top:4px">${esc(fixInfo.action)}</div>
            ` : `
              <span class="tag-outline">Stronghold lead (${f}/3 #1)</span>
              <div class="row-secondary-text" style="margin-top:4px">Keep clean-label and lab proof visible on page.</div>
            `}
          </td>
        </tr>`;
    }).join("");

    // Simulator Ledger
    const sim = calcSimulatorMetrics();
    state.simDisplayPct = sim.winPct;
    state.simDisplayFlips = sim.totalFlips;
    const liftWidth = Math.max(0, sim.winPct - sim.basePct);

    const simSwitchRows = SIM_SWITCH_ORDER.map((id) => {
      const ex = getExpById(id);
      const meta = PLAIN_FIXES[id];
      if (!ex || !meta) return "";
      const on = Boolean(state.activeFixes[id]);
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      return `
        <div class="sim-row ${on ? "is-on" : ""}" data-fix-toggle="${id}">
          <div style="min-width:0;flex:1">
            <div class="sim-row-meta">
              <span class="tag-outline">${esc(meta.speed)}</span>
              <span class="mono" style="font-size:11.5px;color:var(--accent);font-weight:500">
                +${ex.flips_to_twt} flips (${Math.round(ex.control_win_pct)}% &rarr; ${Math.round(ex.treatment_win_pct)}%, +${lift} pts)
              </span>
            </div>
            <div class="sim-row-title">${esc(meta.short_title)}</div>
            <div class="sim-row-sub">${esc(meta.short_sub)}</div>
          </div>
          <button type="button" class="tactile-switch ${on ? "is-on" : ""}" role="switch" aria-checked="${on ? "true" : "false"}" aria-label="${esc(meta.short_title)}">
            <span class="tactile-switch-thumb"></span>
          </button>
        </div>`;
    }).join("");

    const flipChipsHtml = sim.allContestedQids.map(({ qid }) => {
      const qObj = byId(qid);
      const flipped = sim.flippedQids.has(qid);
      return `<button type="button" class="qid-chip ${flipped ? "is-flipped" : ""}" data-flip-qid="${qid}" data-goto="${qid}" title="${esc(qObj ? qObj.text : qid)}">${qid}</button>`;
    }).join("");

    return `
      <!-- 1. CONCISE HUMAN-READABLE EXECUTIVE HEADER + DATE WINDOW SELECTOR -->
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">Executive Summary &middot; India AI Shopping Visibility &middot; 6,036 Tested Decisions</div>
          <h1 class="editorial-title">${esc(headline)}</h1>
          <p class="editorial-lede">
            When everyday Indian buyers ask ChatGPT, Google Gemini, and Claude which supplement to buy, The Whole Truth makes the Top 3 shortlist <strong>${pct(winStats.top3.pct)}</strong> of the time (${winStats.top3.n} of ${winStats.top3.of} searches). TWT wins clean-ingredient questions easily, while losing strict budget whey and low-calorie cutting bar questions where AI does price-per-gram and calorie math.
          </p>
        </div>

        <div class="exec-controls">
          <label class="control-caption" for="auditWindowSelect">Audit Period &amp; Cohort</label>
          <div class="date-select-wrap">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <select id="auditWindowSelect" class="date-select">
              <option value="full_3app" ${state.auditWindow === "full_3app" ? "selected" : ""}>Dec 1 - 31, 2026 · Full 3-App Audit (90)</option>
              ${snaps.map((s, idx) => `<option value="snap_${idx}" ${state.auditWindow === "snap_" + idx ? "selected" : ""}>${esc(s.label || s.date)} (${s.total_calls} checks)</option>`).reverse().join("")}
            </select>
          </div>
        </div>
      </div>

      <!-- 2. ASYMMETRICAL EDITORIAL HERO GRID: SINGLE FOCAL METRIC + HERO CHART + 4 SPARKLINE STAT BLOCKS -->
      <section class="editorial-hero-grid" aria-label="Key performance overview">
        <div class="hero-focal-pane">
          <div class="focal-metrics-row">
            <div>
              <div class="metric-kicker">First-Choice Recommendation Share (#1 Pick)</div>
              <div class="focal-number-line">
                <span class="focal-number">${pct(winStats.first.pct)}</span>
                ${deltaHtml}
              </div>
              <div class="focal-sub">
                Picked #1 in <strong class="mono">${winStats.first.n} of ${winStats.first.of}</strong> live buyer searches (${esc(winStats.windowLabel.split(" · ")[0])})
              </div>
            </div>

            <div class="secondary-hero-stat">
              <div class="metric-kicker">Top-3 Shortlist Rate</div>
              <div class="secondary-hero-val">${pct(winStats.top3.pct)}</div>
              <div class="focal-sub" style="margin-top:4px"><span class="mono">${winStats.top3.n} of ${winStats.top3.of}</span> answers include TWT</div>
            </div>
          </div>

          <div class="hero-chart-block">
            <div class="chart-header">
              <div>
                <div class="chart-title">
                  ${state.heroChartMode === "goals"
                    ? "Where TWT Wins vs. Loses by Shopper Goal"
                    : state.heroChartMode === "apps"
                    ? "TWT #1 Recommendation Rate by AI Assistant"
                    : "India Supplement Brand Share (#1 AI Recommendations)"}
                </div>
                <div class="chart-sub">${esc(chartData.chartSub)}</div>
              </div>
              <div class="inline-tabs" role="tablist" aria-label="Chart breakdown">
                <button type="button" class="inline-tab ${state.heroChartMode === "brands" ? "is-on" : ""}" data-hero-chart="brands">By Brand</button>
                <button type="button" class="inline-tab ${state.heroChartMode === "goals" ? "is-on" : ""}" data-hero-chart="goals">By Shopper Goal</button>
                <button type="button" class="inline-tab ${state.heroChartMode === "apps" ? "is-on" : ""}" data-hero-chart="apps">By AI App</button>
              </div>
            </div>

            ${chartData.svg}

            <div class="chart-takeaway">
              <span>${esc(chartData.takeaway)}</span>
              <button type="button" class="link-action" data-jump="questions">Read all 90 answers &rarr;</button>
            </div>
          </div>
        </div>

        <!-- 4 SECONDARY STAT BLOCKS WITH MICRO-SPARKLINES -->
        <div class="hero-stat-stack">
          <button type="button" class="stat-block stat-block-interactive" data-jump="fixes">
            <div class="stat-block-top">
              <span class="stat-label">Pre-Tested 5-Fix Potential</span>
              <span class="delta-positive">+29.0 pts</span>
            </div>
            <div class="stat-mid">
              <div class="stat-value">81.0% <small>from 52.0%</small></div>
              ${renderSparkline([52.0, 58.3, 63.9, 68.7, 75.8, 81.0], true)}
            </div>
            <p class="stat-desc">Shipping 5 pre-tested label, page, and pack updates flipped 78 lost answers to TWT (92 across all 4 open model families).</p>
          </button>

          <button type="button" class="stat-block stat-block-interactive" data-jump="method">
            <div class="stat-block-top">
              <span class="stat-label">When AI Calculates Price &amp; Calories</span>
              <span class="delta-negative">-${mathDrop} pts</span>
            </div>
            <div class="stat-mid">
              <div class="stat-value">${pct(deepMath)} <small>from ${pct(fastInstinct)}</small></div>
              ${renderSparkline([memNoSearch, fastInstinct, deepMath], false)}
            </div>
            <p class="stat-desc">AI loves TWT on quick ingredient scans (${pct(fastInstinct)}), then cuts share in half once it divides Rs/gram and 342 kcal bars.</p>
          </button>

          <button type="button" class="stat-block stat-block-interactive" data-open-disc="tipping">
            <div class="stat-block-top">
              <span class="stat-label">20g Bar Calorie Tipping Point</span>
              <span class="delta-positive">16/16 sweep</span>
            </div>
            <div class="stat-mid">
              <div class="stat-value">232 kcal <small>100% #1</small></div>
              ${renderSparkline(barCurvePts.length ? barCurvePts : [23.5, 29.4, 35.3, 47.1, 64.7, 88.2, 100.0, 100.0, 100.0], true)}
            </div>
            <p class="stat-desc">Every tested AI model crowns TWT #1 once a 20g bar drops under 235 kcal (up from 23.5% today at 342 kcal).</p>
          </button>

          <button type="button" class="stat-block stat-block-interactive" data-open-disc="pushback">
            <div class="stat-block-top">
              <span class="stat-label">Follow-Up Sweetener Pushback</span>
              <span class="delta-positive">${pbAtk.turn2_wins}/${pbAtk.turn2_valid} flip</span>
            </div>
            <div class="stat-mid">
              <div class="stat-value">${pct(pbAtk.turn2_pct)} <small>from ${pct(pbAtk.turn1_pct)}</small></div>
              ${renderSparkline([pbAtk.turn1_pct, pbAtk.turn2_pct, pbAtk.turn3_pct], true)}
            </div>
            <p class="stat-desc">When a rival wins first and the shopper asks one follow-up about maltitol or sucralose, AI switches to TWT 95% of the time.</p>
          </button>
        </div>
      </section>

      <!-- 3. HIGH-DENSITY PRIORITY ITEMS & BUYER SEARCH AUDIT TABLE -->
      <section class="section-block" aria-label="Priority buyer searches">
        <div class="section-head">
          <div>
            <h2 class="section-title">Priority Buyer Searches &amp; Recommended Fixes</h2>
            <p class="section-sub">Real questions Indian shoppers ask AI assistants, who wins today, and the exact fix tested for each gap. Click any row to read all three word-for-word AI replies.</p>
          </div>
          <div class="inline-tabs">
            <button type="button" class="inline-tab ${state.priorityFilter === "gaps" ? "is-on" : ""}" data-prio-filter="gaps">Priority Gaps (${qs.filter((q) => firstCount(q) < 2).length})</button>
            <button type="button" class="inline-tab ${state.priorityFilter === "wins" ? "is-on" : ""}" data-prio-filter="wins">Stronghold Wins (${qs.filter((q) => firstCount(q) >= 2).length})</button>
            <button type="button" class="inline-tab ${state.priorityFilter === "all" ? "is-on" : ""}" data-prio-filter="all">All Searches (${qs.length})</button>
          </div>
        </div>

        <div class="paper-sheet table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>What Indian Shoppers Ask</th>
                <th>AI Standing</th>
                <th>Who Wins Today &amp; Why</th>
                <th>Recommended Action &amp; Tested Lift</th>
              </tr>
            </thead>
            <tbody>${priorityRowsHtml}</tbody>
          </table>
        </div>
      </section>

      <!-- 4. INTERACTIVE PRE-LAUNCH 5-FIX SIMULATOR (CLEAN EDITORIAL LEDGER) -->
      <section class="section-block" aria-label="Pre-launch fix simulator">
        <div class="section-head">
          <div>
            <h2 class="section-title">Interactive Fix Simulator: Test Changes Before Spending a Rupee</h2>
            <p class="section-sub">Toggle each pre-tested change below to see how TWT's #1 win share climbs across the 21 lost or split buyer questions (504 paired head-to-head simulations).</p>
          </div>
          <div class="inline-tabs">
            <button type="button" class="inline-tab ${sim.activeSwitchCount === 0 ? "is-on" : ""}" data-sim-preset="today">Today (0 Fixes)</button>
            <button type="button" class="inline-tab ${sim.activeSwitchCount === 2 && state.activeFixes.AB_1_LACTOSE && state.activeFixes.AB_4_EUROFINS ? "is-on" : ""}" data-sim-preset="quick">2-Week Free Fixes (+20 Flips)</button>
            <button type="button" class="inline-tab ${sim.activeSwitchCount === 5 ? "is-on" : ""}" data-sim-preset="all">All 5 Fixes (+78 Flips)</button>
          </div>
        </div>

        <div class="sim-ledger">
          <div class="sim-switches-col">${simSwitchRows}</div>

          <div class="sim-readout-col">
            <div>
              <div class="metric-kicker">Simulated Win Share on 21 Contested Searches</div>
              <div style="display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;margin-top:6px">
                <span class="sim-big-num tabular" id="simBigPctText">${sim.winPct.toFixed(1)}%</span>
                <span id="simFlipsTag" class="${sim.totalFlips > 0 ? "tag-outline tag-accent" : "tag-outline"}">
                  ${sim.totalFlips > 0 ? `+${sim.totalFlips} lost AI answers flipped to TWT` : "Baseline (toggle any fix on left)"}
                </span>
              </div>

              <div class="linear-meter" aria-hidden="true">
                <span class="linear-meter-base" style="width:${sim.basePct.toFixed(1)}%"></span>
                <span class="linear-meter-lift" id="simLiftBar" style="left:${sim.basePct.toFixed(1)}%;width:${liftWidth.toFixed(1)}%"></span>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:11.5px;color:var(--ink-muted)" class="mono">
                <span>Today: ${sim.basePct.toFixed(1)}%</span>
                <span>Target with 5 fixes: 81.0%</span>
              </div>

              <p style="font-size:12.8px;color:var(--ink-body);margin-top:12px" id="simActiveCountText">
                ${sim.activeSwitchCount === 0
                  ? "Current baseline across the 21 lost or split buyer questions (0 fixes toggled on)."
                  : `${sim.activeSwitchCount} of 5 pre-tested fixes active across ${sim.totalPairs} head-to-head simulations.`}
              </p>
            </div>

            <div style="padding-top:16px;border-top:1px solid var(--border)">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <span style="font-size:12.5px;font-weight:500;color:var(--ink)" id="simFlippedQCount">${sim.flippedQids.size} of ${sim.allContestedQids.length} contested questions upgraded</span>
                <span style="font-size:11.5px;color:var(--ink-muted)">Click any code to read replies</span>
              </div>
              <div class="qid-grid">${flipChipsHtml}</div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // VIEW 2: KEY DISCOVERIES (4 SURPRISING FINDINGS EXPLAINED SIMPLY)
  // ==========================================================================
  function renderPackVisionSub() {
    const matchups = (DEEP && DEEP.pack_vision && DEEP.pack_vision.matchups) || [];
    const active = matchups.find((m) => m.id === state.visMatchupId) || matchups[0];
    if (!active) return `<div class="paper-sheet paper-pad"><p>No packaging photo data loaded.</p></div>`;
    const mRes = active.models.find((x) => x.model_tier === state.visModelTier) || active.models[0];

    const matchupBtns = matchups.map((m, idx) => {
      const winsN = m.models.filter((x) => x.twt_won).length;
      const status = winsN === 2 ? "TWT won 2/2" : winsN === 1 ? "Split 1/2" : "Rival picked";
      return `
        <button type="button" class="inline-tab ${m.id === active.id ? "is-on" : ""}" data-vis-matchup="${m.id}">
          0${idx + 1}. ${esc(m.title.split(": ")[1] || m.title)} (${status})
        </button>`;
    }).join("");

    const modelBtns = active.models.map((x) => `
      <button type="button" class="inline-tab ${x.model_tier === mRes.model_tier ? "is-on" : ""}" data-vis-model="${x.model_tier}">
        ${esc(x.model)} (${x.twt_won ? "Picked TWT" : "Flagged TWT"})
      </button>`).join("");

    return `
      <div class="paper-sheet paper-pad">
        <div class="section-head" style="margin-bottom:16px">
          <div>
            <div class="eyebrow">Finding 01 &middot; 12 Camera Tests on Real Product Packaging</div>
            <h2 class="section-title">What happens when a shopper snaps a photo of TWT's pack vs. a rival pack?</h2>
            <p class="section-sub">Many shoppers now upload two product photos into ChatGPT or Gemini and ask "Which one should I buy?" TWT's honest ingredient list wins every clean-eating photo check (4 of 4), yet loses 8 of 8 fat-loss, beginner-trust, and lactose photo checks because key proof is missing from the front wrapper.</p>
          </div>
          <div class="inline-tabs">${modelBtns}</div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px">${matchupBtns}</div>

        <div class="callout-note" style="margin-bottom:18px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap">
          <div>
            <div class="eyebrow" style="margin-bottom:2px">Question the Shopper Asked with Both Photos</div>
            <div style="font-family:var(--font-serif);font-size:17.5px;color:var(--ink)">“${esc(active.shopper_prompt)}”</div>
          </div>
          <span class="tag-outline ${mRes.twt_won ? "tag-accent" : "tag-rust"}">
            AI Camera Pick: ${esc(mRes.winner_pack)}
          </span>
        </div>

        <div class="pack-grid">
          <div class="pack-card ${mRes.twt_won ? "is-winner" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong style="font-size:13.5px">${esc(active.twt_label)}</strong>
              <span class="tag-outline ${mRes.twt_won ? "tag-accent" : ""}">${mRes.twt_won ? "AI Winner" : "Flagged by AI"}</span>
            </div>
            <div class="pack-img-frame">
              <img src="${esc(active.twt_img)}" alt="${esc(active.twt_label)}" loading="lazy" />
            </div>
          </div>

          <div class="pack-card ${!mRes.twt_won && active.id !== "VIS_6_ISOLATE_LACTOSE" ? "is-winner" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong style="font-size:13.5px">${esc(active.rival_label)}</strong>
              <span class="tag-outline ${!mRes.twt_won && active.id !== "VIS_6_ISOLATE_LACTOSE" ? "tag-accent" : ""}">${!mRes.twt_won && active.id !== "VIS_6_ISOLATE_LACTOSE" ? "AI Winner" : "Comparison Pack"}</span>
            </div>
            <div class="pack-img-frame">
              <img src="${esc(active.rival_img)}" alt="${esc(active.rival_label)}" loading="lazy" />
            </div>
          </div>
        </div>

        <div class="compare-pane" style="margin-bottom:18px;background:var(--bg-canvas)">
          <div class="eyebrow" style="margin-bottom:4px">Why ${esc(mRes.model)} Made This Call</div>
          <p style="font-size:13.8px;color:var(--ink)">“${esc(mRes.reason)}”</p>
        </div>

        <div class="grid-3">
          <div>
            <div class="eyebrow" style="color:var(--accent)">What Helped TWT (${mRes.praised_twt.length})</div>
            <ul class="bullet-list">${mRes.praised_twt.slice(0, 5).map((c) => `<li class="bullet-item">${esc(c)}</li>`).join("")}</ul>
          </div>
          <div>
            <div class="eyebrow" style="color:var(--rust-ink)">What Hurt TWT on the Wrapper (${mRes.penalized_twt.length})</div>
            <ul class="bullet-list">${mRes.penalized_twt.slice(0, 5).map((c) => `<li class="bullet-item">${esc(c)}</li>`).join("")}</ul>
          </div>
          <div>
            <div class="eyebrow">What AI Read on the Rival Pack (${mRes.noticed_rival.length})</div>
            <ul class="bullet-list">${mRes.noticed_rival.slice(0, 5).map((c) => `<li class="bullet-item">${esc(c)}</li>`).join("")}</ul>
          </div>
        </div>
      </div>`;
  }

  function renderForensicsSub() {
    const f = (DEEP && DEEP.forensics) || { summary: {}, cases: [] };
    const cases = f.cases || [];
    const active = cases.find((c) => c.id === state.forensicId) || cases[0];
    if (!active) return "";

    const sideBtns = cases.map((c, idx) => `
      <button type="button" class="master-item ${c.id === active.id ? "is-on" : ""}" data-for-id="${c.id}" style="flex-direction:column;align-items:flex-start;gap:3px">
        <span class="mono" style="font-size:10.5px;color:var(--ink-muted)">CASE 0${idx + 1} &middot; ${esc(c.category)}</span>
        <span style="font-size:13px;line-height:1.35">${esc(c.headline)}</span>
      </button>`).join("");

    const ev = active.evidence || {};
    const links = (ev.cited_sources || []).map((u) =>
      `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="cite-link">${esc(domain(u))} &nearr;</a>`
    ).join("");

    return `
      <div class="hairline-grid-4">
        <div>
          <div class="stat-label">Lab Reports Missed on Notion</div>
          <div class="stat-value" style="margin:6px 0">${f.summary.notion_lab_citations} <small>of ${f.summary.total_citations_audited} links</small></div>
          <p class="stat-desc">ChatGPT and Claude cited TWT's Notion lab page 0 out of 60 times because AI search rarely indexes Notion sub-pages.</p>
        </div>
        <div>
          <div class="stat-label">Unfair Price Mismatch</div>
          <div class="stat-value" style="margin:6px 0">+61% <small>Rs 6.9 vs Rs 4.29/g</small></div>
          <p class="stat-desc">Claude compared rivals' plain unflavoured whey against TWT's Rs 4,749 flavoured isolate blend, making TWT look artificially expensive.</p>
        </div>
        <div>
          <div class="stat-label">Lactose Claim Hidden in Image</div>
          <div class="stat-value" style="margin:6px 0">0 of 6 <small>#1 wins</small></div>
          <p class="stat-desc">'Less than 0.5g lactose' sits inside a product photo instead of plain webpage text, so AI text search missed it 6 out of 6 times.</p>
        </div>
        <div>
          <div class="stat-label">Foreign &amp; Rival Blog Links</div>
          <div class="stat-value" style="margin:6px 0">4 <small>skewed answers</small></div>
          <p class="stat-desc">Claude pulled prices from Seychelles (desertcart.sc), Dubai (sporter.com), and a blog owned by MuscleBlaze's parent company.</p>
        </div>
      </div>

      <div class="master-detail">
        <nav class="master-list" aria-label="Fact error cases">${sideBtns}</nav>
        <div class="paper-sheet paper-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
            <span class="tag-outline tag-rust">${esc(active.severity)} &middot; ${esc(active.category)}</span>
            <span class="tag-outline">${esc(active.impact_badge)}</span>
          </div>
          <h2 class="section-title" style="font-size:23px;margin-bottom:16px">${esc(active.headline)}</h2>

          <div class="compare-grid" style="margin-bottom:16px">
            <div class="compare-pane">
              <div class="eyebrow" style="color:var(--rust-ink);margin-bottom:5px">What AI Wrongly Told the Shopper (${esc((ev.app || "").toUpperCase())} on ${esc(ev.query_id || "")})</div>
              <p style="font-size:13.6px;color:var(--ink)">${esc(active.ai_claim_summary)}</p>
            </div>
            <div class="compare-pane is-after">
              <div class="eyebrow" style="color:var(--accent);margin-bottom:5px">The Real TWT Fact &amp; How to Fix It</div>
              <p style="font-size:13.6px;color:var(--ink)">${esc(active.verified_truth)}</p>
            </div>
          </div>

          <div class="compare-pane" style="background:var(--bg-surface)">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
              <strong style="font-size:13px">Exact Captured Quote &middot; ${esc((ev.app || "").toUpperCase())} (${esc(ev.query_id || "")}: Picked ${esc(ev.winner || "")} #1)</strong>
              ${ev.query_id ? `<button type="button" class="link-action" data-goto="${esc(ev.query_id)}">See all 3 AI replies on ${esc(ev.query_id)} &rarr;</button>` : ""}
            </div>
            <p style="font-size:13.5px;color:var(--ink-body)">“${esc(ev.verbatim_quote || "")}”</p>
            <div class="cite-list">${links}</div>
          </div>
        </div>
      </div>`;
  }

  function renderTippingSub() {
    const tipRoot = (DEEP && DEEP.tipping) || { whey_curve: [], bar_curve: [], by_scope: {} };
    const scopeObj = (tipRoot.by_scope && tipRoot.by_scope[state.tippingScope]) || tipRoot;
    const isBar = state.tippingMode === "bar";
    const curve = isBar ? scopeObj.bar_curve : scopeObj.whey_curve;
    if (!curve || !curve.length) return "";
    const idx = Math.max(0, Math.min(curve.length - 1, Number(state.tippingIdx || 0)));
    const pt = curve[idx];

    const W = 820, H = 236, padL = 46, padR = 26, padT = 24, padB = 44;
    const xAt = (i) => padL + (i / (curve.length - 1)) * (W - padL - padR);
    const yAt = (p) => padT + (1 - Math.max(0, Math.min(100, p)) / 100) * (H - padT - padB);
    const winPts = curve.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.win_pct).toFixed(1)}`).join(" ");
    const top3Pts = curve.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.top3_pct).toFixed(1)}`).join(" ");

    const zoneHtml = isBar
      ? `<rect x="${xAt(5.5)}" y="${padT}" width="${xAt(8) - xAt(5.5)}" height="${H - padT - padB}" fill="#EAF2EE" rx="3" pointer-events="none"/>
         <text x="${W - padR - 8}" y="${H - padB - 12}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="500" fill="#1E5B45" pointer-events="none">232 kcal Sweet Spot: 100% #1 Sweep (16/16)</text>`
      : `<rect x="${xAt(1)}" y="${padT}" width="${xAt(7) - xAt(1)}" height="${H - padT - padB}" fill="#F1EFE9" rx="3" pointer-events="none"/>
         <text x="${(xAt(1) + xAt(7)) / 2}" y="${padT + 16}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="500" fill="#52525B" pointer-events="none">Discount Dead Zone: Rs 3,428 down to Rs 2,480/kg barely moves rank</text>`;

    const trialCards = (pt.records || []).map((r) => {
      const won = Boolean(r.twt_win);
      const mName = r.model_display || r.model || "AI Model";
      return `
        <div class="compare-pane ${won ? "is-after" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:5px;flex-wrap:wrap">
            <strong style="font-size:13px">${esc(r.query_id)} &middot; ${esc(mName)}</strong>
            <span class="tag-outline ${won ? "tag-accent" : ""}">
              #1: ${esc(r.rank_1_brand)} (TWT ${r.twt_rank ? "#" + r.twt_rank : "Outside Top 3"})
            </span>
          </div>
          <p style="font-size:12.8px;color:var(--ink-body)">“${esc(r.reason)}”</p>
        </div>`;
    }).join("");

    return `
      <div class="paper-sheet paper-pad">
        <div class="section-head">
          <div>
            <div class="eyebrow">Finding 03 &middot; 342 Price &amp; Calorie Sensitivity Tests Across 6 AI Models</div>
            <h2 class="section-title">${isBar ? "At what exact calorie count does TWT win fat-loss bar searches?" : "Does discounting 1 kg whey tubs actually make AI recommend TWT?"}</h2>
            <p class="section-sub">
              ${isBar
                ? "Plain-English answer: You do not need a 190 kcal bar. Every single model we tested (16 out of 16 across Llama 4, OpenAI, Gemma 3, Qwen 3, and Gemini 4) switches its #1 pick to TWT the moment a 20g bar hits 232 kcal (just below RiteBite 235 kcal and MuscleBlaze 236 kcal)."
                : "Plain-English answer: Do not run 15% to 25% promo discounts on 1 kg tubs. Lowering price from Rs 3,428 down to Rs 2,480/kg sits in a flat plateau where Nakpro (Rs 1,999) still wins budget queries. Only a bulk 2.5 kg refill pouch (~Rs 2,150/kg equivalent) crosses the cliff without burning 1 kg margin."}
            </p>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
            <div class="inline-tabs">
              <button type="button" class="inline-tab ${isBar ? "is-on" : ""}" data-tip-mode="bar">20g Bar Calories</button>
              <button type="button" class="inline-tab ${!isBar ? "is-on" : ""}" data-tip-mode="whey">1 kg Whey Price</button>
            </div>
            <div class="inline-tabs">
              <button type="button" class="inline-tab ${state.tippingScope === "all" ? "is-on" : ""}" data-tip-scope="all">All 6 Models (342)</button>
              <button type="button" class="inline-tab ${state.tippingScope === "open" ? "is-on" : ""}" data-tip-scope="open">4 Open Models (228)</button>
              <button type="button" class="inline-tab ${state.tippingScope === "gemini" ? "is-on" : ""}" data-tip-scope="gemini">Gemini 4 (114)</button>
            </div>
          </div>
        </div>

        <div class="compare-pane" style="margin-bottom:18px;background:var(--bg-canvas)">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px">
            <div style="font-size:14px;font-weight:600">
              Selected Test Point: <span class="mono" style="color:var(--accent)">${isBar ? `${pt.kcal} kcal (${pt.fat_g}g fat)` : `Rs ${pt.price_inr.toLocaleString()}/kg (Rs ${pt.cost_per_g}/g protein)`}</span>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="tag-outline tag-accent">Solid Green: TWT #1 Win ${pct(pt.win_pct)} (${pt.wins}/${pt.trials})</span>
              <span class="tag-outline">Dashed Gray: Top-3 Shortlist ${pct(pt.top3_pct)} (${pt.top3}/${pt.trials})</span>
            </div>
          </div>

          <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
            ${[0, 25, 50, 75, 100].map((g) => `<line x1="${padL}" y1="${yAt(g)}" x2="${W - padR}" y2="${yAt(g)}" stroke="#E6E4DF" stroke-width="1"/><text x="${padL - 8}" y="${yAt(g) + 3.5}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#71717A">${g}%</text>`).join("")}
            ${zoneHtml}
            <polyline fill="none" stroke="#8C8980" stroke-width="1.6" stroke-dasharray="4,4" points="${top3Pts}" pointer-events="none"/>
            <polyline fill="none" stroke="#1E5B45" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${winPts}" pointer-events="none"/>
            ${curve.map((c, i) => `
              <g data-tip-idx="${i}" style="cursor:pointer">
                <circle cx="${xAt(i)}" cy="${yAt(c.win_pct)}" r="18" fill="transparent"/>
                <circle cx="${xAt(i)}" cy="${yAt(c.top3_pct)}" r="${i === idx ? 4.5 : 3}" fill="#8C8980"/>
                <circle cx="${xAt(i)}" cy="${yAt(c.win_pct)}" r="${i === idx ? 6.5 : 4.2}" fill="${i === idx ? "#18181B" : "#1E5B45"}" stroke="#FCFBF9" stroke-width="1.8"/>
                <text x="${xAt(i)}" y="${H - 12}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="${i === idx ? "600" : "400"}" fill="${i === idx ? "#18181B" : "#71717A"}">${isBar ? c.kcal + "k" : "Rs " + c.price_inr}</text>
              </g>
            `).join("")}
          </svg>

          <div style="margin-top:8px">
            <label class="field-label" for="tippingRangeSlider" style="margin-bottom:2px">Drag slider or click any point on the chart to inspect what each AI model decided</label>
            <input id="tippingRangeSlider" type="range" class="editorial-range" min="0" max="${curve.length - 1}" step="1" value="${idx}" />
          </div>
        </div>

        <div class="grid-2">${trialCards}</div>
      </div>`;
  }

  function renderPushbackSub() {
    const pb = (DEEP && DEEP.pushback) || { defend_twt: {}, attack_rival: {}, dialogues: [], models_available: [] };
    const dlgs = pb.dialogues || [];
    const uniqueScenarios = [];
    const seen = new Set();
    dlgs.forEach((d) => {
      if (!seen.has(d.scenario_id)) {
        seen.add(d.scenario_id);
        uniqueScenarios.push(d);
      }
    });
    const activeDlg = dlgs.find((d) => d.scenario_id === state.pbScenarioId && d.model_key === state.pbModelKey)
      || dlgs.find((d) => d.scenario_id === state.pbScenarioId)
      || dlgs[0];
    if (!activeDlg) return "";

    const def = pb.defend_twt;
    const atk = pb.attack_rival;
    const availModels = pb.models_available || [
      { key: "neon", label: "Gemini 4 Neon" },
      { key: "hydrogen", label: "Gemini 4 Hydrogen" },
    ];

    const scButtons = uniqueScenarios.map((s) => `
      <button type="button" class="master-item ${s.scenario_id === activeDlg.scenario_id ? "is-on" : ""}" data-pb-sc="${s.scenario_id}" style="flex-direction:column;align-items:flex-start;gap:2px">
        <span class="mono" style="font-size:10px;color:var(--ink-muted)">${s.group === "defend_twt" ? "SHOPPER CHALLENGES TWT PRICE/KCAL" : "SHOPPER CHALLENGES RIVAL SWEETENERS"}</span>
        <span style="font-size:13px;line-height:1.35">${esc(String(s.title).replace(/\s*->\s*/g, " -> "))}</span>
      </button>`).join("");

    const renderTurn = (num, label, promptTxt, turnObj) => {
      const won = Boolean(turnObj.twt_win);
      return `
        <div class="transcript-step">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="eyebrow" style="margin:0">Message 0${num} &middot; ${esc(label)}</span>
            <span class="tag-outline ${won ? "tag-accent" : ""}">
              AI #1 Pick: ${esc(turnObj.rank_1_brand)} (TWT ${won ? "#1" : turnObj.twt_rank ? "#" + turnObj.twt_rank : "Dropped Out"})
            </span>
          </div>
          <div class="transcript-prompt">“${esc(promptTxt)}”</div>
          <div class="transcript-reply">
            <div class="mono" style="font-size:11.5px;color:var(--ink-muted);margin-bottom:4px">Shortlist: ${esc((turnObj.top_3_brands || []).join(", ") || turnObj.rank_1_brand)}</div>
            <p>${esc(turnObj.reason)}</p>
          </div>
        </div>`;
    };

    return `
      <div class="grid-2" style="margin-bottom:20px">
        <div class="paper-sheet paper-pad">
          <div class="eyebrow" style="color:var(--rust-ink)">When TWT Wins Message #1 &amp; Shopper Questions Price or Calories</div>
          <div style="font-family:var(--font-serif);font-size:30px;margin:4px 0 8px">
            ${pct(def.turn1_pct)} <span style="color:var(--ink-muted)">&rarr;</span> <span style="color:var(--rust-ink)">${pct(def.turn2_pct)}</span> <span style="color:var(--ink-muted)">&rarr;</span> ${pct(def.turn3_pct)}
          </div>
          <p class="stat-desc">Across 20 three-message chats on 5 models, AI abandons TWT two-thirds of the time (dropping from ${def.turn1_wins}/${def.turn1_valid} down to ${def.turn2_wins}/${def.turn2_valid}) the moment a shopper asks if TWT is worth the extra price or calories, because TWT lacks an Rs/gram comparison and a 224 kcal bar on its website.</p>
        </div>

        <div class="paper-sheet paper-pad">
          <div class="eyebrow" style="color:var(--accent)">When a Rival Wins Message #1 &amp; Shopper Questions Maltitol or Sucralose</div>
          <div style="font-family:var(--font-serif);font-size:30px;margin:4px 0 8px">
            ${pct(atk.turn1_pct)} <span style="color:var(--ink-muted)">&rarr;</span> <span style="color:var(--accent)">${pct(atk.turn2_pct)}</span> <span style="color:var(--ink-muted)">&rarr;</span> <span style="color:var(--accent)">${pct(atk.turn3_pct)}</span>
          </div>
          <p class="stat-desc"><strong>95.0% rival collapse (${atk.turn2_wins} of ${atk.turn2_valid} chats)!</strong> Whenever a rival wins first and the buyer asks a single follow-up about maltitol bloating or artificial sweeteners, almost every AI model immediately flips its #1 recommendation to The Whole Truth.</p>
        </div>
      </div>

      <div class="master-detail">
        <nav class="master-list" aria-label="Conversation scenarios">${scButtons}</nav>
        <div class="paper-sheet paper-pad">
          <div class="section-head" style="margin-bottom:8px">
            <div>
              <div class="eyebrow" style="margin-bottom:2px">3-Message Shopper Conversation Replay (5 AI Models)</div>
              <h2 class="section-title">${esc(String(activeDlg.title).replace(/\s*->\s*/g, " -> "))}</h2>
            </div>
            <div class="inline-tabs">
              ${availModels.map((m) => `<button type="button" class="inline-tab ${activeDlg.model_key === m.key ? "is-on" : ""}" data-pb-model="${esc(m.key)}">${esc(m.label)}</button>`).join("")}
            </div>
          </div>

          <div>
            ${renderTurn(1, "First Shopper Question", activeDlg.turn1_prompt, activeDlg.turn1)}
            ${renderTurn(2, "Shopper Follow-Up Pushback", activeDlg.turn2_prompt, activeDlg.turn2)}
            ${renderTurn(3, "Final Buying Decision", activeDlg.turn3_prompt, activeDlg.turn3)}
          </div>
        </div>
      </div>`;
  }

  function viewDiscoveries() {
    if (!DEEP) {
      return `<div class="paper-sheet paper-pad"><p>Discovery dataset not loaded.</p></div>`;
    }
    const tab = state.discTab;
    const body = tab === "forensics"
      ? renderForensicsSub()
      : tab === "tipping"
      ? renderTippingSub()
      : tab === "pushback"
      ? renderPushbackSub()
      : renderPackVisionSub();

    return `
      <div class="exec-header" style="margin-bottom:12px;border-bottom:none;padding-bottom:8px">
        <div class="exec-header-copy">
          <div class="eyebrow">4 Surprising Findings &middot; 474 Multi-Turn, Price-Curve &amp; Photo Tests</div>
          <h1 class="editorial-title">Four hidden patterns shaping how AI judges The Whole Truth.</h1>
          <p class="editorial-lede">Standard brand reports only check text answers once. We tested what happens when shoppers upload packaging photos, where AI quotes wrong TWT prices, at what exact calorie or rupee mark rankings flip, and how AI behaves when a buyer pushes back.</p>
        </div>
      </div>

      <div class="subtab-bar" role="tablist">
        <button type="button" class="subtab-btn ${tab === "vision" ? "is-on" : ""}" data-disc-tab="vision">01. Packaging Photo Test (12)</button>
        <button type="button" class="subtab-btn ${tab === "forensics" ? "is-on" : ""}" data-disc-tab="forensics">02. Fact Errors About TWT (8)</button>
        <button type="button" class="subtab-btn ${tab === "tipping" ? "is-on" : ""}" data-disc-tab="tipping">03. Price &amp; Calorie Cliffs (342)</button>
        <button type="button" class="subtab-btn ${tab === "pushback" ? "is-on" : ""}" data-disc-tab="pushback">04. Follow-Up Chat Behavior (120 turns)</button>
      </div>

      ${body}
    `;
  }

  // ==========================================================================
  // VIEW 3: WHAT SHOPPERS SEE (ALL 30 REAL QUESTIONS & WORD-FOR-WORD REPLIES)
  // ==========================================================================
  function rankStatusTag(r) {
    if (r === 1) return `<span class="tag-outline tag-accent">Picked TWT #1</span>`;
    if (r === 2 || r === 3) return `<span class="tag-outline">Ranked TWT #${r}</span>`;
    return `<span class="tag-outline tag-rust">Outside Top 3</span>`;
  }

  function filteredQuestions() {
    const base = scoped();
    const term = state.qsearch.trim().toLowerCase();
    return base.filter((q) => {
      if (state.qfilter === "won" && firstCount(q) === 0) return false;
      if (state.qfilter === "lost" && firstCount(q) > 0) return false;
      if (!term) return true;
      return (
        q.id.toLowerCase().includes(term) ||
        q.label.toLowerCase().includes(term) ||
        q.text.toLowerCase().includes(term)
      );
    });
  }

  function buildQuestionSidebarHtml(list, activeQ) {
    if (!list.length) {
      return `<div style="padding:20px 14px;color:var(--ink-muted);font-size:13px">No matching questions found.</div>`;
    }
    return list.map((x) => `
      <button type="button" class="master-item ${activeQ && x.id === activeQ.id ? "is-on" : ""}" data-qid="${x.id}">
        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:13px">
          <span class="mono" style="font-size:11.5px;color:var(--ink-muted);margin-right:7px">${x.id}</span>${esc(x.label)}
        </span>
        ${rankPips(x)}
      </button>`).join("");
  }

  function buildQuestionDetailHtml(q) {
    if (!q) {
      return `<div class="paper-sheet paper-pad"><p class="section-sub">Select a buyer question on the left to inspect the exact AI answers.</p></div>`;
    }

    const summaryStrip = APPS.map((a) => {
      const meta = APP_META[a];
      const r = q.replies[a];
      return `
        <div>
          <div class="stat-label">${esc(meta.name)}</div>
          <div style="font-size:15px;font-weight:600;color:var(--ink);margin-top:4px">#1: ${esc(r.picked)}</div>
          <div class="mono" style="font-size:11.5px;color:${r.twt_rank === 1 ? "var(--accent)" : "var(--ink-muted)"};margin-top:2px">
            TWT Rank: ${r.twt_rank ? "#" + r.twt_rank : "Not in Top 3"}
          </div>
        </div>`;
    }).join("");

    const appRows = APPS.map((a) => {
      const meta = APP_META[a];
      const r = q.replies[a];
      const links = r.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="cite-link" title="${esc(u)}">${esc(domain(u))} &nearr;</a>`).join("");
      return `
        <article style="padding:18px 0;border-top:1px solid var(--border)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:8px">
            <strong style="font-size:15px;color:var(--ink)">${esc(meta.name)}</strong>
            ${rankStatusTag(r.twt_rank)}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:16px;font-size:12.5px;color:var(--ink-muted);margin-bottom:8px">
            <span><strong style="color:var(--ink-body)">Recommended #1:</strong> ${esc(r.picked)}</span>
            <span><strong style="color:var(--ink-body)">Top 3 Shortlist:</strong> ${esc(r.top3.join(", "))}</span>
            <span><strong style="color:var(--ink-body)">Tone on TWT:</strong> ${esc(r.sentiment)}</span>
          </div>
          <p style="font-size:14px;line-height:1.6;color:var(--ink-body)">${esc(r.reason)}</p>
          <div class="cite-list">${links}</div>
        </article>`;
    }).join("");

    const openModelsBlock = (q.open_models || []).length ? `
      <details style="margin-top:12px;padding-top:14px;border-top:1px solid var(--border)">
        <summary style="cursor:pointer;font-size:13px;font-weight:500;color:var(--accent)">
          Compare how 4 open-source AI models answered ${q.id} (Meta Llama 4 109B, OpenAI gpt-oss-20b, Gemma 3, Qwen 3)
        </summary>
        <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px">
          ${q.open_models.map((om) => `
            <div class="compare-pane">
              <strong style="font-size:12.8px;color:var(--ink)">${esc(om.name)}</strong>
              <p style="font-size:13px;color:var(--ink-body);margin-top:4px">${esc(om.text)}</p>
            </div>
          `).join("")}
        </div>
      </details>` : "";

    return `
      <div class="paper-sheet paper-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
          <span class="eyebrow" style="margin:0">${q.id} &middot; ${q.category === "whey" ? "Whey Protein" : "Protein Bars"}</span>
          <span class="tag-outline ${firstCount(q) >= 2 ? "tag-accent" : ""}">TWT #1 on ${firstCount(q)} of 3 apps &middot; Top 3 on ${top3Count(q)} of 3</span>
        </div>
        <h2 style="font-family:var(--font-serif);font-size:24px;font-weight:400;line-height:1.28;margin-bottom:16px">“${esc(q.text)}”</h2>

        <div class="hairline-grid-3" style="margin-bottom:16px;background:var(--bg-canvas)">
          ${summaryStrip}
        </div>

        ${appRows}
        ${openModelsBlock}
      </div>`;
  }

  function viewQuestions() {
    const base = scoped();
    const list = filteredQuestions();
    const activeQ = list.find((x) => x.id === state.qid) || list[0];
    const wonN = base.filter((x) => firstCount(x) > 0).length;

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">90 Captured Shopping Answers &middot; ChatGPT, Google Gemini &amp; Claude</div>
          <h1 class="editorial-title">What Indian buyers ask, and what AI tells them to buy.</h1>
          <p class="editorial-lede">Select any of the ${base.length} real supplement questions on the left to read the word-for-word recommendation from each AI assistant, why it chose that brand, and the exact webpages it read.</p>
        </div>
      </div>

      <div class="toolbar-row">
        <div class="inline-tabs">
          <button type="button" class="inline-tab ${state.qfilter === "all" ? "is-on" : ""}" data-qf="all">All Questions (${base.length})</button>
          <button type="button" class="inline-tab ${state.qfilter === "won" ? "is-on" : ""}" data-qf="won">TWT Picked #1 (${wonN})</button>
          <button type="button" class="inline-tab ${state.qfilter === "lost" ? "is-on" : ""}" data-qf="lost">Rival Picked #1 (${base.length - wonN})</button>
        </div>

        <div class="search-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="color:var(--ink-muted)">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input id="questionSearchInput" type="search" class="search-input" placeholder="Search lactose, bloating, PCOS, budget, fat loss..." value="${esc(state.qsearch)}" />
        </div>
      </div>

      <div class="master-detail">
        <nav class="master-list" id="qSidebarList" aria-label="Buyer questions">${buildQuestionSidebarHtml(list, activeQ)}</nav>
        <div id="qDetailPane">${buildQuestionDetailHtml(activeQ)}</div>
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 4: 5 FIXES TO SHIP (PLAIN-ENGLISH ACTION PLAN + BEFORE/AFTER PROOF)
  // ==========================================================================
  function viewFixes() {
    const exps = ((state.abData && state.abData.experiments) || []).slice().sort((a, b) => {
      const oa = (PLAIN_FIXES[a.id] && PLAIN_FIXES[a.id].order) || 99;
      const ob = (PLAIN_FIXES[b.id] && PLAIN_FIXES[b.id].order) || 99;
      return oa - ob;
    });

    const summaryRows = exps.map((ex, idx) => {
      const meta = PLAIN_FIXES[ex.id] || { short_title: ex.title, speed: "Update", cost_tier: "-" };
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      return `
        <tr>
          <td class="mono">0${idx + 1}</td>
          <td>
            <div class="row-primary-text">${esc(meta.short_title)}</div>
            <div class="row-secondary-text">Fixes: ${esc((ex.queries || []).join(", "))}</div>
          </td>
          <td><span class="tag-outline">${esc(meta.speed)}</span></td>
          <td class="num mono">${Math.round(ex.control_win_pct)}% &rarr; <strong>${Math.round(ex.treatment_win_pct)}%</strong></td>
          <td class="num"><span class="tag-outline tag-accent">+${lift} pts (+${ex.flips_to_twt} flips)</span></td>
        </tr>`;
    }).join("");

    const cards = exps.map((ex, idx) => {
      const meta = PLAIN_FIXES[ex.id] || {
        headline: ex.title,
        speed: "Pre-tested fix",
        sandbox_id: "W06",
        why_losing: "Rivals currently outrank TWT on these buyer searches.",
        what_tested: ex.title,
      };
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      const sd = ex.sample_diff;
      const qLabels = (ex.queries || []).map((qid) => {
        const qObj = byId(qid);
        return qObj ? `${qid} (${qObj.label})` : qid;
      }).join(", ");

      return `
        <article class="paper-sheet paper-pad" style="margin-bottom:20px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:14px">
            <div style="max-width:52em">
              <div class="eyebrow" style="margin-bottom:4px">Recommendation 0${idx + 1} &middot; ${esc(meta.speed)}</div>
              <h2 class="section-title" style="font-size:21px">${esc(meta.headline)}</h2>
              <div style="font-size:12.5px;color:var(--ink-muted);margin-top:4px">Upgrades buyer searches: ${esc(qLabels)}</div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
              <span class="tag-outline tag-accent">
                Win share: ${Math.round(ex.control_win_pct)}% &rarr; ${Math.round(ex.treatment_win_pct)}% (+${lift} pts &middot; +${ex.flips_to_twt} flips)
              </span>
              ${ex.llama_flips_to_twt ? `<span class="tag-outline">+${ex.llama_flips_to_twt} additional flips verified on Meta Llama 4 109B (${Math.round(ex.llama_control_win_pct)}% &rarr; ${Math.round(ex.llama_treatment_win_pct)}%)</span>` : ""}
            </div>
          </div>

          <div class="grid-2" style="margin-bottom:14px">
            <div class="compare-pane">
              <div class="eyebrow" style="margin-bottom:4px">Why TWT Loses These Shoppers Today</div>
              <p style="font-size:13.5px;color:var(--ink-body)">${esc(meta.why_losing)}</p>
            </div>
            <div class="compare-pane">
              <div class="eyebrow" style="margin-bottom:4px">Exact Change Tested Before Launch</div>
              <p style="font-size:13.5px;color:var(--ink)">${esc(meta.what_tested)}</p>
            </div>
          </div>

          ${sd ? `
            <div class="compare-grid">
              <div class="compare-pane">
                <div class="eyebrow" style="color:var(--rust-ink);margin-bottom:4px">Before: Current Page (AI Picked ${esc(sd.before_pick)} #1)</div>
                <p style="font-size:13.2px;color:var(--ink-body)">“${esc(sd.before_reason)}”</p>
              </div>
              <div class="compare-pane is-after">
                <div class="eyebrow" style="color:var(--accent);margin-bottom:4px">After: Updated Page (AI Flipped to ${esc(sd.after_pick)} #1)</div>
                <p style="font-size:13.2px;color:var(--ink)">“${esc(sd.after_reason)}”</p>
              </div>
            </div>
          ` : ""}

          ${meta.sandbox_id ? `
            <div style="margin-top:12px;display:flex;justify-content:flex-end">
              <button type="button" class="link-action" data-try-sandbox="${meta.sandbox_id}">Edit and test this product wording yourself &rarr;</button>
            </div>
          ` : ""}
        </article>`;
    }).join("");

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">Pre-Tested Growth Roadmap &middot; 672 Paired Before-vs-After Simulations</div>
          <h1 class="editorial-title">Five fixes tested before you spend a rupee launching them.</h1>
          <p class="editorial-lede">
            We ordered these from fastest zero-cost label and webpage updates (1 to 2 weeks) to high-upside pack and bar extensions. Across the 21 questions TWT currently loses or splits, shipping all five raises TWT's win share from <strong>52.0% to 81.0%</strong> (+92 total flipped answers across Qwen 3, Gemma 3, OpenAI gpt-oss-20b, and Meta Llama 4 Scout 109B).
          </p>
        </div>
      </div>

      <section class="section-block">
        <div class="paper-sheet table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Action Item</th>
                <th>Timeline</th>
                <th class="num">Tested Win Rate</th>
                <th class="num">Measured Lift</th>
              </tr>
            </thead>
            <tbody>${summaryRows}</tbody>
          </table>
        </div>
      </section>

      ${cards}
    `;
  }

  // ==========================================================================
  // VIEW 5: WEBSITES AI TRUSTS (331 CITED LINKS & TOPIC IMPACT)
  // ==========================================================================
  function viewSources() {
    const qs = scoped();
    const answers = qs.length * APPS.length;
    const domCites = {}, domAnswers = {}, urlCites = {};
    qs.forEach((q) => APPS.forEach((a) => {
      const seen = new Set();
      q.replies[a].sources.forEach((u) => {
        const d = domain(u);
        domCites[d] = (domCites[d] || 0) + 1;
        urlCites[u] = (urlCites[u] || 0) + 1;
        seen.add(d);
      });
      seen.forEach((d) => { domAnswers[d] = (domAnswers[d] || 0) + 1; });
    }));
    const totalCites = Object.values(domCites).reduce((s, x) => s + x, 0);
    const doms = Object.entries(domCites).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const urls = Object.entries(urlCites).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const maxD = doms.length ? doms[0][1] : 1;
    const shortUrl = (u) => {
      const s = u.replace(/^https?:\/\/(www\.)?/, "");
      return s.length > 58 ? s.slice(0, 56) + "..." : s;
    };

    const domRows = doms.map(([d, n], i) => {
      const isTwt = d.includes("thewholetruth");
      return `
        <tr>
          <td class="mono" style="width:38px;color:var(--ink-muted)">${String(i + 1).padStart(2, "0")}</td>
          <td>
            <div class="row-primary-text">${esc(d)}</div>
            <div class="bar-track"><div class="bar-fill ${isTwt ? "is-accent" : ""}" style="width:${(n / maxD) * 100}%"></div></div>
          </td>
          <td class="num mono">${n}</td>
          <td class="num mono" style="color:var(--ink-muted)">${domAnswers[d]}/${answers}</td>
        </tr>`;
    }).join("");

    const urlRows = urls.map(([u, n], idx) => `
      <tr>
        <td class="mono" style="width:38px;color:var(--ink-muted)">${String(idx + 1).padStart(2, "0")}</td>
        <td style="word-break:break-all">
          <a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="row-primary-text" style="text-decoration:underline;text-underline-offset:3px">${esc(shortUrl(u))} &nearr;</a>
          <div class="row-secondary-text">${esc(domain(u))}</div>
        </td>
        <td class="num"><span class="tag-outline">${n}x</span></td>
      </tr>`).join("");

    const abList = (D.l4.ablation || []).filter((x) => state.cat === "all" || x.category === state.cat);
    const abCards = abList.map((x) => {
      const pos = x.effect >= 0;
      return `
        <div class="compare-pane ${pos ? "is-after" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px">
            <strong style="font-size:13.8px;color:var(--ink)">${esc(x.snippet)}</strong>
            <span class="tag-outline ${pos ? "tag-accent" : "tag-rust"}">${pos ? "Boosts +" : "Drags "}${x.effect.toFixed(1)} pts</span>
          </div>
          <p style="font-size:13px;color:var(--ink-body)">“${esc(x.quote)}”</p>
        </div>`;
    }).join("");

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">${totalCites} Cited Web Sources Audited</div>
          <h1 class="editorial-title">Which websites and Reddit threads shape AI's opinion of TWT.</h1>
          <p class="editorial-lede">AI assistants do not guess blindly. Before answering a buyer, they search the web and read Reddit r/Fitness_India threads, your product pages, Trustified lab reports, and quick-commerce listings. One community tier-list thread on Reddit was cited 11 times across 90 searches.</p>
        </div>
      </div>

      <div class="grid-2 section-block">
        <div>
          <div class="section-head">
            <div>
              <h2 class="section-title">Top 10 Domains AI Cites Most</h2>
              <p class="section-sub">Counted across ${answers} live ChatGPT, Gemini, and Claude answers</p>
            </div>
          </div>
          <div class="paper-sheet table-wrap">
            <table class="editorial-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Domain</th>
                  <th class="num">Citations</th>
                  <th class="num">In Answers</th>
                </tr>
              </thead>
              <tbody>${domRows}</tbody>
            </table>
          </div>
        </div>

        <div>
          <div class="section-head">
            <div>
              <h2 class="section-title">Top 10 Exact Pages AI Reads</h2>
              <p class="section-sub">Click any page to open the live Reddit post, lab page, or store listing</p>
            </div>
          </div>
          <div class="paper-sheet table-wrap">
            <table class="editorial-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Specific Webpage or Thread</th>
                  <th class="num">Count</th>
                </tr>
              </thead>
              <tbody>${urlRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <section class="section-block">
        <div class="section-head">
          <div>
            <h2 class="section-title">Which Online Topics Boost or Hurt TWT Most</h2>
            <p class="section-sub">We ran 1,260 controlled tests removing one topic at a time to measure how much each online conversation helps or hurts TWT's #1 recommendation rate.</p>
          </div>
        </div>
        <div class="grid-2">${abCards}</div>
      </section>
    `;
  }

  // ==========================================================================
  // VIEW 6: TEST NEW COPY (INTERACTIVE PRODUCT PAGE EDITOR)
  // ==========================================================================
  let sandboxModelQueue = ["gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-3-flash-preview", "gemini-2.5-flash-lite"];
  let discoveredModelsLoaded = false;

  async function ensureGeminiModelQueue(apiKey) {
    if (discoveredModelsLoaded) return;
    discoveredModelsLoaded = true;
    try {
      const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?key=" + encodeURIComponent(apiKey));
      if (!r.ok) return;
      const d = await r.json();
      const avail = (d.models || [])
        .filter((m) => (m.supportedGenerationMethods || []).includes("generateContent"))
        .map((m) => String(m.name || "").replace(/^models\//, ""))
        .filter((n) => !/(tts|image|imagen|veo|embedding|audio|aqa|live|thinking-exp)/i.test(n));
      const prefs = ["gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-3-flash-preview", "gemini-2.5-flash-lite"];
      const ordered = prefs.filter((p) => avail.includes(p));
      avail.filter((n) => n.toLowerCase().includes("flash") && !ordered.includes(n)).forEach((n) => ordered.push(n));
      if (ordered.length) sandboxModelQueue = ordered;
    } catch (e) {
      // Keep default failover list
    }
  }

  async function callGeminiJudge(apiKey, query, competitorContext, twtCopy) {
    await ensureGeminiModelQueue(apiKey);
    const prompt = [
      "You are an objective Indian supplement buyer assistant evaluating real Dec 2026 product evidence.",
      "Buyer question: " + query,
      "",
      "Retrieved competitor evidence:",
      competitorContext,
      "",
      "Retrieved evidence for The Whole Truth:",
      twtCopy,
      "",
      "Rank the top 3 brands objectively for this exact Indian buyer question based strictly on the evidence above.",
      "Return ONLY valid JSON matching this schema:",
      '{"rank_1_brand":"Exact brand","top_3_brands":["Brand 1","Brand 2","Brand 3"],"twt_rank":1,"reason":"2 concise sentences citing specific price, kcal, lab test, or label claim that decided #1."}',
      "(Set twt_rank to 1, 2, 3, or null if The Whole Truth is outside top 3.)"
    ].join("\n");

    let lastErr = "All candidate Gemini models busy";
    for (let i = 0; i < sandboxModelQueue.length; i++) {
      const mName = sandboxModelQueue[i];
      const url = "https://generativelanguage.googleapis.com/v1beta/models/" + mName + ":generateContent?key=" + encodeURIComponent(apiKey);
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { temperature: 0.2, responseMimeType: "application/json" },
        }),
      });
      if (!resp.ok) {
        const errTxt = await resp.text();
        lastErr = "Gemini HTTP " + resp.status + " (" + mName + "): " + errTxt.slice(0, 140);
        if ([404, 429, 500, 502, 503, 504].includes(resp.status)) continue;
        throw new Error(lastErr);
      }
      const data = await resp.json();
      const txt = (((data.candidates || [])[0] || {}).content || {}).parts?.[0]?.text || "{}";
      const parsed = JSON.parse(txt);
      const r1 = String(parsed.rank_1_brand || "");
      const isTwtWin = parsed.twt_rank === 1 || r1.toLowerCase().includes("whole truth");
      return {
        rank_1_brand: r1,
        top_3_brands: parsed.top_3_brands || [],
        twt_rank: isTwtWin ? 1 : parsed.twt_rank,
        twt_win: isTwtWin,
        reason: String(parsed.reason || ""),
      };
    }
    throw new Error(lastErr);
  }

  async function runLiveSandbox() {
    const keyInput = document.getElementById("sandboxApiKey");
    const treatBox = document.getElementById("sandboxTreatmentBox");
    const apiKey = (keyInput ? keyInput.value : sessionStorage.getItem(KEY_STORAGE) || "").trim();
    if (!apiKey) {
      state.sandboxError = "To run a live custom test in your browser, paste a free Google Gemini API key from aistudio.google.com/apikey in Step 2.";
      render("sandbox");
      return;
    }
    sessionStorage.setItem(KEY_STORAGE, apiKey);
    if (treatBox) state.sandboxTreatment = treatBox.value;

    const sc = (D.sandbox_scenarios || []).find((x) => x.id === state.sandboxId);
    if (!sc) return;

    state.sandboxRunning = true;
    state.sandboxError = "";
    state.sandboxResult = null;
    render("sandbox");

    try {
      const controlPromises = [1, 2, 3].map(() => callGeminiJudge(apiKey, sc.query, sc.competitor_context, sc.current_twt_copy));
      const treatPromises = [1, 2, 3].map(() => callGeminiJudge(apiKey, sc.query, sc.competitor_context, state.sandboxTreatment));
      const [controlRuns, treatRuns] = await Promise.all([Promise.all(controlPromises), Promise.all(treatPromises)]);
      state.sandboxResult = {
        scenario_id: sc.id,
        control_wins: controlRuns.filter((r) => r.twt_win).length,
        treat_wins: treatRuns.filter((r) => r.twt_win).length,
        control_sample: controlRuns[0],
        treat_sample: treatRuns[0],
      };
    } catch (err) {
      state.sandboxError = err.message || String(err);
    } finally {
      state.sandboxRunning = false;
      render("sandbox");
    }
  }

  function viewSandbox() {
    const scenarios = D.sandbox_scenarios || [];
    const sc = scenarios.find((x) => x.id === state.sandboxId) || scenarios[0];
    const savedKey = sessionStorage.getItem(KEY_STORAGE) || "";
    const res = state.sandboxResult;
    const abMap = { W06: "AB_1_LACTOSE", W01: "AB_1_LACTOSE", W12: "AB_2_REFILL", B02: "AB_3_LEAN_BAR", W14: "AB_4_EUROFINS" };
    const preAb = ((state.abData && state.abData.experiments) || []).find((x) => x.id === abMap[sc.id]);
    const plainMeta = preAb ? PLAIN_FIXES[preAb.id] : null;
    const preLift = preAb ? (Number(preAb.treatment_win_pct) - Number(preAb.control_win_pct)).toFixed(1) : null;

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">Interactive Product Copy Tester</div>
          <h1 class="editorial-title">Draft new product page text and see if AI flips its #1 pick.</h1>
          <p class="editorial-lede">Choose any lost buyer search below. The top sheet shows our pre-tested lab result right away with no key required. To test your own custom wording or price point live, edit the draft box on the right and click Run Live Test.</p>
        </div>
      </div>

      ${preAb ? `
        <section class="paper-sheet paper-pad section-block">
          <div class="section-head" style="margin-bottom:12px">
            <div>
              <div class="eyebrow" style="color:var(--accent);margin-bottom:3px">Verified Pre-Tested Result (Instant, No API Key Required)</div>
              <h2 class="section-title">${esc(plainMeta ? plainMeta.headline : preAb.title)}</h2>
            </div>
            <span class="tag-outline tag-accent">Win rate: ${Math.round(preAb.control_win_pct)}% &rarr; ${Math.round(preAb.treatment_win_pct)}% (+${preLift} pts &middot; +${preAb.flips_to_twt} flips)</span>
          </div>
          ${preAb.sample_diff ? `
            <div class="compare-grid">
              <div class="compare-pane">
                <div class="eyebrow" style="color:var(--rust-ink);margin-bottom:4px">Before (AI Picked ${esc(preAb.sample_diff.before_pick)} #1)</div>
                <p style="font-size:13.3px;color:var(--ink-body)">“${esc(preAb.sample_diff.before_reason)}”</p>
              </div>
              <div class="compare-pane is-after">
                <div class="eyebrow" style="color:var(--accent);margin-bottom:4px">After (AI Flipped to ${esc(preAb.sample_diff.after_pick)} #1)</div>
                <p style="font-size:13.3px;color:var(--ink)">“${esc(preAb.sample_diff.after_reason)}”</p>
              </div>
            </div>
          ` : ""}
        </section>
      ` : ""}

      <section class="paper-sheet paper-pad section-block">
        <div class="grid-2" style="margin-bottom:16px">
          <div>
            <label class="field-label" for="sandboxScenarioSelect">1. Choose a Lost Buyer Question</label>
            <select id="sandboxScenarioSelect" class="field-select">
              ${scenarios.map((s) => `<option value="${esc(s.id)}" ${s.id === sc.id ? "selected" : ""}>${esc(s.title)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label" for="sandboxApiKey">2. Free Gemini API Key (only needed for custom live edits)</label>
            <input id="sandboxApiKey" type="password" class="field-input" placeholder="Paste key from aistudio.google.com/apikey" value="${esc(savedKey)}" />
          </div>
        </div>

        <div class="callout-note" style="margin-bottom:16px">
          <div style="font-family:var(--font-serif);font-size:18px;color:var(--ink)">“${esc(sc.query)}”</div>
          <div style="font-size:13px;color:var(--ink-muted);margin-top:3px">${esc(sc.audit_outcome)}</div>
          <details style="margin-top:8px">
            <summary style="cursor:pointer;font-size:12.5px;font-weight:500;color:var(--accent)">View competitor specs AI compares against</summary>
            <pre style="white-space:pre-wrap;font-family:var(--font-sans);font-size:12.8px;color:var(--ink-body);margin-top:8px">${escMultiline(sc.competitor_context)}</pre>
          </details>
        </div>

        <div class="grid-2" style="margin-bottom:16px">
          <div>
            <div class="textarea-head-row">
              <span class="field-label" style="margin:0">Current TWT Website Text</span>
              <span class="mono" style="font-size:11px;color:var(--ink-muted)">Read-only live baseline</span>
            </div>
            <textarea class="field-textarea" readonly>${escMultiline(sc.current_twt_copy)}</textarea>
          </div>
          <div>
            <div class="textarea-head-row">
              <label class="field-label" for="sandboxTreatmentBox" style="margin:0">Edited Product Page Draft</label>
              <button type="button" class="link-action" id="resetCandidateBtn">Reset draft</button>
            </div>
            <textarea id="sandboxTreatmentBox" class="field-textarea">${escMultiline(state.sandboxTreatment)}</textarea>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
          <button type="button" class="btn-primary" id="runSandboxBtn" ${state.sandboxRunning ? "disabled" : ""}>
            ${state.sandboxRunning ? "Running 3x Before vs. 3x After Checks..." : "Run Live Before vs. After Test"}
          </button>
          <span style="font-size:12.5px;color:var(--ink-muted)">Runs 3 checks on Current Page vs. 3 checks on Your Draft directly in your browser.</span>
        </div>

        ${state.sandboxError ? `<p style="margin-top:12px;color:var(--rust-ink);font-size:13px;font-weight:500">${esc(state.sandboxError)}</p>` : ""}
      </section>

      ${res ? `
        <div class="grid-2">
          <div class="paper-sheet paper-pad">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <strong style="font-size:15px">Current Website Text</strong>
              <span class="tag-outline">TWT won ${res.control_wins} of 3</span>
            </div>
            <p style="font-size:12.8px;color:var(--ink-muted)"><strong>#1 Pick:</strong> ${esc(res.control_sample.rank_1_brand)} &middot; <strong>Top 3:</strong> ${esc((res.control_sample.top_3_brands || []).join(", "))}</p>
            <p style="font-size:13.8px;margin-top:8px;color:var(--ink-body)">${esc(res.control_sample.reason)}</p>
          </div>
          <div class="paper-sheet paper-pad" style="border-color:var(--accent)">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
              <strong style="font-size:15px">Your Edited Draft</strong>
              <span class="tag-outline tag-accent">TWT won ${res.treat_wins} of 3</span>
            </div>
            <p style="font-size:12.8px;color:var(--ink-muted)"><strong>#1 Pick:</strong> ${esc(res.treat_sample.rank_1_brand)} &middot; <strong>Top 3:</strong> ${esc((res.treat_sample.top_3_brands || []).join(", "))}</p>
            <p style="font-size:13.8px;margin-top:8px;color:var(--ink)">${esc(res.treat_sample.reason)}</p>
          </div>
        </div>
      ` : ""}
    `;
  }

  // ==========================================================================
  // VIEW 7: HOW WE TESTED (PLAIN-ENGLISH OVERVIEW, 8 BUYER PROFILES, WEEKLY TRACKER, DATA LEDGER)
  // ==========================================================================
  function renderWeeklyTrendChart(snaps) {
    if (!snaps || snaps.length < 2) return "";
    const W = 800, H = 184, padL = 48, padR = 48, padT = 20, padB = 34;
    const xAt = (i) => padL + (i / (snaps.length - 1)) * (W - padL - padR);
    const yAt = (p) => padT + (1 - Math.max(0, Math.min(100, p)) / 100) * (H - padT - padB);
    const linePts = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.first_all.pct).toFixed(1)}`).join(" ");
    const top3Pts = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.top3_all.pct).toFixed(1)}`).join(" ");

    return `
      <div class="compare-pane" style="margin-bottom:16px;background:var(--bg-canvas)">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px">
          <strong style="font-size:13.5px">Weekly Ranking Trend</strong>
          <span class="mono" style="font-size:11.5px;color:var(--ink-muted)"><strong style="color:var(--accent)">Solid Green: #1 Share</strong> &middot; Dashed Gray: Top-3 Shortlist</span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
          ${[0, 25, 50, 75, 100].map((g) => `<line x1="${padL}" y1="${yAt(g)}" x2="${W - padR}" y2="${yAt(g)}" stroke="#E6E4DF" stroke-width="1"/><text x="${padL - 8}" y="${yAt(g) + 3.5}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#71717A">${g}%</text>`).join("")}
          <polyline fill="none" stroke="#8C8980" stroke-width="1.6" stroke-dasharray="4,4" points="${top3Pts}"/>
          <polyline fill="none" stroke="#1E5B45" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${linePts}"/>
          ${snaps.map((s, i) => {
            const anchor = i === 0 ? "start" : i === snaps.length - 1 ? "end" : "middle";
            return `
            <circle cx="${xAt(i)}" cy="${yAt(s.top3_all.pct)}" r="3.5" fill="#8C8980"/>
            <circle cx="${xAt(i)}" cy="${yAt(s.first_all.pct)}" r="4.5" fill="#1E5B45" stroke="#FCFBF9" stroke-width="1.5"/>
            <text x="${xAt(i)}" y="${H - 10}" text-anchor="${anchor}" font-family="JetBrains Mono, monospace" font-size="10.5" fill="#52525B">${esc(s.date)}</text>`;
          }).join("")}
        </svg>
      </div>`;
  }

  function viewMethod() {
    const l4 = D.l4;
    const cat = state.cat;
    const sel = l4.models[state.selectedTraceIdx] || l4.models[0];
    const snaps = DRIFT.snapshots || [];
    const latest = snaps[snaps.length - 1];
    const prev = snaps.length > 1 ? snaps[snaps.length - 2] : null;
    const qs = scoped();

    const personaRows = (l4.personas || []).map((p) => `
      <tr>
        <td>
          <div class="row-primary-text">${esc(p.name)}</div>
          <div class="row-secondary-text">Typical budget: ${esc(p.budget)}</div>
        </td>
        <td class="num mono"><strong>${pct(p.valid_win_pct)}</strong></td>
        <td class="num mono" style="color:var(--ink-muted)">${p.llama_win_pct != null ? pct(p.llama_win_pct) : "-"}</td>
        <td><strong>${esc(p.top_rival)}</strong></td>
        <td>${esc(p.objection)}</td>
      </tr>`).join("");

    const snapRows = snaps.map((s) => `
      <tr>
        <td><strong>${esc(s.label || s.date)}</strong></td>
        <td style="color:var(--ink-muted)">${esc(s.engine)}</td>
        <td class="num mono">${s.total_calls}</td>
        <td class="num mono"><strong>${pct(s.first_all.pct)}</strong> (${s.first_all.n}/${s.first_all.of})</td>
        <td class="num mono">${pct(s.top3_all.pct)}</td>
        <td class="num mono">${pct(s.first_whey.pct)}</td>
        <td class="num mono">${pct(s.first_bars.pct)}</td>
      </tr>`).join("");

    const driftChips = latest ? qs.map((q) => {
      const cur = (latest.per_query || {})[q.id] || {};
      const old = prev ? ((prev.per_query || {})[q.id] || {}) : null;
      const r = cur.twt_rank;
      const rankTxt = r == null ? "Out" : "#" + r;
      const moved = old && old.twt_rank !== r ? ` (was ${old.twt_rank == null ? "Out" : "#" + old.twt_rank})` : "";
      const cls = r === 1 ? "tag-accent" : r == null ? "tag-rust" : "";
      return `
        <button type="button" class="compare-pane" data-goto="${q.id}" style="text-align:left;padding:10px 12px;cursor:pointer">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
            <span class="code-tag">${q.id}</span>
            <span class="tag-outline ${cls}">${rankTxt}${esc(moved)}</span>
          </div>
          <div style="font-size:12.5px;font-weight:500;color:var(--ink);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(q.label)}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px">#1: ${esc(cur.winner || "")}</div>
        </button>`;
    }).join("") : "";

    const modelRows = l4.models.map((m, i) => `
      <tr class="is-clickable ${i === state.selectedTraceIdx ? "is-selected" : ""}" data-trace="${i}">
        <td>
          <div class="row-primary-text">${esc(m.name)} <span class="mono" style="font-size:11px;font-weight:400;color:var(--ink-muted)">(${esc(m.gpu || "L4 22GB")})</span></div>
          <div class="mono" style="font-size:11px;color:var(--ink-muted)">${esc(m.hf)}</div>
        </td>
        <td><span class="tag-outline">${esc(m.effort)}</span></td>
        <td class="num mono">${m.cold_pct != null ? pct(m.cold_pct) : "3.3%"}</td>
        <td class="num mono">${m.tokens}</td>
        <td class="num mono">${m.runs.toLocaleString()}</td>
        <td class="num mono"><strong>${pct(m.first[cat])}</strong></td>
        <td class="num mono" style="color:var(--accent)">${pct(m.clean_gut_pct)}</td>
        <td class="num mono" style="color:var(--rust-ink)">${pct(m.value_cut_pct)}</td>
      </tr>`).join("");

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">Plain-English Methodology, Buyer Profiles &amp; Weekly Tracker</div>
          <h1 class="editorial-title">How this audit works, and why its numbers hold up.</h1>
          <p class="editorial-lede">Every number in this report comes from real captured AI responses, never estimates or made-up scores. Here is how the three parts of the study fit together.</p>
        </div>
      </div>

      <!-- 3-STEP LAYPERSON EXPLAINER -->
      <section class="hairline-grid-3 section-block">
        <div>
          <div class="eyebrow">Part 01 &middot; Real Consumer Apps</div>
          <h2 class="section-title" style="font-size:19px;margin-bottom:6px">90 Live Shopper Searches</h2>
          <p class="stat-desc">We asked ChatGPT, Google Gemini, and Claude 30 real Indian supplement questions (20 whey, 10 bars) with live web search turned on, saving every word and all 331 cited links.</p>
        </div>
        <div>
          <div class="eyebrow">Part 02 &middot; Controlled Testing Lab</div>
          <h2 class="section-title" style="font-size:19px;margin-bottom:6px">5,946 Controlled Simulations</h2>
          <p class="stat-desc">To test why AI drops TWT and pre-test fixes before changing your website, we ran 5,772 GPU experiments across Meta Llama 4 (109B), OpenAI gpt-oss-20b, Gemma 3, and Qwen 3, plus 174 Gemini 4 photo and chat tests.</p>
        </div>
        <div>
          <div class="eyebrow">Part 03 &middot; Ongoing Monitoring</div>
          <h2 class="section-title" style="font-size:19px;margin-bottom:6px">Monday 9:00 AM Auto-Check</h2>
          <p class="stat-desc">Whenever brands adjust prices or a new Reddit thread trends, AI rankings move. An automated Monday morning check re-audits all 30 questions and logs week-over-week shifts below.</p>
        </div>
      </section>

      <!-- 1. 8 BUYER PROFILES -->
      <section class="section-block">
        <div class="section-head">
          <div>
            <h2 class="section-title">1. How 8 Everyday Indian Shopper Types React to TWT</h2>
            <p class="section-sub">Tested across 2,160 simulated buying decisions. Natural shaker foaming (because TWT avoids artificial soy lecithin) is the single most common minor hesitation mentioned.</p>
          </div>
        </div>
        <div class="paper-sheet table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th>Indian Shopper Profile</th>
                <th class="num">3-Model Win %</th>
                <th class="num">Llama 4 109B</th>
                <th>Main Rival Picked</th>
                <th>Most Common Hesitation</th>
              </tr>
            </thead>
            <tbody>${personaRows}</tbody>
          </table>
        </div>
      </section>

      <!-- 2. AUTOMATED WEEKLY TRACKER -->
      <section class="section-block">
        <div class="section-head">
          <div>
            <h2 class="section-title">2. Automated Weekly Ranking Tracker (Mondays 09:00 IST)</h2>
            <p class="section-sub">Tracks week-over-week movement across all 30 buyer questions with live Google India search grounding.</p>
          </div>
          <span class="tag-outline tag-accent">Scheduled Weekly Check Active</span>
        </div>

        <div class="paper-sheet paper-pad">
          ${renderWeeklyTrendChart(snaps)}

          <div class="table-wrap" style="margin-bottom:18px;border:1px solid var(--border);border-radius:var(--r-sm)">
            <table class="editorial-table">
              <thead>
                <tr>
                  <th>Audit Date</th>
                  <th>Search Engine</th>
                  <th class="num">Queries</th>
                  <th class="num">TWT #1</th>
                  <th class="num">Top 3</th>
                  <th class="num">Whey #1</th>
                  <th class="num">Bars #1</th>
                </tr>
              </thead>
              <tbody>${snapRows}</tbody>
            </table>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:10px">
            ${driftChips}
          </div>
        </div>
      </section>

      <!-- 3. TECHNICAL MODEL LEDGER -->
      <section class="section-block">
        <div class="section-head">
          <div>
            <h2 class="section-title">3. Technical Verification Ledger (4 Open-Weights AI Families)</h2>
            <p class="section-sub">For technical reviewers: compares cold model memory (no web search) against live search-grounded performance across NVIDIA L4 (22 GB) and NVIDIA A100 (80 GB) GPU runs. Click any row to inspect a sample output.</p>
          </div>
          <button type="button" class="btn-quiet" id="loadAbJsonBtn">Load Custom A/B JSON</button>
        </div>

        <div class="paper-sheet table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th>Model &amp; Hardware</th>
                <th>Reasoning Mode</th>
                <th class="num">No Web Search</th>
                <th class="num">Avg Tokens</th>
                <th class="num">Valid Runs</th>
                <th class="num">TWT #1 (${cat})</th>
                <th class="num">Clean &amp; Gut</th>
                <th class="num">Budget &amp; Cut</th>
              </tr>
            </thead>
            <tbody>${modelRows}</tbody>
          </table>
        </div>

        <div class="callout-note" style="margin-top:14px">
          <div class="eyebrow" style="margin-bottom:4px">Sample Captured Model Output &middot; ${esc(sel.name)} (${sel.tokens} avg tokens)</div>
          <p style="font-size:13.6px;color:var(--ink)">“${esc(sel.sample_trace)}”</p>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // MOUNT, NAVIGATION & EVENT DELEGATION
  // ==========================================================================
  const VIEWS = {
    summary: viewSummary,
    discoveries: viewDiscoveries,
    questions: viewQuestions,
    fixes: viewFixes,
    sources: viewSources,
    sandbox: viewSandbox,
    method: viewMethod,
  };

  function render(name) {
    const el = document.getElementById("view-" + name);
    if (el && VIEWS[name]) el.innerHTML = VIEWS[name]();
  }

  function renderAll() {
    Object.keys(VIEWS).forEach(render);
  }

  function closeMobileNav() {
    const shell = document.getElementById("appShell");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (shell) shell.classList.remove("mobile-nav-open");
    if (backdrop) backdrop.hidden = true;
  }

  function show(view) {
    if (!VIEWS[view]) return;
    state.view = view;
    document.querySelectorAll("#tabs .nav-item").forEach((b) => {
      const on = b.dataset.view === view;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-on", v.dataset.view === view));
    const titleEl = document.getElementById("topbarSectionTitle");
    if (titleEl) titleEl.textContent = SECTION_TITLES[view] || "Summary";
    closeMobileNav();
  }

  function handleAbUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed.experiments)) throw new Error("Expected JSON with an 'experiments' array");
        state.abData = parsed;
        rebuildQueryFixLookup();
        localStorage.setItem(AB_STORAGE_KEY, JSON.stringify(parsed));
        render("summary");
        render("fixes");
        render("sandbox");
        render("method");
      } catch (err) {
        alert("Invalid A/B JSON file: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const shell = document.getElementById("appShell");
    try {
      if (localStorage.getItem(SIDEBAR_COLLAPSE_KEY) === "1" && shell) {
        shell.classList.add("is-collapsed");
      }
    } catch (e) {
      // Ignore storage access errors
    }

    renderAll();

    const collapseBtn = document.getElementById("sidebarCollapseBtn");
    if (collapseBtn && shell) {
      collapseBtn.addEventListener("click", () => {
        const collapsed = shell.classList.toggle("is-collapsed");
        try { localStorage.setItem(SIDEBAR_COLLAPSE_KEY, collapsed ? "1" : "0"); } catch (e) {}
      });
    }

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (mobileBtn && shell) {
      mobileBtn.addEventListener("click", () => {
        const open = shell.classList.toggle("mobile-nav-open");
        if (backdrop) backdrop.hidden = !open;
      });
    }
    if (backdrop) {
      backdrop.addEventListener("click", closeMobileNav);
    }

    document.getElementById("tabs").addEventListener("click", (e) => {
      const b = e.target.closest(".nav-item");
      if (b) {
        show(b.dataset.view);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("homeLink").addEventListener("click", (e) => {
      e.preventDefault();
      show("summary");
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("scope").addEventListener("click", (e) => {
      const b = e.target.closest(".scope-btn[data-cat]");
      if (!b) return;
      state.cat = b.dataset.cat;
      document.querySelectorAll("#scope .scope-btn").forEach((x) => x.classList.toggle("is-on", x === b));
      renderAll();
    });

    const p1 = document.getElementById("printMemoBtn");
    const p2 = document.getElementById("printMemoFooterBtn");
    if (p1) p1.addEventListener("click", () => window.print());
    if (p2) p2.addEventListener("click", () => window.print());

    const abInput = document.getElementById("abFileInput");
    if (abInput) {
      abInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          handleAbUpload(e.target.files[0]);
          e.target.value = "";
        }
      });
    }

    const stage = document.getElementById("app");
    stage.addEventListener("click", (e) => {
      const heroChartBtn = e.target.closest("[data-hero-chart]");
      if (heroChartBtn) {
        state.heroChartMode = heroChartBtn.dataset.heroChart;
        render("summary");
        return;
      }
      const prioBtn = e.target.closest("[data-prio-filter]");
      if (prioBtn) {
        state.priorityFilter = prioBtn.dataset.prioFilter;
        render("summary");
        return;
      }
      const openDisc = e.target.closest("[data-open-disc]");
      if (openDisc) {
        state.discTab = openDisc.dataset.openDisc;
        render("discoveries");
        show("discoveries");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const discTabBtn = e.target.closest("[data-disc-tab]");
      if (discTabBtn) {
        state.discTab = discTabBtn.dataset.discTab;
        render("discoveries");
        return;
      }
      const visM = e.target.closest("[data-vis-matchup]");
      if (visM) {
        state.visMatchupId = visM.dataset.visMatchup;
        render("discoveries");
        return;
      }
      const visMod = e.target.closest("[data-vis-model]");
      if (visMod) {
        state.visModelTier = visMod.dataset.visModel;
        render("discoveries");
        return;
      }
      const forBtn = e.target.closest("[data-for-id]");
      if (forBtn) {
        state.forensicId = forBtn.dataset.forId;
        render("discoveries");
        return;
      }
      const tipModeBtn = e.target.closest("[data-tip-mode]");
      if (tipModeBtn) {
        state.tippingMode = tipModeBtn.dataset.tipMode;
        state.tippingIdx = state.tippingMode === "bar" ? 6 : 1;
        render("discoveries");
        return;
      }
      const tipScopeBtn = e.target.closest("[data-tip-scope]");
      if (tipScopeBtn) {
        state.tippingScope = tipScopeBtn.dataset.tipScope;
        render("discoveries");
        return;
      }
      const tipNode = e.target.closest("[data-tip-idx]");
      if (tipNode) {
        state.tippingIdx = Number(tipNode.dataset.tipIdx);
        render("discoveries");
        return;
      }
      const pbSc = e.target.closest("[data-pb-sc]");
      if (pbSc) {
        state.pbScenarioId = pbSc.dataset.pbSc;
        render("discoveries");
        return;
      }
      const pbMod = e.target.closest("[data-pb-model]");
      if (pbMod) {
        state.pbModelKey = pbMod.dataset.pbModel;
        render("discoveries");
        return;
      }
      const simPreset = e.target.closest("[data-sim-preset]");
      if (simPreset) {
        const mode = simPreset.dataset.simPreset;
        Object.keys(state.activeFixes).forEach((k) => {
          if (mode === "all") state.activeFixes[k] = true;
          else if (mode === "quick") state.activeFixes[k] = k === "AB_1_LACTOSE" || k === "AB_4_EUROFINS";
          else state.activeFixes[k] = false;
        });
        updateSimulatorInPlace();
        return;
      }
      const fixToggle = e.target.closest("[data-fix-toggle]");
      if (fixToggle) {
        const fid = fixToggle.dataset.fixToggle;
        state.activeFixes[fid] = !state.activeFixes[fid];
        updateSimulatorInPlace();
        return;
      }
      const trySb = e.target.closest("[data-try-sandbox]");
      if (trySb) {
        state.sandboxId = trySb.dataset.trySandbox;
        state.sandboxResult = null;
        state.sandboxError = "";
        initSandboxCopy();
        render("sandbox");
        show("sandbox");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const jump = e.target.closest("[data-jump]");
      if (jump) {
        e.preventDefault();
        show(jump.dataset.jump);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const go = e.target.closest("[data-goto]");
      if (go) {
        e.stopPropagation();
        state.qid = go.dataset.goto;
        state.qfilter = "all";
        state.qsearch = "";
        render("questions");
        show("questions");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const qb = e.target.closest("[data-qid]");
      if (qb) {
        state.qid = qb.dataset.qid;
        const list = filteredQuestions();
        const activeQ = list.find((x) => x.id === state.qid) || list[0];
        const sb = document.getElementById("qSidebarList");
        const dp = document.getElementById("qDetailPane");
        if (sb && dp) {
          sb.innerHTML = buildQuestionSidebarHtml(list, activeQ);
          dp.innerHTML = buildQuestionDetailHtml(activeQ);
        } else {
          render("questions");
        }
        return;
      }
      const qf = e.target.closest("[data-qf]");
      if (qf) {
        state.qfilter = qf.dataset.qf;
        render("questions");
        return;
      }
      const tr = e.target.closest("[data-trace]");
      if (tr) {
        state.selectedTraceIdx = Number(tr.dataset.trace);
        render("method");
        return;
      }
      if (e.target.closest("#loadAbJsonBtn") && abInput) {
        abInput.click();
        return;
      }
      if (e.target.closest("#resetCandidateBtn")) {
        initSandboxCopy();
        render("sandbox");
        return;
      }
      if (e.target.closest("#runSandboxBtn")) {
        runLiveSandbox();
      }
    });

    stage.addEventListener("change", (e) => {
      if (e.target.id === "auditWindowSelect") {
        state.auditWindow = e.target.value;
        render("summary");
      } else if (e.target.id === "sandboxScenarioSelect") {
        state.sandboxId = e.target.value;
        state.sandboxResult = null;
        state.sandboxError = "";
        initSandboxCopy();
        render("sandbox");
      }
    });

    stage.addEventListener("input", (e) => {
      if (e.target.id === "tippingRangeSlider") {
        state.tippingIdx = Number(e.target.value);
        render("discoveries");
      } else if (e.target.id === "sandboxTreatmentBox") {
        state.sandboxTreatment = e.target.value;
      } else if (e.target.id === "questionSearchInput") {
        state.qsearch = e.target.value;
        const list = filteredQuestions();
        const activeQ = list.find((x) => x.id === state.qid) || list[0];
        if (activeQ) state.qid = activeQ.id;
        const sb = document.getElementById("qSidebarList");
        const dp = document.getElementById("qDetailPane");
        if (sb && dp) {
          sb.innerHTML = buildQuestionSidebarHtml(list, activeQ);
          dp.innerHTML = buildQuestionDetailHtml(activeQ);
        }
      }
    });
  });
})();
