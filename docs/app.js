// The Whole Truth: AI Shopping Audit
// Apple iOS / Cupertino UI with Progressive Disclosure:
// Tabs 1-5 written in 100% self-explanatory business language for founders & brand teams;
// Tab 6 ("How We Tested") houses buyer personas, the automated Monday tracker, and full GPU specs.
// Zero em dashes or en dashes anywhere.

(function () {
  const D = window.TWT_DATA;
  const DRIFT = window.TWT_DRIFT || { snapshots: [] };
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
  // TAB 1: OVERVIEW (100% PLAIN EXECUTIVE LANGUAGE, ZERO TECH JARGON)
  // ==========================================================================
  function viewSummary() {
    const c = D.categories[state.cat];
    const qs = scoped();
    const ab = state.abData;

    const clean = tally(["B01", "B03", "B06", "B08"]);
    const care = tally(["W07", "W17", "W20"]);
    const value = tally(["W05", "W08", "W11", "W12", "W13", "W15"]);
    const cut = tally(["B02", "B04", "B07", "B10"]);
    const gut = tally(["W01", "W06"]);
    const lostBudgetAndCut = value.f + cut.f;
    const totalBudgetAndCut = value.n + cut.n;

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

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow"><span class="live-dot"></span> Indian Supplement Shopping Audit &middot; ${esc(scopeLabel())}</div>
          <h1 class="ios-h1">When Indian buyers ask AI what to buy, The Whole Truth comes #1 more than any other brand.</h1>
          <p class="ios-lede">
            We asked ChatGPT, Google Gemini, and Claude 30 real buyer questions with live web search turned on (90 searches total). TWT leads the market on clean ingredients, loses every strict budget and fat-loss calorie comparison, and misses a very easy win on lactose-free whey.
          </p>
        </div>
        <button class="ios-btn-primary" data-jump="fixes">See the 5 Fixes to Ship &rsaquo;</button>
      </div>

      <!-- 4 SELF-EXPLANATORY iOS HEALTH RING CARDS -->
      <div class="bento-4">
        <div class="ios-card ios-card-tight stagger" style="--d:25ms">
          <div class="kpi-top">
            <span class="kpi-label">Picked #1 by AI</span>
            ${renderRing(c.first.pct, "#34c759")}
          </div>
          <div class="kpi-value">${pct(c.first.pct)}<small>${c.first.n} of ${c.first.of}</small></div>
          <p class="kpi-foot">#1 most recommended brand in India, ahead of Nakpro (14%) and MuscleBlaze (11%).</p>
        </div>

        <div class="ios-card ios-card-tight stagger" style="--d:50ms">
          <div class="kpi-top">
            <span class="kpi-label">In the Top 3 Shortlist</span>
            ${renderRing(c.top3.pct, "#007aff")}
          </div>
          <div class="kpi-value">${pct(c.top3.pct)}<small>${c.top3.n} of ${c.top3.of}</small></div>
          <p class="kpi-foot">AI trusts TWT on 3 out of 4 searches, often ranking it #2 when a rival is cheaper.</p>
        </div>

        <div class="ios-card ios-card-tight stagger" style="--d:75ms">
          <div class="kpi-top">
            <span class="kpi-label">Budget &amp; Fat-Loss Wins</span>
            ${renderRing(4, "#ff3b30")}
          </div>
          <div class="kpi-value">${lostBudgetAndCut} of ${totalBudgetAndCut}</div>
          <p class="kpi-foot">Zero #1 wins when buyers ask for lowest cost per gram of protein or a low-calorie cutting bar.</p>
        </div>

        <div class="ios-card ios-card-tight stagger" style="--d:100ms;cursor:pointer" data-jump="fixes">
          <div class="kpi-top">
            <span class="kpi-label">With 5 Tested Fixes</span>
            ${renderRing(ab ? ab.overall_treatment_win_pct : 81.3, "#5856d6")}
          </div>
          <div class="kpi-value">${Math.round(ab ? ab.overall_control_win_pct : 51)}% &rarr; ${Math.round(ab ? ab.overall_treatment_win_pct : 81)}%</div>
          <p class="kpi-foot">We tested 5 label and pack changes before launch; ${ab ? ab.overall_flips_to_twt : 78} lost answers flipped to TWT.</p>
        </div>
      </div>

      <!-- 3 PLAIN-ENGLISH HEADLINE TAKEAWAYS RIGHT UP TOP -->
      <div class="bento-3 stagger" style="--d:120ms">
        <div class="ios-card ios-card-tight">
          <span class="ios-badge badge-green" style="margin-bottom:10px">1. What TWT Owns Today</span>
          <h3 style="font-size:16px;font-weight:700;margin-bottom:6px">Unbeatable on clean ingredients</h3>
          <p style="font-size:13.8px;color:var(--ink-2)">AI picked TWT #1 on <strong>${clean.f} of ${clean.n}</strong> zero-maltitol &amp; palm-oil-free bar searches, and <strong>${care.f} of ${care.n}</strong> clean cocoa, PCOS, and 50+ parent whey searches.</p>
        </div>
        <div class="ios-card ios-card-tight">
          <span class="ios-badge badge-orange" style="margin-bottom:10px">2. Why Rivals Beat You</span>
          <h3 style="font-size:16px;font-weight:700;margin-bottom:6px">AI calculates ₹/gram &amp; bar calories</h3>
          <p style="font-size:13.8px;color:var(--ink-2)">Quick AI answers love TWT (~91%), but when AI stops to do the math, ₹4.29+/g whey loses to ₹2.46/g Nakpro, and 342 kcal 20g bars lose to 236-243 kcal Phab &amp; MuscleBlaze.</p>
        </div>
        <div class="ios-card ios-card-tight" style="cursor:pointer" data-jump="fixes">
          <span class="ios-badge badge-blue" style="margin-bottom:10px">3. Fastest 2-Week Quick Win</span>
          <h3 style="font-size:16px;font-weight:700;margin-bottom:6px">Print "Lactose-Free" on Pure Isolate</h3>
          <p style="font-size:13.8px;color:var(--ink-2)">On sensitive-stomach and lactose searches, TWT made the Top 3 <strong>${gut.t} of ${gut.n}</strong> times but won #1 <strong>zero times</strong> solely because Isopure prints "Lactose-Free" on the front label.</p>
        </div>
      </div>

      <!-- AI APPS vs BRAND LEADERBOARD -->
      <div class="bento-2">
        <div class="ios-card stagger" style="--d:145ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">How Each AI App Ranks TWT</h2>
              <p class="card-sub">Every app was asked the exact same ${qs.length} shopping questions with live web search on</p>
            </div>
          </div>
          <div class="inset-list">${appRows}</div>
        </div>

        <div class="ios-card stagger" style="--d:165ms">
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

      <!-- QUESTION SCORECARD -->
      <div class="ios-card stagger" style="--d:190ms;margin-bottom:0">
        <div class="card-head">
          <div>
            <h2 class="card-title">Questions TWT Wins vs. Questions Rivals Win</h2>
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
  // TAB 2: BUYER QUESTIONS (WORD-FOR-WORD ANSWERS SHOPPERS SEE)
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
            <span class="ios-badge badge-green" style="font-size:13px;padding:5px 12px">
              Win rate: ${Math.round(ex.control_win_pct)}% &rarr; ${Math.round(ex.treatment_win_pct)}% (+${lift} pts &middot; ${ex.flips_to_twt} answers flipped to TWT)
            </span>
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
            Instead of guessing what might help, we took the 21 shopping questions TWT currently loses or splits, updated TWT's product page one change at a time, and tested it head-to-head against real competitor pages across 504 AI simulations. Win rate on those 21 questions jumped from <strong>51% to 81%</strong> (78 lost answers flipped to TWT).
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
          <div style="font-size:12px;color:var(--ink-3);margin-top:2px">Budget: ${esc(p.budget)} &middot; Main rival: <strong>${esc(p.top_rival)}</strong></div>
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
          <div style="font-weight:600">${esc(m.name)}</div>
          <div style="font-family:var(--font-mono);font-size:11.5px;color:var(--ink-3)">${esc(m.hf)}</div>
        </td>
        <td><span class="ios-badge ${m.effort === "High" ? "badge-orange" : "badge-indigo"}">${esc(m.effort)}</span></td>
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
          <p class="ios-lede">We combined 90 real searches across ChatGPT, Google Gemini, and Claude with 4,944 controlled GPU simulations so every recommendation in this report is backed by measured evidence rather than guesswork.</p>
        </div>
      </div>

      <!-- 1. 8 BUYER PROFILES (PLAIN BUSINESS LANGUAGE) -->
      <div class="ios-card stagger" style="--d:35ms;margin-bottom:18px">
        <div class="card-head">
          <div>
            <h2 class="card-title">1. How 8 Types of Indian Buyers React to TWT</h2>
            <p class="card-sub">Tested across 1,920 simulated shopping decisions. Even when TWT wins, natural shaker foaming (from avoiding soy lecithin) is the #1 minor hesitation mentioned.</p>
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
          <div class="silicon-kicker">Technical Appendix (Data &amp; GPU Simulation Specs)</div>
          <h2 style="font-size:24px;font-weight:700;letter-spacing:-0.025em;line-height:1.2">4,440 NVIDIA L4 diagnostic runs + 504 NVIDIA A100-80GB A/B runs.</h2>
          <p style="font-size:13.8px;color:#a1a1a6;margin-top:6px">
            Consumer AI apps are black boxes, so we ran open-weights models on Google Colab GPUs to hold web sources fixed while testing cold memory (3.3% without web sources vs. 67.5% with web sources), reasoning depth (90.6% fast reply vs. 42.3% deep math), and paired before/after page edits.
          </p>
        </div>
        <div class="silicon-chips">
          <div class="silicon-chip">
            <span style="color:#64d2ff">Diagnostic GPU</span>
            <strong>NVIDIA L4 (22 GB)</strong>
            <span style="color:#a1a1a6">4,440 prompts &middot; 3,120 valid</span>
          </div>
          <div class="silicon-chip">
            <span style="color:#30d158">Before/After GPU</span>
            <strong>A100-SXM4 (80 GB)</strong>
            <span style="color:#a1a1a6">504 paired prompts &middot; 78 flips</span>
          </div>
        </div>
      </div>

      <div class="ios-card stagger" style="--d:130ms">
        <div class="card-head">
          <div>
            <h2 class="card-title">Open-Weights Model &amp; Reasoning Matrix (Tap row for sample output)</h2>
            <p class="card-sub">${esc(l4.note)}</p>
          </div>
          <button class="ios-btn-secondary" id="loadAbJsonBtn">Load Custom A/B JSON</button>
        </div>
        <div class="ios-table-wrap">
          <table class="ios-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Thinking Depth</th>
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
      if (e.target.id === "sandboxTreatmentBox") {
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
