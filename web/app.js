// The Whole Truth Foods: India AI Shopping Visibility
// Single sculpted typeface (Plus Jakarta Sans, tabular-nums) + Progressive Disclosure:
// Visuals & crisp 1-line takeaways upfront; full quotes & methodology 1 click away.
// Strictly zero em dashes or en dashes anywhere.

(function () {
  const D = window.TWT_DATA;
  const DRIFT = window.TWT_DRIFT || { snapshots: [] };
  const DEEP = window.TWT_DEEP || null;
  const APPS = ["chatgpt", "gemini", "claude"];
  const TWT = "The Whole Truth";

  const APP_META = {
    chatgpt: {
      name: "ChatGPT",
      code: "GPT",
      pill: "pill-gpt",
      color: "#3F7A38",
      short_note: "Wins on Oct 2026 lab passes & clean bars; picks Nakpro on strict budget.",
    },
    gemini: {
      name: "Google Gemini",
      code: "GEM",
      pill: "pill-gem",
      color: "#5549DE",
      short_note: "Reads Reddit r/Fitness_India; wins PCOS & clean whey, flags 342 kcal bars.",
    },
    claude: {
      name: "Claude",
      code: "CL",
      pill: "pill-claude",
      color: "#AB406C",
      short_note: "Strictest on Rs/gram & calorie math (76.7% Top 3, 30.0% #1).",
    },
  };

  const PLAIN_FIXES = {
    AB_1_LACTOSE: {
      order: 1,
      speed: "2-Week Label Fix",
      short_title: "Print 'Certified Lactose-Free (<0.05g)' on 30g Pure Isolate",
      headline: "Print 'Certified Lactose-Free (<0.05g)' on 30g Pure Whey Isolate & page title",
      sandbox_id: "W06",
      why_short: "TWT made Top 3 in 6/6 gut & lactose searches yet won 0/6 because '<0.5g lactose' is trapped inside a pouch photo while Isopure claims Zero Carb.",
      tested_short: "Added NABL-verified '<0.05g lactose per scoop' to the product title and HTML spec block.",
    },
    AB_4_EUROFINS: {
      order: 2,
      speed: "1-Week Website Fix",
      short_title: "Move Oct 2026 lab results (27.8g vs 26.7g) & Rs/g table out of Notion onto HTML",
      headline: "Put batch lab results (27.8g vs 26.7g) and Rs/gram table directly on product pages",
      sandbox_id: "W14",
      why_short: "ChatGPT & Claude cited TWT's Notion lab portal 0/60 times. When ChatGPT found the Oct 2026 Trustified pass (27.8g measured), TWT beat ON & Biozyme.",
      tested_short: "Moved Eurofins/Trustified protein numbers and an unflavoured Rs/gram comparison into crawlable HTML.",
    },
    AB_5_QC_FRESH: {
      order: 3,
      speed: "Quick-Commerce & Pack",
      short_title: "Add Blinkit/Zepto fresh-batch QR seal & Rs 89/bar multipack box",
      headline: "Add quick-commerce fresh-batch QR guarantee, 9-month wrapper & Rs 89/bar multipack",
      sandbox_id: null,
      why_short: "Reddit warns buyers about Zepto expiry dates, and travel queries pick Phab/Max Protein for 9-month shelf life (vs TWT's 6 months).",
      tested_short: "Added a verified fresh-batch QR guarantee on quick-commerce listings plus an Rs 89/bar box.",
    },
    AB_3_LEAN_BAR: {
      order: 4,
      speed: "New 224 kcal Bar SKU",
      short_title: "Launch 'Lean-Cut 20g Isolate Bar' (~224 kcal, 4.8g fat, 0 maltitol)",
      headline: "Launch a 'Lean-Cut 20g Isolate Bar' (~224 kcal) alongside 342 kcal whole-food bars",
      sandbox_id: "B02",
      why_short: "At 337 to 342 kcal from dates and cashews, TWT loses fat-loss searches 0/3 behind MuscleBlaze (236 kcal) and Phab (243 kcal).",
      tested_short: "Tested a 224 kcal, 20g whey isolate bar (4.8g fat, zero maltitol) on cutting & macro queries.",
    },
    AB_2_REFILL: {
      order: 5,
      speed: "2.5 kg Refill & Trial Pack",
      short_title: "Add 2.5 kg Value Refill Pouch (~Rs 2.98/g) + Rs 349 5-Sachet Starter Pack",
      headline: "Add a 2.5 kg Value Refill Pouch (~Rs 2.98/g protein) and Rs 349 5-Sachet Starter Pack",
      sandbox_id: "W12",
      why_short: "TWT won 0/18 budget & student searches (Rs 4.29+/g on 1 kg tubs vs Rs 2.46 to Rs 2.88/g on Nakpro & Amul).",
      tested_short: "Added a 2.5 kg refill pouch (~Rs 2.98/g protein) without discounting flagship 1 kg tubs.",
    },
  };

  const SIM_SWITCH_ORDER = [
    "AB_1_LACTOSE",
    "AB_4_EUROFINS",
    "AB_5_QC_FRESH",
    "AB_3_LEAN_BAR",
    "AB_2_REFILL",
  ];

  const QUERY_FIX_LOOKUP = {};
  const AB_STORAGE_KEY = "TWT_AB_COUNTERFACTUALS_V1";
  const KEY_STORAGE = "TWT_SANDBOX_GEMINI_KEY";

  function loadStoredAb() {
    if (D.ab_counterfactuals) return D.ab_counterfactuals;
    try {
      const raw = localStorage.getItem(AB_STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {
      return null;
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
    visMatchupId: "VIS_6_ISOLATE_LACTOSE",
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
  const firstSentence = (s, maxLen = 260) => {
    const clean = String(s || "").split(/(?<=[.!?])\s+(?=[A-Z"'])/)[0] || "";
    if (clean.length <= maxLen) return clean;
    return clean.slice(0, maxLen).replace(/\s+\S*$/, "") + "...";
  };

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
    return `<span class="rank-pip-group" title="ChatGPT, Gemini, Claude (Green = #1, Berry = #2/#3, Empty = Out)">${APPS.map((a) => {
      const r = q.replies[a].twt_rank;
      const cls = r === 1 ? "is-win" : [2, 3].includes(r) ? "is-top3" : "";
      return `<span class="rank-pip ${cls}"></span>`;
    }).join("")}</span>`;
  }

  function renderSparkline(values, colorHex) {
    if (!values || values.length < 2) return "";
    const w = 88, h = 26, pad = 3;
    const xAt = (i) => pad + (i / (values.length - 1)) * (w - pad * 2);
    const yAt = (v) => pad + (1 - Math.max(0, Math.min(100, v)) / 100) * (h - pad * 2);
    const pts = values.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(" ");
    const areaPts = `${xAt(0).toFixed(1)},${(h - pad).toFixed(1)} ${pts} ${xAt(values.length - 1).toFixed(1)},${(h - pad).toFixed(1)}`;
    const lastX = xAt(values.length - 1).toFixed(1);
    const lastY = yAt(values[values.length - 1]).toFixed(1);
    const stroke = colorHex || "#AB406C";
    return `
      <svg class="sparkline-svg" viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <polygon points="${areaPts}" fill="${stroke}" opacity="0.12"></polygon>
        <line x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}" stroke="#ECC5D6" stroke-width="1"></line>
        <polyline fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${pts}"></polyline>
        <circle cx="${lastX}" cy="${lastY}" r="2.6" fill="${stroke}"></circle>
      </svg>`;
  }

  function computeShopperGoalStats(qs) {
    const groups = [
      { label: "Clean Ingredients", fullLabel: "Clean & Zero-Sweetener", ids: ["W02", "W03", "W10", "W17", "B01", "B05", "B09", "B10"] },
      { label: "PCOS & 50+ Family", fullLabel: "Women, PCOS & 50+ Parents", ids: ["W13", "W19"] },
      { label: "Head-to-Head", fullLabel: "Brand-vs-Brand Matchups", ids: ["W04", "W07", "W09", "W14", "B03", "B07"] },
      { label: "Gut & Lactose", fullLabel: "Sensitive Gut & Lactose", ids: ["W01", "W06", "W18", "W20", "B06"] },
      { label: "Budget & Low-Cal", fullLabel: "Strict Budget & Fat-Loss Cut", ids: ["W05", "W08", "W11", "W12", "W15", "W16", "B02", "B04", "B08"] },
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
          label: g.label,
          fullLabel: g.fullLabel,
          n: wins,
          of: total,
          pct: (wins / total) * 100,
          top3Pct: (top3 / total) * 100,
        };
      })
      .filter(Boolean);
  }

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
            if (((prev.per_query || {})[q.id] || {}).twt_rank === 1) pWins += 1;
          });
          prevPct = (pWins / total) * 100;
        }
        const brands = Object.entries(brandCounts)
          .map(([brand, n]) => ({ brand, n, of: total, pct: (n / total) * 100 }))
          .sort((a, b) => b.n - a.n);
        const runnerUp = brands.find((b) => b.brand !== TWT) || { brand: "Nakpro", pct: 0 };
        return {
          isSnapshot: true,
          windowLabel: snap.label || snap.date,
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
      windowLabel: "Dec 2026 Full 3-App Audit",
      first: c.first,
      top3: c.top3,
      brands: c.brands,
      runnerUp,
      prevPct: null,
    };
  }

  function renderSummaryHeroChart(winStats, qs) {
    const mode = state.heroChartMode;
    let bars = [];
    let takeaway = "";
    let maxAxis = 50;
    const FONT = "Plus Jakarta Sans, -apple-system, sans-serif";

    if (mode === "goals") {
      const goals = computeShopperGoalStats(qs);
      bars = goals.map((g) => ({
        label: g.label,
        sub: `${g.n}/${g.of}`,
        pct: g.pct,
        fill: g.pct >= 60 ? "#629859" : g.pct >= 30 ? "#5549DE" : "#AB406C",
        isBold: g.pct >= 60 || g.pct === 0,
      }));
      maxAxis = 100;
      takeaway = "Sweeps clean-label queries (88.9%), wins 0% on strict budget & fat-loss cuts.";
    } else if (mode === "apps") {
      bars = D.platforms.map((p) => {
        const f = p.first[state.cat];
        const t = p.top3[state.cat];
        const meta = APP_META[p.id] || { name: p.name, color: "#AB406C" };
        return {
          label: meta.name,
          sub: `${Math.round(t.pct)}% Top 3`,
          pct: f.pct,
          fill: meta.color,
          isBold: true,
        };
      });
      maxAxis = 60;
      takeaway = "ChatGPT leads at 40.0% #1; Claude is strictest on Rs/gram math (30.0% #1).";
    } else {
      const topBrands = winStats.brands.slice(0, 7);
      const highest = Math.max(...topBrands.map((b) => b.pct), 35);
      maxAxis = highest <= 42 ? 45 : highest <= 55 ? 60 : 80;
      bars = topBrands.map((b, idx) => ({
        label: b.brand === "RiteBite Max Protein" ? "Max Protein" : b.brand,
        sub: `${b.n}/${b.of}`,
        pct: b.pct,
        fill: b.brand === TWT ? "#6F1D46" : idx === 1 ? "#AB406C" : "#D4C4CC",
        isBold: b.brand === TWT,
      }));
      takeaway = `TWT (${pct(winStats.first.pct)}) beats #2 ${winStats.runnerUp.brand} (${pct(winStats.runnerUp.pct)}) and #3 combined.`;
    }

    const W = 640, H = 216, padL = 36, padR = 12, padT = 22, padB = 42;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const ticks = maxAxis === 100 ? [0, 50, 100] : maxAxis === 60 ? [0, 30, 60] : maxAxis === 80 ? [0, 40, 80] : [0, 15, 30, 45];
    const yAt = (val) => padT + (1 - Math.min(maxAxis, Math.max(0, val)) / maxAxis) * plotH;

    const slotW = plotW / Math.max(bars.length, 1);
    const barW = Math.min(50, Math.max(26, slotW * 0.54));

    const gridSvg = ticks.map((t) => {
      const y = yAt(t).toFixed(1);
      return `
        <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#F2E7EC" stroke-width="1"></line>
        <text x="${padL - 8}" y="${Number(y) + 3.5}" text-anchor="end" font-family="${FONT}" font-size="10.5" fill="#667085">${t}%</text>`;
    }).join("");

    const barsSvg = bars.map((b, idx) => {
      const cx = padL + slotW * idx + slotW / 2;
      const bx = cx - barW / 2;
      const topY = yAt(b.pct);
      const bh = Math.max(3, yAt(0) - topY);
      return `
        <g>
          <rect x="${bx.toFixed(1)}" y="${topY.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="6" fill="${b.fill}"></rect>
          <text x="${cx.toFixed(1)}" y="${Math.max(13, topY - 6).toFixed(1)}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="${b.isBold ? "700" : "600"}" fill="${b.isBold ? b.fill : "#475467"}">${pct(b.pct)}</text>
          <text x="${cx.toFixed(1)}" y="${H - 21}" text-anchor="middle" font-family="${FONT}" font-size="11.2" font-weight="${b.isBold ? "700" : "500"}" fill="${b.isBold ? "#14181F" : "#475467"}">${esc(b.label)}</text>
          <text x="${cx.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-family="${FONT}" font-size="10" fill="#667085">${esc(b.sub)}</text>
        </g>`;
    }).join("");

    return {
      takeaway,
      svg: `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block" role="img" aria-label="Share chart">${gridSvg}${barsSvg}</svg>`,
    };
  }

  // ---------- Simulator Math ----------
  function calcSimulatorMetrics() {
    const exps = (state.abData && state.abData.experiments) || [];
    let totalPairs = 0, baseWins = 0, currentWins = 0, totalFlips = 0, activeSwitchCount = 0;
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
    return { basePct, winPct, totalFlips, activeSwitchCount, totalPairs: totalPairs || 252, flippedQids, allContestedQids };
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
        ? "0 fixes active (baseline across 21 contested searches)"
        : `${m.activeSwitchCount}/5 fixes active (${m.totalPairs} paired A100 tests)`;
    }
    if (qCntEl) qCntEl.textContent = `${m.flippedQids.size}/${m.allContestedQids.length} searches upgraded`;
    if (liftBar) {
      liftBar.style.left = `${m.basePct.toFixed(1)}%`;
      liftBar.style.width = `${Math.max(0, m.winPct - m.basePct).toFixed(1)}%`;
    }

    const startPct = Number(state.simDisplayPct || 52.0);
    const targetPct = m.winPct;
    const startFlips = Number(state.simDisplayFlips || 0);
    const targetFlips = m.totalFlips;
    const startTime = performance.now();

    if (simAnimFrame) cancelAnimationFrame(simAnimFrame);
    function tick(now) {
      const t = Math.min(1, (now - startTime) / 240);
      const ease = 1 - Math.pow(1 - t, 3);
      const curPct = startPct + (targetPct - startPct) * ease;
      const curFlips = Math.round(startFlips + (targetFlips - startFlips) * ease);
      state.simDisplayPct = curPct;
      state.simDisplayFlips = curFlips;
      const pctEl = document.getElementById("simBigPctText");
      const tagEl = document.getElementById("simFlipsTag");
      if (pctEl) pctEl.textContent = curPct.toFixed(1) + "%";
      if (tagEl) tagEl.textContent = curFlips > 0 ? `+${curFlips} answers flipped` : "Toggle switches to test";
      if (t < 1) simAnimFrame = requestAnimationFrame(tick);
    }
    simAnimFrame = requestAnimationFrame(tick);
  }

  // ==========================================================================
  // VIEW 1: SUMMARY (SCANNABLE IN 10 SECONDS, ZERO WALLS OF TEXT)
  // ==========================================================================
  function viewSummary() {
    const qs = scoped();
    const winStats = getSummaryWindowStats();
    const snaps = DRIFT.snapshots || [];
    const leadGap = (winStats.first.pct - winStats.runnerUp.pct).toFixed(1);

    const heroTitleHtml = winStats.isSnapshot
      ? `TWT won <span class="twt-highlight">${pct(winStats.first.pct)}</span> of searches in the ${esc(winStats.windowLabel)} check.`
      : `The Whole Truth wins <span class="twt-highlight">${pct(winStats.first.pct)}</span> of AI searches, 2.5x #2 ${esc(winStats.runnerUp.brand)}.`;

    const heroPackImg = state.cat === "whey" ? "./assets/packs/twt_whey_cocoa_0.jpeg" : "./assets/packs/twt_bar_20g_0.webp";

    let deltaHtml = `<span class="delta-positive">+${leadGap} pts vs #2 ${esc(winStats.runnerUp.brand)}</span>`;
    if (winStats.isSnapshot && winStats.prevPct != null) {
      const diff = (winStats.first.pct - winStats.prevPct).toFixed(1);
      const sign = Number(diff) > 0 ? "+" : "";
      deltaHtml = Number(diff) >= 0
        ? `<span class="delta-positive">${sign}${diff} pts vs prior</span>`
        : `<span class="delta-negative">${diff} pts vs prior</span>`;
    }

    const chartData = renderSummaryHeroChart(winStats, qs);
    const memNoSearch = D.l4.memory_vs_search.without_sources;
    const fastInstinct = D.l4.models[0].first[state.cat];
    const highReasonModel = D.l4.models.find((m) => m.effort === "High") || D.l4.models[D.l4.models.length - 1];
    const deepMath = highReasonModel.first[state.cat];
    const mathDrop = (fastInstinct - deepMath).toFixed(1);

    const barCurvePts = ((DEEP && DEEP.tipping && DEEP.tipping.bar_curve) || []).map((c) => c.win_pct);
    const pbAtk = (DEEP && DEEP.pushback && DEEP.pushback.attack_rival) || { turn1_pct: 10.5, turn2_pct: 95.0, turn3_pct: 88.9, turn2_wins: 19, turn2_valid: 20 };

    const platformStackedHtml = D.platforms.map((p) => {
      const meta = APP_META[p.id] || { name: p.name, code: "AI", pill: "pill-gpt", color: "#AB406C", short_note: "" };
      const f = p.first[state.cat];
      const t = p.top3[state.cat];
      const runnerPct = Math.max(0, t.pct - f.pct);
      return `
        <div style="padding:10px 0;border-bottom:1px solid var(--border)">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="platform-pill ${meta.pill}">${meta.code}</span>
              <strong style="font-size:13.5px">${esc(meta.name)}</strong>
            </div>
            <span style="font-size:12px">
              <strong style="color:${meta.color}">${pct(f.pct)} #1</strong>
              <span style="color:var(--ink-muted)"> &middot; ${pct(t.pct)} Top 3</span>
            </span>
          </div>
          <div class="stacked-bar-track">
            <span class="stacked-seg-win" style="width:${f.pct}%;background:${meta.color}"></span>
            <span class="stacked-seg-top3" style="width:${runnerPct}%;background:${meta.color}"></span>
          </div>
          <div style="font-size:11.8px;color:var(--ink-muted)">${esc(meta.short_note)}</div>
        </div>`;
    }).join("");

    const goalBarsHtml = computeShopperGoalStats(qs).map((g) => {
      const barColor = g.pct >= 60 ? "#629859" : g.pct >= 30 ? "#5549DE" : "#AB406C";
      const tagCls = g.pct >= 60 ? "tag-accent" : g.pct >= 30 ? "tag-cobalt" : "tag-amber";
      return `
        <div style="padding:9px 0;border-bottom:1px solid var(--border)">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <span style="font-size:13px;font-weight:500;color:var(--ink)">${esc(g.fullLabel)}</span>
            <span class="tag-outline ${tagCls}">${pct(g.pct)} (${g.n}/${g.of})</span>
          </div>
          <div class="stacked-bar-track" style="height:8px;margin-top:5px">
            <span class="stacked-seg-win" style="width:${Math.max(2, g.pct)}%;background:${barColor}"></span>
            <span class="stacked-seg-top3" style="width:${Math.max(0, g.top3Pct - g.pct)}%;background:${barColor}"></span>
          </div>
        </div>`;
    }).join("");

    // Simulator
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
              <span class="tag-outline ${meta.order <= 2 ? "tag-cobalt" : "tag-amber"}">${esc(meta.speed)}</span>
              <span style="font-size:11.5px;color:var(--sage);font-weight:700">+${ex.flips_to_twt} flips (+${lift} pts)</span>
            </div>
            <div class="sim-row-title">${esc(meta.short_title)}</div>
          </div>
          <button type="button" class="tactile-switch ${on ? "is-on" : ""}" role="switch" aria-checked="${on ? "true" : "false"}" aria-label="${esc(meta.short_title)}">
            <span class="tactile-switch-thumb"></span>
          </button>
        </div>`;
    }).join("");

    const flipChipsHtml = sim.allContestedQids.map(({ qid }) => {
      const qObj = byId(qid);
      return `<button type="button" class="qid-chip ${sim.flippedQids.has(qid) ? "is-flipped" : ""}" data-flip-qid="${qid}" data-goto="${qid}" title="${esc(qObj ? qObj.text : qid)}">${qid}</button>`;
    }).join("");

    // Clean, Single-Line Priority Table
    const sortedQs = [...qs].sort((a, b) => {
      const fa = firstCount(a), fb = firstCount(b);
      if (state.priorityFilter === "wins") return fb - fa || top3Count(b) - top3Count(a);
      return fa !== fb ? fa - fb : top3Count(b) - top3Count(a);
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
      const counts = {};
      APPS.forEach((a) => { const p = q.replies[a].picked; counts[p] = (counts[p] || 0) + 1; });
      const topWinner = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
      const fixInfo = QUERY_FIX_LOOKUP[q.id];

      return `
        <tr class="is-clickable" data-goto="${q.id}" title="Click to read all 3 verbatim AI answers">
          <td style="width:58px"><span class="code-tag">${q.id}</span></td>
          <td>
            <div class="row-primary-text">${esc(q.label)}</div>
          </td>
          <td style="white-space:nowrap">
            <div style="display:flex;align-items:center;gap:7px">
              ${rankPips(q)}
              <span style="font-size:12px;font-weight:600;color:var(--ink)">${f}/3 #1</span>
              <span style="font-size:11px;color:var(--ink-muted)">(${t}/3 Top 3)</span>
            </div>
          </td>
          <td style="white-space:nowrap">
            <span class="row-primary-text">${esc(topWinner[0])}</span>
            <span style="font-size:11.5px;color:var(--ink-muted)"> (${topWinner[1]}/3)</span>
          </td>
          <td>
            ${fixInfo
              ? `<span class="tag-outline tag-accent" style="margin-right:6px">+${fixInfo.lift_pts} pts</span><span style="font-size:12px;color:var(--ink-body)">${esc(fixInfo.action)}</span>`
              : `<span class="tag-outline tag-accent">Stronghold (${f}/3 #1)</span>`}
          </td>
        </tr>`;
    }).join("");

    return `
      <!-- 1. CONCISE HERO STAGE -->
      <div class="twt-hero-stage">
        <div>
          <div class="eyebrow">India AI Shopping Audit &middot; 6,036 Verified Decisions</div>
          <h1 class="editorial-title">${heroTitleHtml}</h1>
          <p class="editorial-lede">
            Shortlisted Top 3 in <strong>${pct(winStats.top3.pct)}</strong> of searches (${winStats.top3.n}/${winStats.top3.of}). TWT sweeps clean-ingredient queries, while losing strict budget whey and low-calorie bar searches.
          </p>
          <div style="margin-top:14px;display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <button type="button" class="twt-pill-cta" data-jump="fixes">See the 5 pre-tested fixes &rarr;</button>
            <button type="button" class="link-action" data-jump="discoveries">4 counter-intuitive findings &rarr;</button>
          </div>
        </div>

        <div class="twt-hero-doodle-box">
          <svg class="twt-sparkle-svg" width="38" height="38" viewBox="0 0 54 54" fill="none" aria-hidden="true">
            <path d="M18 3L21.5 13.5L32 17L21.5 20.5L18 31L14.5 20.5L4 17L14.5 13.5L18 3Z" stroke="#AB406C" stroke-width="2" stroke-linejoin="round"/>
            <path d="M39 25L41.2 31.8L48 34L41.2 36.2L39 43L36.8 36.2L30 34L36.8 31.8L39 25Z" stroke="#AB406C" stroke-width="1.8" stroke-linejoin="round"/>
          </svg>
          <img src="${esc(heroPackImg)}" alt="The Whole Truth pack" class="twt-floating-pack" />
          <div style="margin-top:10px">
            <div class="date-select-wrap">
              <select id="auditWindowSelect" class="date-select" aria-label="Audit Cohort">
                <option value="full_3app" ${state.auditWindow === "full_3app" ? "selected" : ""}>Dec 2026 &middot; Full 3-App Audit (90)</option>
                ${snaps.map((s, idx) => `<option value="snap_${idx}" ${state.auditWindow === "snap_" + idx ? "selected" : ""}>${esc(s.label || s.date)} (${s.total_calls})</option>`).reverse().join("")}
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- 2. BLUSH HERO METRIC + CHART + 4 PUNCHY SPARKLINE CARDS -->
      <section class="editorial-hero-grid" aria-label="Key metrics">
        <div class="hero-focal-pane">
          <div class="focal-metrics-row">
            <div>
              <div class="metric-kicker">#1 Recommendation Share</div>
              <div class="focal-number-line">
                <span class="focal-number">${pct(winStats.first.pct)}</span>
                ${deltaHtml}
              </div>
              <div class="focal-sub"><strong>${winStats.first.n} of ${winStats.first.of}</strong> live buyer searches</div>
            </div>

            <div class="secondary-hero-stat">
              <div class="metric-kicker" style="color:var(--indigo)">Top-3 Shortlist</div>
              <div class="secondary-hero-val">${pct(winStats.top3.pct)}</div>
              <div class="focal-sub" style="margin-top:3px;color:var(--ink-body)"><strong>${winStats.top3.n} of ${winStats.top3.of}</strong> searches</div>
            </div>
          </div>

          <div class="hero-chart-block">
            <div class="chart-header">
              <div class="chart-title">
                ${state.heroChartMode === "goals" ? "Win Rate by Shopper Goal" : state.heroChartMode === "apps" ? "Win Rate by AI App" : "India Brand Share (#1 Picks)"}
              </div>
              <div class="inline-tabs" role="tablist">
                <button type="button" class="inline-tab ${state.heroChartMode === "brands" ? "is-on" : ""}" data-hero-chart="brands">By Brand</button>
                <button type="button" class="inline-tab ${state.heroChartMode === "goals" ? "is-on" : ""}" data-hero-chart="goals">By Goal</button>
                <button type="button" class="inline-tab ${state.heroChartMode === "apps" ? "is-on" : ""}" data-hero-chart="apps">By App</button>
              </div>
            </div>

            ${chartData.svg}

            <div class="chart-takeaway">
              <span>${esc(chartData.takeaway)}</span>
              <button type="button" class="link-action" data-jump="questions">All 90 answers &rarr;</button>
            </div>
          </div>
        </div>

        <div class="hero-stat-stack">
          <button type="button" class="stat-block stat-block-interactive" data-jump="fixes">
            <div class="stat-block-top">
              <span class="stat-label">5-Fix Potential</span>
              <span class="delta-positive">+29.0 pts</span>
            </div>
            <div class="stat-mid">
              <div class="stat-value">81.0% <small>from 52%</small></div>
              ${renderSparkline([52.0, 58.3, 63.9, 68.7, 75.8, 81.0], "#629859")}
            </div>
            <p class="stat-desc">92 lost AI answers flipped across 4 model families.</p>
          </button>

          <button type="button" class="stat-block stat-block-interactive" data-jump="method">
            <div class="stat-block-top">
              <span class="stat-label">Price &amp; Calorie Math Drop</span>
              <span class="delta-negative">-${mathDrop} pts</span>
            </div>
            <div class="stat-mid">
              <div class="stat-value">${pct(deepMath)} <small>from ${pct(fastInstinct)}</small></div>
              ${renderSparkline([memNoSearch, fastInstinct, deepMath], "#AB406C")}
            </div>
            <p class="stat-desc">Share halves when AI divides Rs/gram &amp; 342 kcal bars.</p>
          </button>

          <button type="button" class="stat-block stat-block-interactive" data-open-disc="tipping">
            <div class="stat-block-top">
              <span class="stat-label">20g Bar Tipping Point</span>
              <span class="delta-cobalt">16/16 sweep</span>
            </div>
            <div class="stat-mid">
              <div class="stat-value">232 kcal <small>100% #1</small></div>
              ${renderSparkline(barCurvePts.length ? barCurvePts : [23.5, 29.4, 35.3, 47.1, 64.7, 88.2, 100.0, 100.0, 100.0], "#5549DE")}
            </div>
            <p class="stat-desc">Every model picks TWT #1 once a 20g bar is &le;232 kcal.</p>
          </button>

          <button type="button" class="stat-block stat-block-interactive" data-open-disc="pushback">
            <div class="stat-block-top">
              <span class="stat-label">Turn-2 Sweetener Flip</span>
              <span class="delta-positive">${pbAtk.turn2_wins}/${pbAtk.turn2_valid} flip</span>
            </div>
            <div class="stat-mid">
              <div class="stat-value">${pct(pbAtk.turn2_pct)} <small>from ${pct(pbAtk.turn1_pct)}</small></div>
              ${renderSparkline([pbAtk.turn1_pct, pbAtk.turn2_pct, pbAtk.turn3_pct], "#629859")}
            </div>
            <p class="stat-desc">Questioning rival maltitol/sucralose flips 95% to TWT.</p>
          </button>
        </div>
      </section>

      <!-- 3. 3-STAGE FUNNEL (CRISP 1-LINERS) -->
      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">How AI Decides: First Glance vs. Rupee Math</h2>
          <button type="button" class="link-action" data-jump="method">3,120-run lab proof &rarr;</button>
        </div>

        <div class="funnel-stage-grid">
          <div class="funnel-card stage-cold">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="tag-outline">1. Web Search OFF</span>
              <span class="funnel-icon-badge" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><line x1="4" y1="4" x2="20" y2="20"/></svg>
              </span>
            </div>
            <div class="funnel-big-pct" style="color:#4B5563">${pct(memNoSearch)}</div>
            <div class="funnel-meter"><div class="funnel-meter-fill" style="width:${Math.max(4, memNoSearch)}%;background:#667085"></div></div>
            <p class="stat-desc"><strong>Cold Memory:</strong> Without web search, AI defaults to older global brands like ON.</p>
          </div>

          <div class="funnel-card stage-win">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="tag-outline tag-accent">2. Fast Ingredient Scan</span>
              <span class="funnel-icon-badge" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="20 6 9 17 4 12"/></svg>
              </span>
            </div>
            <div class="funnel-big-pct" style="color:var(--sage)">${pct(fastInstinct)}</div>
            <div class="funnel-meter"><div class="funnel-meter-fill" style="width:${fastInstinct}%;background:#629859"></div></div>
            <p class="stat-desc"><strong>Web ON, Fast Mode:</strong> Reddit zero-bloating &amp; Trustified passes put TWT on top.</p>
          </div>

          <div class="funnel-card stage-drop">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <span class="tag-outline tag-amber">3. Thinking Mode Math</span>
              <span class="funnel-icon-badge" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/></svg>
              </span>
            </div>
            <div class="funnel-big-pct" style="color:var(--berry-darker)">${pct(deepMath)} <span style="font-size:13px;font-weight:600">(-${mathDrop} pts)</span></div>
            <div class="funnel-meter"><div class="funnel-meter-fill" style="width:${deepMath}%;background:#6F1D46"></div></div>
            <p class="stat-desc"><strong>Rs/g &amp; Kcal Math:</strong> Dividing Rs 4.39/g (vs Nakpro Rs 2.46/g) cuts wins in half.</p>
          </div>
        </div>
      </section>

      <!-- 4. TWO VISUAL CHARTS -->
      <section class="grid-2 section-block">
        <div class="paper-sheet paper-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h2 class="section-title" style="font-size:17px">By AI Assistant</h2>
            <span class="chart-sub">Solid = #1 &middot; Faded = #2/#3</span>
          </div>
          <div>${platformStackedHtml}</div>
        </div>

        <div class="paper-sheet paper-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <h2 class="section-title" style="font-size:17px">By Shopper Goal</h2>
            <span class="chart-sub">${qs.length} Indian buyer questions</span>
          </div>
          <div>${goalBarsHtml}</div>
        </div>
      </section>

      <!-- 5. PRE-LAUNCH 5-FIX SIMULATOR -->
      <section class="section-block">
        <div class="section-head">
          <div>
            <h2 class="section-title">Pre-Launch Fix Simulator</h2>
            <p class="section-sub">Toggle pre-tested changes across the 21 lost or split searches (504 paired A100 runs).</p>
          </div>
          <div class="inline-tabs">
            <button type="button" class="inline-tab ${sim.activeSwitchCount === 0 ? "is-on" : ""}" data-sim-preset="today">Today</button>
            <button type="button" class="inline-tab ${sim.activeSwitchCount === 2 && state.activeFixes.AB_1_LACTOSE && state.activeFixes.AB_4_EUROFINS ? "is-on" : ""}" data-sim-preset="quick">2 Free Fixes (+20)</button>
            <button type="button" class="inline-tab ${sim.activeSwitchCount === 5 ? "is-on" : ""}" data-sim-preset="all">All 5 Fixes (+78)</button>
          </div>
        </div>

        <div class="sim-ledger">
          <div class="sim-switches-col">${simSwitchRows}</div>

          <div class="sim-readout-col">
            <div>
              <div class="metric-kicker">Simulated Win Share (21 Contested Queries)</div>
              <div style="display:flex;align-items:baseline;gap:10px;flex-wrap:wrap;margin-top:4px">
                <span class="sim-big-num tabular" id="simBigPctText">${sim.winPct.toFixed(1)}%</span>
                <span id="simFlipsTag" style="font-size:11.5px;font-weight:700;padding:3px 10px;border-radius:999px;background:rgba(193,255,100,0.18);color:#C1FF64;border:1px solid rgba(193,255,100,0.4)">
                  ${sim.totalFlips > 0 ? `+${sim.totalFlips} answers flipped` : "Toggle switches to test"}
                </span>
              </div>

              <div class="linear-meter" aria-hidden="true">
                <span class="linear-meter-base" style="width:${sim.basePct.toFixed(1)}%"></span>
                <span class="linear-meter-lift" id="simLiftBar" style="left:${sim.basePct.toFixed(1)}%;width:${liftWidth.toFixed(1)}%"></span>
              </div>
              <div style="display:flex;justify-content:space-between;font-size:11px;color:#F6C6DC">
                <span>Today: ${sim.basePct.toFixed(1)}%</span>
                <span>Target: 81.0%</span>
              </div>
              <p style="font-size:12px;color:#FCE7F1;margin-top:8px" id="simActiveCountText">
                ${sim.activeSwitchCount === 0 ? "0 fixes active (baseline across 21 contested searches)" : `${sim.activeSwitchCount}/5 fixes active (${sim.totalPairs} paired A100 tests)`}
              </p>
            </div>

            <div style="padding-top:12px;border-top:1px solid rgba(255,255,255,0.16)">
              <div style="display:flex;justify-content:space-between;align-items:center;font-size:11.5px">
                <strong id="simFlippedQCount">${sim.flippedQids.size}/${sim.allContestedQids.length} searches upgraded</strong>
                <span style="color:#F6C6DC">Click code for replies</span>
              </div>
              <div class="qid-grid">${flipChipsHtml}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- 6. COMPACT SINGLE-LINE BUYER SEARCH TABLE -->
      <section class="section-block">
        <div class="section-head">
          <div>
            <h2 class="section-title">30 Buyer Searches &amp; Tested Fixes</h2>
            <p class="section-sub">Click any row to open full ChatGPT, Gemini &amp; Claude replies.</p>
          </div>
          <div class="inline-tabs">
            <button type="button" class="inline-tab ${state.priorityFilter === "gaps" ? "is-on" : ""}" data-prio-filter="gaps">Gaps (${qs.filter((q) => firstCount(q) < 2).length})</button>
            <button type="button" class="inline-tab ${state.priorityFilter === "wins" ? "is-on" : ""}" data-prio-filter="wins">Wins (${qs.filter((q) => firstCount(q) >= 2).length})</button>
            <button type="button" class="inline-tab ${state.priorityFilter === "all" ? "is-on" : ""}" data-prio-filter="all">All (${qs.length})</button>
          </div>
        </div>

        <div class="paper-sheet table-wrap">
          <table class="editorial-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Buyer Search Topic</th>
                <th>TWT Score</th>
                <th>#1 Winner</th>
                <th>Pre-Tested Fix</th>
              </tr>
            </thead>
            <tbody>${priorityRowsHtml}</tbody>
          </table>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // VIEW 2: 4 DISCOVERIES (CONCISE CARDS + COLLAPSIBLE VERBATIM DRAWERS)
  // ==========================================================================
  function renderPackVisionSub() {
    const matchups = (DEEP && DEEP.pack_vision && DEEP.pack_vision.matchups) || [];
    const active = matchups.find((m) => m.id === state.visMatchupId) || matchups[0];
    if (!active) return "";
    const mRes = active.models.find((x) => x.model_tier === state.visModelTier) || active.models[0];

    const matchupBtns = matchups.map((m, idx) => {
      const winsN = m.models.filter((x) => x.twt_won).length;
      const shortTitle = (m.title.split(": ")[1] || m.title).replace(/13g Wrapper vs 20g Rival/, "13g Link Bug");
      return `
        <button type="button" class="inline-tab ${m.id === active.id ? "is-on" : ""}" data-vis-matchup="${m.id}">
          0${idx + 1}. ${esc(shortTitle.slice(0, 32))} (${winsN}/2)
        </button>`;
    }).join("");

    const modelBtns = active.models.map((x) => `
      <button type="button" class="inline-tab ${x.model_tier === mRes.model_tier ? "is-on" : ""}" data-vis-model="${x.model_tier}">
        ${esc(x.model)} (${x.twt_won ? "TWT #1" : "Rival #1"})
      </button>`).join("");

    return `
      <div class="grid-2" style="margin-bottom:14px">
        <div class="compare-pane is-after" style="display:flex;justify-content:space-between;align-items:center;gap:10px">
          <span><strong>Clean-Ingredient Photo Checks:</strong> TWT sweeps every clean-label comparison.</span>
          <span class="tag-outline tag-accent">4/4 Won</span>
        </div>
        <div class="compare-pane is-before" style="display:flex;justify-content:space-between;align-items:center;gap:10px">
          <span><strong>Trust Seals, Fat-Loss &amp; Zero-Carb:</strong> Missing lab logos &amp; '&lt;0.5g lactose' lose.</span>
          <span class="tag-outline tag-rust">0/8 Won</span>
        </div>
      </div>

      <div class="paper-sheet paper-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px">
          <div style="display:flex;flex-wrap:wrap;gap:5px">${matchupBtns}</div>
          <div class="inline-tabs">${modelBtns}</div>
        </div>

        <div class="pack-grid">
          <div class="pack-card ${mRes.twt_won ? "is-winner" : "is-flagged"}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong style="font-size:13.5px">${esc(active.twt_label)}</strong>
              <span class="tag-outline ${mRes.twt_won ? "tag-accent" : "tag-amber"}">${mRes.twt_won ? "AI Winner #1" : "Flagged"}</span>
            </div>
            <div class="pack-img-frame">
              <img src="${esc(active.twt_img)}" alt="${esc(active.twt_label)}" loading="lazy" />
            </div>
          </div>

          <div class="pack-card ${!mRes.twt_won ? "is-winner" : ""}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong style="font-size:13.5px">${esc(active.rival_label)}</strong>
              <span class="tag-outline ${!mRes.twt_won ? "tag-accent" : ""}">${!mRes.twt_won ? "AI Winner #1" : "Rival Pack"}</span>
            </div>
            <div class="pack-img-frame">
              <img src="${esc(active.rival_img)}" alt="${esc(active.rival_label)}" loading="lazy" />
            </div>
          </div>
        </div>

        <div class="callout-note">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="eyebrow" style="margin:0">${esc(mRes.model)} Verdict</span>
            <span class="tag-outline ${mRes.twt_won ? "tag-accent" : "tag-amber"}">Picked: ${esc(mRes.winner_pack)}</span>
          </div>
          <p style="font-size:13.5px;color:var(--ink)">${esc(firstSentence(mRes.reason, 280))}</p>
        </div>

        <details class="twt-drawer">
          <summary>Full camera prompt, AI verdict &amp; printed cues noticed on both packs</summary>
          <div class="twt-drawer-body">
            <p style="margin-bottom:10px"><strong>Shopper Prompt:</strong> “${esc(active.shopper_prompt)}”</p>
            <p style="margin-bottom:12px"><strong>Full Verdict:</strong> “${esc(mRes.reason)}”</p>
            <div class="grid-3">
              <div>
                <div class="eyebrow" style="color:var(--sage)">Helped TWT (${mRes.praised_twt.length})</div>
                <ul class="bullet-list">${mRes.praised_twt.slice(0, 4).map((c) => `<li class="bullet-item is-good">${esc(c)}</li>`).join("")}</ul>
              </div>
              <div>
                <div class="eyebrow" style="color:var(--coral)">Hurt TWT (${mRes.penalized_twt.length})</div>
                <ul class="bullet-list">${mRes.penalized_twt.slice(0, 4).map((c) => `<li class="bullet-item is-bad">${esc(c)}</li>`).join("")}</ul>
              </div>
              <div>
                <div class="eyebrow" style="color:var(--indigo)">Read on Rival (${mRes.noticed_rival.length})</div>
                <ul class="bullet-list">${mRes.noticed_rival.slice(0, 4).map((c) => `<li class="bullet-item">${esc(c)}</li>`).join("")}</ul>
              </div>
            </div>
          </div>
        </details>
      </div>`;
  }

  function renderForensicsSub() {
    const f = (DEEP && DEEP.forensics) || { summary: {}, cases: [] };
    const cases = f.cases || [];
    const active = cases.find((c) => c.id === state.forensicId) || cases[0];
    if (!active) return "";

    const sideBtns = cases.map((c, idx) => `
      <button type="button" class="master-item ${c.id === active.id ? "is-on" : ""}" data-for-id="${c.id}" style="flex-direction:column;align-items:flex-start;gap:2px">
        <span style="font-size:10.5px;font-weight:700;color:var(--berry)">0${idx + 1} &middot; ${esc(c.category)}</span>
        <span style="font-size:12.6px;line-height:1.32">${esc(c.headline.slice(0, 66))}${c.headline.length > 66 ? "..." : ""}</span>
      </button>`).join("");

    const ev = active.evidence || {};
    const links = (ev.cited_sources || []).map((u) =>
      `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="cite-link">${esc(domain(u))} &nearr;</a>`
    ).join("");

    return `
      <div class="grid-2" style="margin-bottom:16px">
        <div class="paper-sheet paper-pad" style="padding:16px 20px">
          <div class="eyebrow" style="margin-bottom:8px">+61% Wrong-SKU Price Inflation (Claude Raw Whey Check)</div>
          <div style="display:flex;flex-direction:column;gap:7px">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px"><span>Nakpro Raw Whey</span><strong>Rs 2.65/g</strong></div>
              <div class="stacked-bar-track" style="height:8px"><span class="stacked-seg-win" style="width:38%;background:#98A2B3"></span></div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px"><strong style="color:var(--sage)">TWT Actual Raw Whey</strong><strong style="color:var(--sage)">Rs 4.29/g</strong></div>
              <div class="stacked-bar-track" style="height:8px"><span class="stacked-seg-win" style="width:62%;background:#629859"></span></div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px"><strong style="color:var(--berry-darker)">Claude Wrong Quote (Flavoured Blend)</strong><strong style="color:var(--berry-darker)">Rs 6.90/g</strong></div>
              <div class="stacked-bar-track" style="height:8px"><span class="stacked-seg-win" style="width:100%;background:#6F1D46"></span></div>
            </div>
          </div>
        </div>

        <div class="hairline-grid-3">
          <div style="background:var(--coral-wash)">
            <div class="stat-label" style="color:var(--coral)">Notion Lab Hits</div>
            <div class="stat-value" style="margin:6px 0;color:var(--coral)">${f.summary.notion_lab_citations}/${f.summary.total_citations_audited}</div>
            <p class="stat-desc">0/60 on ChatGPT &amp; Claude.</p>
          </div>
          <div style="background:var(--berry-wash)">
            <div class="stat-label" style="color:var(--berry-darker)">JPEG Lactose</div>
            <div class="stat-value" style="margin:6px 0;color:var(--berry-darker)">0/6</div>
            <p class="stat-desc">'&lt;0.5g' hidden in image.</p>
          </div>
          <div style="background:var(--indigo-wash)">
            <div class="stat-label" style="color:var(--indigo)">Foreign / Rival</div>
            <div class="stat-value" style="margin:6px 0;color:var(--indigo)">4 leaks</div>
            <p class="stat-desc">Seychelles &amp; HK blog.</p>
          </div>
        </div>
      </div>

      <div class="master-detail">
        <nav class="master-list">${sideBtns}</nav>
        <div class="paper-sheet paper-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
            <span class="tag-outline tag-rust">${esc(active.severity)} &middot; ${esc(active.category)}</span>
            <span class="tag-outline tag-amber">${esc(active.impact_badge)}</span>
          </div>
          <h2 class="section-title" style="margin-bottom:14px">${esc(active.headline)}</h2>

          <div class="compare-grid">
            <div class="compare-pane is-before">
              <div class="eyebrow" style="color:var(--coral);margin-bottom:4px">What AI Claimed (${esc((ev.app || "").toUpperCase())} &middot; ${esc(ev.query_id || "")})</div>
              <p style="font-size:13px;color:var(--ink)">${esc(active.ai_claim_summary)}</p>
            </div>
            <div class="compare-pane is-after">
              <div class="eyebrow" style="color:var(--sage);margin-bottom:4px">Verified TWT Truth &amp; Fix</div>
              <p style="font-size:13px;color:var(--ink)">${esc(active.verified_truth)}</p>
            </div>
          </div>

          <details class="twt-drawer" open>
            <summary>Verbatim captured AI quote &amp; cited URLs</summary>
            <div class="twt-drawer-body">
              <p>“${esc(ev.verbatim_quote || "")}”</p>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px">
                <div class="cite-list" style="margin:0">${links}</div>
                ${ev.query_id ? `<button type="button" class="link-action" data-goto="${esc(ev.query_id)}">All 3 replies on ${esc(ev.query_id)} &rarr;</button>` : ""}
              </div>
            </div>
          </details>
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
    const FONT = "Plus Jakarta Sans, -apple-system, sans-serif";

    const W = 820, H = 228, padL = 44, padR = 24, padT = 22, padB = 40;
    const xAt = (i) => padL + (i / (curve.length - 1)) * (W - padL - padR);
    const yAt = (p) => padT + (1 - Math.max(0, Math.min(100, p)) / 100) * (H - padT - padB);
    const winPts = curve.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.win_pct).toFixed(1)}`).join(" ");
    const top3Pts = curve.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.top3_pct).toFixed(1)}`).join(" ");
    const areaPts = `${xAt(0).toFixed(1)},${yAt(0).toFixed(1)} ${winPts} ${xAt(curve.length - 1).toFixed(1)},${yAt(0).toFixed(1)}`;

    const zoneHtml = isBar
      ? `<rect x="${xAt(5.5)}" y="${padT}" width="${xAt(8) - xAt(5.5)}" height="${H - padT - padB}" fill="#EFF8ED" rx="6" pointer-events="none"/>
         <text x="${W - padR - 10}" y="${H - padB - 12}" text-anchor="end" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#3F7A38" pointer-events="none">232 kcal Sweet Spot: 16/16 Sweep</text>`
      : `<rect x="${xAt(1)}" y="${padT}" width="${xAt(7) - xAt(1)}" height="${H - padT - padB}" fill="#FFF0F6" rx="6" pointer-events="none"/>
         <text x="${(xAt(1) + xAt(7)) / 2}" y="${padT + 15}" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#6F1D46" pointer-events="none">Discount Dead Zone (Rs 3,428 to Rs 2,480/kg = Flat)</text>`;

    const trialRows = (pt.records || []).map((r) => {
      const won = Boolean(r.twt_win);
      return `
        <div class="compare-pane ${won ? "is-after" : ""}" style="padding:10px 13px">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px">
            <strong style="font-size:12.5px">${esc(r.query_id)} &middot; ${esc(r.model_display || r.model)}</strong>
            <span class="tag-outline ${won ? "tag-accent" : "tag-amber"}">#1: ${esc(r.rank_1_brand)}</span>
          </div>
          <p style="font-size:12px;color:var(--ink-body)">${esc(firstSentence(r.reason, 140))}</p>
        </div>`;
    }).join("");

    return `
      <div class="paper-sheet paper-pad">
        <div class="section-head" style="margin-bottom:10px">
          <div>
            <h2 class="section-title">
              ${isBar ? "20g Bar Calorie Cliff: 100% (16/16) sweep at 232 kcal" : "1 kg Whey Price Cliff: Discounts burn margin down to Rs 2,480"}
            </h2>
            <p class="section-sub">
              ${isBar ? "Undercutting RiteBite (235 kcal) & MuscleBlaze (236 kcal) flips all 6 AI models." : "Protect 1 kg tub margin; only a bulk 2.5 kg refill pouch (~Rs 2,150/kg eq.) shifts budget picks."}
            </p>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <div class="inline-tabs">
              <button type="button" class="inline-tab ${isBar ? "is-on" : ""}" data-tip-mode="bar">Bar Calories</button>
              <button type="button" class="inline-tab ${!isBar ? "is-on" : ""}" data-tip-mode="whey">Whey Price</button>
            </div>
            <div class="inline-tabs">
              <button type="button" class="inline-tab ${state.tippingScope === "all" ? "is-on" : ""}" data-tip-scope="all">All 6 (342)</button>
              <button type="button" class="inline-tab ${state.tippingScope === "open" ? "is-on" : ""}" data-tip-scope="open">Open GPU (228)</button>
              <button type="button" class="inline-tab ${state.tippingScope === "gemini" ? "is-on" : ""}" data-tip-scope="gemini">Gemini 4 (114)</button>
            </div>
          </div>
        </div>

        <div class="compare-pane" style="background:#FFFFFF">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px">
            <strong style="font-size:13.5px">
              Step: <span style="color:var(--berry-darker)">${isBar ? `${pt.kcal} kcal (${pt.fat_g}g fat)` : `Rs ${pt.price_inr.toLocaleString()}/kg (Rs ${pt.cost_per_g}/g)`}</span>
            </strong>
            <div style="display:flex;gap:6px">
              <span class="tag-outline tag-amber">TWT #1: ${pct(pt.win_pct)} (${pt.wins}/${pt.trials})</span>
              <span class="tag-outline tag-cobalt">Top 3: ${pct(pt.top3_pct)}</span>
            </div>
          </div>

          <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
            ${[0, 50, 100].map((g) => `<line x1="${padL}" y1="${yAt(g)}" x2="${W - padR}" y2="${yAt(g)}" stroke="#F2E7EC" stroke-width="1"/><text x="${padL - 8}" y="${yAt(g) + 3.5}" text-anchor="end" font-family="${FONT}" font-size="10.5" fill="#667085">${g}%</text>`).join("")}
            ${zoneHtml}
            <polygon points="${areaPts}" fill="#AB406C" opacity="0.10" pointer-events="none"/>
            <polyline fill="none" stroke="#5549DE" stroke-width="2" stroke-dasharray="5,4" points="${top3Pts}" pointer-events="none"/>
            <polyline fill="none" stroke="#AB406C" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" points="${winPts}" pointer-events="none"/>
            ${curve.map((c, i) => `
              <g data-tip-idx="${i}" style="cursor:pointer">
                <circle cx="${xAt(i)}" cy="${yAt(c.win_pct)}" r="18" fill="transparent"/>
                <circle cx="${xAt(i)}" cy="${yAt(c.top3_pct)}" r="${i === idx ? 4.5 : 3}" fill="#5549DE"/>
                <circle cx="${xAt(i)}" cy="${yAt(c.win_pct)}" r="${i === idx ? 6.5 : 4.5}" fill="${i === idx ? "#6F1D46" : "#AB406C"}" stroke="#FFFFFF" stroke-width="2"/>
                <text x="${xAt(i)}" y="${H - 10}" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="${i === idx ? "700" : "500"}" fill="${i === idx ? "#6F1D46" : "#667085"}">${isBar ? c.kcal + "k" : "Rs " + c.price_inr}</text>
              </g>`).join("")}
          </svg>

          <input id="tippingRangeSlider" type="range" class="editorial-range" min="0" max="${curve.length - 1}" step="1" value="${idx}" aria-label="Scrub price or calorie step" />
        </div>

        <details class="twt-drawer" open>
          <summary>Model-by-model verdicts at this step (${(pt.records || []).length} runs)</summary>
          <div class="twt-drawer-body">
            <div class="grid-2">${trialRows}</div>
          </div>
        </details>
      </div>`;
  }

  function renderPushbackSub() {
    const pb = (DEEP && DEEP.pushback) || { defend_twt: {}, attack_rival: {}, dialogues: [], models_available: [] };
    const dlgs = pb.dialogues || [];
    const uniqueScenarios = [];
    const seen = new Set();
    dlgs.forEach((d) => { if (!seen.has(d.scenario_id)) { seen.add(d.scenario_id); uniqueScenarios.push(d); } });
    const activeDlg = dlgs.find((d) => d.scenario_id === state.pbScenarioId && d.model_key === state.pbModelKey)
      || dlgs.find((d) => d.scenario_id === state.pbScenarioId) || dlgs[0];
    if (!activeDlg) return "";

    const def = pb.defend_twt;
    const atk = pb.attack_rival;
    const availModels = pb.models_available || [{ key: "neon", label: "Gemini 4 Neon" }];
    const FONT = "Plus Jakarta Sans, -apple-system, sans-serif";

    const CW = 740, CH = 182, cL = 46, cR = 46, cT = 26, cB = 34;
    const cxAt = (i) => cL + (i / 2) * (CW - cL - cR);
    const cyAt = (p) => cT + (1 - Math.max(0, Math.min(100, p)) / 100) * (CH - cT - cB);
    const atkPts = [atk.turn1_pct, atk.turn2_pct, atk.turn3_pct];
    const defPts = [def.turn1_pct, def.turn2_pct, def.turn3_pct];
    const atkPoly = atkPts.map((v, i) => `${cxAt(i).toFixed(1)},${cyAt(v).toFixed(1)}`).join(" ");
    const defPoly = defPts.map((v, i) => `${cxAt(i).toFixed(1)},${cyAt(v).toFixed(1)}`).join(" ");

    const scButtons = uniqueScenarios.map((s) => `
      <button type="button" class="master-item ${s.scenario_id === activeDlg.scenario_id ? "is-on" : ""}" data-pb-sc="${s.scenario_id}" style="flex-direction:column;align-items:flex-start;gap:2px">
        <span style="font-size:10px;font-weight:700;color:${s.group === "defend_twt" ? "var(--berry-darker)" : "var(--sage)"}">${s.group === "defend_twt" ? "PRICE PUSHBACK ON TWT" : "SWEETENER PUSHBACK ON RIVAL"}</span>
        <span style="font-size:12.5px;line-height:1.3">${esc(String(s.title).replace(/\s*->\s*/g, " -> "))}</span>
      </button>`).join("");

    const renderTurn = (num, label, promptTxt, turnObj) => {
      const won = Boolean(turnObj.twt_win);
      return `
        <div class="transcript-step">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
            <span class="eyebrow" style="margin:0">Turn ${num} &middot; ${esc(label)}</span>
            <span class="tag-outline ${won ? "tag-accent" : "tag-amber"}">#1: ${esc(turnObj.rank_1_brand)}</span>
          </div>
          <div class="transcript-prompt">“${esc(promptTxt)}”</div>
          <div class="transcript-reply ${won ? "is-win" : ""}">${esc(turnObj.reason)}</div>
        </div>`;
    };

    return `
      <div class="paper-sheet paper-pad" style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
          <strong style="font-size:15px">Turn-2 Crossover (40 Three-Turn Chats Across 5 Models)</strong>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <span class="tag-outline tag-accent">Question rival sweeteners: ${pct(atk.turn1_pct)} &rarr; ${pct(atk.turn2_pct)} TWT</span>
            <span class="tag-outline tag-amber">Question TWT price/kcal: ${pct(def.turn1_pct)} &rarr; ${pct(def.turn2_pct)} TWT</span>
          </div>
        </div>
        <svg viewBox="0 0 ${CW} ${CH}" style="width:100%;height:auto;display:block">
          ${[0, 50, 100].map((g) => `<line x1="${cL}" y1="${cyAt(g)}" x2="${CW - cR}" y2="${cyAt(g)}" stroke="#F2E7EC" stroke-width="1"/><text x="${cL - 10}" y="${cyAt(g) + 3.5}" text-anchor="end" font-family="${FONT}" font-size="10.5" fill="#667085">${g}%</text>`).join("")}
          <polyline fill="none" stroke="#AB406C" stroke-width="2.5" stroke-dasharray="5,4" points="${defPoly}"/>
          <polyline fill="none" stroke="#629859" stroke-width="2.8" points="${atkPoly}"/>
          ${["Turn 1: First Ask", "Turn 2: Buyer Pushback", "Turn 3: Final Pick"].map((lbl, i) => {
            const anchor = i === 0 ? "start" : i === 2 ? "end" : "middle";
            return `
              <circle cx="${cxAt(i)}" cy="${cyAt(defPts[i])}" r="4.5" fill="#AB406C" stroke="#FFFFFF" stroke-width="1.6"/>
              <text x="${cxAt(i)}" y="${cyAt(defPts[i]) + (defPts[i] > 60 ? -8 : 14)}" text-anchor="${anchor}" font-family="${FONT}" font-size="11" font-weight="700" fill="#AB406C">${pct(defPts[i])}</text>
              <circle cx="${cxAt(i)}" cy="${cyAt(atkPts[i])}" r="5" fill="#629859" stroke="#FFFFFF" stroke-width="1.6"/>
              <text x="${cxAt(i)}" y="${cyAt(atkPts[i]) + (atkPts[i] > 60 ? -8 : 14)}" text-anchor="${anchor}" font-family="${FONT}" font-size="11" font-weight="700" fill="#3F7A38">${pct(atkPts[i])}</text>
              <text x="${cxAt(i)}" y="${CH - 8}" text-anchor="${anchor}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#475467">${lbl}</text>`;
          }).join("")}
        </svg>
      </div>

      <div class="master-detail">
        <nav class="master-list">${scButtons}</nav>
        <div class="paper-sheet paper-pad">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">
            <strong style="font-size:15px">${esc(String(activeDlg.title).replace(/\s*->\s*/g, " -> "))}</strong>
            <div class="inline-tabs">
              ${availModels.map((m) => `<button type="button" class="inline-tab ${activeDlg.model_key === m.key ? "is-on" : ""}" data-pb-model="${esc(m.key)}">${esc(m.label)}</button>`).join("")}
            </div>
          </div>
          ${renderTurn(1, "Initial Search", activeDlg.turn1_prompt, activeDlg.turn1)}
          ${renderTurn(2, "Buyer Pushback", activeDlg.turn2_prompt, activeDlg.turn2)}
          ${renderTurn(3, "Final Pick", activeDlg.turn3_prompt, activeDlg.turn3)}
        </div>
      </div>`;
  }

  function viewDiscoveries() {
    if (!DEEP) return "";
    const tab = state.discTab;
    const body = tab === "forensics" ? renderForensicsSub() : tab === "tipping" ? renderTippingSub() : tab === "pushback" ? renderPushbackSub() : renderPackVisionSub();

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">474 Multi-Turn, Price-Curve &amp; Camera Evaluations</div>
          <h1 class="editorial-title">4 Hidden Patterns Shaping AI Rankings</h1>
        </div>
      </div>

      <div class="subtab-bar" role="tablist">
        <button type="button" class="subtab-btn ${tab === "vision" ? "is-on" : ""}" data-disc-tab="vision">1. Pack Camera (12)</button>
        <button type="button" class="subtab-btn ${tab === "forensics" ? "is-on" : ""}" data-disc-tab="forensics">2. AI Fact Errors (8)</button>
        <button type="button" class="subtab-btn ${tab === "tipping" ? "is-on" : ""}" data-disc-tab="tipping">3. Price &amp; Kcal Cliffs (342)</button>
        <button type="button" class="subtab-btn ${tab === "pushback" ? "is-on" : ""}" data-disc-tab="pushback">4. Turn-2 Pushback (120)</button>
      </div>

      ${body}
    `;
  }

  // ==========================================================================
  // VIEW 3: 30 QUESTIONS (CLEAN VERBATIM READER)
  // ==========================================================================
  function rankStatusTag(r) {
    if (r === 1) return `<span class="tag-outline tag-accent">TWT #1</span>`;
    if (r === 2 || r === 3) return `<span class="tag-outline tag-amber">TWT #${r}</span>`;
    return `<span class="tag-outline tag-rust">Out of Top 3</span>`;
  }

  function filteredQuestions() {
    const base = scoped();
    const term = state.qsearch.trim().toLowerCase();
    return base.filter((q) => {
      if (state.qfilter === "won" && firstCount(q) === 0) return false;
      if (state.qfilter === "lost" && firstCount(q) > 0) return false;
      if (!term) return true;
      return q.id.toLowerCase().includes(term) || q.label.toLowerCase().includes(term) || q.text.toLowerCase().includes(term);
    });
  }

  function buildQuestionSidebarHtml(list, activeQ) {
    if (!list.length) return `<div style="padding:18px 14px;color:var(--ink-muted);font-size:12.5px">No matching questions.</div>`;
    return list.map((x) => `
      <button type="button" class="master-item ${activeQ && x.id === activeQ.id ? "is-on" : ""}" data-qid="${x.id}">
        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12.8px">
          <strong style="color:var(--berry-darker);margin-right:6px">${x.id}</strong>${esc(x.label)}
        </span>
        ${rankPips(x)}
      </button>`).join("");
  }

  function buildQuestionDetailHtml(q) {
    if (!q) return `<div class="paper-sheet paper-pad"><p class="section-sub">Select a question on the left.</p></div>`;

    const summaryStrip = APPS.map((a) => {
      const meta = APP_META[a];
      const r = q.replies[a];
      const bg = r.twt_rank === 1 ? "background:var(--sage-wash)" : [2, 3].includes(r.twt_rank) ? "background:var(--berry-wash)" : "background:var(--coral-wash)";
      return `
        <div style="${bg}">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:12.5px">${esc(meta.name)}</strong>
            ${rankStatusTag(r.twt_rank)}
          </div>
          <div style="font-size:14.5px;font-weight:700;color:var(--ink);margin-top:6px">#1: ${esc(r.picked)}</div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-top:2px">Top 3: ${esc(r.top3.join(", "))}</div>
        </div>`;
    }).join("");

    const appRows = APPS.map((a) => {
      const meta = APP_META[a];
      const r = q.replies[a];
      const links = r.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="cite-link">${esc(domain(u))} &nearr;</a>`).join("");
      return `
        <article style="padding:14px 0;border-top:1px solid var(--border)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px">
            <div style="display:flex;align-items:center;gap:8px">
              <span class="platform-pill ${meta.pill}">${meta.code}</span>
              <strong style="font-size:14px">${esc(meta.name)}</strong>
            </div>
            <span style="font-size:12px;color:var(--ink-muted)">Winner: <strong style="color:var(--ink)">${esc(r.picked)}</strong></span>
          </div>
          <p style="font-size:13.4px;line-height:1.55;color:var(--ink-body)">${esc(r.reason)}</p>
          <div class="cite-list">${links}</div>
        </article>`;
    }).join("");

    const openModelsBlock = (q.open_models || []).length ? `
      <details class="twt-drawer">
        <summary>Compare 4 open-weights GPU models on ${q.id} (Llama 4 109B, gpt-oss-20b, Gemma 3, Qwen 3)</summary>
        <div class="twt-drawer-body" style="display:flex;flex-direction:column;gap:8px">
          ${q.open_models.map((om) => `
            <div class="compare-pane">
              <strong style="font-size:12.5px;color:var(--ink)">${esc(om.name)}</strong>
              <p style="font-size:12.6px;margin-top:3px">${esc(om.text)}</p>
            </div>`).join("")}
        </div>
      </details>` : "";

    return `
      <div class="paper-sheet paper-pad">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">
          <span class="eyebrow" style="margin:0">${q.id} &middot; ${q.category === "whey" ? "Whey Protein" : "Protein Bars"}</span>
          <span class="tag-outline ${firstCount(q) >= 2 ? "tag-accent" : "tag-amber"}">${firstCount(q)}/3 #1 &middot; ${top3Count(q)}/3 Top 3</span>
        </div>
        <h2 style="font-size:19px;font-weight:700;letter-spacing:-0.02em;margin-bottom:14px">“${esc(q.text)}”</h2>

        <div class="hairline-grid-3" style="margin-bottom:12px">${summaryStrip}</div>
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
      <div class="toolbar-row">
        <div>
          <div class="eyebrow" style="margin-bottom:2px">90 Verbatim Answers &amp; 331 Cited Links</div>
          <h1 class="editorial-title" style="font-size:26px">What Shoppers Ask &amp; What AI Replies</h1>
        </div>

        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
          <div class="inline-tabs">
            <button type="button" class="inline-tab ${state.qfilter === "all" ? "is-on" : ""}" data-qf="all">All (${base.length})</button>
            <button type="button" class="inline-tab ${state.qfilter === "won" ? "is-on" : ""}" data-qf="won">TWT #1 (${wonN})</button>
            <button type="button" class="inline-tab ${state.qfilter === "lost" ? "is-on" : ""}" data-qf="lost">Rival #1 (${base.length - wonN})</button>
          </div>

          <div class="search-box">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#AB406C" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="questionSearchInput" type="search" class="search-input" placeholder="Search lactose, PCOS, budget, fat loss..." value="${esc(state.qsearch)}" />
          </div>
        </div>
      </div>

      <div class="master-detail">
        <nav class="master-list" id="qSidebarList">${buildQuestionSidebarHtml(list, activeQ)}</nav>
        <div id="qDetailPane">${buildQuestionDetailHtml(activeQ)}</div>
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 4: 5 FIXES (VISUAL TABLE + CLEAN COLLAPSIBLE ACCORDIONS)
  // ==========================================================================
  function viewFixes() {
    const exps = ((state.abData && state.abData.experiments) || []).slice().sort((a, b) => {
      return ((PLAIN_FIXES[a.id] && PLAIN_FIXES[a.id].order) || 99) - ((PLAIN_FIXES[b.id] && PLAIN_FIXES[b.id].order) || 99);
    });

    const summaryRows = exps.map((ex, idx) => {
      const meta = PLAIN_FIXES[ex.id] || { short_title: ex.title, speed: "Fix", order: idx + 1 };
      const cPct = Math.round(ex.control_win_pct);
      const tPct = Math.round(ex.treatment_win_pct);
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      return `
        <tr>
          <td style="width:36px;font-weight:700;color:var(--berry-darker)">0${idx + 1}</td>
          <td>
            <div class="row-primary-text">${esc(meta.short_title)}</div>
            <div class="row-secondary-text">Queries: ${esc((ex.queries || []).join(", "))}</div>
          </td>
          <td><span class="tag-outline ${meta.order <= 2 ? "tag-cobalt" : "tag-amber"}">${esc(meta.speed)}</span></td>
          <td style="min-width:190px">
            <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px">
              <span style="color:var(--ink-muted)">${cPct}%</span>
              <strong style="color:var(--sage)">${tPct}%</strong>
            </div>
            <div style="height:8px;background:#F2F4F7;border-radius:4px;position:relative">
              <span style="position:absolute;top:1px;bottom:1px;left:${Math.min(cPct, tPct)}%;width:${Math.max(2, tPct - cPct)}%;background:#629859;border-radius:3px"></span>
            </div>
          </td>
          <td class="num"><span class="tag-outline tag-accent">+${lift} pts (+${ex.flips_to_twt} flips)</span></td>
        </tr>`;
    }).join("");

    const accordions = exps.map((ex, idx) => {
      const meta = PLAIN_FIXES[ex.id] || { headline: ex.title, speed: "Fix", sandbox_id: "W06", why_short: "", tested_short: "" };
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      const sd = ex.sample_diff;

      return `
        <details class="fix-accordion" ${idx === 0 ? "open" : ""}>
          <summary>
            <div style="display:flex;align-items:center;gap:12px;min-width:0">
              <span class="fix-acc-num">0${idx + 1}</span>
              <div>
                <div style="font-size:15px;font-weight:700;color:var(--ink)">${esc(meta.headline)}</div>
                <div style="font-size:12px;color:var(--ink-muted);margin-top:1px">${esc(meta.speed)} &middot; Upgrades ${esc((ex.queries || []).join(", "))}</div>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <span class="tag-outline tag-accent">${Math.round(ex.control_win_pct)}% &rarr; ${Math.round(ex.treatment_win_pct)}% (+${lift} pts)</span>
              ${ex.llama_flips_to_twt ? `<span class="tag-outline tag-cobalt">+${ex.llama_flips_to_twt} Llama 4 flips</span>` : ""}
            </div>
          </summary>

          <div class="fix-acc-body">
            <div class="grid-2" style="margin-top:14px">
              <div class="compare-pane">
                <div class="eyebrow" style="color:var(--ink-muted);margin-bottom:3px">Why TWT Loses Today</div>
                <p style="font-size:13px">${esc(meta.why_short)}</p>
              </div>
              <div class="compare-pane is-cobalt">
                <div class="eyebrow" style="color:var(--indigo);margin-bottom:3px">What We Tested</div>
                <p style="font-size:13px;color:var(--ink)">${esc(meta.tested_short)}</p>
              </div>
            </div>

            ${sd ? `
              <div class="compare-grid" style="margin-top:12px">
                <div class="compare-pane is-before">
                  <div class="eyebrow" style="color:var(--coral);margin-bottom:3px">Before (${esc(sd.before_pick)} #1)</div>
                  <p style="font-size:12.6px">“${esc(sd.before_reason)}”</p>
                </div>
                <div class="compare-pane is-after">
                  <div class="eyebrow" style="color:var(--sage);margin-bottom:3px">After (${esc(sd.after_pick)} #1)</div>
                  <p style="font-size:12.6px;color:var(--ink)">“${esc(sd.after_reason)}”</p>
                </div>
              </div>` : ""}

            ${meta.sandbox_id ? `
              <div style="margin-top:10px;display:flex;justify-content:flex-end">
                <button type="button" class="link-action" data-try-sandbox="${meta.sandbox_id}">Test custom wording in Sandbox &rarr;</button>
              </div>` : ""}
          </div>
        </details>`;
    }).join("");

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">672 Paired A100-80GB Simulations Across 4 Open Model Families</div>
          <h1 class="editorial-title">5 Pre-Tested Fixes (52.0% &rarr; 81.0% Win Share)</h1>
          <p class="editorial-lede">Ordered from 1-week zero-cost text updates to new pack &amp; bar extensions (+92 total flipped answers). Click any fix below to inspect Before vs. After AI quotes.</p>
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
                <th>Win Rate Jump</th>
                <th class="num">Measured Lift</th>
              </tr>
            </thead>
            <tbody>${summaryRows}</tbody>
          </table>
        </div>
      </section>

      <section class="section-block">${accordions}</section>
    `;
  }

  // ==========================================================================
  // VIEW 5: AI SOURCES (CLEAN MIX BAR + TABLES + COMPACT BUTTERFLY BARS)
  // ==========================================================================
  function viewSources() {
    const qs = scoped();
    const answers = qs.length * APPS.length;
    const domCites = {}, domAnswers = {}, urlCites = {};
    const mixCounts = { reddit: 0, brand: 0, commerce: 0, lab: 0 };

    qs.forEach((q) => APPS.forEach((a) => {
      const seen = new Set();
      q.replies[a].sources.forEach((u) => {
        const d = domain(u);
        const low = d.toLowerCase();
        domCites[d] = (domCites[d] || 0) + 1;
        urlCites[u] = (urlCites[u] || 0) + 1;
        seen.add(d);
        if (low.includes("reddit")) mixCounts.reddit += 1;
        else if (low.includes("trustified") || low.includes("unbox") || low.includes("ncbi") || low.includes("fssai") || low.includes("readthisfirst") || low.includes("foodsure")) mixCounts.lab += 1;
        else if (low.includes("zepto") || low.includes("blinkit") || low.includes("amazon") || low.includes("bigbasket") || low.includes("flipkart") || low.includes("1mg") || low.includes("hyugalife") || low.includes("nutrabay") || low.includes("healthkart")) mixCounts.commerce += 1;
        else mixCounts.brand += 1;
      });
      seen.forEach((d) => { domAnswers[d] = (domAnswers[d] || 0) + 1; });
    }));

    const totalCites = Math.max(1, Object.values(domCites).reduce((s, x) => s + x, 0));
    const doms = Object.entries(domCites).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const urls = Object.entries(urlCites).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const maxD = doms.length ? doms[0][1] : 1;
    const shortUrl = (u) => {
      const s = u.replace(/^https?:\/\/(www\.)?/, "");
      return s.length > 52 ? s.slice(0, 50) + "..." : s;
    };

    const mixParts = [
      { label: "Brand & Editorial", n: mixCounts.brand, pct: (mixCounts.brand / totalCites) * 100, color: "#6F1D46" },
      { label: "Quick-Commerce & Retail", n: mixCounts.commerce, pct: (mixCounts.commerce / totalCites) * 100, color: "#5549DE" },
      { label: "Reddit r/Fitness_India", n: mixCounts.reddit, pct: (mixCounts.reddit / totalCites) * 100, color: "#AB406C" },
      { label: "Independent Labs", n: mixCounts.lab, pct: (mixCounts.lab / totalCites) * 100, color: "#629859" },
    ];

    const domRows = doms.map(([d, n], i) => {
      const isTwt = d.includes("thewholetruth");
      return `
        <tr>
          <td style="width:34px;color:var(--ink-muted)">${String(i + 1).padStart(2, "0")}</td>
          <td>
            <div class="row-primary-text">${esc(d)}</div>
            <div class="bar-track"><div class="bar-fill ${isTwt ? "is-accent" : ""}" style="width:${(n / maxD) * 100}%"></div></div>
          </td>
          <td class="num"><strong>${n}</strong></td>
          <td class="num" style="color:var(--ink-muted)">${domAnswers[d]}/${answers}</td>
        </tr>`;
    }).join("");

    const urlRows = urls.map(([u, n], idx) => `
      <tr>
        <td style="width:34px;color:var(--ink-muted)">${String(idx + 1).padStart(2, "0")}</td>
        <td style="word-break:break-all">
          <a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="row-primary-text" style="color:var(--berry-darker);text-decoration:underline;text-underline-offset:3px">${esc(shortUrl(u))} &nearr;</a>
        </td>
        <td class="num"><span class="tag-outline tag-amber">${n}x</span></td>
      </tr>`).join("");

    const abList = ((D.l4.ablation || []).filter((x) => state.cat === "all" || x.category === state.cat)).slice().sort((a, b) => b.effect - a.effect);
    const maxAbs = Math.max(...abList.map((x) => Math.abs(x.effect)), 25);

    const butterflyRows = abList.map((x) => {
      const pos = x.effect >= 0;
      const barSpan = Math.min(58, (Math.abs(x.effect) / maxAbs) * 58);
      const barHtml = pos
        ? `<span class="butterfly-bar-pos" style="width:${barSpan.toFixed(1)}%"></span>`
        : `<span class="butterfly-bar-neg" style="width:${barSpan.toFixed(1)}%;left:${(38 - barSpan).toFixed(1)}%"></span>`;
      return `
        <div class="butterfly-row" title="${esc(x.quote)}">
          <div class="row-primary-text" style="font-size:12.8px">${esc(x.snippet)}</div>
          <div class="butterfly-track" aria-hidden="true"><span class="butterfly-zero"></span>${barHtml}</div>
          <div style="text-align:right"><span class="tag-outline ${pos ? "tag-accent" : "tag-amber"}">${pos ? "+" : ""}${x.effect.toFixed(1)} pts</span></div>
        </div>`;
    }).join("");

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">${totalCites} Cited Web Links Across ${answers} Live Answers</div>
          <h1 class="editorial-title">Websites &amp; Reddit Threads AI Trusts</h1>
        </div>
      </div>

      <section class="paper-sheet paper-pad section-block" style="background:var(--bg-blush-soft);padding:16px 20px">
        <div style="height:14px;border-radius:7px;overflow:hidden;display:flex;margin-bottom:10px">
          ${mixParts.map((m) => `<span style="width:${m.pct.toFixed(1)}%;background:${m.color}" title="${esc(m.label)}: ${m.n}"></span>`).join("")}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:16px">
          ${mixParts.map((m) => `
            <div style="display:flex;align-items:center;gap:6px;font-size:12px">
              <span style="width:10px;height:10px;border-radius:3px;background:${m.color};display:inline-block"></span>
              <span><strong>${esc(m.label)}:</strong> ${pct(m.pct)} (${m.n})</span>
            </div>`).join("")}
        </div>
      </section>

      <div class="grid-2 section-block">
        <div>
          <h2 class="section-title" style="margin-bottom:10px">Top 10 Domains</h2>
          <div class="paper-sheet table-wrap">
            <table class="editorial-table">
              <thead><tr><th>#</th><th>Domain</th><th class="num">Cites</th><th class="num">Answers</th></tr></thead>
              <tbody>${domRows}</tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 class="section-title" style="margin-bottom:10px">Top 10 Exact Pages</h2>
          <div class="paper-sheet table-wrap">
            <table class="editorial-table">
              <thead><tr><th>#</th><th>URL</th><th class="num">Cited</th></tr></thead>
              <tbody>${urlRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">Topic Impact on TWT #1 Share (1,260 Leave-One-Out Runs)</h2>
          <span class="chart-sub">Hover any row for sample snippet</span>
        </div>
        <div class="paper-sheet">${butterflyRows}</div>
      </section>
    `;
  }

  // ==========================================================================
  // VIEW 6: TEST COPY (EDITOR ABOVE THE FOLD)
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
    } catch (e) {}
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
      state.sandboxError = "Paste a free Gemini API key from aistudio.google.com/apikey in Step 2 to run custom edits live.";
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
      const [controlRuns, treatRuns] = await Promise.all([
        Promise.all([1, 2, 3].map(() => callGeminiJudge(apiKey, sc.query, sc.competitor_context, sc.current_twt_copy))),
        Promise.all([1, 2, 3].map(() => callGeminiJudge(apiKey, sc.query, sc.competitor_context, state.sandboxTreatment))),
      ]);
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
          <div class="eyebrow">Live Copy &amp; Pricing Sandbox</div>
          <h1 class="editorial-title">Test New Product Copy Before Updating Your Site</h1>
        </div>
      </div>

      <section class="paper-sheet paper-pad section-block">
        <div class="grid-2" style="margin-bottom:14px">
          <div>
            <label class="field-label" for="sandboxScenarioSelect">1. Lost Buyer Question</label>
            <select id="sandboxScenarioSelect" class="field-select">
              ${scenarios.map((s) => `<option value="${esc(s.id)}" ${s.id === sc.id ? "selected" : ""}>${esc(s.title)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label" for="sandboxApiKey">2. Free Gemini API Key (for custom live runs)</label>
            <input id="sandboxApiKey" type="password" class="field-input" placeholder="Paste key from aistudio.google.com/apikey" value="${esc(savedKey)}" />
          </div>
        </div>

        ${preAb ? `
          <div class="callout-note" style="margin-bottom:14px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div>
              <span class="eyebrow" style="margin:0">Pre-Tested A100 Result</span>
              <div style="font-size:13.5px;font-weight:600;margin-top:2px">${esc(plainMeta ? plainMeta.short_title : preAb.title)}</div>
            </div>
            <span class="tag-outline tag-accent">${Math.round(preAb.control_win_pct)}% &rarr; ${Math.round(preAb.treatment_win_pct)}% (+${preLift} pts &middot; +${preAb.flips_to_twt} flips)</span>
          </div>` : ""}

        <div class="grid-2" style="margin-bottom:14px">
          <div>
            <div class="textarea-head-row">
              <span class="field-label" style="margin:0">Current TWT Copy</span>
              <span style="font-size:11px;color:var(--ink-muted)">Baseline</span>
            </div>
            <textarea class="field-textarea" readonly>${escMultiline(sc.current_twt_copy)}</textarea>
          </div>
          <div>
            <div class="textarea-head-row">
              <label class="field-label" for="sandboxTreatmentBox" style="margin:0">Edited Draft</label>
              <button type="button" class="link-action" id="resetCandidateBtn">Reset draft</button>
            </div>
            <textarea id="sandboxTreatmentBox" class="field-textarea">${escMultiline(state.sandboxTreatment)}</textarea>
          </div>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
            <button type="button" class="btn-primary" id="runSandboxBtn" ${state.sandboxRunning ? "disabled" : ""}>
              ${state.sandboxRunning ? "Testing 3x Before vs. 3x After..." : "Run Live 3x Test"}
            </button>
            <span style="font-size:12px;color:var(--ink-muted)">“${esc(sc.query)}”</span>
          </div>
        </div>

        ${state.sandboxError ? `<p style="margin-top:10px;color:var(--coral);font-size:12.5px;font-weight:600">${esc(state.sandboxError)}</p>` : ""}

        <details class="twt-drawer">
          <summary>Competitor specs &amp; pre-tested Before/After AI quotes</summary>
          <div class="twt-drawer-body">
            ${preAb && preAb.sample_diff ? `
              <div class="compare-grid" style="margin-bottom:12px">
                <div class="compare-pane is-before"><strong>Before (${esc(preAb.sample_diff.before_pick)} #1):</strong> “${esc(preAb.sample_diff.before_reason)}”</div>
                <div class="compare-pane is-after"><strong>After (${esc(preAb.sample_diff.after_pick)} #1):</strong> “${esc(preAb.sample_diff.after_reason)}”</div>
              </div>` : ""}
            <pre style="white-space:pre-wrap;font-family:var(--font-sans);font-size:12.2px">${escMultiline(sc.competitor_context)}</pre>
          </div>
        </details>
      </section>

      ${res ? `
        <div class="grid-2">
          <div class="paper-sheet paper-pad">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px"><strong>Current Copy</strong><span class="tag-outline">Won ${res.control_wins}/3</span></div>
            <p style="font-size:13px">${esc(res.control_sample.reason)}</p>
          </div>
          <div class="paper-sheet paper-pad" style="border:1.8px solid var(--sage-card)">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px"><strong>Edited Draft</strong><span class="tag-outline tag-accent">Won ${res.treat_wins}/3</span></div>
            <p style="font-size:13px;color:var(--ink)">${esc(res.treat_sample.reason)}</p>
          </div>
        </div>` : ""}
    `;
  }

  // ==========================================================================
  // VIEW 7: METHOD (CONCISE CARDS + COLLAPSIBLE RAW GPU BENCHMARK)
  // ==========================================================================
  function renderWeeklyTrendChart(snaps) {
    if (!snaps || snaps.length < 2) return "";
    const FONT = "Plus Jakarta Sans, -apple-system, sans-serif";
    const W = 800, H = 172, padL = 46, padR = 46, padT = 18, padB = 30;
    const xAt = (i) => padL + (i / (snaps.length - 1)) * (W - padL - padR);
    const yAt = (p) => padT + (1 - Math.max(0, Math.min(100, p)) / 100) * (H - padT - padB);
    const linePts = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.first_all.pct).toFixed(1)}`).join(" ");
    const top3Pts = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.top3_all.pct).toFixed(1)}`).join(" ");
    const areaPts = `${xAt(0).toFixed(1)},${yAt(0).toFixed(1)} ${linePts} ${xAt(snaps.length - 1).toFixed(1)},${yAt(0).toFixed(1)}`;

    return `
      <div class="compare-pane" style="margin-bottom:14px;background:#FFFFFF">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;font-size:12px">
          <strong>Weekly Drift Trend</strong>
          <span><strong style="color:var(--berry)">Berry: #1 Share</strong> &middot; <strong style="color:var(--indigo)">Indigo: Top 3</strong></span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
          ${[0, 50, 100].map((g) => `<line x1="${padL}" y1="${yAt(g)}" x2="${W - padR}" y2="${yAt(g)}" stroke="#F2E7EC" stroke-width="1"/><text x="${padL - 8}" y="${yAt(g) + 3.5}" text-anchor="end" font-family="${FONT}" font-size="10.5" fill="#667085">${g}%</text>`).join("")}
          <polygon points="${areaPts}" fill="#AB406C" opacity="0.10"/>
          <polyline fill="none" stroke="#5549DE" stroke-width="2" stroke-dasharray="5,4" points="${top3Pts}"/>
          <polyline fill="none" stroke="#AB406C" stroke-width="2.6" stroke-linecap="round" points="${linePts}"/>
          ${snaps.map((s, i) => {
            const anchor = i === 0 ? "start" : i === snaps.length - 1 ? "end" : "middle";
            return `
            <circle cx="${xAt(i)}" cy="${yAt(s.top3_all.pct)}" r="3.8" fill="#5549DE"/>
            <circle cx="${xAt(i)}" cy="${yAt(s.first_all.pct)}" r="4.6" fill="#AB406C" stroke="#FFFFFF" stroke-width="1.6"/>
            <text x="${xAt(i)}" y="${H - 8}" text-anchor="${anchor}" font-family="${FONT}" font-size="10.5" fill="#475467">${esc(s.date)} (${pct(s.first_all.pct)})</text>`;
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

    const personaRows = (l4.personas || []).map((p) => {
      const barColor = p.valid_win_pct >= 70 ? "#629859" : p.valid_win_pct >= 55 ? "#5549DE" : "#AB406C";
      return `
        <tr>
          <td><strong>${esc(p.name)}</strong> <span style="font-size:11.5px;color:var(--ink-muted)">(${esc(p.budget)})</span></td>
          <td style="min-width:170px">
            <div style="display:flex;justify-content:space-between;font-size:11.5px">
              <strong style="color:${barColor}">${pct(p.valid_win_pct)}</strong>
              <span style="color:var(--ink-muted)">Llama 4: ${p.llama_win_pct != null ? pct(p.llama_win_pct) : "-"}</span>
            </div>
            <div class="stacked-bar-track" style="height:7px"><span class="stacked-seg-win" style="width:${p.valid_win_pct}%;background:${barColor}"></span></div>
          </td>
          <td><span class="tag-outline">${esc(p.top_rival)}</span></td>
          <td style="font-size:12px">${esc(p.objection)}</td>
        </tr>`;
    }).join("");

    const driftChips = latest ? qs.map((q) => {
      const cur = (latest.per_query || {})[q.id] || {};
      const old = prev ? ((prev.per_query || {})[q.id] || {}) : null;
      const r = cur.twt_rank;
      const rankTxt = r == null ? "Out" : "#" + r;
      const moved = old && old.twt_rank !== r ? ` (was ${old.twt_rank == null ? "Out" : "#" + old.twt_rank})` : "";
      const cls = r === 1 ? "tag-accent" : r == null ? "tag-rust" : "tag-amber";
      return `
        <button type="button" class="compare-pane" data-goto="${q.id}" style="text-align:left;padding:8px 10px;cursor:pointer">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px">
            <strong style="font-size:11.5px;color:var(--berry-darker)">${q.id}</strong>
            <span class="tag-outline ${cls}">${rankTxt}${esc(moved)}</span>
          </div>
          <div style="font-size:11.5px;color:var(--ink-muted);margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(cur.winner || "")}</div>
        </button>`;
    }).join("") : "";

    const coldVsSearchBars = l4.models.map((m) => {
      const cold = m.cold_pct != null ? m.cold_pct : 3.3;
      const live = m.first[cat];
      return `
        <div style="padding:8px 0;border-bottom:1px solid var(--border)">
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:12.5px;margin-bottom:4px">
            <strong>${esc(m.name)} <span style="font-weight:400;color:var(--ink-muted)">(${esc(m.effort)})</span></strong>
            <span><span style="color:var(--ink-muted)">Cold: ${pct(cold)}</span> &rarr; <strong style="color:var(--berry-darker)">Web Search: ${pct(live)}</strong></span>
          </div>
          <div style="display:flex;flex-direction:column;gap:3px">
            <div style="height:5px;background:#F2F4F7;border-radius:3px;overflow:hidden"><div style="width:${Math.max(2, cold)}%;height:100%;background:#98A2B3"></div></div>
            <div style="height:7px;background:#F2F4F7;border-radius:3px;overflow:hidden"><div style="width:${Math.max(2, live)}%;height:100%;background:#AB406C"></div></div>
          </div>
        </div>`;
    }).join("");

    const modelRows = l4.models.map((m, i) => `
      <tr class="is-clickable ${i === state.selectedTraceIdx ? "is-selected" : ""}" data-trace="${i}">
        <td><strong>${esc(m.name)}</strong> <span style="font-size:11px;color:var(--ink-muted)">(${esc(m.gpu || "L4 22GB")})</span></td>
        <td><span class="tag-outline">${esc(m.effort)}</span></td>
        <td class="num">${m.cold_pct != null ? pct(m.cold_pct) : "3.3%"}</td>
        <td class="num">${m.tokens}</td>
        <td class="num">${m.runs.toLocaleString()}</td>
        <td class="num"><strong>${pct(m.first[cat])}</strong></td>
        <td class="num" style="color:var(--sage);font-weight:600">${pct(m.clean_gut_pct)}</td>
        <td class="num" style="color:var(--berry-darker);font-weight:600">${pct(m.value_cut_pct)}</td>
      </tr>`).join("");

    return `
      <div class="exec-header">
        <div class="exec-header-copy">
          <div class="eyebrow">Methodology &amp; Live Automation</div>
          <h1 class="editorial-title">How We Tested 6,036 AI Decisions</h1>
        </div>
        <button type="button" class="btn-quiet" id="loadAbJsonBtn">Load Custom A/B JSON</button>
      </div>

      <section class="hairline-grid-3 section-block">
        <div style="background:var(--sage-wash)">
          <div class="stat-label" style="color:var(--sage)">1. Live Consumer Audit</div>
          <div class="stat-value" style="margin:4px 0">90 Searches</div>
          <p class="stat-desc">ChatGPT, Gemini &amp; Claude with live web search (331 links).</p>
        </div>
        <div style="background:var(--indigo-wash)">
          <div class="stat-label" style="color:var(--indigo)">2. Controlled GPU Lab</div>
          <div class="stat-value" style="margin:4px 0">5,946 Runs</div>
          <p class="stat-desc">Colab L4 &amp; A100 across Llama 4 109B, OpenAI, Gemma 3, Qwen 3 &amp; Gemini 4.</p>
        </div>
        <div style="background:var(--berry-wash)">
          <div class="stat-label" style="color:var(--berry-darker)">3. Weekly Auto-Check</div>
          <div class="stat-value" style="margin:4px 0">Mondays 9 AM</div>
          <p class="stat-desc">Automated Gemini Neon + Google India drift check.</p>
        </div>
      </section>

      <section class="section-block">
        <h2 class="section-title" style="margin-bottom:10px">1. Win Rate Across 8 Indian Buyer Profiles (2,160 Runs)</h2>
        <div class="paper-sheet table-wrap">
          <table class="editorial-table">
            <thead><tr><th>Buyer Profile</th><th>TWT #1 Win Rate</th><th>Top Rival</th><th>Main Hesitation</th></tr></thead>
            <tbody>${personaRows}</tbody>
          </table>
        </div>
      </section>

      <section class="section-block">
        <div class="section-head">
          <h2 class="section-title">2. Automated Weekly Ranking Tracker</h2>
          <span class="tag-outline tag-accent">Active &middot; Mondays 09:00 IST</span>
        </div>
        <div class="paper-sheet paper-pad">
          ${renderWeeklyTrendChart(snaps)}
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:8px">${driftChips}</div>
        </div>
      </section>

      <section class="section-block">
        <h2 class="section-title" style="margin-bottom:10px">3. Cold Memory vs. Live Web Search (4 Open Model Families)</h2>
        <div class="paper-sheet paper-pad">
          ${coldVsSearchBars}
          <details class="twt-drawer">
            <summary>Raw GPU benchmark table &amp; sample model reasoning traces (5 configs)</summary>
            <div class="twt-drawer-body">
              <div class="table-wrap">
                <table class="editorial-table">
                  <thead>
                    <tr><th>Model</th><th>Effort</th><th class="num">No Search</th><th class="num">Tokens</th><th class="num">Runs</th><th class="num">TWT #1</th><th class="num">Clean</th><th class="num">Budget</th></tr>
                  </thead>
                  <tbody>${modelRows}</tbody>
                </table>
              </div>
              <div class="callout-note" style="margin-top:10px">
                <div class="eyebrow" style="margin-bottom:2px">${esc(sel.name)} Sample Output</div>
                <p style="font-size:12.6px">“${esc(sel.sample_trace)}”</p>
              </div>
            </div>
          </details>
        </div>
      </section>
    `;
  }

  // ==========================================================================
  // MOUNT & EVENTS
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
  function renderAll() { Object.keys(VIEWS).forEach(render); }

  function closeMobileMenu() {
    const hdr = document.querySelector(".twt-header");
    if (hdr) hdr.classList.remove("mobile-open");
  }

  function show(view) {
    if (!VIEWS[view]) return;
    state.view = view;
    document.querySelectorAll("#tabs .twt-nav-link").forEach((b) => {
      const on = b.dataset.view === view;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-on", v.dataset.view === view));
    closeMobileMenu();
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
        render("summary"); render("fixes"); render("sandbox"); render("method");
      } catch (err) {
        alert("Invalid A/B JSON file: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();

    const mobileBtn = document.getElementById("mobileMenuBtn");
    if (mobileBtn) {
      mobileBtn.addEventListener("click", () => {
        const hdr = document.querySelector(".twt-header");
        if (hdr) hdr.classList.toggle("mobile-open");
      });
    }

    document.getElementById("tabs").addEventListener("click", (e) => {
      const b = e.target.closest(".twt-nav-link");
      if (b) { show(b.dataset.view); window.scrollTo({ top: 0, behavior: "smooth" }); }
    });

    document.getElementById("homeLink").addEventListener("click", (e) => {
      e.preventDefault(); show("summary"); window.scrollTo({ top: 0, behavior: "smooth" });
    });

    document.getElementById("scope").addEventListener("click", (e) => {
      const b = e.target.closest(".twt-cat-pill[data-cat]");
      if (!b) return;
      state.cat = b.dataset.cat;
      document.querySelectorAll("#scope .twt-cat-pill").forEach((x) => x.classList.toggle("is-on", x === b));
      renderAll();
    });

    const p1 = document.getElementById("printMemoBtn");
    const p2 = document.getElementById("printMemoFooterBtn");
    if (p1) p1.addEventListener("click", () => window.print());
    if (p2) p2.addEventListener("click", () => window.print());

    const abInput = document.getElementById("abFileInput");
    if (abInput) {
      abInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) { handleAbUpload(e.target.files[0]); e.target.value = ""; }
      });
    }

    const stage = document.getElementById("app");
    stage.addEventListener("click", (e) => {
      const heroChartBtn = e.target.closest("[data-hero-chart]");
      if (heroChartBtn) { state.heroChartMode = heroChartBtn.dataset.heroChart; render("summary"); return; }
      const prioBtn = e.target.closest("[data-prio-filter]");
      if (prioBtn) { state.priorityFilter = prioBtn.dataset.prioFilter; render("summary"); return; }
      const openDisc = e.target.closest("[data-open-disc]");
      if (openDisc) { state.discTab = openDisc.dataset.openDisc; render("discoveries"); show("discoveries"); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const discTabBtn = e.target.closest("[data-disc-tab]");
      if (discTabBtn) { state.discTab = discTabBtn.dataset.discTab; render("discoveries"); return; }
      const visM = e.target.closest("[data-vis-matchup]");
      if (visM) { state.visMatchupId = visM.dataset.visMatchup; render("discoveries"); return; }
      const visMod = e.target.closest("[data-vis-model]");
      if (visMod) { state.visModelTier = visMod.dataset.visModel; render("discoveries"); return; }
      const forBtn = e.target.closest("[data-for-id]");
      if (forBtn) { state.forensicId = forBtn.dataset.forId; render("discoveries"); return; }
      const tipModeBtn = e.target.closest("[data-tip-mode]");
      if (tipModeBtn) { state.tippingMode = tipModeBtn.dataset.tipMode; state.tippingIdx = state.tippingMode === "bar" ? 6 : 1; render("discoveries"); return; }
      const tipScopeBtn = e.target.closest("[data-tip-scope]");
      if (tipScopeBtn) { state.tippingScope = tipScopeBtn.dataset.tipScope; render("discoveries"); return; }
      const tipNode = e.target.closest("[data-tip-idx]");
      if (tipNode) { state.tippingIdx = Number(tipNode.dataset.tipIdx); render("discoveries"); return; }
      const pbSc = e.target.closest("[data-pb-sc]");
      if (pbSc) { state.pbScenarioId = pbSc.dataset.pbSc; render("discoveries"); return; }
      const pbMod = e.target.closest("[data-pb-model]");
      if (pbMod) { state.pbModelKey = pbMod.dataset.pbModel; render("discoveries"); return; }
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
      if (fixToggle) { const fid = fixToggle.dataset.fixToggle; state.activeFixes[fid] = !state.activeFixes[fid]; updateSimulatorInPlace(); return; }
      const trySb = e.target.closest("[data-try-sandbox]");
      if (trySb) { state.sandboxId = trySb.dataset.trySandbox; state.sandboxResult = null; state.sandboxError = ""; initSandboxCopy(); render("sandbox"); show("sandbox"); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const jump = e.target.closest("[data-jump]");
      if (jump) { e.preventDefault(); show(jump.dataset.jump); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const go = e.target.closest("[data-goto]");
      if (go) { e.stopPropagation(); state.qid = go.dataset.goto; state.qfilter = "all"; state.qsearch = ""; render("questions"); show("questions"); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
      const qb = e.target.closest("[data-qid]");
      if (qb) {
        state.qid = qb.dataset.qid;
        const list = filteredQuestions();
        const activeQ = list.find((x) => x.id === state.qid) || list[0];
        const sb = document.getElementById("qSidebarList");
        const dp = document.getElementById("qDetailPane");
        if (sb && dp) { sb.innerHTML = buildQuestionSidebarHtml(list, activeQ); dp.innerHTML = buildQuestionDetailHtml(activeQ); }
        else render("questions");
        return;
      }
      const qf = e.target.closest("[data-qf]");
      if (qf) { state.qfilter = qf.dataset.qf; render("questions"); return; }
      const tr = e.target.closest("[data-trace]");
      if (tr) { state.selectedTraceIdx = Number(tr.dataset.trace); render("method"); return; }
      if (e.target.closest("#loadAbJsonBtn") && abInput) { abInput.click(); return; }
      if (e.target.closest("#resetCandidateBtn")) { initSandboxCopy(); render("sandbox"); return; }
      if (e.target.closest("#runSandboxBtn")) { runLiveSandbox(); }
    });

    stage.addEventListener("change", (e) => {
      if (e.target.id === "auditWindowSelect") { state.auditWindow = e.target.value; render("summary"); }
      else if (e.target.id === "sandboxScenarioSelect") { state.sandboxId = e.target.value; state.sandboxResult = null; state.sandboxError = ""; initSandboxCopy(); render("sandbox"); }
    });

    stage.addEventListener("input", (e) => {
      if (e.target.id === "tippingRangeSlider") { state.tippingIdx = Number(e.target.value); render("discoveries"); }
      else if (e.target.id === "sandboxTreatmentBox") { state.sandboxTreatment = e.target.value; }
      else if (e.target.id === "questionSearchInput") {
        state.qsearch = e.target.value;
        const list = filteredQuestions();
        const activeQ = list.find((x) => x.id === state.qid) || list[0];
        if (activeQ) state.qid = activeQ.id;
        const sb = document.getElementById("qSidebarList");
        const dp = document.getElementById("qDetailPane");
        if (sb && dp) { sb.innerHTML = buildQuestionSidebarHtml(list, activeQ); dp.innerHTML = buildQuestionDetailHtml(activeQ); }
      }
    });
  });
})();
