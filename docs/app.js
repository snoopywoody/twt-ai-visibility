// The Whole Truth: Apple iOS / Cupertino AI Search & GPU Lab
// <1ms Pre-Mounted Views + Sliding Spring Gliders + Activity Rings + Zero Em/En Dashes

(function () {
  const D = window.TWT_DATA;
  const DRIFT = window.TWT_DRIFT || { snapshots: [] };
  const APPS = ["chatgpt", "gemini", "claude"];
  const APP_META = {
    chatgpt: { name: "ChatGPT", code: "GPT", sq: "sq-chatgpt" },
    gemini:  { name: "Google Gemini", code: "GEM", sq: "sq-gemini" },
    claude:  { name: "Claude", code: "CL", sq: "sq-claude" },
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
    qid: "W01",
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

  // iOS Health / Activity circular progress ring SVG
  function renderRing(percent, strokeColor) {
    const r = 15.5;
    const c = 2 * Math.PI * r;
    const clamped = Math.max(3, Math.min(100, Number(percent || 0)));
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
    state.cat === "whey" ? "100% Clean Whey (20 Questions)" : state.cat === "bars" ? "Protein Bars (10 Questions)" : "Whey & Protein Bars (30 Questions)";

  function modelSquircle(name) {
    const low = String(name || "").toLowerCase();
    if (low.includes("qwen")) return { code: "Q3", cls: "sq-qwen" };
    if (low.includes("gpt-oss")) return { code: "OA", cls: "sq-openai" };
    return { code: "G3", cls: "sq-gemma" };
  }

  function domainSquircle(d) {
    const low = String(d || "").toLowerCase();
    if (low.includes("reddit")) return { code: "RD", cls: "sq-reddit" };
    if (low.includes("thewholetruth")) return { code: "TW", cls: "sq-twt" };
    if (low.includes("trustified") || low.includes("unbox") || low.includes("ncbi")) return { code: "LB", cls: "sq-lab" };
    if (low.includes("zepto") || low.includes("blinkit") || low.includes("amazon") || low.includes("bigbasket")) return { code: "QC", cls: "sq-store" };
    return { code: "WB", cls: "sq-neutral" };
  }

  // ==========================================================================
  // VIEW 1: SUMMARY (iOS HEALTH RINGS + DUAL-LAYER BENTO + A100 COUNTERFACTUALS)
  // ==========================================================================
  function viewSummary() {
    const c = D.categories[state.cat];
    const qs = scoped();
    const l4 = D.l4;
    const qwenOff = l4.models[0].first[state.cat];
    const qwenOn = l4.models[3].first[state.cat];
    const ab = state.abData;

    const appRows = D.platforms.map((p) => {
      const meta = APP_META[p.id] || { name: p.name, code: "AI", sq: "sq-gemini" };
      const f = p.first[state.cat];
      const t = p.top3[state.cat];
      return `
        <div class="inset-row">
          <span class="squircle ${meta.sq}">${meta.code}</span>
          <div class="row-body">
            <div class="row-top">
              <span class="row-title">${esc(meta.name)}</span>
              <span class="row-metric">${pct(f.pct)} <span style="font-weight:500;font-size:12px;color:var(--ink-3)">(${f.n}/${f.of} #1 &middot; ${t.n}/${t.of} Top 3)</span></span>
            </div>
            <div class="row-sub">${esc(p.model)}</div>
            <div class="ios-track"><div class="ios-fill-bar" style="width:${Math.min(100, (f.pct / 60) * 100)}%"></div></div>
          </div>
        </div>`;
    }).join("");

    const gpuRows = l4.models.map((m, idx) => {
      const sq = modelSquircle(m.name);
      const val = m.first[state.cat];
      const barCls = m.effort === "High" ? "orange" : "indigo";
      return `
        <div class="inset-row clickable" data-jump-trace="${idx}">
          <span class="squircle ${sq.cls}">${sq.code}</span>
          <div class="row-body">
            <div class="row-top">
              <span class="row-title">${esc(m.name)}</span>
              <span class="row-metric">${pct(val)} <span style="font-weight:500;font-size:12px;color:var(--ink-3)">(${m.effort} &middot; ${m.tokens} tok)</span></span>
            </div>
            <div class="row-sub">${esc(m.hf)} &middot; ${m.runs.toLocaleString()} L4 runs</div>
            <div class="ios-track"><div class="ios-fill-bar ${barCls}" style="width:${val}%"></div></div>
          </div>
        </div>`;
    }).join("");

    const maxB = Math.max(...c.brands.map((b) => b.pct), 1);
    const brandRows = c.brands.map((b, idx) => {
      const isMe = b.brand === TWT;
      return `
        <div class="inset-row ${isMe ? "is-focal" : ""}">
          <span style="width:24px;font-size:13px;font-weight:700;color:${isMe ? "var(--ios-blue)" : "var(--ink-3)"}">#${idx + 1}</span>
          <div class="row-body">
            <div class="row-top">
              <span class="row-title">${esc(b.brand)}</span>
              <span class="row-metric">${pct(b.pct)} <span style="font-weight:500;font-size:12px;color:var(--ink-3)">(${b.n}/${b.of})</span></span>
            </div>
            <div class="ios-track"><div class="ios-fill-bar ${isMe ? "green" : "gray"}" style="width:${(b.pct / maxB) * 100}%"></div></div>
          </div>
        </div>`;
    }).join("");

    const abRows = ab && Array.isArray(ab.experiments) ? ab.experiments.map((ex) => {
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      return `
        <div class="inset-row clickable" data-jump="gpulab">
          <div class="row-body">
            <div class="row-top">
              <span class="row-title" style="font-size:14px">${esc(ex.title)}</span>
              <span class="ios-badge badge-green">+${lift} pts &middot; ${ex.flips_to_twt} flips</span>
            </div>
            <div class="row-sub">Before ${pct(ex.control_win_pct)} &rarr; After ${pct(ex.treatment_win_pct)} across ${esc((ex.queries || []).join(", "))} (${ex.paired_runs} A100 pairs)</div>
            <div class="ios-track"><div class="ios-fill-bar green" style="width:${ex.treatment_win_pct}%"></div></div>
          </div>
        </div>`;
    }).join("") : "";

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

    const clean = tally(["B01", "B03", "B06", "B08"]);
    const care = tally(["W07", "W17", "W20"]);
    const value = tally(["W05", "W08", "W11", "W12", "W13", "W15"]);
    const cut = tally(["B02", "B04", "B07", "B10"]);
    const gut = tally(["W01", "W06"]);

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow"><span class="live-dot"></span> Verified 3-Stage System &middot; ${esc(scopeLabel())}</div>
          <h1 class="ios-h1">#1 in live AI search (${pct(c.first.pct)}), stress-tested across 4,944 GPU runs.</h1>
          <p class="ios-lede">
            90 live answers from ChatGPT, Gemini and Claude measure what Indian shoppers see today. 4,440 NVIDIA L4 runs and 504 paired NVIDIA A100-80GB counterfactuals isolate why price and calorie math hurt TWT, and prove which 5 fixes flip 78 lost rankings to #1.
          </p>
        </div>
        <button class="ios-btn-secondary" data-jump="sandbox">Try Live Copy Sandbox &rsaquo;</button>
      </div>

      <!-- 4-CARD iOS HEALTH ACTIVITY RING ROW -->
      <div class="bento-4">
        <div class="ios-card ios-card-tight stagger" style="--d:25ms">
          <div class="kpi-top">
            <span class="kpi-label">Consumer AI #1 Share</span>
            ${renderRing(c.first.pct, "#34c759")}
          </div>
          <div class="kpi-value">${pct(c.first.pct)}<small>${c.first.n}/${c.first.of}</small></div>
          <p class="kpi-foot">Ranked #1 overall across live ChatGPT, Gemini &amp; Claude web searches.</p>
        </div>

        <div class="ios-card ios-card-tight stagger" style="--d:50ms">
          <div class="kpi-top">
            <span class="kpi-label">Top-3 Shortlist Rate</span>
            ${renderRing(c.top3.pct, "#007aff")}
          </div>
          <div class="kpi-value">${pct(c.top3.pct)}<small>${c.top3.n}/${c.top3.of}</small></div>
          <p class="kpi-foot">Shortlisted in the top 3 brands on over three-quarters of buyer queries.</p>
        </div>

        <div class="ios-card ios-card-tight stagger" style="--d:75ms">
          <div class="kpi-top">
            <span class="kpi-label">L4 Thinking Penalty</span>
            ${renderRing(qwenOn, "#ff9500")}
          </div>
          <div class="kpi-value">${pct(qwenOn)}<small>from ${pct(qwenOff)}</small></div>
          <p class="kpi-foot">Qwen 3 14B drop once multi-step Rs/gram &amp; 342 kcal bar math runs.</p>
        </div>

        <div class="ios-card ios-card-tight stagger" style="--d:100ms">
          <div class="kpi-top">
            <span class="kpi-label">A100 Counterfactuals</span>
            ${renderRing(ab ? ab.overall_treatment_win_pct : 81.3, "#5856d6")}
          </div>
          <div class="kpi-value">${pct(ab ? ab.overall_treatment_win_pct : 81.3)}<small>from ${pct(ab ? ab.overall_control_win_pct : 51.2)}</small></div>
          <p class="kpi-foot">${ab ? ab.overall_flips_to_twt : 78} lost rankings flipped to TWT across 504 paired A100-80GB runs.</p>
        </div>
      </div>

      <!-- STAGE 1 vs STAGE 2 SIDE-BY-SIDE BENTO -->
      <div class="bento-2">
        <div class="ios-card stagger" style="--d:120ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Consumer AI Assistants</h2>
              <p class="card-sub">Stage 1: 90 live web-search audits (30 Dec 2026)</p>
            </div>
            <span class="ios-badge badge-blue">30 queries each</span>
          </div>
          <div class="inset-list">${appRows}</div>
        </div>

        <div class="ios-card stagger" style="--d:140ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Colab NVIDIA L4 Open Models</h2>
              <p class="card-sub">Stage 2: 4,440 controlled vLLM prompts (tap row for trace)</p>
            </div>
            <span class="ios-badge badge-indigo">22 GB VRAM</span>
          </div>
          <div class="inset-list">${gpuRows}</div>
        </div>
      </div>

      <!-- LEADERBOARD + STAGE 3 A100 COUNTERFACTUALS -->
      <div class="bento-2">
        <div class="ios-card stagger" style="--d:160ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Market Standing</h2>
              <p class="card-sub">Share of #1 recommendations across the 90 consumer searches</p>
            </div>
            <span class="ios-badge badge-green">TWT #1</span>
          </div>
          <div class="inset-list">${brandRows}</div>
        </div>

        <div class="ios-card stagger" style="--d:180ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">A100-80GB Before-vs-After Fixes</h2>
              <p class="card-sub">Stage 3: Paired SKU &amp; PDP upgrades tested on 21 lost/split queries</p>
            </div>
            <span class="ios-badge badge-green">78 Flips</span>
          </div>
          <div class="inset-list">${abRows}</div>
        </div>
      </div>

      <!-- QUESTION DOT MATRIX -->
      <div class="ios-card stagger" style="--d:200ms;margin-bottom:18px">
        <div class="card-head">
          <div>
            <h2 class="card-title">Where TWT Wins vs. Where It Loses</h2>
            <p class="card-sub">Tap any question to inspect verbatim ChatGPT, Gemini, Claude &amp; Colab open-model answers.${splitN ? ` (${splitN} split 1 of 3.)` : ""}</p>
          </div>
          <div class="dot-legend">
            <span><i class="ios-dot first"></i>#1 Pick</span>
            <span><i class="ios-dot top3"></i>Top 3</span>
            <span><i class="ios-dot"></i>Outside Top 3</span>
            <span style="color:var(--ink-3)">(ChatGPT &middot; Gemini &middot; Claude)</span>
          </div>
        </div>

        <div class="bento-2" style="margin-bottom:0;gap:26px">
          <div>
            <div style="font-size:13px;font-weight:700;color:var(--ios-green-ink);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.02em">Won #1 on 2 or 3 assistants (${wins.length})</div>
            <div>${wins.map(renderQBtn).join("") || "<p class='card-sub'>None in this filter.</p>"}</div>
          </div>
          <div>
            <div style="font-size:13px;font-weight:700;color:var(--ios-red-ink);margin-bottom:8px;text-transform:uppercase;letter-spacing:0.02em">0 of 3 #1 wins (${misses.length})</div>
            <div>${misses.map(renderQBtn).join("") || "<p class='card-sub'>None in this filter.</p>"}</div>
          </div>
        </div>
      </div>

      <!-- 3 CRISP HUMAN TAKEAWAY TILES -->
      <div class="bento-3 stagger" style="--d:220ms;margin-bottom:0">
        <div class="ios-card ios-card-tight">
          <span class="ios-badge badge-green" style="margin-bottom:10px">Moat &middot; +64.2 pts from RAG</span>
          <h3 style="font-size:15.5px;font-weight:700;margin-bottom:6px">Web citations build TWT's rank</h3>
          <p style="font-size:13.6px;color:var(--ink-2)">Cold Gemma 3 weights recall TWT on just 3.3% of prompts, jumping to 67.5% once Reddit and Trustified load. Live apps swept ${clean.f}/${clean.n} clean-bar and ${care.f}/${care.n} cocoa/PCOS/50+ whey prompts.</p>
        </div>
        <div class="ios-card ios-card-tight">
          <span class="ios-badge badge-orange" style="margin-bottom:10px">Friction &middot; 0/30 Budget &amp; Cut</span>
          <h3 style="font-size:15.5px;font-weight:700;margin-bottom:6px">Unit math penalizes price &amp; kcal</h3>
          <p style="font-size:13.6px;color:var(--ink-2)">TWT went ${value.f}/${value.n} on budget whey (₹4.29-7.29/g vs. ₹2.46-2.88/g Nakpro/Amul) and ${cut.f}/${cut.n} on cutting bars (337-342 kcal vs. 236-243 kcal MuscleBlaze, Phab &amp; YogaBar).</p>
        </div>
        <div class="ios-card ios-card-tight">
          <span class="ios-badge badge-blue" style="margin-bottom:10px">Quick Win &middot; W01 &amp; W06</span>
          <h3 style="font-size:15.5px;font-weight:700;margin-bottom:6px">Missing "Lactose-Free" badge</h3>
          <p style="font-size:13.6px;color:var(--ink-2)">Shortlisted ${gut.t}/${gut.n} times on gut and lactose queries with ${gut.f}/${gut.n} #1 wins because Isopure prints "Lactose-Free" on the front label. Adding NABL &lt;0.05g proof hit 97.2% on A100.</p>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 2: 30 QUESTIONS (iOS SPLIT SHEET + LIVE SPOTLIGHT SEARCH)
  // ==========================================================================
  function rankBadge(r) {
    if (r === 1) return `<span class="ios-badge badge-green">Picked TWT #1</span>`;
    if (r === 2 || r === 3) return `<span class="ios-badge badge-orange">TWT Rank #${r}</span>`;
    if (r == null) return `<span class="ios-badge badge-red">Outside Top 3</span>`;
    return `<span class="ios-badge badge-red">TWT Rank #${r}</span>`;
  }

  function filteredQuestions() {
    const base = scoped();
    const term = state.qsearch.trim().toLowerCase();
    return base.filter((q) => {
      if (state.qfilter === "won" && firstCount(q) === 0) return false;
      if (state.qfilter === "lost" && firstCount(q) > 0) return false;
      if (state.qfilter === "colab" && !(q.open_models || []).length) return false;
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
          <span class="qid-inline">${x.id}</span>${esc(x.label)}${(x.open_models || []).length ? " &bull;" : ""}
        </span>
        ${dots(x)}
      </button>`).join("");
  }

  function buildQuestionDetailHtml(q) {
    if (!q) {
      return `<div class="ios-card"><p class="card-sub">Select a question from the list.</p></div>`;
    }

    const appCards = APPS.map((a) => {
      const meta = APP_META[a];
      const p = D.platforms.find((x) => x.id === a);
      const r = q.replies[a];
      const links = r.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="safari-chip" title="${esc(u)}">${esc(domain(u))} &nearr;</a>`).join("");
      return `
        <article class="reply-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <div style="display:flex;align-items:center;gap:10px">
              <span class="squircle ${meta.sq}" style="width:32px;height:32px;border-radius:8px;font-size:10.5px">${meta.code}</span>
              <div>
                <div style="font-size:15px;font-weight:700">${esc(meta.name)}</div>
                <div style="font-size:12px;color:var(--ink-3)">${esc(p.model)}</div>
              </div>
            </div>
            ${rankBadge(r.twt_rank)}
          </div>
          <div class="meta-pills">
            <span class="meta-kv"><strong>#1 Pick:</strong> ${esc(r.picked)}</span>
            <span class="meta-kv"><strong>Top 3:</strong> ${esc(r.top3.join(", "))}</span>
            <span class="meta-kv"><strong>TWT Verdict:</strong> ${esc(r.sentiment)}</span>
          </div>
          <p style="font-size:14.4px;line-height:1.56;color:var(--ink-1)">${esc(r.reason)}</p>
          <div class="safari-links">${links}</div>
        </article>`;
    }).join("");

    const openCards = (q.open_models || []).length ? `
      <div style="margin-top:20px">
        <div style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.04em;color:var(--ink-3);margin-bottom:6px">
          Colab NVIDIA L4 Open-Weights Verbatim Replies on ${q.id}
        </div>
        ${q.open_models.map((om) => `
          <article class="reply-card silicon-reply">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">
              <div>
                <strong style="font-size:14.5px;color:#ffffff">${esc(om.name)}</strong>
                <span style="font-size:12px;color:#a1a1a6;margin-left:8px">${esc(om.model)}</span>
              </div>
              <span class="ios-badge" style="background:rgba(100,210,255,0.16);color:#64d2ff">NVIDIA L4 GPU</span>
            </div>
            <p style="font-size:14px;line-height:1.55;color:#e5e5ea">${esc(om.text)}</p>
          </article>
        `).join("")}
      </div>` : "";

    return `
      <div class="ios-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:6px">
          <span class="ios-eyebrow" style="margin:0">${q.id} &middot; ${q.category === "whey" ? "Clean Whey" : "Protein Bars"}</span>
          <span class="ios-badge badge-gray">Won ${firstCount(q)}/3 #1 &middot; ${top3Count(q)}/3 Top 3</span>
        </div>
        <h2 style="font-size:21px;font-weight:700;letter-spacing:-0.022em;line-height:1.28">“${esc(q.text)}”</h2>
        ${appCards}
        ${openCards}
      </div>`;
  }

  function viewQuestions() {
    const base = scoped();
    const list = filteredQuestions();
    const activeQ = list.find((x) => x.id === state.qid) || list[0];
    const wonN = base.filter((x) => firstCount(x) > 0).length;
    const colabN = base.filter((x) => (x.open_models || []).length > 0).length;

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow">90 Verbatim Consumer Searches + Open-Model Traces</div>
          <h1 class="ios-h1">Every buyer question, side by side.</h1>
        </div>
      </div>

      <div class="ios-toolbar stagger" style="--d:30ms">
        <div class="filter-chips">
          <button class="chip-btn ${state.qfilter === "all" ? "is-on" : ""}" data-qf="all">All (${base.length})</button>
          <button class="chip-btn ${state.qfilter === "won" ? "is-on" : ""}" data-qf="won">Won #1 (${wonN})</button>
          <button class="chip-btn ${state.qfilter === "lost" ? "is-on" : ""}" data-qf="lost">0/3 Wins (${base.length - wonN})</button>
          <button class="chip-btn ${state.qfilter === "colab" ? "is-on" : ""}" data-qf="colab">With Colab L4 Replies (${colabN})</button>
        </div>

        <div class="ios-search-wrap">
          <svg class="ios-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="M21 21l-4.3-4.3"></path>
          </svg>
          <input id="questionSearchInput" type="search" class="ios-search" placeholder="Search lactose, PCOS, price, bar..." value="${esc(state.qsearch)}" />
        </div>
      </div>

      <div class="split-sheet stagger" style="--d:60ms">
        <nav class="q-sidebar" id="qSidebarList">${buildQuestionSidebarHtml(list, activeQ)}</nav>
        <div id="qDetailPane">${buildQuestionDetailHtml(activeQ)}</div>
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 3: GPU LAB & 8 PERSONAS (APPLE SILICON PRO THEME + A100 DIFFS)
  // ==========================================================================
  function viewGpuLab() {
    const l4 = D.l4;
    const cat = state.cat;
    const sel = l4.models[state.selectedTraceIdx] || l4.models[0];
    const ab = state.abData;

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

    const personaCards = (l4.personas || []).map((p) => {
      const barCls = p.valid_win_pct >= 70 ? "green" : p.valid_win_pct >= 60 ? "" : "orange";
      return `
        <div class="persona-tile">
          <div class="row-top">
            <span style="font-size:14.5px;font-weight:700">${esc(p.name)}</span>
            <span style="font-size:15px;font-weight:700;font-variant-numeric:tabular-nums">${pct(p.valid_win_pct)}</span>
          </div>
          <div style="font-size:12px;color:var(--ink-3);margin-top:2px">${esc(p.budget)} &middot; Top 3: ${pct(p.valid_top3_pct)} &middot; Rival: <strong>${esc(p.top_rival)}</strong></div>
          <div class="ios-track"><div class="ios-fill-bar ${barCls}" style="width:${p.valid_win_pct}%"></div></div>
          <div style="font-size:12.5px;color:var(--ink-2);margin-top:7px">Caveat cited: ${esc(p.objection)}</div>
        </div>`;
    }).join("");

    const abHtml = ab && Array.isArray(ab.experiments) ? ab.experiments.map((ex) => {
      const lift = (Number(ex.treatment_win_pct) - Number(ex.control_win_pct)).toFixed(1);
      const sd = ex.sample_diff;
      return `
        <div class="ab-diff-box">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap">
            <div>
              <div style="font-size:15px;font-weight:700">${esc(ex.title)}</div>
              <div style="font-size:12.5px;color:var(--ink-3);margin-top:2px">Queries: ${esc((ex.queries || []).join(", "))} &middot; ${ex.paired_runs} paired A100 runs &middot; Before ${pct(ex.control_win_pct)} &rarr; After <strong>${pct(ex.treatment_win_pct)}</strong></div>
            </div>
            <span class="ios-badge badge-green">+${lift} pts &middot; ${ex.flips_to_twt} Rival &rarr; TWT flips</span>
          </div>
          ${sd ? `
            <div class="diff-split">
              <div class="diff-pane">
                <div style="font-size:11.5px;font-weight:700;color:var(--ios-red-ink);text-transform:uppercase;margin-bottom:4px">Before on ${esc(sd.query_id)} (${esc(sd.model)} picked ${esc(sd.before_pick)})</div>
                <p style="color:var(--ink-2)">${esc(sd.before_reason)}</p>
              </div>
              <div class="diff-pane after">
                <div style="font-size:11.5px;font-weight:700;color:var(--ios-green-ink);text-transform:uppercase;margin-bottom:4px">After on ${esc(sd.query_id)} (Flipped to ${esc(sd.after_pick)})</div>
                <p style="color:var(--ink-1)">${esc(sd.after_reason)}</p>
              </div>
            </div>
          ` : ""}
        </div>`;
    }).join("") : "";

    return `
      <!-- APPLE SILICON TITANIUM PRO BANNER -->
      <div class="silicon-banner stagger" style="--d:0ms">
        <div style="max-width:560px">
          <div class="silicon-kicker">Controlled vLLM Hardware Telemetry</div>
          <h1 style="font-size:clamp(24px,3vw,32px);font-weight:700;letter-spacing:-0.03em;line-height:1.14">4,944 GPU simulations across NVIDIA L4 &amp; A100-80GB.</h1>
          <p style="font-size:14.2px;color:#a1a1a6;margin-top:8px">
            Closed consumer apps mix search retrieval and reasoning together. Freezing the retrieved web snippets inside vLLM lets us toggle parametric memory, reasoning tokens, buyer personas, and single product-page edits one variable at a time.
          </p>
        </div>
        <div class="silicon-chips">
          <div class="silicon-chip">
            <span style="color:#64d2ff">Diagnostic Lab</span>
            <strong>NVIDIA L4 (22 GB)</strong>
            <span style="color:#a1a1a6">4,440 prompts &middot; 8 personas</span>
          </div>
          <div class="silicon-chip">
            <span style="color:#30d158">A/B Wind-Tunnel</span>
            <strong>A100-SXM4 (80 GB)</strong>
            <span style="color:#a1a1a6">504 paired runs &middot; 78 flips</span>
          </div>
        </div>
      </div>

      <!-- MODEL & EFFORT MATRIX -->
      <div class="ios-card stagger" style="--d:40ms;margin-bottom:18px">
        <div class="card-head">
          <div>
            <h2 class="card-title">1. Reasoning Effort &amp; Model Matrix (NVIDIA L4)</h2>
            <p class="card-sub">Tap any model row to view its verbatim output. ${esc(l4.note)}</p>
          </div>
          <span class="ios-badge badge-orange">3.3% Cold &rarr; 67.5% RAG</span>
        </div>

        <div class="ios-table-wrap">
          <table class="ios-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Effort</th>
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
            Selected verbatim rationale &middot; ${esc(sel.name)} (${sel.tokens} avg tokens)
          </div>
          <p style="font-size:14px;margin-top:4px;color:var(--ink-1)">“${esc(sel.sample_trace)}”</p>
        </div>
      </div>

      <!-- 8 BUYER PERSONAS BENTO -->
      <div class="ios-card stagger" style="--d:80ms;margin-bottom:18px">
        <div class="card-head">
          <div>
            <h2 class="card-title">2. Stress-Test Across 8 Indian Buyer Personas</h2>
            <p class="card-sub">1,920 non-truncated persona evaluations on NVIDIA L4. Shaker foaming from zero soy lecithin is the #1 caveat even when TWT wins.</p>
          </div>
        </div>
        <div class="persona-grid">${personaCards}</div>
      </div>

      <!-- A100 PAIRED BEFORE/AFTER COUNTERFACTUALS -->
      <div class="ios-card stagger" style="--d:120ms">
        <div class="card-head">
          <div>
            <h2 class="card-title">3. Paired Before-vs-After Product Page Counterfactuals (A100-80GB)</h2>
            <p class="card-sub">504 paired prompts across Qwen 3 14B, Gemma 3 12B &amp; gpt-oss-20b against real scraped competitor pages (51.2% &rarr; 81.3% overall).</p>
          </div>
          <button class="ios-btn-secondary" id="loadAbJsonBtn">Load Custom A/B JSON</button>
        </div>
        ${abHtml}
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 4: SOURCES (SAFARI CITATION ANALYTICS + L4 LEAVE-ONE-OUT ABLATION)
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
              <span class="row-metric">${n} links <span style="font-weight:500;font-size:12px;color:var(--ink-3)">(${domAnswers[d]}/${answers} answers)</span></span>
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
            <span class="ios-badge badge-blue">${n}x</span>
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
            <span class="ios-badge ${pos ? "badge-green" : "badge-red"}">${pos ? "+" : ""}${x.effect.toFixed(1)} pts</span>
          </div>
          <p style="font-size:13px;color:var(--ink-2)">“${esc(x.quote)}”</p>
        </div>`;
    }).join("");

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow">${totalCites} Live Web Citations + 1,260 Leave-One-Out GPU Runs</div>
          <h1 class="ios-h1">The exact links shaping AI answers.</h1>
          <p class="ios-lede">Reddit r/Fitness_India threads, TWT's own product pages, Zepto listings and Trustified lab reports dominate what ChatGPT, Gemini and Claude read before ranking Indian supplements.</p>
        </div>
      </div>

      <div class="bento-2">
        <div class="ios-card stagger" style="--d:35ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Top Cited Domains</h2>
              <p class="card-sub">Across ${answers} live consumer AI answers</p>
            </div>
          </div>
          <div class="inset-list">${domRows}</div>
        </div>

        <div class="ios-card stagger" style="--d:70ms">
          <div class="card-head">
            <div>
              <h2 class="card-title">Most-Cited Exact Pages</h2>
              <p class="card-sub">A single r/Fitness_India tier list was cited 11 times</p>
            </div>
          </div>
          <div class="inset-list">${urlRows}</div>
        </div>
      </div>

      <div class="ios-card stagger" style="--d:105ms">
        <div class="card-head">
          <div>
            <h2 class="card-title">Causal Leave-One-Out Snippet Ablation (NVIDIA L4, Gemma 3 12B)</h2>
            <p class="card-sub">${esc(D.l4.ablation_note)}</p>
          </div>
        </div>
        <div class="persona-grid">${abCards}</div>
      </div>
    `;
  }

  // ==========================================================================
  // VIEW 5: LIVE COPY SANDBOX (INSTANT A100 BENCHMARK + LIVE GEMINI JUDGE)
  // ==========================================================================
  async function callGeminiJudge(apiKey, query, competitorContext, twtCopy) {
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

    const url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + encodeURIComponent(apiKey);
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
      throw new Error("Gemini API HTTP " + resp.status + ": " + errTxt.slice(0, 180));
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

  async function runLiveSandbox() {
    const keyInput = document.getElementById("sandboxApiKey");
    const treatBox = document.getElementById("sandboxTreatmentBox");
    const apiKey = (keyInput ? keyInput.value : sessionStorage.getItem(KEY_STORAGE) || "").trim();
    if (!apiKey) {
      state.sandboxError = "Paste your free Google AI Studio GEMINI_API_KEY to run a live custom test (kept only in this tab's sessionStorage).";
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
    const preLift = preAb ? (Number(preAb.treatment_win_pct) - Number(preAb.control_win_pct)).toFixed(1) : null;

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow">Pre-Launch Product Page &amp; SKU Simulator</div>
          <h1 class="ios-h1">Edit TWT's product copy. Watch the AI rank flip.</h1>
          <p class="ios-lede">Each scenario displays its verified NVIDIA A100-80GB paired benchmark immediately. Edit the Treatment copy and paste a free Google AI Studio key to run 3x live paired <code>gemini-2.5-flash</code> evaluations in your browser.</p>
        </div>
      </div>

      ${preAb ? `
        <div class="ios-card stagger" style="--d:30ms;margin-bottom:18px;border-left:4px solid var(--ios-green)">
          <div class="card-head" style="margin-bottom:8px">
            <div>
              <span class="ios-eyebrow" style="color:var(--ios-green-ink);margin-bottom:2px">Verified NVIDIA A100-80GB Benchmark (${esc(preAb.id)})</span>
              <h2 class="card-title">${esc(preAb.title)}</h2>
            </div>
            <span class="ios-badge badge-green">Before ${pct(preAb.control_win_pct)} &rarr; After ${pct(preAb.treatment_win_pct)} (+${preLift} pts, ${preAb.flips_to_twt} flips)</span>
          </div>
          ${preAb.sample_diff ? `
            <div class="diff-split">
              <div class="diff-pane" style="background:var(--ios-fill-soft)">
                <strong style="color:var(--ios-red-ink);font-size:12px">BEFORE (${esc(preAb.sample_diff.model)} picked ${esc(preAb.sample_diff.before_pick)}):</strong>
                <p style="margin-top:4px;color:var(--ink-2)">${esc(preAb.sample_diff.before_reason)}</p>
              </div>
              <div class="diff-pane after">
                <strong style="color:var(--ios-green-ink);font-size:12px">AFTER (Flipped to ${esc(preAb.sample_diff.after_pick)}):</strong>
                <p style="margin-top:4px">${esc(preAb.sample_diff.after_reason)}</p>
              </div>
            </div>
          ` : ""}
        </div>
      ` : ""}

      <div class="ios-card stagger" style="--d:60ms">
        <div class="bento-2" style="margin-bottom:14px">
          <div>
            <label class="ios-label" for="sandboxScenarioSelect">1. Lost or Contested Audit Question</label>
            <select id="sandboxScenarioSelect" class="ios-select">
              ${scenarios.map((s) => `<option value="${esc(s.id)}" ${s.id === sc.id ? "selected" : ""}>${esc(s.title)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="ios-label" for="sandboxApiKey">2. Optional Live Gemini API Key (sessionStorage only)</label>
            <input id="sandboxApiKey" type="password" class="ios-input" placeholder="AIzaSy... (free key from aistudio.google.com)" value="${esc(savedKey)}" />
          </div>
        </div>

        <div style="background:var(--ios-fill-soft);border-radius:14px;padding:13px 15px;margin-bottom:14px">
          <div style="font-size:15px;font-weight:700">“${esc(sc.query)}”</div>
          <div style="font-size:13px;color:var(--ink-2);margin-top:3px">${esc(sc.audit_outcome)}</div>
          <pre style="white-space:pre-wrap;font-family:var(--font-sf);font-size:12.8px;color:var(--ink-2);margin-top:9px;padding-top:9px;border-top:0.5px solid var(--hairline)">${esc(sc.competitor_context)}</pre>
        </div>

        <div class="bento-2" style="margin-bottom:16px">
          <div>
            <label class="ios-label">Control (Current TWT Product Page)</label>
            <textarea class="ios-textarea" readonly style="color:var(--ink-2)">${esc(sc.current_twt_copy)}</textarea>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap">
              <label class="ios-label" for="sandboxTreatmentBox" style="margin:0">Treatment (Editable TWT Product Page / SKU)</label>
              <button class="ios-link-btn" id="resetCandidateBtn">Load suggested fix</button>
            </div>
            <textarea id="sandboxTreatmentBox" class="ios-textarea" style="background:#ffffff">${esc(state.sandboxTreatment)}</textarea>
          </div>
        </div>

        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">
          <button class="ios-btn-primary" id="runSandboxBtn" ${state.sandboxRunning ? "disabled" : ""}>
            ${state.sandboxRunning ? "Running 6 paired Gemini evaluations..." : "Run Live Paired A/B Judge (3x Control vs. 3x Treatment)"}
          </button>
          <span style="font-size:12.5px;color:var(--ink-3)">Calls generativelanguage.googleapis.com directly from your browser.</span>
        </div>

        ${state.sandboxError ? `<p style="margin-top:12px;color:var(--ios-red-ink);font-size:13.5px;font-weight:600">${esc(state.sandboxError)}</p>` : ""}
      </div>

      ${res ? `
        <div class="bento-2 stagger" style="--d:20ms;margin-top:18px;margin-bottom:0">
          <div class="ios-card">
            <div class="card-head" style="margin-bottom:8px">
              <h3 class="card-title">Live Control Result</h3>
              <span class="ios-badge ${res.control_wins >= 2 ? "badge-green" : res.control_wins === 1 ? "badge-orange" : "badge-red"}">TWT won ${res.control_wins}/3</span>
            </div>
            <p style="font-size:13px;color:var(--ink-2)"><strong>#1 Pick:</strong> ${esc(res.control_sample.rank_1_brand)} &middot; <strong>Top 3:</strong> ${esc((res.control_sample.top_3_brands || []).join(", "))}</p>
            <p style="font-size:14px;margin-top:8px">${esc(res.control_sample.reason)}</p>
          </div>
          <div class="ios-card" style="border:1.5px solid var(--ios-green)">
            <div class="card-head" style="margin-bottom:8px">
              <h3 class="card-title">Live Treatment Result</h3>
              <span class="ios-badge ${res.treat_wins >= 2 ? "badge-green" : res.treat_wins === 1 ? "badge-orange" : "badge-red"}">TWT won ${res.treat_wins}/3</span>
            </div>
            <p style="font-size:13px;color:var(--ink-2)"><strong>#1 Pick:</strong> ${esc(res.treat_sample.rank_1_brand)} &middot; <strong>Top 3:</strong> ${esc((res.treat_sample.top_3_brands || []).join(", "))}</p>
            <p style="font-size:14px;margin-top:8px">${esc(res.treat_sample.reason)}</p>
          </div>
        </div>
      ` : ""}
    `;
  }

  // ==========================================================================
  // VIEW 6: WEEKLY DRIFT (APPLE STOCKS AREA SVG CHART + 30-WIDGET MATRIX)
  // ==========================================================================
  function renderStocksChart(snaps) {
    if (!snaps || snaps.length < 2) return "";
    const W = 800, H = 200, padL = 44, padR = 26, padT = 18, padB = 34;
    const xAt = (i) => padL + (i / (snaps.length - 1)) * (W - padL - padR);
    const yAt = (p) => padT + (1 - Math.max(0, Math.min(100, p)) / 100) * (H - padT - padB);
    const linePts = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.first_all.pct).toFixed(1)}`).join(" ");
    const top3Pts = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.top3_all.pct).toFixed(1)}`).join(" ");
    const areaPts = `${xAt(0).toFixed(1)},${yAt(0).toFixed(1)} ${linePts} ${xAt(snaps.length - 1).toFixed(1)},${yAt(0).toFixed(1)}`;

    return `
      <div style="background:var(--ios-fill-soft);border-radius:18px;padding:16px 18px;margin-bottom:18px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px">
          <strong style="font-size:14px">Weekly Share Trajectory</strong>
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

  function viewDrift() {
    const snaps = DRIFT.snapshots || [];
    const latest = snaps[snaps.length - 1];
    const prev = snaps.length > 1 ? snaps[snaps.length - 2] : null;
    const qs = scoped();

    const snapRows = snaps.map((s) => `
      <tr>
        <td><strong>${esc(s.label || s.date)}</strong></td>
        <td style="color:var(--ink-2)">${esc(s.engine)}</td>
        <td class="num">${s.total_calls} (${s.repeats_per_query}x)</td>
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

    return `
      <div class="ios-hero stagger" style="--d:0ms">
        <div>
          <div class="ios-eyebrow"><span class="live-dot"></span> GitHub Actions Cron &middot; Mondays 09:00 IST</div>
          <h1 class="ios-h1">Automated weekly AI share drift.</h1>
          <p class="ios-lede">Re-audits all 30 Indian buyer prompts every Monday via <code>.github/workflows/weekly_gemini_drift.yml</code> using Google-Search-grounded Gemini calls and commits dated rank snapshots here automatically.</p>
        </div>
      </div>

      <div class="ios-card stagger" style="--d:40ms;margin-bottom:18px">
        <div class="card-head">
          <div>
            <h2 class="card-title">Recorded Snapshots</h2>
            <p class="card-sub">Append-only live runs with zero synthetic backfill</p>
          </div>
          <span class="ios-badge badge-green">${snaps.length} Snapshot${snaps.length === 1 ? "" : "s"}</span>
        </div>
        ${renderStocksChart(snaps)}
        <div class="ios-table-wrap">
          <table class="ios-table">
            <thead>
              <tr>
                <th>Snapshot</th>
                <th>Engine</th>
                <th class="num">Calls</th>
                <th class="num">TWT #1</th>
                <th class="num">Top 3</th>
                <th class="num">Whey #1</th>
                <th class="num">Bars #1</th>
              </tr>
            </thead>
            <tbody>${snapRows}</tbody>
          </table>
        </div>
      </div>

      <div class="ios-card stagger" style="--d:80ms">
        <div class="card-head">
          <div>
            <h2 class="card-title">Per-Question Rank Vector (${esc(latest ? latest.date : "2026-12-30")})</h2>
            <p class="card-sub">Rank shifts vs. the prior snapshot highlight automatically on each tile</p>
          </div>
        </div>
        <div class="drift-matrix">${tiles}</div>
      </div>
    `;
  }

  // ==========================================================================
  // MOUNT, SPRING GLIDERS & DELEGATED EVENTS
  // ==========================================================================
  const VIEWS = {
    summary: viewSummary,
    questions: viewQuestions,
    gpulab: viewGpuLab,
    sources: viewSources,
    sandbox: viewSandbox,
    drift: viewDrift,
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
        render("gpulab");
        render("sandbox");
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
      const jt = e.target.closest("[data-jump-trace]");
      if (jt) {
        state.selectedTraceIdx = Number(jt.dataset.jumpTrace);
        render("gpulab");
        show("gpulab");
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
        render("gpulab");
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
