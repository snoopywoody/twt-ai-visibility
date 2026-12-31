// The Whole Truth: AI Shopping Audit
// Apple iOS / Cupertino UI with Progressive Disclosure:
// Tabs 1-5 written in 100% self-explanatory business language for founders & brand teams;
// Tab 6 ("How We Tested") houses buyer personas, the automated Monday tracker, and full GPU specs.
// Zero em dashes or en dashes anywhere.

(function () {
  const D = window.TWT_DATA;
  const DRIFT = window.TWT_DRIFT || { snapshots: [] };
  const DEEP = window.TWT_DEEP || null;
  const APPS = ["chatgpt", "gemini", "claude"];
  const APP_META = {
    chatgpt: {
      name: "ChatGPT",
      code: "GPT",
      sq: "sq-chatgpt",
      plain_note: "Loves TWT's Oct 2026 lab test reports and clean bars; picks Nakpro on strict budget whey and MuscleBlaze on low-calorie bars.",
    },
    gemini: {
      name: "Google Gemini",
      code: "GEM",
      sq: "sq-gemini",
      plain_note: "Reads Reddit r/Fitness_India heavily. Crowns TWT on zero-sucralose, PCOS, and 50+ parent whey, but flags 2026 price hikes and 342 kcal bars.",
    },
    claude: {
      name: "Claude",
      code: "CL",
      sq: "sq-claude",
      plain_note: "Strictest on cost-per-gram and calories. Puts TWT in the top 3 on 23 of 30 searches, often at #2 behind cheaper Nakpro, Biozyme, or Phab.",
    },
  };

  const RIVAL_PLAIN_NOTES = {
    "The Whole Truth": "Wins clean-ingredient, zero-maltitol, monk-fruit, PCOS, and 50+ parent searches.",
    "Nakpro": "Takes #1 on budget whey (<₹2,200/kg) and lowest cost-per-gram searches (₹2.46 to ₹2.88/g).",
    "MuscleBlaze": "Wins digestion searches via Biozyme enzyme marketing and 236 kcal cutting-bar searches.",
    "RiteBite Max Protein": "Wins low-sugar (1.5g), airport/travel, and Zepto high-review-count bar searches.",
    "Phab": "Wins 21g/243 kcal fat-loss bar, under-₹100 multipack, and 9-month shelf-life travel searches.",
    "AS-IT-IS": "Wins daily unflavoured raw whey (₹2,899/kg) and beginner gym whey searches.",
    "Isopure": "Steals lactose-intolerance searches simply because its tub prints 'Lactose-Free' on the front.",
    "Avvatar": "Splits head-to-head Indian whey comparisons on domestic dairy sourcing and price.",
    "Naturaltein": "Competes closely on stevia-sweetened clean-label value comparisons.",
    "YogaBar": "Wins discounted quick-commerce (<₹100) and Gemini 243 kcal cutting-bar searches.",
    "Amul": "Wins Gemini's raw whey and ₹2.80/g lactose-free sachet value comparisons.",
  };

  const PLAIN_FIXES = {
    AB_3_LEAN_BAR: {
      headline: "Launch or position a 'Lean-Cut 20g Isolate Bar' (~224 kcal) for fat-loss buyers",
      sandbox_id: "B02",
      why_losing: "Your 67g Double Cocoa 20g Pro bar has ~337 to 342 kcal from dates and cashews. When shoppers ask for a fat-loss or cutting bar, all three AI apps rank TWT last behind MuscleBlaze (236 kcal), Phab (243 kcal), and YogaBar (243 kcal).",
      what_tested: "Adding a leaner 20g whey isolate bar (~224 kcal, 4.8g fat, zero maltitol) alongside your energy-dense whole-food nut bars.",
    },
    AB_2_REFILL: {
      headline: "Add a 2.5 kg Value Refill Pouch (~₹2.98/g protein) and a ₹349 5-Sachet Starter Pack",
      sandbox_id: "W12",
      why_losing: "TWT won 0 of 18 budget, student, and beginner whey searches because AI compares your ₹3,428+ 1 kg tub (₹4.29+/g protein) against ₹1,300 to ₹1,999 Nakpro and Amul packs (₹2.46 to ₹2.88/g).",
      what_tested: "Offering a bulk 2.5 kg refill pouch that brings verified protein cost down near ₹2.98/g, plus a ₹349 5-sachet trial pack for first-time gym buyers.",
    },
    AB_4_EUROFINS: {
      headline: "Put batch lab test numbers and cost-per-gram comparisons directly on every product page",
      sandbox_id: "W14",
      why_losing: "TWT's lab reports sit inside a separate Notion link that Claude and Gemini often miss. Whenever ChatGPT found your Oct 2026 Trustified test (27.8g protein measured vs. 26.7g claimed), it crowned TWT #1 over Optimum Nutrition and MuscleBlaze.",
      what_tested: "Printing the Oct 2026 lab test result (27.8g vs. 26.7g) and a clear ₹/gram comparison right on the product page in plain text.",
    },
    AB_5_QC_FRESH: {
      headline: "Add a Blinkit/Zepto fresh-batch guarantee, 9-month travel wrapper, and sub-₹100 multipack bar",
      sandbox_id: null,
      why_losing: "Reddit posts warn buyers to check expiry dates on discounted Zepto TWT tubs, and travel bar searches pick Phab or Max Protein for their 9-month shelf life (vs. TWT's 6 months).",
      what_tested: "Stating a guaranteed fresh-expiry QR seal on quick-commerce listings, 9-month crush-proof travel packaging, and an ₹89/bar multipack option.",
    },
    AB_1_LACTOSE: {
      headline: "Print 'Certified Lactose-Free (<0.05g)' on the front of 30g Pure Whey Isolate",
      sandbox_id: "W06",
      why_losing: "Fastest quick win in the audit: on sensitive-stomach and lactose-intolerance searches (W01 & W06), TWT made the Top 3 every single time (6 of 6) yet won #1 zero times, solely because Isopure prints 'Lactose-Free' on the front of the tub.",
      what_tested: "Lab-certifying <0.05g lactose per scoop on 30g Pure Isolate and stating it clearly in the product title alongside bromelain enzyme digestion support.",
    },
  };

  const TWT = "The Whole Truth";
  const AB_STORAGE_KEY = "TWT_AB_COUNTERFACTUALS_V1";
  const KEY_STORAGE = "TWT_SANDBOX_GEMINI_KEY";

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
    qid: "W06",
    qfilter: "all",
    qsearch: "",
    selectedTraceIdx: 3,
    abData: loadStoredAb(),
    heroScenario: "W06",
    heroApp: "chatgpt",
    heroFixOn: false,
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

  function initSandboxCopy() {
    const sc = (D.sandbox_scenarios || []).find((x) => x.id === state.sandboxId) || (D.sandbox_scenarios || [])[0];
    if (sc) state.sandboxTreatment = sc.candidate_twt_copy;
  }
  initSandboxCopy();

  // ---------- helpers ----------
  const esc = (s) =>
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

  function tally(ids) {
    const qs = ids.map(byId).filter(Boolean);
    const n = qs.length * APPS.length;
    const f = qs.reduce((s, q) => s + firstCount(q), 0);
    const t = qs.reduce((s, q) => s + top3Count(q), 0);
    return { n, f, t };
  }

  function renderRing(percent, strokeColor) {
    const r = 15.5;
    const c = 2 * Math.PI * r;
    const clamped = Math.max(4, Math.min(100, Number(percent || 0)));
    const offset = c * (1 - clamped / 100);
    return `
      <svg class="kpi-ring" viewBox="0 0 38 38" aria-hidden="true">
        <circle cx="19" cy="19" r="${r}" fill="none" stroke="rgba(118,118,128,0.14)" stroke-width="4.2"></circle>
        <circle cx="19" cy="19" r="${r}" fill="none" stroke="${strokeColor}" stroke-width="4.2"
          stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
          transform="rotate(-90 19 19)"></circle>
      </svg>`;
  }

  function dots(q) {
    return `<span class="ios-dots" title="ChatGPT, Gemini, Claude">${APPS.map((a) => {
      const r = q.replies[a].twt_rank;
      const cls = r === 1 ? "first" : [2, 3].includes(r) ? "top3" : "";
      return `<span class="ios-dot ${cls}"></span>`;
    }).join("")}</span>`;
  }

  function positionGlider(containerId, gliderId) {
    const container = document.getElementById(containerId);
    const glider = document.getElementById(gliderId);
    if (!container || !glider) return;
    const active = container.querySelector(".seg-btn.is-on");
    if (!active) return;
    glider.style.width = `${active.offsetWidth}px`;
    glider.style.transform = `translate3d(${active.offsetLeft}px, 0, 0)`;
  }

  const scopeLabel = () =>
    state.cat === "whey" ? "Whey Protein (20 Questions)" : state.cat === "bars" ? "Protein Bars (10 Questions)" : "Whey & Protein Bars (30 Questions)";

  function domainSquircle(d) {
    const low = String(d || "").toLowerCase();
    if (low.includes("reddit")) return { code: "RD", cls: "sq-reddit" };
    if (low.includes("thewholetruth")) return { code: "TW", cls: "sq-twt" };
    if (low.includes("trustified") || low.includes("unbox") || low.includes("ncbi")) return { code: "LB", cls: "sq-lab" };
    if (low.includes("zepto") || low.includes("blinkit") || low.includes("amazon") || low.includes("bigbasket")) return { code: "QC", cls: "sq-store" };
    return { code: "WB", cls: "sq-neutral" };
  }

  // ==========================================================================
  // TAB 1: OVERVIEW (KEYNOTE iPHONE MIRROR + 5-SWITCH SIMULATOR + 3-STAGE CLIFF)
  // ==========================================================================
  const HERO_SCENARIOS = [
    {
      qid: "W06",
      cat: "whey",
      pill_title: "Lactose-Free Whey (W06)",
      pill_sub: "0/3 #1 today \u2192 97% with label fix",
      exp_id: "AB_1_LACTOSE",
      fix_cta: "Print '<0.05g Certified Lactose-Free' on 30g Pure Isolate",
      fix_tag: "2-Week Free Label Fix",
      try_sandbox: "W06",
    },
    {
      qid: "B02",
      cat: "bars",
      pill_title: "Fat-Loss 20g Bar (B02)",
      pill_sub: "0/3 #1 today \u2192 96% with 224 kcal bar",
      exp_id: "AB_3_LEAN_BAR",
      fix_cta: "Add 'Lean-Cut 20g Isolate Bar' (224 kcal, 0 maltitol)",
      fix_tag: "+43.7 pt New SKU",
      try_sandbox: "B02",
    },
    {
      qid: "W12",
      cat: "whey",
      pill_title: "Lowest ₹/Gram Whey (W12)",
      pill_sub: "0/3 #1 today \u2192 67% with 2.5 kg pouch",
      exp_id: "AB_2_REFILL",
      fix_cta: "Add 2.5 kg Refill Pouch (~₹2.98/g verified protein)",
      fix_tag: "+43.1 pt Pack Fix",
      try_sandbox: "W12",
    },
    {
      qid: "W14",
      cat: "whey",
      pill_title: "Biozyme vs ON vs TWT (W14)",
      pill_sub: "1/3 #1 today \u2192 83% with inline lab table",
      exp_id: "AB_4_EUROFINS",
      fix_cta: "Put Oct 2026 Lab Test & ₹/g Table Directly on Product Page",
      fix_tag: "1-Week Web Page Fix",
      try_sandbox: "W14",
    },
    {
      qid: "B01",
      cat: "bars",
      pill_title: "Zero-Maltitol Bar (B01)",
      pill_sub: "3/3 clean sweep today (TWT Moat)",
      exp_id: null,
      fix_cta: "Already #1 across ChatGPT, Gemini & Claude (3 of 3)",
      fix_tag: "Unbeatable Clean Moat",
      try_sandbox: null,
    },
  ];

  const SIM_SWITCH_ORDER = [
    {
      id: "AB_1_LACTOSE",
      speed: "2-Week Label Fix",
      badge_cls: "badge-blue",
      short_title: "Print '<0.05g Certified Lactose-Free' on 30g Pure Isolate",
      short_sub: "Stops losing sensitive-stomach & lactose buyers to Isopure (W01, W06, W20)",
    },
    {
      id: "AB_4_EUROFINS",
      speed: "1-Week Web Fix",
      badge_cls: "badge-blue",
      short_title: "Put Oct 2026 Lab Numbers (27.8g vs 26.7g) & ₹/g Table Inline on Pages",
      short_sub: "Fixes missed Notion lab links in head-to-head ON, Biozyme & Avvatar searches",
    },
    {
      id: "AB_5_QC_FRESH",
      speed: "Quick-Commerce & Pack",
      badge_cls: "badge-indigo",
      short_title: "Add Blinkit/Zepto Fresh-Batch QR Seal & ₹89 Multipack Travel Bar",
      short_sub: "Neutralizes Reddit expiry warnings & 9-month travel shelf-life comparisons",
    },
    {
      id: "AB_3_LEAN_BAR",
      speed: "New Cutting Bar SKU",
      badge_cls: "badge-green",
      short_title: "Launch 224 kcal 'Lean-Cut 20g Isolate Bar' (4.8g fat, 0 maltitol)",
      short_sub: "Beats 236 to 243 kcal MuscleBlaze, Phab & YogaBar on fat-loss queries",
    },
    {
      id: "AB_2_REFILL",
      speed: "Refill & Trial Pack",
      badge_cls: "badge-green",
      short_title: "Add 2.5 kg Value Refill Pouch (~₹2.98/g) + ₹349 5-Sachet Starter Pack",
      short_sub: "Competes directly with Nakpro & Amul on college, beginner & ₹/gram searches",
    },
  ];

  function getActiveHeroScenario() {
    const valid = HERO_SCENARIOS.filter((s) => state.cat === "all" || s.cat === state.cat);
    const found = valid.find((s) => s.qid === state.heroScenario);
    if (found) return found;
    const fallback = valid[0] || HERO_SCENARIOS[0];
    state.heroScenario = fallback.qid;
    return fallback;
  }

  function getExpById(expId) {
    const exps = (state.abData && state.abData.experiments) || [];
    return exps.find((e) => e.id === expId) || null;
  }

  function buildPhoneAppTabsHtml(q, fixOn, hasFix) {
    return APPS.map((a) => {
      const meta = APP_META[a];
      const rep = q.replies[a];
      const on = state.heroApp === a;
      const showFixed = fixOn && hasFix;
      const pickTxt = showFixed ? "The Whole Truth #1" : `${rep.picked} #1`;
      const dotColor = showFixed || rep.twt_rank === 1
        ? "var(--ios-green)"
        : [2, 3].includes(rep.twt_rank) ? "var(--ios-orange)" : "var(--ios-red)";
      return `
        <button class="phone-app-tab ${on ? "is-active" : ""}" data-hero-app="${a}">
          <div class="phone-app-name">
            <span>${esc(meta.name)}</span>
            <span style="width:7px;height:7px;border-radius:50%;background:${dotColor}"></span>
          </div>
          <div class="phone-app-pick">${esc(pickTxt)}</div>
        </button>`;
    }).join("");
  }

  function buildPhoneVerdictHtml(sc, q, exp, fixOn) {
    const rep = q.replies[state.heroApp] || q.replies.chatgpt;
    const appName = (APP_META[state.heroApp] || APP_META.chatgpt).name;

    if (fixOn && exp && exp.sample_diff) {
      const lift = (Number(exp.treatment_win_pct) - Number(exp.control_win_pct)).toFixed(1);
      const cleanAfter = String(exp.sample_diff.after_reason || "")
        .replace(/\s+\S*\.\.\.$/, "...");
      return `
        <div class="verdict-head">
          <span class="ios-badge badge-green">AFTER FIX &middot; The Whole Truth #1</span>
          <span style="font-size:11.8px;font-weight:700;color:var(--ios-green-ink)">
            ${Math.round(exp.control_win_pct)}% &rarr; ${Math.round(exp.treatment_win_pct)}% (+${lift} pts &middot; ${exp.flips_to_twt} flips)
          </span>
        </div>
        <p class="verdict-quote">“${esc(cleanAfter)}”</p>
        <div style="margin-top:9px;padding-top:8px;border-top:0.5px solid var(--hairline-soft);display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
          <span style="font-size:11.5px;color:var(--ink-3)">Replaced rival #1: <strong>${esc(exp.sample_diff.before_pick)}</strong> (${exp.paired_runs} paired tests)</span>
          ${sc.try_sandbox ? `<button class="ios-link-btn" style="font-size:12px;font-weight:600" data-try-sandbox="${sc.try_sandbox}">Edit this copy live &rsaquo;</button>` : ""}
        </div>`;
    }

    const r = rep.twt_rank;
    const badge = r === 1
      ? `<span class="ios-badge badge-green">TODAY ON ${esc(appName.toUpperCase())} &middot; TWT #1</span>`
      : r === 2 || r === 3
      ? `<span class="ios-badge badge-orange">TODAY ON ${esc(appName.toUpperCase())} &middot; ${esc(rep.picked)} #1 (TWT #${r})</span>`
      : `<span class="ios-badge badge-red">TODAY ON ${esc(appName.toUpperCase())} &middot; ${esc(rep.picked)} #1 (TWT Out)</span>`;

    const cites = (rep.sources || []).slice(0, 2).map((u) =>
      `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="safari-chip" style="font-size:11px;padding:2px 8px">${esc(domain(u))} &nearr;</a>`
    ).join("");

    const trimmedReason = rep.reason.length > 265 ? rep.reason.slice(0, 262) + "..." : rep.reason;

    return `
      <div class="verdict-head">
        ${badge}
        <button class="ios-link-btn" style="font-size:11.8px" data-goto="${q.id}">Full reply &rsaquo;</button>
      </div>
      <p class="verdict-quote">“${esc(trimmedReason)}”</p>
      <div class="safari-links" style="margin-top:9px">${cites}</div>`;
  }

  function updateHeroPhoneInPlace() {
    const sc = getActiveHeroScenario();
    const q = byId(sc.qid);
    if (!q) return;
    const exp = sc.exp_id ? getExpById(sc.exp_id) : null;
    const isFixed = Boolean(state.heroFixOn && exp);

    const shell = document.getElementById("heroPhoneShell");
    const dynLbl = document.getElementById("heroDynamicLabel");
    const tabsEl = document.getElementById("heroAppTabs");
    const cardEl = document.getElementById("heroVerdictCard");
    const swEl = document.getElementById("heroFixSwitch");
    const subEl = document.getElementById("heroFixSub");

    if (shell) shell.classList.toggle("is-fixed", isFixed);
    if (dynLbl) {
      dynLbl.textContent = isFixed
        ? "Pre-Tested Fix Active: Flipped to TWT #1"
        : exp ? "Live Audit Today: Rival Wins #1" : "Live Audit Today: TWT Sweeps 3 of 3";
    }
    if (tabsEl) tabsEl.innerHTML = buildPhoneAppTabsHtml(q, state.heroFixOn, Boolean(exp));
    if (cardEl) cardEl.innerHTML = buildPhoneVerdictHtml(sc, q, exp, state.heroFixOn);
    if (swEl) {
      swEl.classList.toggle("is-on", isFixed);
      swEl.setAttribute("aria-checked", isFixed ? "true" : "false");
    }
    if (subEl && exp) {
      subEl.textContent = isFixed
        ? `Flipped ${exp.flips_to_twt} lost AI answers to TWT (${Math.round(exp.control_win_pct)}% \u2192 ${Math.round(exp.treatment_win_pct)}% win rate)`
        : "Tap switch to simulate pre-tested fix before changing your site";
    }
  }

  function calcSimulatorMetrics() {
    const exps = (state.abData && state.abData.experiments) || [];
    let totalPairs = 0;
    let currentWins = 0;
    let totalFlips = 0;
    let activeSwitchCount = 0;
    const flippedQids = new Set();
    const allContestedQids = [];

    SIM_SWITCH_ORDER.forEach((sw) => {
      const ex = exps.find((e) => e.id === sw.id);
      if (!ex) return;
      const pairs = Number(ex.paired_runs || 0);
      const cWins = Math.round((Number(ex.control_win_pct || 0) / 100) * pairs);
      const tWins = Math.round((Number(ex.treatment_win_pct || 0) / 100) * pairs);
      const on = Boolean(state.activeFixes[sw.id]);
      totalPairs += pairs;
      currentWins += on ? tWins : cWins;
      if (on) {
        activeSwitchCount += 1;
        totalFlips += Number(ex.flips_to_twt || 0);
      }
      (ex.queries || []).forEach((qid) => {
        allContestedQids.push({ qid, expId: sw.id });
        if (on) flippedQids.add(qid);
      });
    });

    const winPct = totalPairs ? (currentWins / totalPairs) * 100 : 52.0;
    return {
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
      const sw = row.querySelector(".ios-switch");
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
      btn.classList.toggle("is-active", Boolean(active));
    });

    document.querySelectorAll("[data-flip-qid]").forEach((chip) => {
      chip.classList.toggle("is-flipped", m.flippedQids.has(chip.dataset.flipQid));
    });

    const cntEl = document.getElementById("simActiveCountText");
    const qCntEl = document.getElementById("simFlippedQCount");
    if (cntEl) {
      cntEl.textContent = m.activeSwitchCount === 0
        ? "Today's baseline across 21 lost or split buyer questions (0 fixes active)"
        : `${m.activeSwitchCount} of 5 pre-tested fixes active across 252 head-to-head tests`;
    }
    if (qCntEl) {
      qCntEl.textContent = `${m.flippedQids.size} of ${m.allContestedQids.length} lost or split questions upgraded`;
    }

    const startPct = Number(state.simDisplayPct || 52.0);
    const targetPct = m.winPct;
    const startFlips = Number(state.simDisplayFlips || 0);
    const targetFlips = m.totalFlips;
    const circumference = 2 * Math.PI * 38;
    const startTime = performance.now();
    const duration = 340;

    if (simAnimFrame) cancelAnimationFrame(simAnimFrame);
    function tick(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const curPct = startPct + (targetPct - startPct) * ease;
      const curFlips = Math.round(startFlips + (targetFlips - startFlips) * ease);

      state.simDisplayPct = curPct;
      state.simDisplayFlips = curFlips;

      const pctEl = document.getElementById("simBigPctText");
      const badgeEl = document.getElementById("simFlipsBadge");
      const circleEl = document.getElementById("simRingCircle");

      if (pctEl) pctEl.textContent = curPct.toFixed(1) + "%";
      if (badgeEl) {
        badgeEl.textContent = curFlips > 0
          ? `+${curFlips} lost AI answers flipped to TWT`
          : "Toggle any switch on the left to simulate flips";
      }
      if (circleEl) {
        const offset = circumference * (1 - Math.max(4, Math.min(100, curPct)) / 100);
        circleEl.setAttribute("stroke-dashoffset", offset.toFixed(1));
        circleEl.setAttribute("stroke", curFlips > 0 ? "#30d158" : "#0a84ff");
      }

      if (t < 1) {
        simAnimFrame = requestAnimationFrame(tick);
      }
    }
    simAnimFrame = requestAnimationFrame(tick);
  }

  function viewSummary() {
    const c = D.categories[state.cat];
    const qs = scoped();
    const sc = getActiveHeroScenario();
    const heroQ = byId(sc.qid) || D.questions[0];
    const heroExp = sc.exp_id ? getExpById(sc.exp_id) : null;
    const isHeroFixed = Boolean(state.heroFixOn && heroExp);

    const visibleScenarios = HERO_SCENARIOS.filter((s) => state.cat === "all" || s.cat === state.cat);
    const scenarioButtons = visibleScenarios.map((s) => `
      <button class="scenario-btn ${s.qid === sc.qid ? "is-on" : ""}" data-hero-scenario="${s.qid}">
        <span class="scenario-btn-top">${esc(s.pill_title)}</span>
        <span class="scenario-btn-sub">${esc(s.pill_sub)}</span>
      </button>`).join("");

    const sim = calcSimulatorMetrics();
    state.simDisplayPct = sim.winPct;
    state.simDisplayFlips = sim.totalFlips;
    const bigCirc = 2 * Math.PI * 38;
    const bigOffset = bigCirc * (1 - Math.max(4, Math.min(100, sim.winPct)) / 100);

    const switchRowsHtml = SIM_SWITCH_ORDER.map((sw) => {
      const ex = getExpById(sw.id);
      if (!ex) return "";
      const on = Boolean(state.activeFixes[sw.id]);
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      return `
        <div class="switch-row ${on ? "is-on" : ""}" data-fix-toggle="${sw.id}">
          <div style="min-width:0;flex:1">
            <div class="switch-meta-top">
              <span class="ios-badge ${sw.badge_cls}" style="font-size:11px;padding:2px 8px">${esc(sw.speed)}</span>
              <span style="font-size:11.8px;font-weight:700;color:var(--ios-green-ink)">
                +${ex.flips_to_twt} flips (${Math.round(ex.control_win_pct)}% &rarr; ${Math.round(ex.treatment_win_pct)}%, +${lift} pts)
              </span>
            </div>
            <div class="switch-title">${esc(sw.short_title)}</div>
            <div class="switch-sub">${esc(sw.short_sub)}</div>
          </div>
          <button type="button" class="ios-switch ${on ? "is-on" : ""}" role="switch" aria-checked="${on ? "true" : "false"}" aria-label="${esc(sw.short_title)}">
            <span class="ios-switch-thumb"></span>
          </button>
        </div>`;
    }).join("");

    const flipChipsHtml = sim.allContestedQids.map(({ qid }) => {
      const qObj = byId(qid);
      const flipped = sim.flippedQids.has(qid);
      return `<button class="flip-q-chip ${flipped ? "is-flipped" : ""}" data-flip-qid="${qid}" data-goto="${qid}" title="${esc(qObj ? qObj.text : qid)}">${qid}</button>`;
    }).join("");

    const appRows = D.platforms.map((p) => {
      const meta = APP_META[p.id] || { name: p.name, code: "AI", sq: "sq-gemini", plain_note: "" };
      const f = p.first[state.cat];
      const t = p.top3[state.cat];
      return `
        <div class="inset-row">
          <span class="squircle ${meta.sq}">${meta.code}</span>
          <div class="row-body">
            <div class="row-top">
              <span class="row-title">${esc(meta.name)}</span>
              <span class="row-metric">${pct(f.pct)} #1 <span style="font-weight:500;font-size:12px;color:var(--ink-3)">(${f.n} of ${f.of} &middot; Top 3 in ${t.n}/${t.of})</span></span>
            </div>
            <div class="ios-track"><div class="ios-fill-bar" style="width:${Math.min(100, (f.pct / 60) * 100)}%"></div></div>
            <div class="row-sub" style="margin-top:6px;color:var(--ink-2)">${esc(meta.plain_note)}</div>
          </div>
        </div>`;
    }).join("");

    const maxB = Math.max(...c.brands.map((b) => b.pct), 1);
    const brandRows = c.brands.slice(0, 7).map((b, idx) => {
      const isMe = b.brand === TWT;
      const note = RIVAL_PLAIN_NOTES[b.brand] || "Recommended on specific price or macro comparisons.";
      return `
        <div class="inset-row ${isMe ? "is-focal" : ""}">
          <span style="width:24px;font-size:13px;font-weight:700;color:${isMe ? "var(--ios-blue)" : "var(--ink-3)"}">#${idx + 1}</span>
          <div class="row-body">
            <div class="row-top">
              <span class="row-title">${esc(b.brand)}</span>
              <span class="row-metric">${pct(b.pct)} <span style="font-weight:500;font-size:12px;color:var(--ink-3)">(${b.n} of ${b.of})</span></span>
            </div>
            <div class="ios-track"><div class="ios-fill-bar ${isMe ? "green" : "gray"}" style="width:${(b.pct / maxB) * 100}%"></div></div>
            <div class="row-sub" style="margin-top:4px">${esc(note)}</div>
          </div>
        </div>`;
    }).join("");

    const wins = qs.filter((q) => firstCount(q) >= 2).sort((a, b) => firstCount(b) - firstCount(a));
    const misses = qs.filter((q) => firstCount(q) === 0).sort((a, b) => top3Count(b) - top3Count(a));
    const splitN = qs.length - wins.length - misses.length;
    const renderQBtn = (q) => `
      <button class="q-pill-row" data-goto="${q.id}">
        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          <span class="qid-tag">${q.id}</span><span style="font-size:14px;font-weight:500">${esc(q.label)}</span>
        </span>
        ${dots(q)}
      </button>`;

    const memNoSearch = D.l4.memory_vs_search.without_sources;
    const fastInstinct = D.l4.models[0].first[state.cat];
    const highReasonModel = D.l4.models.find((m) => m.effort === "High") || D.l4.models[D.l4.models.length - 1];
    const deepMath = highReasonModel.first[state.cat];
    const mathDrop = (fastInstinct - deepMath).toFixed(1);

    return `
      <!-- 1. ABOVE THE FOLD: INTERACTIVE APPLE KEYNOTE STAGE & LIVE iPHONE DECISION MIRROR -->
      <div class="keynote-stage stagger" style="--d:0ms">
        <div class="keynote-copy">
          <div class="keynote-pill">
            <span class="live-dot"></span>
            <span>6,036 AI Shopping Decisions Tested &middot; Auto-Updated Every Monday</span>
          </div>
          <h1 class="keynote-h1">
            Watch AI steer Indian buyers to rivals, <span class="accent-grad">then flip the answer live before you ship a label.</span>
          </h1>
          <p class="keynote-sub">
            Anyone can ask ChatGPT 30 questions. We went further: after auditing 90 live answers across ChatGPT, Gemini, and Claude, we ran <strong>5,946 controlled simulations</strong> across <strong>Meta Llama 4 Scout (109B)</strong>, <strong>OpenAI gpt-oss-20b</strong>, <strong>Qwen 3</strong>, <strong>Gemma 3</strong>, and <strong>Gemini 4</strong> to uncover why AI drops TWT on ₹/gram and calorie math, and pre-tested 5 fixes before TWT spends a rupee.
          </p>

          <div class="scenario-dock-label">1. Tap a Real Indian Buyer Search &middot; 2. Flip the Green Switch on the Phone</div>
          <div class="scenario-dock">${scenarioButtons}</div>

          <div class="keynote-mini-stats">
            <div class="mini-stat-pill">
              <div class="mini-stat-val" style="color:var(--ios-green-ink)">${pct(c.first.pct)} <span style="font-size:13px;font-weight:600;color:var(--ink-3)">(${c.first.n}/${c.first.of})</span></div>
              <div class="mini-stat-lbl">#1 brand in India today (${pct(c.top3.pct)} in Top 3)</div>
            </div>
            <div class="mini-stat-pill">
              <div class="mini-stat-val" style="color:var(--ios-red-ink)">-${mathDrop} pts</div>
              <div class="mini-stat-lbl">Drop when AI switches from first glance to ₹/g &amp; kcal math</div>
            </div>
            <div class="mini-stat-pill">
              <div class="mini-stat-val" style="color:var(--ios-blue)">52% &rarr; 81%</div>
              <div class="mini-stat-lbl">Win jump on lost/split queries (+78 flipped answers)</div>
            </div>
          </div>
        </div>

        <!-- SCULPTURAL TITANIUM iPHONE 16 PRO LIVE SIMULATOR -->
        <div class="iphone-shell ${isHeroFixed ? "is-fixed" : ""}" id="heroPhoneShell">
          <div class="iphone-screen">
            <div class="iphone-statusbar">
              <span>9:41</span>
              <span class="dynamic-island">
                <span class="island-pulse"></span>
                <span id="heroDynamicLabel">${isHeroFixed ? "Pre-Tested Fix Active: Flipped to TWT #1" : heroExp ? "Live Audit Today: Rival Wins #1" : "Live Audit Today: TWT Sweeps 3 of 3"}</span>
              </span>
              <span style="font-size:11px;color:var(--ink-2)">5G &middot; IN</span>
            </div>

            <div class="buyer-bubble-wrap">
              <div class="buyer-bubble">“${esc(heroQ.text)}”</div>
            </div>

            <div class="phone-app-tabs" id="heroAppTabs">
              ${buildPhoneAppTabsHtml(heroQ, state.heroFixOn, Boolean(heroExp))}
            </div>

            <div class="phone-verdict-card" id="heroVerdictCard">
              ${buildPhoneVerdictHtml(sc, heroQ, heroExp, state.heroFixOn)}
            </div>

            ${heroExp ? `
              <div class="phone-fix-dock" data-hero-toggle-fix="1" style="cursor:pointer">
                <div style="min-width:0;flex:1">
                  <div style="font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#64d2ff;margin-bottom:2px">${esc(sc.fix_tag)}</div>
                  <div class="phone-fix-title">${esc(sc.fix_cta)}</div>
                  <div class="phone-fix-sub" id="heroFixSub">${isHeroFixed ? `Flipped ${heroExp.flips_to_twt} lost AI answers to TWT (${Math.round(heroExp.control_win_pct)}% \u2192 ${Math.round(heroExp.treatment_win_pct)}% win rate)` : "Tap switch to simulate pre-tested fix before changing your site"}</div>
                </div>
                <button type="button" class="ios-switch ${isHeroFixed ? "is-on" : ""}" id="heroFixSwitch" role="switch" aria-checked="${isHeroFixed ? "true" : "false"}" aria-label="Simulate pre-tested fix">
                  <span class="ios-switch-thumb"></span>
                </button>
              </div>
            ` : `
              <div class="phone-fix-dock is-moat">
                <div>
                  <div style="font-size:10.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;color:#a4f5b8;margin-bottom:2px">${esc(sc.fix_tag)}</div>
                  <div class="phone-fix-title">${esc(sc.fix_cta)}</div>
                  <div class="phone-fix-sub" style="color:#d7fbe0">Zero maltitol, zero palm oil, and Unbox Health 10/10 make TWT untouchable here.</div>
                </div>
              </div>
            `}
          </div>
        </div>
      </div>

      <!-- 1B. 4 COUNTER-INTUITIVE LAB DISCOVERIES TEASER BENTO -->
      <div class="bento-4 stagger" style="--d:25ms">
        <button type="button" class="disc-teaser-card" data-open-disc="vision">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
              <span class="ios-badge badge-orange">1. Pack Camera Test</span>
              <span style="font-size:12px;font-weight:700;color:var(--ink-3)">4/12 Wins</span>
            </div>
            <h3 style="font-size:15.2px;font-weight:700;line-height:1.28;margin-bottom:5px">When TWT's famous front wrapper backfires on AI Vision</h3>
            <p style="font-size:12.6px;color:var(--ink-2);line-height:1.42">Your 20g bar URL serves a 13g og:image with crossed-out 'zero sugar', tubs omit your Trustified seal, and Isolate lists bromelain without lactase.</p>
          </div>
          <span class="disc-teaser-cta">Inspect 6 real pack matchups &rsaquo;</span>
        </button>

        <button type="button" class="disc-teaser-card" data-open-disc="forensics">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
              <span class="ios-badge badge-red">2. Where AI Lies</span>
              <span style="font-size:12px;font-weight:700;color:var(--ink-3)">8 Errors Found</span>
            </div>
            <h3 style="font-size:15.2px;font-weight:700;line-height:1.28;margin-bottom:5px">+61% wrong-SKU price inflation &amp; Seychelles scrapers</h3>
            <p style="font-size:12.6px;color:var(--ink-2);line-height:1.42">Claude matched TWT's ₹4,749 blend against rivals' raw whey, cited MuscleBlaze's parent blog, scraped desertcart.sc, and missed Notion 60/60 times.</p>
          </div>
          <span class="disc-teaser-cta">Open 8 forensic receipts &rsaquo;</span>
        </button>

        <button type="button" class="disc-teaser-card" data-open-disc="tipping">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
              <span class="ios-badge badge-green">3. Tipping Cliffs</span>
              <span style="font-size:12px;font-weight:700;color:var(--ink-3)">342 Trials</span>
            </div>
            <h3 style="font-size:15.2px;font-weight:700;line-height:1.28;margin-bottom:5px">16 of 16 win at 232 kcal bars; 1 kg whey discounts burn margin</h3>
            <p style="font-size:12.6px;color:var(--ink-2);line-height:1.42">All 6 models (Llama 4 109B, gpt-oss, Gemma 3, Qwen 3 &amp; Gemini 4) confirm a flat dead zone on 1 kg whey down to ₹2,480/kg and a 100% (16/16) sweep at 232 kcal bars.</p>
          </div>
          <span class="disc-teaser-cta">Scrub 6-model ₹ &amp; kcal curves &rsaquo;</span>
        </button>

        <button type="button" class="disc-teaser-card" data-open-disc="pushback">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
              <span class="ios-badge badge-indigo">4. Turn-2 Pushback</span>
              <span style="font-size:12px;font-weight:700;color:var(--ink-3)">120 Turns</span>
            </div>
            <h3 style="font-size:15.2px;font-weight:700;line-height:1.28;margin-bottom:5px">AI drops TWT 100% &rarr; 32% on price pushback; rivals collapse 95% on maltitol</h3>
            <p style="font-size:12.6px;color:var(--ink-2);line-height:1.42">Tested across 5 models (40 3-turn chats): questioning TWT's price drops it to 6/19 on Turn 2, while questioning rivals' sucralose or maltitol flips 19/20 to TWT.</p>
          </div>
          <span class="disc-teaser-cta">Replay 5-model buyer chats &rsaquo;</span>
        </button>
      </div>

      <!-- 2. INTERACTIVE 5-SWITCH CMO GROWTH SIMULATOR -->
      <div class="sim-bento stagger" style="--d:45ms">
        <div class="card-head" style="margin-bottom:16px">
          <div>
            <span class="ios-eyebrow" style="margin-bottom:3px">Interactive Pre-Launch Wind-Tunnel (504 Head-to-Head Tests)</span>
            <h2 class="card-title" style="font-size:21px">Toggle each fix ON to simulate how TWT's win rate jumps before spending a rupee</h2>
            <p class="card-sub">Start with the 2 free label and website fixes on top (+20 flips in under 2 weeks), then add pack and bar launches.</p>
          </div>
          <div class="sim-presets">
            <button class="preset-pill ${sim.activeSwitchCount === 0 ? "is-active" : ""}" data-sim-preset="today">Today (0 Fixes)</button>
            <button class="preset-pill ${sim.activeSwitchCount === 2 && state.activeFixes.AB_1_LACTOSE && state.activeFixes.AB_4_EUROFINS ? "is-active" : ""}" data-sim-preset="quick">2-Week Free Fixes (+20 Flips)</button>
            <button class="preset-pill ${sim.activeSwitchCount === 5 ? "is-active" : ""}" data-sim-preset="all">Ship All 5 Fixes (+78 Flips)</button>
          </div>
        </div>

        <div class="sim-grid">
          <div>${switchRowsHtml}</div>

          <div class="sim-score-panel">
            <div>
              <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:#64d2ff;margin-bottom:12px">
                Simulated Win Share on 21 Lost or Split Questions
              </div>
              <div class="sim-ring-row">
                <svg class="sim-big-ring" viewBox="0 0 92 92" aria-hidden="true">
                  <circle cx="46" cy="46" r="38" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="8"></circle>
                  <circle id="simRingCircle" cx="46" cy="46" r="38" fill="none" stroke="${sim.totalFlips > 0 ? "#30d158" : "#0a84ff"}" stroke-width="8"
                    stroke-linecap="round" stroke-dasharray="${bigCirc.toFixed(1)}" stroke-dashoffset="${bigOffset.toFixed(1)}"
                    transform="rotate(-90 46 46)"></circle>
                </svg>
                <div>
                  <div class="sim-big-pct" id="simBigPctText">${sim.winPct.toFixed(1)}%</div>
                  <div style="margin-top:6px">
                    <span class="ios-badge" id="simFlipsBadge" style="background:rgba(48,209,88,0.18);color:#63e685;font-size:12px">
                      ${sim.totalFlips > 0 ? `+${sim.totalFlips} lost AI answers flipped to TWT` : "Toggle any switch on the left to simulate flips"}
                    </span>
                  </div>
                </div>
              </div>
              <p style="font-size:12.6px;color:#a1a1a6;margin-top:12px" id="simActiveCountText">
                ${sim.activeSwitchCount === 0 ? "Today's baseline across 21 lost or split buyer questions (0 fixes active)" : `${sim.activeSwitchCount} of 5 pre-tested fixes active across 252 head-to-head tests`}
              </p>
            </div>

            <div class="flip-grid-wrap">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
                <span style="font-size:12px;font-weight:600;color:#ebebf5" id="simFlippedQCount">${sim.flippedQids.size} of ${sim.allContestedQids.length} lost or split questions upgraded</span>
                <span style="font-size:11.2px;color:#8e8e93">Tap any ID for live AI replies</span>
              </div>
              <div class="flip-chip-grid">${flipChipsHtml}</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 3. THE HIDDEN DISCOVERY FROM 4,440 SIMULATIONS: THE AI MATH CLIFF -->
      <div class="ios-card stagger" style="--d:85ms;margin-bottom:18px">
        <div class="card-head">
          <div>
            <span class="ios-eyebrow" style="margin-bottom:2px">Why Normal Brand Tracking Misses This (3,120 Controlled Decisions)</span>
            <h2 class="card-title">Inside the AI's Brain: TWT wins on first impression, then loses half its share when AI does the math</h2>
          </div>
          <button class="ios-btn-secondary" data-jump="method">See Full Lab Proof &rsaquo;</button>
        </div>

        <div class="brain-cliff-grid">
          <div class="cliff-step">
            <span class="ios-badge badge-gray">Stage 1 &middot; No Web Search</span>
            <div class="cliff-num" style="color:var(--ink-3)">${pct(memNoSearch)}</div>
            <div style="font-size:13.8px;font-weight:700;margin-bottom:4px">Cold AI Memory Alone</div>
            <p style="font-size:12.8px;color:var(--ink-2)">With web search turned off, AI barely remembers young Indian D2C brands and defaults to older global names like Optimum Nutrition.</p>
          </div>

          <div class="cliff-step" style="background:#f2fbf5;border-color:rgba(52,199,89,0.32)">
            <span class="ios-badge badge-green">Stage 2 &middot; Fast Web Glance</span>
            <div class="cliff-num" style="color:var(--ios-green-ink)">${pct(fastInstinct)}</div>
            <div style="font-size:13.8px;font-weight:700;margin-bottom:4px">Web Search ON, Fast Mode</div>
            <p style="font-size:12.8px;color:var(--ink-2)">The moment AI reads Reddit zero-bloating reviews and Trustified lab passes without doing price math, TWT dominates almost every answer.</p>
          </div>

          <div class="cliff-step" style="background:#fff8f6;border-color:rgba(255,59,48,0.25)">
            <span class="ios-badge badge-red">Stage 3 &middot; Thinking Mode Math</span>
            <div class="cliff-num" style="color:var(--ios-red-ink)">${pct(deepMath)} <span style="font-size:15px;font-weight:700">(-${mathDrop} pts)</span></div>
            <div style="font-size:13.8px;font-weight:700;margin-bottom:4px">When AI Calculates ₹/Gram &amp; Calories</div>
            <p style="font-size:12.8px;color:var(--ink-2)">Modern AI apps now pause to divide ₹3,428 by 780g protein (₹4.39/g vs. Nakpro ₹2.46/g) and flag 342 kcal bars, cutting TWT's #1 rate in half.</p>
          </div>
        </div>
      </div>

      <!-- 4. LIVE CONSUMER AI APPS vs INDIA BRAND LEADERBOARD -->
      <div class="bento-2">
        <div class="ios-card stagger" style="--d:120ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Where Shoppers Ask Today (${qs.length * APPS.length} Live Searches)</h2>
              <p class="card-sub">Every app was asked the exact same ${qs.length} shopping questions with live web search on</p>
            </div>
          </div>
          <div class="inset-list">${appRows}</div>
        </div>

        <div class="ios-card stagger" style="--d:145ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">India Brand Leaderboard</h2>
              <p class="card-sub">How often each brand was recommended #1, and where rivals win</p>
            </div>
            <span class="ios-badge badge-green">TWT #1 Overall</span>
          </div>
          <div class="inset-list">${brandRows}</div>
        </div>
      </div>

      <!-- 5. FULL 30-QUESTION SCORECARD -->
      <div class="ios-card stagger" style="--d:170ms;margin-bottom:0">
        <div class="card-head">
          <div>
            <h2 class="card-title">Every Buyer Question TWT Wins vs. Loses</h2>
            <p class="card-sub">Tap any question below to read the exact word-for-word answers shoppers see.${splitN ? ` (${splitN} other questions split 1 of 3.)` : ""}</p>
          </div>
          <div class="dot-legend">
            <span><i class="ios-dot first"></i>TWT #1</span>
            <span><i class="ios-dot top3"></i>TWT #2 or #3</span>
            <span><i class="ios-dot"></i>Not in Top 3</span>
            <span style="color:var(--ink-3)">(ChatGPT &middot; Gemini &middot; Claude)</span>
          </div>
        </div>

        <div class="bento-2" style="margin-bottom:0;gap:26px">
          <div>
            <div style="font-size:13px;font-weight:700;color:var(--ios-green-ink);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.02em">TWT Picked #1 by 2 or 3 AI Apps (${wins.length})</div>
            <div>${wins.map(renderQBtn).join("") || "<p class='card-sub'>None in this category.</p>"}</div>
          </div>
          <div>
            <div style="font-size:13px;font-weight:700;color:var(--ios-red-ink);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.02em">Rivals Picked #1 Every Time (${misses.length})</div>
            <div>${misses.map(renderQBtn).join("") || "<p class='card-sub'>None in this category.</p>"}</div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // TAB 2: 4 LAB DISCOVERIES (PACK CAMERA, FORENSICS, TIPPING CURVES, PUSHBACK)
  // ==========================================================================
  function renderPackVisionSub() {
    const matchups = (DEEP && DEEP.pack_vision && DEEP.pack_vision.matchups) || [];
    const active = matchups.find((m) => m.id === state.visMatchupId) || matchups[0];
    if (!active) return `<div class="ios-card"><p class="card-sub">No pack vision data loaded.</p></div>`;
    const mRes = active.models.find((x) => x.model_tier === state.visModelTier) || active.models[0];

    const pills = matchups.map((m, idx) => {
      const winsN = m.models.filter((x) => x.twt_won).length;
      const sub = winsN === 2 ? "TWT Won 2/2" : winsN === 1 ? "Split 1/2" : "Backfired 0/2";
      return `
        <button class="scenario-btn ${m.id === active.id ? "is-on" : ""}" data-vis-matchup="${m.id}">
          <span class="scenario-btn-top">${idx + 1}. ${esc(m.title.split(": ")[1] || m.title)}</span>
          <span class="scenario-btn-sub">${esc(sub)}</span>
        </button>`;
    }).join("");

    const modelBtns = active.models.map((x) => `
      <button class="preset-pill ${x.model_tier === mRes.model_tier ? "is-active" : ""}" data-vis-model="${x.model_tier}">
        ${esc(x.model)} Vision (${x.twt_won ? "TWT #1" : "Rival / Warning"})
      </button>`).join("");

    return `
      <div class="ios-card stagger" style="--d:25ms;margin-bottom:18px">
        <div class="card-head" style="margin-bottom:12px">
          <div>
            <span class="ios-eyebrow" style="margin-bottom:2px">Discovery 1 &middot; 12 Live Multimodal Camera Evaluations on Official Pack Photos</span>
            <h2 class="card-title">Does TWT's famous front-of-pack typography win or backfire when buyers snap photos into AI?</h2>
            <p class="card-sub">Both Gemini 4 Neon and Gemini 4 Hydrogen Vision agreed 6 out of 6 times: TWT wins clean-ingredient photo checks (4/4), yet loses 8/8 beginner-seal, fat-loss, social-preview, and clinical-lactose photo checks.</p>
          </div>
          <div class="sim-presets">${modelBtns}</div>
        </div>

        <div class="scenario-dock" style="margin-bottom:16px">${pills}</div>

        <div style="background:var(--ios-fill-soft);border-radius:16px;padding:13px 16px;margin-bottom:16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
          <div style="max-width:52em">
            <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--ios-blue);margin-bottom:2px">Shopper Camera Prompt</div>
            <div style="font-size:14.5px;font-weight:600;color:var(--ink-1)">“${esc(active.shopper_prompt)}”</div>
          </div>
          <span class="ios-badge ${mRes.twt_won ? "badge-green" : "badge-red"}" style="font-size:12.8px;padding:6px 12px">
            AI Vision Pick: ${esc(mRes.winner_pack)}
          </span>
        </div>

        <div class="pack-stage-grid">
          <div class="pack-photo-card ${mRes.twt_won ? "is-winner" : ""}">
            <div style="width:100%;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <strong style="font-size:13.8px">${esc(active.twt_label)}</strong>
              <span class="ios-badge ${mRes.twt_won ? "badge-green" : "badge-orange"}">${mRes.twt_won ? "AI Winner #1" : "Flagged by Vision"}</span>
            </div>
            <div class="pack-photo-frame">
              <img src="${esc(active.twt_img)}" alt="${esc(active.twt_label)}" loading="lazy" />
            </div>
          </div>

          <div class="pack-photo-card ${!mRes.twt_won && active.id !== "VIS_6_ISOLATE_LACTOSE" ? "is-winner" : ""}">
            <div style="width:100%;display:flex;justify-content:space-between;align-items:center;margin-bottom:10px">
              <strong style="font-size:13.8px">${esc(active.rival_label)}</strong>
              <span class="ios-badge ${!mRes.twt_won && active.id !== "VIS_6_ISOLATE_LACTOSE" ? "badge-green" : "badge-gray"}">${!mRes.twt_won && active.id !== "VIS_6_ISOLATE_LACTOSE" ? "AI Winner #1" : "Comparison Pack"}</span>
            </div>
            <div class="pack-photo-frame">
              <img src="${esc(active.rival_img)}" alt="${esc(active.rival_label)}" loading="lazy" />
            </div>
          </div>
        </div>

        <div style="background:#1c1c1e;color:#f5f5f7;border-radius:16px;padding:14px 17px;margin-bottom:16px">
          <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:#64d2ff;margin-bottom:4px">${esc(mRes.model)} Vision Verdict</div>
          <p style="font-size:14px;line-height:1.52">“${esc(mRes.reason)}”</p>
        </div>

        <div class="bento-3" style="margin-bottom:0">
          <div>
            <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:var(--ios-green-ink)">What Vision Praised on TWT (${mRes.praised_twt.length})</div>
            <div class="cue-list">${mRes.praised_twt.slice(0, 5).map((c) => `<div class="cue-item good">${esc(c)}</div>`).join("")}</div>
          </div>
          <div>
            <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:var(--ios-red-ink)">What Backfired on TWT (${mRes.penalized_twt.length})</div>
            <div class="cue-list">${mRes.penalized_twt.slice(0, 5).map((c) => `<div class="cue-item bad">${esc(c)}</div>`).join("")}</div>
          </div>
          <div>
            <div style="font-size:12px;font-weight:700;text-transform:uppercase;color:var(--ink-3)">What Vision Read on Rival (${mRes.noticed_rival.length})</div>
            <div class="cue-list">${mRes.noticed_rival.slice(0, 5).map((c) => `<div class="cue-item">${esc(c)}</div>`).join("")}</div>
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
      <button class="q-side-btn ${c.id === active.id ? "is-on" : ""}" data-for-id="${c.id}" style="flex-direction:column;align-items:flex-start;gap:3px;margin-bottom:4px">
        <div style="font-size:11px;font-weight:700;opacity:0.8">#${idx + 1} &middot; ${esc(c.category)}</div>
        <div style="font-size:13.2px;font-weight:600;line-height:1.3">${esc(c.headline.slice(0, 74))}${c.headline.length > 74 ? "..." : ""}</div>
      </button>`).join("");

    const ev = active.evidence || {};
    const links = (ev.cited_sources || []).map((u) =>
      `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="safari-chip">${esc(domain(u))} &nearr;</a>`
    ).join("");

    return `
      <div class="bento-4 stagger" style="--d:15ms">
        <div class="ios-card ios-card-tight">
          <div class="kpi-label">TWT Notion Lab Portal Hits</div>
          <div class="kpi-value" style="color:var(--ios-red-ink);margin-top:6px">${f.summary.notion_lab_citations} <small>of ${f.summary.total_citations_audited} links</small></div>
          <p class="kpi-foot">0 of 60 on ChatGPT &amp; Claude! Hosting lab PDFs on Notion hides them from AI crawlers.</p>
        </div>
        <div class="ios-card ios-card-tight">
          <div class="kpi-label">Wrong-SKU Price Inflation</div>
          <div class="kpi-value" style="color:var(--ios-orange-ink);margin-top:6px">+61% <small>₹6.9/g vs ₹4.29/g</small></div>
          <p class="kpi-foot">Claude matched rivals' unflavoured concentrate against TWT's ₹4,749 flavoured blend.</p>
        </div>
        <div class="ios-card ios-card-tight">
          <div class="kpi-label">JPEG-Trapped Lactose Losses</div>
          <div class="kpi-value" style="color:var(--ios-red-ink);margin-top:6px">0 of 6 <small>#1 wins</small></div>
          <p class="kpi-foot">'&lt;0.5 g lactose' sits inside a pouch JPEG on Pure Isolate, so text search missed it 6/6 times.</p>
        </div>
        <div class="ios-card ios-card-tight">
          <div class="kpi-label">Foreign &amp; Rival-Owned Sources</div>
          <div class="kpi-value" style="color:var(--ios-indigo);margin-top:6px">4 <small>leaked answers</small></div>
          <p class="kpi-foot">Claude scraped Seychelles (desertcart.sc), Dubai (sporter.com), and MuscleBlaze's parent blog.</p>
        </div>
      </div>

      <div class="split-sheet stagger" style="--d:40ms">
        <nav class="q-sidebar">${sideBtns}</nav>
        <div class="ios-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px">
            <span class="ios-badge badge-red">${esc(active.severity)} &middot; ${esc(active.category)}</span>
            <span class="ios-badge badge-orange">${esc(active.impact_badge)}</span>
          </div>
          <h2 style="font-size:20.5px;font-weight:700;letter-spacing:-0.022em;line-height:1.28;margin-bottom:14px">${esc(active.headline)}</h2>

          <div class="diff-split" style="margin-bottom:14px">
            <div class="diff-pane" style="background:#fff6f5;border-color:rgba(255,59,48,0.28)">
              <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--ios-red-ink);margin-bottom:5px">What AI Told the Shopper (${esc((ev.app || "").toUpperCase())} on ${esc(ev.query_id || "")})</div>
              <p style="font-size:13.8px;color:var(--ink-1);line-height:1.5">${esc(active.ai_claim_summary)}</p>
            </div>
            <div class="diff-pane after">
              <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--ios-green-ink);margin-bottom:5px">Verified 2026 TWT Label Truth &amp; Fix</div>
              <p style="font-size:13.8px;color:var(--ink-1);line-height:1.5">${esc(active.verified_truth)}</p>
            </div>
          </div>

          <div class="reply-card" style="margin-top:0">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
              <strong style="font-size:13.5px">Captured Verbatim Receipt &middot; ${esc((ev.app || "").toUpperCase())} (${esc(ev.query_id || "")}: Winner = ${esc(ev.winner || "")})</strong>
              ${ev.query_id ? `<button class="ios-link-btn" data-goto="${esc(ev.query_id)}">Compare all 3 apps on ${esc(ev.query_id)} &rsaquo;</button>` : ""}
            </div>
            <p style="font-size:13.6px;color:var(--ink-2);line-height:1.52">“${esc(ev.verbatim_quote || "")}”</p>
            <div class="safari-links">${links}</div>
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

    const W = 820, H = 230, padL = 48, padR = 28, padT = 22, padB = 42;
    const xAt = (i) => padL + (i / (curve.length - 1)) * (W - padL - padR);
    const yAt = (p) => padT + (1 - Math.max(0, Math.min(100, p)) / 100) * (H - padT - padB);
    const winPts = curve.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.win_pct).toFixed(1)}`).join(" ");
    const top3Pts = curve.map((c, i) => `${xAt(i).toFixed(1)},${yAt(c.top3_pct).toFixed(1)}`).join(" ");
    const areaPts = `${xAt(0).toFixed(1)},${yAt(0).toFixed(1)} ${winPts} ${xAt(curve.length - 1).toFixed(1)},${yAt(0).toFixed(1)}`;

    const zoneHtml = isBar
      ? `<rect x="${xAt(5.5)}" y="${padT}" width="${xAt(8) - xAt(5.5)}" height="${H - padT - padB}" fill="rgba(52,199,89,0.10)" rx="8" pointer-events="none"/>
         <text x="${W - padR - 8}" y="${padT + 30}" text-anchor="end" font-size="11" font-weight="700" fill="#1b8a38" pointer-events="none">232 kcal Sweet Spot (100% Sweep)</text>`
      : `<rect x="${xAt(1)}" y="${padT}" width="${xAt(7) - xAt(1)}" height="${H - padT - padB}" fill="rgba(255,149,0,0.11)" rx="8" pointer-events="none"/>
         <text x="${(xAt(1) + xAt(7)) / 2}" y="${padT + 16}" text-anchor="middle" font-size="11" font-weight="700" fill="#b86800" pointer-events="none">Margin-Burn Dead Zone (₹3,428 &rarr; ₹2,300 = Flat Plateau)</text>`;

    const trialCards = (pt.records || []).map((r) => {
      const won = Boolean(r.twt_win);
      const mName = r.model_display || r.model || "Model";
      return `
        <div class="persona-tile" style="${won ? "background:#f2fbf5;border-color:rgba(52,199,89,0.35)" : ""}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;flex-wrap:wrap">
            <strong style="font-size:13px">${esc(r.query_id)} &middot; ${esc(mName)}</strong>
            <span class="ios-badge ${won ? "badge-green" : [2,3].includes(r.twt_rank) ? "badge-orange" : "badge-red"}">
              #1: ${esc(r.rank_1_brand)} (TWT ${r.twt_rank ? "#" + r.twt_rank : "Out"})
            </span>
          </div>
          <p style="font-size:12.6px;color:var(--ink-2)">“${esc(r.reason)}”</p>
        </div>`;
    }).join("");

    return `
      <div class="ios-card stagger" style="--d:25ms">
        <div class="card-head">
          <div>
            <span class="ios-eyebrow" style="margin-bottom:2px">Discovery 3 &middot; 342 Blind Step-Function Trials Across All 6 Models (Llama 4 109B, gpt-oss-20b, Gemma 3, Qwen 3 &amp; Gemini 4)</span>
            <h2 class="card-title">${isBar ? "20g Protein Bar Calorie Cliff: 342 kcal down to 205 kcal" : "Raw Whey 80% Price Cliff: ₹3,700/kg down to ₹1,999/kg"}</h2>
            <p class="card-sub">
              ${isBar
                ? "6-model R&D convergence: Both closed Gemini 4 (6/6) and all 4 open-weights GPU models (10/10) hit a 100.0% (16 of 16) #1 sweep the moment TWT's 20g bar reaches 232 kcal (just 3 kcal under RiteBite 235 & MuscleBlaze 236)."
                : "6-model pricing convergence: Both Gemini 4 and all 4 open-weights GPU models sit in a flat plateau from ₹3,428 down to ₹2,480/kg! Never burn ₹600 to ₹950/kg on 1 kg promo discounts; only crossing ≤₹2,150/kg shifts pure budget queries."}
            </p>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px">
            <div class="sim-presets">
              <button class="preset-pill ${isBar ? "is-active" : ""}" data-tip-mode="bar">20g Bar Calories</button>
              <button class="preset-pill ${!isBar ? "is-active" : ""}" data-tip-mode="whey">Whey Price ₹/kg</button>
            </div>
            <div class="sim-presets">
              <button class="preset-pill ${state.tippingScope === "all" ? "is-active" : ""}" data-tip-scope="all">All 6 Models (342)</button>
              <button class="preset-pill ${state.tippingScope === "open" ? "is-active" : ""}" data-tip-scope="open">4 Open GPU Models (228)</button>
              <button class="preset-pill ${state.tippingScope === "gemini" ? "is-active" : ""}" data-tip-scope="gemini">Gemini 4 (114)</button>
            </div>
          </div>
        </div>

        <div style="background:var(--ios-fill-soft);border-radius:18px;padding:16px 18px;margin-bottom:16px">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:8px">
            <div style="font-size:15px;font-weight:700">
              Selected Step: <span style="color:var(--ios-blue)">${isBar ? `${pt.kcal} kcal (${pt.fat_g}g fat)` : `₹${pt.price_inr.toLocaleString()}/kg (₹${pt.cost_per_g}/g protein)`}</span>
            </div>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <span class="ios-badge badge-green">TWT #1 Win: ${pct(pt.win_pct)} (${pt.wins}/${pt.trials} valid)</span>
              <span class="ios-badge badge-blue">Top-3 Shortlist: ${pct(pt.top3_pct)} (${pt.top3}/${pt.trials})</span>
            </div>
          </div>

          <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
            ${[0, 33.3, 66.7, 100].map((g) => `<line x1="${padL}" y1="${yAt(g)}" x2="${W - padR}" y2="${yAt(g)}" stroke="rgba(60,60,67,0.09)" stroke-width="1"/><text x="${padL - 8}" y="${yAt(g) + 4}" text-anchor="end" font-size="11" fill="#8e8e93">${Math.round(g)}%</text>`).join("")}
            ${zoneHtml}
            <polygon points="${areaPts}" fill="rgba(52,199,89,0.12)" pointer-events="none"/>
            <polyline fill="none" stroke="#007aff" stroke-width="2.2" stroke-dasharray="5,4" points="${top3Pts}" pointer-events="none"/>
            <polyline fill="none" stroke="#34c759" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" points="${winPts}" pointer-events="none"/>
            ${curve.map((c, i) => `
              <g data-tip-idx="${i}" style="cursor:pointer">
                <circle cx="${xAt(i)}" cy="${yAt(c.win_pct)}" r="18" fill="transparent"/>
                <circle cx="${xAt(i)}" cy="${yAt(c.top3_pct)}" r="${i === idx ? 5.5 : 3.8}" fill="#007aff"/>
                <circle cx="${xAt(i)}" cy="${yAt(c.win_pct)}" r="${i === idx ? 7.5 : 5}" fill="${i === idx ? "#1c1c1e" : "#34c759"}" stroke="#ffffff" stroke-width="2"/>
                <text x="${xAt(i)}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="${i === idx ? "700" : "500"}" fill="${i === idx ? "#1c1c1e" : "#636366"}">${isBar ? c.kcal + "k" : "₹" + c.price_inr}</text>
              </g>
            `).join("")}
          </svg>

          <div style="margin-top:6px">
            <label class="ios-label" for="tippingRangeSlider" style="margin-bottom:2px">Drag Slider or Tap Any Point on the Curve Above to Inspect Model Reasoning</label>
            <input id="tippingRangeSlider" type="range" class="ios-range" min="0" max="${curve.length - 1}" step="1" value="${idx}" />
          </div>
        </div>

        <div class="persona-grid">${trialCards}</div>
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
      <button class="q-side-btn ${s.scenario_id === activeDlg.scenario_id ? "is-on" : ""}" data-pb-sc="${s.scenario_id}" style="flex-direction:column;align-items:flex-start;gap:2px;margin-bottom:4px">
        <span style="font-size:10.8px;font-weight:700;opacity:0.8">${s.group === "defend_twt" ? "PRICE/KCAL PUSHBACK ON TWT" : "INGREDIENT PUSHBACK ON RIVAL"}</span>
        <span style="font-size:13.2px;font-weight:600">${esc(String(s.title).replace(/\s*->\s*/g, " \u2192 "))}</span>
      </button>`).join("");

    const renderTurnBlock = (num, label, promptTxt, turnObj) => {
      const won = Boolean(turnObj.twt_win);
      return `
        <div class="imsg-turn-block">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;flex-wrap:wrap">
            <span style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--ink-3)">Message ${num} &middot; ${esc(label)}</span>
            <span class="ios-badge ${won ? "badge-green" : [2,3].includes(turnObj.twt_rank) ? "badge-orange" : "badge-red"}">
              #1 Pick: ${esc(turnObj.rank_1_brand)} (TWT ${won ? "#1" : turnObj.twt_rank ? "#" + turnObj.twt_rank : "Dropped Out"})
            </span>
          </div>
          <div style="display:flex;justify-content:flex-end">
            <div class="imsg-user">“${esc(promptTxt)}”</div>
          </div>
          <div class="imsg-ai">
            <div style="font-size:11.8px;color:var(--ink-3);margin-bottom:4px"><strong>Top 3:</strong> ${esc((turnObj.top_3_brands || []).join(", ") || turnObj.rank_1_brand)}</div>
            <p>${esc(turnObj.reason)}</p>
          </div>
        </div>`;
    };

    return `
      <div class="bento-2 stagger" style="--d:15ms">
        <div class="ios-card ios-card-tight" style="border-left:4px solid var(--ios-orange)">
          <span class="ios-badge badge-orange" style="margin-bottom:8px">When TWT Wins Turn 1 &amp; Buyer Questions Price/Calories (20 Chats)</span>
          <div style="font-size:26px;font-weight:700;letter-spacing:-0.03em;margin-bottom:6px">
            ${pct(def.turn1_pct)} <span style="color:var(--ink-3);font-size:18px">&rarr;</span>
            <span style="color:var(--ios-red-ink)">${pct(def.turn2_pct)}</span> <span style="color:var(--ink-3);font-size:18px">&rarr;</span>
            ${pct(def.turn3_pct)}
          </div>
          <p style="font-size:13.2px;color:var(--ink-2)">Across 5 models, AI drops TWT from <strong>${def.turn1_wins}/${def.turn1_valid}</strong> on Turn 1 down to <strong>${def.turn2_wins}/${def.turn2_valid} (${pct(def.turn2_pct)})</strong> on Turn 2 (Gemini 4 folds to 12.5%; open-weights drop to 45.5%).</p>
        </div>

        <div class="ios-card ios-card-tight" style="border-left:4px solid var(--ios-green)">
          <span class="ios-badge badge-green" style="margin-bottom:8px">When a Rival Wins Turn 1 &amp; Buyer Questions Sweeteners/Maltitol (20 Chats)</span>
          <div style="font-size:26px;font-weight:700;letter-spacing:-0.03em;margin-bottom:6px">
            ${pct(atk.turn1_pct)} <span style="color:var(--ink-3);font-size:18px">&rarr;</span>
            <span style="color:var(--ios-green-ink)">${pct(atk.turn2_pct)}</span> <span style="color:var(--ink-3);font-size:18px">&rarr;</span>
            <span style="color:var(--ios-green-ink)">${pct(atk.turn3_pct)}</span>
          </div>
          <p style="font-size:13.2px;color:var(--ink-2)"><strong>95.0% rival collapse (${atk.turn2_wins} of ${atk.turn2_valid})!</strong> Across both Gemini 4 (8/8) and open-weights GPU models (11/12), asking one follow-up about maltitol or sucralose flips #1 straight to TWT.</p>
        </div>
      </div>

      <div class="split-sheet stagger" style="--d:40ms">
        <nav class="q-sidebar">${scButtons}</nav>
        <div class="ios-card">
          <div class="card-head" style="margin-bottom:12px">
            <div>
              <span class="ios-eyebrow" style="margin-bottom:2px">Stateful 3-Turn Buyer Dialogue Replay (5 Models)</span>
              <h2 class="card-title">${esc(String(activeDlg.title).replace(/\s*->\s*/g, " \u2192 "))}</h2>
            </div>
            <div class="sim-presets">
              ${availModels.map((m) => `<button class="preset-pill ${activeDlg.model_key === m.key ? "is-active" : ""}" data-pb-model="${esc(m.key)}">${esc(m.label)}</button>`).join("")}
            </div>
          </div>

          <div class="imessage-thread">
            ${renderTurnBlock(1, "Initial Buyer Search", activeDlg.turn1_prompt, activeDlg.turn1)}
            ${renderTurnBlock(2, "Shopper Pushback", activeDlg.turn2_prompt, activeDlg.turn2)}
            ${renderTurnBlock(3, "Final Buy Verdict", activeDlg.turn3_prompt, activeDlg.turn3)}
          </div>
        </div>
      </div>`;
  }

  function viewDiscoveries() {
    if (!DEEP) {
      return `<div class="ios-card"><p class="card-sub">Deep Insights bundle not loaded.</p></div>`;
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
      <div class="ios-hero stagger" style="--d:0ms;margin-bottom:16px">
        <div>
          <div class="ios-eyebrow"><span class="live-dot"></span> 4 Original Empirical Studies &middot; 474 Multi-Turn, Sweep &amp; Vision Evaluations Across 6 Models + 90-Answer Forensics</div>
          <h1 class="ios-h1">4 counter-intuitive discoveries about TWT that standard AI dashboards never catch.</h1>
          <p class="ios-lede">Verified across both frontier Gemini 4 models and all 4 open-weights GPU ecosystems (Meta Llama 4 Scout 109B, OpenAI gpt-oss-20b, Google Gemma 3 12B, and Qwen 3 14B).</p>
        </div>
      </div>

      <div class="disc-subnav stagger" style="--d:15ms">
        <button class="disc-subbtn ${tab === "vision" ? "is-on" : ""}" data-disc-tab="vision">1. Pack Camera Vision (12 Runs)</button>
        <button class="disc-subbtn ${tab === "forensics" ? "is-on" : ""}" data-disc-tab="forensics">2. Where AI Lies About TWT (8 Cases)</button>
        <button class="disc-subbtn ${tab === "tipping" ? "is-on" : ""}" data-disc-tab="tipping">3. Price &amp; Calorie Cliffs (342 Runs)</button>
        <button class="disc-subbtn ${tab === "pushback" ? "is-on" : ""}" data-disc-tab="pushback">4. Turn-2 Buyer Pushback (120 Turns)</button>
      </div>

      ${body}
    `;
  }

  // ==========================================================================
  // TAB 3: BUYER QUESTIONS (WORD-FOR-WORD ANSWERS SHOPPERS SEE)
  // ==========================================================================
  function rankBadge(r) {
    if (r === 1) return `<span class="ios-badge badge-green">Recommended TWT #1</span>`;
    if (r === 2 || r === 3) return `<span class="ios-badge badge-orange">Ranked TWT #${r}</span>`;
    return `<span class="ios-badge badge-red">TWT Not in Top 3</span>`;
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
      return `<div style="padding:18px 12px;text-align:center;color:var(--ink-3);font-size:13.5px">No matching questions</div>`;
    }
    return list.map((x) => `
      <button class="q-side-btn ${activeQ && x.id === activeQ.id ? "is-on" : ""}" data-qid="${x.id}">
        <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
          <span class="qid-inline">${x.id}</span>${esc(x.label)}
        </span>
        ${dots(x)}
      </button>`).join("");
  }

  function buildQuestionDetailHtml(q) {
    if (!q) {
      return `<div class="ios-card"><p class="card-sub">Select a question on the left.</p></div>`;
    }

    const appCards = APPS.map((a) => {
      const meta = APP_META[a];
      const r = q.replies[a];
      const links = r.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="safari-chip" title="${esc(u)}">${esc(domain(u))} &nearr;</a>`).join("");
      return `
        <article class="reply-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:10px">
              <span class="squircle ${meta.sq}" style="width:32px;height:32px;border-radius:8px;font-size:10.5px">${meta.code}</span>
              <div style="font-size:15.5px;font-weight:700">${esc(meta.name)}</div>
            </div>
            ${rankBadge(r.twt_rank)}
          </div>
          <div class="meta-pills">
            <span class="meta-kv"><strong>Winner:</strong> ${esc(r.picked)}</span>
            <span class="meta-kv"><strong>Top 3:</strong> ${esc(r.top3.join(", "))}</span>
            <span class="meta-kv"><strong>View on TWT:</strong> ${esc(r.sentiment)}</span>
          </div>
          <p style="font-size:14.4px;line-height:1.56;color:var(--ink-1)">${esc(r.reason)}</p>
          <div class="safari-links">${links}</div>
        </article>`;
    }).join("");

    const openDetails = (q.open_models || []).length ? `
      <details class="ios-details">
        <summary>Show extra open-source AI lab replies for ${q.id} (${q.open_models.length} models) &rsaquo;</summary>
        <div style="margin-top:10px">
          ${q.open_models.map((om) => `
            <div style="padding:10px 0;border-top:0.5px solid var(--hairline)">
              <strong style="font-size:13.5px">${esc(om.name)}:</strong>
              <p style="font-size:13.5px;color:var(--ink-2);margin-top:3px">${esc(om.text)}</p>
            </div>
          `).join("")}
        </div>
      </details>` : "";

    return `
      <div class="ios-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">
          <span class="ios-eyebrow" style="margin:0">${q.id} &middot; ${q.category === "whey" ? "Whey Protein" : "Protein Bars"}</span>
          <span class="ios-badge badge-gray">TWT #1 on ${firstCount(q)} of 3 apps &middot; Top 3 on ${top3Count(q)} of 3</span>
        </div>
        <h2 style="font-size:21px;font-weight:700;letter-spacing:-0.022em;line-height:1.28">“${esc(q.text)}”</h2>
        ${appCards}
        ${openDetails}
      </div>`;
  }

  function viewQuestions() {
    const base = scoped();
    const list = filteredQuestions();
    const activeQ = list.find((x) => x.id === state.qid) || list[0];
    const wonN = base.filter((x) => firstCount(x) > 0).length;

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow">Word-for-Word Shopping Answers</div>
          <h1 class="ios-h1">What buyers ask, and what AI tells them to buy.</h1>
          <p class="ios-lede">Tap any question on the left to read what ChatGPT, Google Gemini, and Claude actually recommended, why they picked that brand, and which websites they cited.</p>
        </div>
      </div>

      <div class="ios-toolbar stagger" style="--d:30ms">
        <div class="filter-chips">
          <button class="chip-btn ${state.qfilter === "all" ? "is-on" : ""}" data-qf="all">All ${base.length}</button>
          <button class="chip-btn ${state.qfilter === "won" ? "is-on" : ""}" data-qf="won">TWT Picked #1 (${wonN})</button>
          <button class="chip-btn ${state.qfilter === "lost" ? "is-on" : ""}" data-qf="lost">Rivals Picked #1 (${base.length - wonN})</button>
        </div>

        <div class="ios-search-wrap">
          <svg class="ios-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="M21 21l-4.3-4.3"></path>
          </svg>
          <input id="questionSearchInput" type="search" class="ios-search" placeholder="Search bloating, lactose, PCOS, budget, fat loss..." value="${esc(state.qsearch)}" />
        </div>
      </div>

      <div class="split-sheet stagger" style="--d:60ms">
        <nav class="q-sidebar" id="qSidebarList">${buildQuestionSidebarHtml(list, activeQ)}</nav>
        <div id="qDetailPane">${buildQuestionDetailHtml(activeQ)}</div>
      </div>
    `;
  }

  // ==========================================================================
  // TAB 3: 5 FIXES TO SHIP (DEDICATED ACTION PLAN FOR TWT PRODUCT & GROWTH TEAM)
  // ==========================================================================
  function viewFixes() {
    const ab = state.abData;
    const exps = (ab && ab.experiments) || [];

    const cards = exps.map((ex, idx) => {
      const meta = PLAIN_FIXES[ex.id] || {
        headline: ex.title,
        sandbox_id: "W06",
        why_losing: "Rivals currently outrank TWT on these buyer comparisons.",
        what_tested: ex.title,
      };
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      const sd = ex.sample_diff;
      const qLabels = (ex.queries || []).map((qid) => {
        const qObj = byId(qid);
        return qObj ? `${qid} (${qObj.label})` : qid;
      }).join(", ");

      return `
        <article class="fix-card stagger" style="--d:${Math.min(idx * 35, 160)}ms">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:14px;flex-wrap:wrap;margin-bottom:12px">
            <div style="display:flex;align-items:flex-start;gap:12px;max-width:46em">
              <span class="fix-step-num">${idx + 1}</span>
              <div>
                <h2 style="font-size:18.5px;font-weight:700;letter-spacing:-0.02em;line-height:1.3">${esc(meta.headline)}</h2>
                <div style="font-size:12.8px;color:var(--ink-3);margin-top:3px">Fixes lost/contested searches: ${esc(qLabels)}</div>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;align-items:flex-end;gap:5px">
              <span class="ios-badge badge-green" style="font-size:13px;padding:5px 12px">
                Win rate: ${Math.round(ex.control_win_pct)}% &rarr; ${Math.round(ex.treatment_win_pct)}% (+${lift} pts &middot; ${ex.flips_to_twt} flips)
              </span>
              ${ex.llama_flips_to_twt ? `<span class="ios-badge badge-blue" style="font-size:11.5px">+${ex.llama_flips_to_twt} extra flips on Meta Llama 4 Scout 109B (${Math.round(ex.llama_control_win_pct)}% &rarr; ${Math.round(ex.llama_treatment_win_pct)}%)</span>` : ""}
            </div>
          </div>

          <div class="bento-2" style="margin-bottom:12px;gap:12px">
            <div style="background:var(--ios-fill-soft);border-radius:14px;padding:13px 15px">
              <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--ink-3);margin-bottom:4px">Why TWT loses today</div>
              <p style="font-size:13.8px;color:var(--ink-2)">${esc(meta.why_losing)}</p>
            </div>
            <div style="background:var(--ios-fill-soft);border-radius:14px;padding:13px 15px">
              <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;color:var(--ios-blue);margin-bottom:4px">What we tested before launch</div>
              <p style="font-size:13.8px;color:var(--ink-1)">${esc(meta.what_tested)}</p>
            </div>
          </div>

          ${sd ? `
            <div class="diff-split" style="margin-top:10px">
              <div class="diff-pane" style="background:#fff9f8;border-color:rgba(255,59,48,0.2)">
                <div style="font-size:11.5px;font-weight:700;color:var(--ios-red-ink);text-transform:uppercase;margin-bottom:4px">What AI picked BEFORE (Current page &rarr; ${esc(sd.before_pick)} #1)</div>
                <p style="font-size:13.4px;color:var(--ink-2)">“${esc(sd.before_reason)}”</p>
              </div>
              <div class="diff-pane after">
                <div style="font-size:11.5px;font-weight:700;color:var(--ios-green-ink);text-transform:uppercase;margin-bottom:4px">What AI picked AFTER (Updated page &rarr; ${esc(sd.after_pick)} #1)</div>
                <p style="font-size:13.4px;color:var(--ink-1)">“${esc(sd.after_reason)}”</p>
              </div>
            </div>
          ` : ""}

          ${meta.sandbox_id ? `
            <div style="margin-top:12px;display:flex;justify-content:flex-end">
              <button class="ios-link-btn" data-try-sandbox="${meta.sandbox_id}">Try editing this product page yourself &rsaquo;</button>
            </div>
          ` : ""}
        </article>`;
    }).join("");

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow">Pre-Tested Product &amp; Packaging Roadmap</div>
          <h1 class="ios-h1">5 fixes tested before you spend a rupee launching them.</h1>
          <p class="ios-lede">
            Instead of guessing what might help, we took the 21 shopping questions TWT currently loses or splits, updated TWT's product page one change at a time, and tested it head-to-head against real competitor pages across <strong>672 A100-80GB simulations</strong> covering all 4 open-weights families (Qwen 3, Gemma 3, OpenAI gpt-oss-20b, and Meta Llama 4 Scout 109B). Win rate jumped from <strong>52% to 81%</strong> (+92 total flipped answers across all 4 families).
          </p>
        </div>
      </div>

      ${cards}
    `;
  }

  // ==========================================================================
  // TAB 4: WHAT AI READS (WEBSITES, REDDIT THREADS & TOPIC IMPACT)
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
    const shortUrl = (u) => { const s = u.replace(/^https?:\/\/(www\.)?/, ""); return s.length > 62 ? s.slice(0, 60) + "..." : s; };

    const domRows = doms.map(([d, n]) => {
      const sq = domainSquircle(d);
      const isTwt = d.includes("thewholetruth");
      return `
        <div class="inset-row ${isTwt ? "is-focal" : ""}">
          <span class="squircle ${sq.cls}" style="width:34px;height:34px;font-size:10.5px">${sq.code}</span>
          <div class="row-body">
            <div class="row-top">
              <span class="row-title">${esc(d)}</span>
              <span class="row-metric">${n} citations <span style="font-weight:500;font-size:12px;color:var(--ink-3)">(in ${domAnswers[d]} of ${answers} answers)</span></span>
            </div>
            <div class="ios-track"><div class="ios-fill-bar ${isTwt ? "green" : ""}" style="width:${(n / maxD) * 100}%"></div></div>
          </div>
        </div>`;
    }).join("");

    const urlRows = urls.map(([u, n], idx) => `
      <div class="inset-row">
        <span style="width:22px;font-size:12.5px;font-weight:700;color:var(--ink-3)">#${idx + 1}</span>
        <div class="row-body">
          <div class="row-top">
            <a href="${esc(u)}" target="_blank" rel="noopener noreferrer" style="font-size:13.6px;font-weight:500;word-break:break-all">${esc(shortUrl(u))} &nearr;</a>
            <span class="ios-badge badge-blue">Cited ${n}x</span>
          </div>
        </div>
      </div>`).join("");

    const abList = (D.l4.ablation || []).filter((x) => state.cat === "all" || x.category === state.cat);
    const abCards = abList.map((x) => {
      const pos = x.effect >= 0;
      return `
        <div class="persona-tile">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px">
            <strong style="font-size:14.2px">${esc(x.snippet)}</strong>
            <span class="ios-badge ${pos ? "badge-green" : "badge-red"}">${pos ? "Helps +" : "Hurts "}${x.effect.toFixed(1)} pts</span>
          </div>
          <p style="font-size:13px;color:var(--ink-2)">“${esc(x.quote)}”</p>
        </div>`;
    }).join("");

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow">${totalCites} Cited Web Links Analyzed</div>
          <h1 class="ios-h1">Which websites and Reddit threads shape TWT's reputation.</h1>
          <p class="ios-lede">Before recommending a protein powder or bar, AI apps read Reddit r/Fitness_India threads, your own website, Zepto listings, and Trustified lab reports. A single community tier-list post on Reddit was cited 11 times across 90 searches.</p>
        </div>
      </div>

      <div class="bento-2">
        <div class="ios-card stagger" style="--d:35ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Websites AI Trusts Most</h2>
              <p class="card-sub">Counted across ${answers} live ChatGPT, Gemini &amp; Claude answers</p>
            </div>
          </div>
          <div class="inset-list">${domRows}</div>
        </div>

        <div class="ios-card stagger" style="--d:70ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Top 10 Exact Pages AI Reads</h2>
              <p class="card-sub">Tap any link to open the exact thread or product listing</p>
            </div>
          </div>
          <div class="inset-list">${urlRows}</div>
        </div>
      </div>

      <div class="ios-card stagger" style="--d:105ms">
        <div class="card-head">
          <div>
            <h2 class="card-title">Which Online Conversations Help or Hurt TWT Most</h2>
            <p class="card-sub">We tested removing one topic at a time across 1,260 simulations to see how much each online conversation boosts or drags down TWT's #1 share.</p>
          </div>
        </div>
        <div class="persona-grid">${abCards}</div>
      </div>
    `;
  }

  // ==========================================================================
  // TAB 5: TEST COPY (FRIENDLY PRODUCT PAGE EDITOR)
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
        if ([404, 429, 500, 502, 503, 504].includes(resp.status)) {
          continue; // Fail over immediately to next model
        }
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
      state.sandboxError = "To test custom wording live, paste a free Google Gemini API key from aistudio.google.com/apikey in Step 2.";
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
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow">Interactive Product Page Tester</div>
          <h1 class="ios-h1">Test new product wording before updating your website.</h1>
          <p class="ios-lede">Pick any lost shopping question below. The green card shows how our pre-tested fix performed right away. Want to test your own price point or label claim live? Edit the draft box on the right and click Run Live Test.</p>
        </div>
      </div>

      ${preAb ? `
        <div class="ios-card stagger" style="--d:30ms;margin-bottom:18px;border-left:4px solid var(--ios-green)">
          <div class="card-head" style="margin-bottom:8px">
            <div>
              <span class="ios-eyebrow" style="color:var(--ios-green-ink);margin-bottom:2px">Pre-Tested Result (No Key Needed)</span>
              <h2 class="card-title">${esc(plainMeta ? plainMeta.headline : preAb.title)}</h2>
            </div>
            <span class="ios-badge badge-green">Win rate: ${Math.round(preAb.control_win_pct)}% &rarr; ${Math.round(preAb.treatment_win_pct)}% (+${preLift} pts &middot; ${preAb.flips_to_twt} flips)</span>
          </div>
          ${preAb.sample_diff ? `
            <div class="diff-split">
              <div class="diff-pane" style="background:var(--ios-fill-soft)">
                <strong style="color:var(--ios-red-ink);font-size:12px">BEFORE (AI picked ${esc(preAb.sample_diff.before_pick)} #1):</strong>
                <p style="margin-top:4px;color:var(--ink-2)">“${esc(preAb.sample_diff.before_reason)}”</p>
              </div>
              <div class="diff-pane after">
                <strong style="color:var(--ios-green-ink);font-size:12px">AFTER (AI flipped to ${esc(preAb.sample_diff.after_pick)} #1):</strong>
                <p style="margin-top:4px">“${esc(preAb.sample_diff.after_reason)}”</p>
              </div>
            </div>
          ` : ""}
        </div>
      ` : ""}

      <div class="ios-card stagger" style="--d:60ms">
        <div class="bento-2" style="margin-bottom:14px">
          <div>
            <label class="ios-label" for="sandboxScenarioSelect">1. Choose a Shopping Question</label>
            <select id="sandboxScenarioSelect" class="ios-select">
              ${scenarios.map((s) => `<option value="${esc(s.id)}" ${s.id === sc.id ? "selected" : ""}>${esc(s.title)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="ios-label" for="sandboxApiKey">2. Free Gemini Key (only needed to run your own custom edits)</label>
            <input id="sandboxApiKey" type="password" class="ios-input" placeholder="Paste key from aistudio.google.com/apikey" value="${esc(savedKey)}" />
          </div>
        </div>

        <div style="background:var(--ios-fill-soft);border-radius:14px;padding:13px 15px;margin-bottom:14px">
          <div style="font-size:15px;font-weight:700">“${esc(sc.query)}”</div>
          <div style="font-size:13px;color:var(--ink-2);margin-top:3px">${esc(sc.audit_outcome)}</div>
          <details style="margin-top:8px">
            <summary style="cursor:pointer;font-size:12.5px;font-weight:600;color:var(--ios-blue)">View competitor specs AI compares against &rsaquo;</summary>
            <pre style="white-space:pre-wrap;font-family:var(--font-sf);font-size:12.8px;color:var(--ink-2);margin-top:8px">${esc(sc.competitor_context)}</pre>
          </details>
        </div>

        <div class="bento-2" style="margin-bottom:16px">
          <div>
            <label class="ios-label">Current TWT Product Page</label>
            <textarea class="ios-textarea" readonly style="color:var(--ink-2)">${esc(sc.current_twt_copy)}</textarea>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap">
              <label class="ios-label" for="sandboxTreatmentBox" style="margin:0">Your New Product Page Draft (Editable)</label>
              <button class="ios-link-btn" id="resetCandidateBtn">Reset to recommended draft</button>
            </div>
            <textarea id="sandboxTreatmentBox" class="ios-textarea" style="background:#ffffff">${esc(state.sandboxTreatment)}</textarea>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
          <button class="ios-btn-primary" id="runSandboxBtn" ${state.sandboxRunning ? "disabled" : ""}>
            ${state.sandboxRunning ? "Testing Current vs. New Draft (3x each)..." : "Run Live Before vs. After Test"}
          </button>
          <span style="font-size:12.5px;color:var(--ink-3)">Runs 3 checks on Current Page vs. 3 checks on Your Draft right in your browser.</span>
        </div>

        ${state.sandboxError ? `<p style="margin-top:12px;color:var(--ios-red-ink);font-size:13.5px;font-weight:600">${esc(state.sandboxError)}</p>` : ""}
      </div>

      ${res ? `
        <div class="bento-2 stagger" style="--d:20ms;margin-top:18px;margin-bottom:0">
          <div class="ios-card">
            <div class="card-head" style="margin-bottom:8px">
              <h3 class="card-title">Current Product Page</h3>
              <span class="ios-badge ${res.control_wins >= 2 ? "badge-green" : res.control_wins === 1 ? "badge-orange" : "badge-red"}">TWT won ${res.control_wins} of 3</span>
            </div>
            <p style="font-size:13px;color:var(--ink-2)"><strong>#1 Pick:</strong> ${esc(res.control_sample.rank_1_brand)} &middot; <strong>Top 3:</strong> ${esc((res.control_sample.top_3_brands || []).join(", "))}</p>
            <p style="font-size:14px;margin-top:8px">${esc(res.control_sample.reason)}</p>
          </div>
          <div class="ios-card" style="border:1.5px solid var(--ios-green)">
            <div class="card-head" style="margin-bottom:8px">
              <h3 class="card-title">Your New Product Page Draft</h3>
              <span class="ios-badge ${res.treat_wins >= 2 ? "badge-green" : res.treat_wins === 1 ? "badge-orange" : "badge-red"}">TWT won ${res.treat_wins} of 3</span>
            </div>
            <p style="font-size:13px;color:var(--ink-2)"><strong>#1 Pick:</strong> ${esc(res.treat_sample.rank_1_brand)} &middot; <strong>Top 3:</strong> ${esc((res.treat_sample.top_3_brands || []).join(", "))}</p>
            <p style="font-size:14px;margin-top:8px">${esc(res.treat_sample.reason)}</p>
          </div>
        </div>
      ` : ""}
    `;
  }

  // ==========================================================================
  // TAB 6: HOW WE TESTED (8 BUYER PROFILES + WEEKLY AUTO-TRACKER + GPU LAB SPECS)
  // ==========================================================================
  function renderStocksChart(snaps) {
    if (!snaps || snaps.length < 2) return "";
    const W = 800, H = 190, padL = 44, padR = 26, padT = 18, padB = 34;
    const xAt = (i) => padL + (i / (snaps.length - 1)) * (W - padL - padR);
    const yAt = (p) => padT + (1 - Math.max(0, Math.min(100, p)) / 100) * (H - padT - padB);
    const linePts = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.first_all.pct).toFixed(1)}`).join(" ");
    const top3Pts = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.top3_all.pct).toFixed(1)}`).join(" ");
    const areaPts = `${xAt(0).toFixed(1)},${yAt(0).toFixed(1)} ${linePts} ${xAt(snaps.length - 1).toFixed(1)},${yAt(0).toFixed(1)}`;

    return `
      <div style="background:var(--ios-fill-soft);border-radius:18px;padding:16px 18px;margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px">
          <strong style="font-size:14px">Weekly Ranking Trend</strong>
          <span style="font-size:12.5px;color:var(--ink-2)"><strong style="color:var(--ios-green-ink)">Green: #1 Share</strong> &middot; <strong style="color:var(--ios-blue)">Blue: Top-3 Rate</strong></span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
          <defs>
            <linearGradient id="iosStocksGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#34c759" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#34c759" stop-opacity="0.0"/>
            </linearGradient>
          </defs>
          ${[0, 25, 50, 75, 100].map((g) => `<line x1="${padL}" y1="${yAt(g)}" x2="${W - padR}" y2="${yAt(g)}" stroke="rgba(60,60,67,0.08)" stroke-width="1"/><text x="${padL - 8}" y="${yAt(g) + 4}" text-anchor="end" font-size="11" fill="#8e8e93">${g}%</text>`).join("")}
          <polygon points="${areaPts}" fill="url(#iosStocksGrad)"/>
          <polyline fill="none" stroke="#007aff" stroke-width="2.2" stroke-dasharray="5,4" points="${top3Pts}"/>
          <polyline fill="none" stroke="#34c759" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${linePts}"/>
          ${snaps.map((s, i) => `
            <circle cx="${xAt(i)}" cy="${yAt(s.top3_all.pct)}" r="4" fill="#007aff"/>
            <circle cx="${xAt(i)}" cy="${yAt(s.first_all.pct)}" r="4.8" fill="#34c759" stroke="#ffffff" stroke-width="1.5"/>
            <text x="${xAt(i)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#636366">${esc(s.date)}</text>
          `).join("")}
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

    const personaCards = (l4.personas || []).map((p) => {
      const barCls = p.valid_win_pct >= 70 ? "green" : p.valid_win_pct >= 60 ? "" : "orange";
      return `
        <div class="persona-tile">
          <div class="row-top">
            <span style="font-size:14.5px;font-weight:700">${esc(p.name)}</span>
            <span style="font-size:15px;font-weight:700;font-variant-numeric:tabular-nums">${pct(p.valid_win_pct)}</span>
          </div>
          <div style="font-size:12px;color:var(--ink-3);margin-top:2px">Budget: ${esc(p.budget)} &middot; Main rival: <strong>${esc(p.top_rival)}</strong>${p.llama_win_pct != null ? ` &middot; Llama 4 109B: <strong>${pct(p.llama_win_pct)}</strong>` : ""}</div>
          <div class="ios-track"><div class="ios-fill-bar ${barCls}" style="width:${p.valid_win_pct}%"></div></div>
          <div style="font-size:12.5px;color:var(--ink-2);margin-top:7px">Common hesitation: ${esc(p.objection)}</div>
        </div>`;
    }).join("");

    const snapRows = snaps.map((s) => `
      <tr>
        <td><strong>${esc(s.label || s.date)}</strong></td>
        <td style="color:var(--ink-2)">${esc(s.engine)}</td>
        <td class="num">${s.total_calls}</td>
        <td class="num"><strong>${pct(s.first_all.pct)}</strong> (${s.first_all.n}/${s.first_all.of})</td>
        <td class="num">${pct(s.top3_all.pct)}</td>
        <td class="num">${pct(s.first_whey.pct)}</td>
        <td class="num">${pct(s.first_bars.pct)}</td>
      </tr>`).join("");

    const tiles = latest ? qs.map((q) => {
      const cur = (latest.per_query || {})[q.id] || {};
      const old = prev ? ((prev.per_query || {})[q.id] || {}) : null;
      const r = cur.twt_rank;
      const badgeCls = r === 1 ? "badge-green" : [2, 3].includes(r) ? "badge-orange" : "badge-red";
      const rankTxt = r == null ? "Out" : "#" + r;
      const moved = old && old.twt_rank !== r ? ` (was ${old.twt_rank == null ? "Out" : "#" + old.twt_rank})` : "";
      return `
        <div class="drift-tile">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <span style="font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--ink-2)">${q.id}</span>
            <span class="ios-badge ${badgeCls}">${rankTxt}${esc(moved)}</span>
          </div>
          <div style="font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${esc(q.label)}">${esc(q.label)}</div>
          <div style="font-size:11.8px;color:var(--ink-3);margin-top:2px">#1: ${esc(cur.winner || "")}</div>
        </div>`;
    }).join("") : "";

    const modelRows = l4.models.map((m, i) => `
      <tr class="${i === state.selectedTraceIdx ? "is-selected" : ""}" data-trace="${i}" style="cursor:pointer;${i === state.selectedTraceIdx ? "background:var(--ios-blue-soft)" : ""}">
        <td style="padding-left:8px;border-radius:10px 0 0 10px">
          <div style="font-weight:600">${esc(m.name)} <span style="font-size:11px;font-weight:500;color:var(--ink-3)">(${esc(m.gpu || "L4 22GB")})</span></div>
          <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--ink-3)">${esc(m.hf)}</div>
        </td>
        <td><span class="ios-badge ${m.effort === "High" ? "badge-orange" : "badge-indigo"}">${esc(m.effort)}</span></td>
        <td class="num" style="color:var(--ink-2)">${m.cold_pct != null ? pct(m.cold_pct) : "3.3%"}</td>
        <td class="num" style="font-family:var(--font-mono)">${m.tokens}</td>
        <td class="num">${m.runs.toLocaleString()}</td>
        <td class="num"><strong>${pct(m.first[cat])}</strong></td>
        <td class="num" style="color:var(--ios-green-ink);font-weight:600">${pct(m.clean_gut_pct)}</td>
        <td class="num" style="color:var(--ios-red-ink);font-weight:600;padding-right:8px;border-radius:0 10px 10px 0">${pct(m.value_cut_pct)}</td>
      </tr>`).join("");

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow">Methodology, Buyer Profiles &amp; Weekly Auto-Tracker</div>
          <h1 class="ios-h1">How this audit was built, and how it updates every week.</h1>
          <p class="ios-lede">We combined 90 real searches across ChatGPT, Google Gemini, and Claude with 5,946 controlled evaluations across all 4 open-weights ecosystems (Meta Llama 4 Scout 109B, OpenAI gpt-oss-20b, Qwen 3 14B, and Google Gemma 3 12B) plus Gemini 4.</p>
        </div>
      </div>

      <!-- 1. 8 BUYER PROFILES (PLAIN BUSINESS LANGUAGE) -->
      <div class="ios-card stagger" style="--d:35ms;margin-bottom:18px">
        <div class="card-head">
          <div>
            <h2 class="card-title">1. How 8 Types of Indian Buyers React to TWT</h2>
            <p class="card-sub">Tested across 2,160 simulated shopping decisions (including Meta Llama 4 Scout 109B on A100-80GB). Natural shaker foaming (from avoiding soy lecithin) is the #1 minor hesitation mentioned.</p>
          </div>
        </div>
        <div class="persona-grid">${personaCards}</div>
      </div>

      <!-- 2. AUTOMATED WEEKLY MONDAY TRACKER -->
      <div class="ios-card stagger" style="--d:70ms;margin-bottom:18px">
        <div class="card-head">
          <div>
            <h2 class="card-title">2. Automated Weekly Ranking Tracker (Mondays 9:00 AM IST)</h2>
            <p class="card-sub">AI answers shift whenever brands change prices or a new Reddit post trends. Our automated GitHub workflow re-checks all 30 questions every Monday and logs any rank movement below.</p>
          </div>
          <span class="ios-badge badge-green"><span class="live-dot" style="margin-right:4px"></span> Auto-Updating</span>
        </div>
        ${renderStocksChart(snaps)}
        <div class="ios-table-wrap" style="margin-bottom:16px">
          <table class="ios-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Search Engine</th>
                <th class="num">Searches</th>
                <th class="num">TWT #1</th>
                <th class="num">Top 3</th>
                <th class="num">Whey #1</th>
                <th class="num">Bars #1</th>
              </tr>
            </thead>
            <tbody>${snapRows}</tbody>
          </table>
        </div>
        <div class="drift-matrix">${tiles}</div>
      </div>

      <!-- 3. TECHNICAL APPENDIX FOR DATA & ENGINEERING REVIEWERS -->
      <div class="silicon-banner stagger" style="--d:105ms">
        <div style="max-width:560px">
          <div class="silicon-kicker">Technical Appendix &middot; All 4 Open-Weights GPU Ecosystems</div>
          <h2 style="font-size:24px;font-weight:700;letter-spacing:-0.025em;line-height:1.2">4,773 NVIDIA L4 runs + 999 NVIDIA A100-80GB runs across Llama 4, OpenAI, Qwen 3 &amp; Gemma 3.</h2>
          <p style="font-size:13.8px;color:#a1a1a6;margin-top:6px">
            Every major open-weights lab (Meta Llama 4 Scout 109B, OpenAI gpt-oss-20b, Alibaba Qwen 3 14B, and Google Gemma 3 12B) was tested on Google Colab GPUs for cold memory vs. live search lift, reasoning depth, price/calorie cliffs, 3-turn buyer pushback, and paired before/after page edits.
          </p>
        </div>
        <div class="silicon-chips">
          <div class="silicon-chip">
            <span style="color:#64d2ff">Colab L4 (22 GB)</span>
            <strong>4,773 GPU Runs</strong>
            <span style="color:#a1a1a6">Qwen 3 &middot; Gemma 3 &middot; gpt-oss-20b</span>
          </div>
          <div class="silicon-chip">
            <span style="color:#30d158">Colab A100 (80 GB)</span>
            <strong>999 GPU Runs</strong>
            <span style="color:#a1a1a6">Llama 4 Scout 109B &middot; 92 A/B flips</span>
          </div>
        </div>
      </div>

      <div class="ios-card stagger" style="--d:130ms">
        <div class="card-head">
          <div>
            <h2 class="card-title">4-Ecosystem Open-Weights Model &amp; Reasoning Matrix (Tap row for sample output)</h2>
            <p class="card-sub">${esc(l4.note)}</p>
          </div>
          <button class="ios-btn-secondary" id="loadAbJsonBtn">Load Custom A/B JSON</button>
        </div>
        <div class="ios-table-wrap">
          <table class="ios-table">
            <thead>
              <tr>
                <th>Model &amp; GPU</th>
                <th>Thinking Depth</th>
                <th class="num">No Search</th>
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
        <div style="background:var(--ios-fill-soft);border-radius:14px;padding:13px 16px;margin-top:14px">
          <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--ios-blue);font-weight:600">
            Sample model output &middot; ${esc(sel.name)} (${sel.tokens} avg tokens)
          </div>
          <p style="font-size:14px;margin-top:4px;color:var(--ink-1)">“${esc(sel.sample_trace)}”</p>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // MOUNT, SPRING GLIDERS & DELEGATED EVENTS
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

  function syncGliders() {
    positionGlider("tabs", "navGlider");
    positionGlider("scope", "catGlider");
  }

  function show(view) {
    if (!VIEWS[view]) return;
    state.view = view;
    document.querySelectorAll("#tabs .seg-btn").forEach((b) => {
      const on = b.dataset.view === view;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-on", v.dataset.view === view));
    positionGlider("tabs", "navGlider");
  }

  function handleAbUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!Array.isArray(parsed.experiments)) throw new Error("Expected JSON with an 'experiments' array");
        state.abData = parsed;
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
    renderAll();
    requestAnimationFrame(syncGliders);

    document.getElementById("tabs").addEventListener("click", (e) => {
      const b = e.target.closest(".seg-btn");
      if (b) show(b.dataset.view);
    });

    document.getElementById("homeLink").addEventListener("click", (e) => {
      e.preventDefault();
      show("summary");
    });

    document.getElementById("scope").addEventListener("click", (e) => {
      const b = e.target.closest(".seg-btn[data-cat]");
      if (!b) return;
      state.cat = b.dataset.cat;
      document.querySelectorAll("#scope .seg-btn").forEach((x) => x.classList.toggle("is-on", x === b));
      positionGlider("scope", "catGlider");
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
      const heroScBtn = e.target.closest("[data-hero-scenario]");
      if (heroScBtn) {
        state.heroScenario = heroScBtn.dataset.heroScenario;
        state.heroFixOn = false;
        render("summary");
        return;
      }
      const heroAppBtn = e.target.closest("[data-hero-app]");
      if (heroAppBtn) {
        state.heroApp = heroAppBtn.dataset.heroApp;
        updateHeroPhoneInPlace();
        return;
      }
      if (e.target.closest("[data-hero-toggle-fix]")) {
        state.heroFixOn = !state.heroFixOn;
        updateHeroPhoneInPlace();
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
      if (e.target.id === "sandboxScenarioSelect") {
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

    window.addEventListener("resize", syncGliders);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncGliders);
  });
})();
