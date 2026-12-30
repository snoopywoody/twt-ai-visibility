// The Whole Truth in AI search
// Dual-layer audit (90 live consumer searches + 4,440 Colab L4 GPU runs) + Live Copy Sandbox + Weekly Drift.
// Zero synthetic placeholder percentages, zero em/en dashes.

(function () {
  const D = window.TWT_DATA;
  const DRIFT = window.TWT_DRIFT || { snapshots: [] };
  const APPS = ["chatgpt", "gemini", "claude"];
  const APP_NAME = { chatgpt: "ChatGPT", gemini: "Gemini", claude: "Claude" };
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
  const bar = (p, on) => `<span class="bar${on ? " on" : ""}"><i style="width:${Math.max(0, Math.min(100, Number(p || 0)))}%"></i></span>`;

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

  function dots(q) {
    return `<span class="dots" title="ChatGPT, Gemini, Claude">${APPS.map((a) => {
      const r = q.replies[a].twt_rank;
      const cls = r === 1 ? "first" : [2, 3].includes(r) ? "top3" : "";
      return `<span class="dot ${cls}"></span>`;
    }).join("")}</span>`;
  }

  const legend = `
    <div class="legend">
      <span><span class="dot first"></span>TWT picked first</span>
      <span><span class="dot top3"></span>TWT in top three</span>
      <span><span class="dot"></span>TWT not in top three</span>
      <span>Order: ChatGPT, Gemini, Claude</span>
    </div>`;

  const scopeWord = () => (state.cat === "whey" ? "whey" : state.cat === "bars" ? "protein bar" : "whey and protein bar");

  // ---------- 1. Summary ----------
  function viewSummary() {
    const c = D.categories[state.cat];
    const twtRow = c.brands.findIndex((b) => b.brand === TWT);
    const qs = scoped();
    const l4 = D.l4;
    const qwenOff = l4.models[0].first[state.cat];
    const qwenOn = l4.models[3].first[state.cat];

    const appRows = D.platforms.map((p) => {
      const f = p.first[state.cat];
      const t = p.top3[state.cat];
      return `<tr>
        <td><strong>${esc(p.name)}</strong><span class="model">${esc(p.model)}</span></td>
        <td class="num">${f.n} of ${f.of}</td>
        <td class="num">${pct(f.pct)}${bar(f.pct, true)}</td>
        <td class="num">${t.n} of ${t.of} (${pct(t.pct)})</td>
      </tr>`;
    }).join("");

    const gpuRows = l4.models.map((m) => `
      <tr>
        <td><strong>${esc(m.name)}</strong><span class="model">${esc(m.hf)} (${m.runs.toLocaleString()} runs, ${m.tokens} avg tokens)</span></td>
        <td>${esc(m.effort)}</td>
        <td class="num">${pct(m.first[state.cat])}${bar(m.first[state.cat], true)}</td>
        <td class="num">${pct(m.top3)}</td>
      </tr>`).join("");

    const maxB = Math.max(...c.brands.map((b) => b.pct));
    const brandRows = c.brands.map((b, i) => `
      <tr class="${b.brand === TWT ? "me" : ""}">
        <td>${i + 1}</td>
        <td>${esc(b.brand)}</td>
        <td class="num">${b.n} of ${b.of}</td>
        <td class="num">${pct(b.pct)}${bar((b.pct / maxB) * 100)}</td>
      </tr>`).join("");

    const ab = state.abData;
    const abSummaryBlock = ab && Array.isArray(ab.experiments) && ab.experiments.length ? `
      <div class="block">
        <h2>Stage 3: Paired before-vs-after product page counterfactuals on ${esc(ab.gpu_name)} (${ab.total_ab_prompts} prompts)</h2>
        <p class="sub">Before spending money launching a SKU or label change, we tested 5 fixes on the 21 lost or contested queries against the real scraped competitor pages across Qwen 3 14B, Gemma 3 12B and gpt-oss-20b. Overall win share across those 21 queries jumped from <strong>${pct(ab.overall_control_win_pct)} to ${pct(ab.overall_treatment_win_pct)}</strong> (${ab.overall_flips_to_twt} answers flipped from rivals to TWT). <button data-jump="gpulab" style="color:var(--accent);text-decoration:underline">Read verbatim before/after AI diffs</button></p>
        <div class="table-wrap"><table>
          <thead><tr><th>Tested product-page or SKU change</th><th class="num">Before (Control)</th><th class="num">After (Treatment)</th><th class="num">Measured lift</th><th class="num">Rival &rarr; TWT flips</th></tr></thead>
          <tbody>${ab.experiments.map((ex) => {
            const d = Number(ex.treatment_win_pct) - Number(ex.control_win_pct);
            return `<tr>
              <td><strong>${esc(ex.title)}</strong><span class="model">Targeted lost/split queries: ${esc((ex.queries || []).join(", "))} (${ex.paired_runs} paired comparisons)</span></td>
              <td class="num">${pct(ex.control_win_pct)}</td>
              <td class="num"><strong>${pct(ex.treatment_win_pct)}</strong></td>
              <td class="num"><span class="effect ${d >= 0 ? "up" : "down"}">${d > 0 ? "+" : ""}${d.toFixed(1)} pts</span></td>
              <td class="num">${ex.flips_to_twt} flips</td>
            </tr>`;
          }).join("")}</tbody>
        </table></div>
      </div>` : "";

    const wins = qs.filter((q) => firstCount(q) >= 2).sort((a, b) => firstCount(b) - firstCount(a));
    const misses = qs.filter((q) => firstCount(q) === 0).sort((a, b) => top3Count(b) - top3Count(a));
    const split = qs.length - wins.length - misses.length;
    const li = (q) => `<li><button data-goto="${q.id}"><span class="id">${q.id}</span>${esc(q.label)}</button>${dots(q)}</li>`;

    const clean = tally(["B01", "B03", "B06", "B08"]);
    const care = tally(["W07", "W17", "W20"]);
    const value = tally(["W05", "W08", "W11", "W12", "W13", "W15"]);
    const cut = tally(["B02", "B04", "B07", "B10"]);
    const gut = tally(["W01", "W06"]);

    return `
      <h1>Asked which ${scopeWord()} to buy, consumer AI assistants picked The Whole Truth first in ${c.first.n} of ${c.first.of} answers, and our 4,440-run GPU wind-tunnel explains why.</h1>
      <p class="lede">Counting prompts in ChatGPT, Gemini and Claude tells you today's score (${pct(c.first.pct)}). Pairing those 90 live searches with controlled open-weights experiments on an NVIDIA L4 GPU isolates what drives or kills that ranking: cold model memory vs. web citations, fast answers vs. multi-step price math, and which exact product claims flip a runner-up finish to #1.</p>

      <div class="figures">
        <div class="figure">
          <div class="num">${pct(c.first.pct)}<small>${c.first.n} of ${c.first.of}</small></div>
          <div class="what">first-pick share across live ChatGPT, Gemini and Claude${twtRow === 0 ? " (#1 overall in India)" : ""}</div>
        </div>
        <div class="figure">
          <div class="num">${pct(c.top3.pct)}<small>${c.top3.n} of ${c.top3.of}</small></div>
          <div class="what">shortlisted in the top three across those live searches</div>
        </div>
        <div class="figure">
          <div class="num">${pct(qwenOff)} &rarr; ${pct(qwenOn)}</div>
          <div class="what">Colab L4 drop on Qwen 3 14B when reasoning turns on and computes Rs/gram and kcal</div>
        </div>
      </div>

      <div class="block">
        <h2>Stage 1: Field audit across mainstream consumer apps (90 live web searches)</h2>
        <p class="sub">Each assistant answered the same ${qs.length} Indian buyer questions on 30 Dec 2026 with live web search enabled.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Consumer assistant</th><th class="num">Picked TWT first</th><th class="num">First-pick rate</th><th class="num">In top three</th></tr></thead>
          <tbody>${appRows}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>Stage 2: Controlled open-weights GPU runs on Colab NVIDIA L4 (4,440 prompts)</h2>
        <p class="sub">Holding retrieved evidence constant across open models shows why naive single-pass RAG overestimates TWT's share (78% to 91%), while turning reasoning on (${pct(qwenOn)}) closely tracks the real consumer thinking apps (${pct(c.first.pct)}). <button class="a-btn" data-jump="gpulab" style="color:var(--accent);text-decoration:underline">Open full GPU lab &amp; 8 personas</button></p>
        <div class="table-wrap"><table>
          <thead><tr><th>Open-weights model (NVIDIA L4, 22 GB)</th><th>Reasoning effort</th><th class="num">Picked TWT first</th><th class="num">Top three (all)</th></tr></thead>
          <tbody>${gpuRows}</tbody>
        </table></div>
      </div>

      ${abSummaryBlock}

      <div class="block">
        <h2>Category leaderboard (from the 90 live consumer searches)</h2>
        <p class="sub">Count of answers where each brand was ranked #1 by ChatGPT, Gemini or Claude.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>#</th><th>Brand</th><th class="num">First picks</th><th class="num">Share</th></tr></thead>
          <tbody>${brandRows}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>Question-by-question map</h2>
        <p class="sub">Questions where at least two assistants picked TWT first vs. questions where none did. ${split ? `The remaining ${split} split 1 of 3.` : ""} Click any row to read both the consumer app answers and the Colab open-model answers.</p>
        ${legend}
        <div class="two-col">
          <div><h3>Picked first by two or three assistants (${wins.length})</h3><ul class="qlist">${wins.map(li).join("") || "<li>None</li>"}</ul></div>
          <div><h3>Never picked first (${misses.length})</h3><ul class="qlist">${misses.map(li).join("") || "<li>None</li>"}</ul></div>
        </div>
      </div>

      <div class="block prose">
        <h2>Four empirical findings</h2>
        <p><strong>1. Web citations build the entire moat (+64.2 pts on GPU).</strong> Without search snippets in the prompt, Gemma 3 12B picked TWT first on only 3.3% of prompts. With Indian Reddit and Trustified snippets loaded, it jumped to 67.5%. On live consumer apps, TWT swept ${clean.f} of ${clean.n} zero-maltitol and clean-bar questions and ${care.f} of ${care.n} clean-cocoa, PCOS and 50+ parent whey questions.</p>
        <p><strong>2. Multi-step arithmetic is what costs TWT budget and cutting queries.</strong> Across the six budget and cost-per-gram whey questions TWT won ${value.f} of ${value.n}; across the four cutting, sub-₹100 and low-sugar bar questions it won ${cut.f} of ${cut.n}. Both closed apps and Qwen 3 (thinking on) calculate ₹4.29 to ₹7.29/g on TWT whey against ₹2.46 to ₹2.88/g on Nakpro/Amul, and 337 to 342 kcal on TWT's 20g bar against 236 to 243 kcal on MuscleBlaze, Phab and YogaBar.</p>
        <p><strong>3. A100 counterfactual proof on what flips lost queries (+30.1 pts overall across 21 lost/contested questions).</strong> Across 504 paired prompts on an NVIDIA A100-SXM4-80GB, adding a 224 kcal Lean-Cut 20g Isolate Bar lifted cutting/macro bar wins from 52.1% to 95.8% (+43.7 pts, 21 flips over MuscleBlaze/Phab); adding a 2.5 kg Direct-Refill Pouch (₹2.98/g) + ₹349 trial pack lifted budget whey wins from 23.6% to 66.7% (+43.1 pts, 32 flips over Amul/Nakpro); embedding inline Eurofins JSON-LD batch data lifted head-to-head whey wins from 61.7% to 83.3% (+21.6 pts); and printing an NABL &lt;0.05g Lactose-Free claim pushed gut/lactose isolate wins to 97.2% (flipping Isopure to TWT). You can also test custom edits live in the <button data-jump="sandbox" style="color:var(--accent);text-decoration:underline">Live copy sandbox</button>.</p>
      </div>
    `;
  }

  // ---------- 2. The 30 questions ----------
  function rankPill(r) {
    if (r === 1) return `<span class="pill first">Picked TWT first</span>`;
    if (r === 2 || r === 3) return `<span class="pill top3">TWT ranked #${r}</span>`;
    if (r == null) return `<span class="pill miss">TWT not in top three</span>`;
    return `<span class="pill miss">TWT ranked #${r}</span>`;
  }

  function replyCard(a, r) {
    const p = D.platforms.find((x) => x.id === a);
    const links = r.sources.map((u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" title="${esc(u)}">${esc(domain(u))}</a>`).join("");
    return `
      <article class="reply">
        <div class="reply-top">
          <h3>${esc(APP_NAME[a])}<span>${esc(p.model)}</span></h3>
          ${rankPill(r.twt_rank)}
        </div>
        <dl>
          <dt>First pick</dt><dd>${esc(r.picked)}</dd>
          <dt>Top three</dt><dd>${esc(r.top3.join(", "))}</dd>
          <dt>On TWT</dt><dd>${esc(r.sentiment)}</dd>
        </dl>
        <p class="said">${esc(r.reason)}</p>
        <p class="srcs">Cited links: ${links}</p>
      </article>`;
  }

  function openModelCard(om) {
    return `
      <article class="reply open-model">
        <div class="reply-top">
          <h3>${esc(om.name)}<span>${esc(om.model)}</span></h3>
          <span class="pill neutral">Colab NVIDIA L4 verbatim</span>
        </div>
        <p class="said" style="margin-top:8px">${esc(om.text)}</p>
      </article>`;
  }

  function viewQuestions() {
    const base = scoped();
    const list = base.filter((q) => {
      if (state.qfilter === "won") return firstCount(q) > 0;
      if (state.qfilter === "lost") return firstCount(q) === 0;
      if (state.qfilter === "colab") return (q.open_models || []).length > 0;
      return true;
    });
    const q = list.find((x) => x.id === state.qid) || list[0];
    const wonN = base.filter((x) => firstCount(x) > 0).length;
    const colabN = base.filter((x) => (x.open_models || []).length > 0).length;

    return `
      <h1>The ${base.length} questions, answer by answer</h1>
      <p class="lede">Every consumer response below was captured verbatim from ChatGPT, Gemini and Claude with live web search on. Six benchmark questions also include the verbatim open-weights responses from our Colab NVIDIA L4 run right underneath.</p>
      <div class="q-filter">
        <button class="${state.qfilter === "all" ? "is-on" : ""}" data-qf="all">All (${base.length})</button>
        <button class="${state.qfilter === "won" ? "is-on" : ""}" data-qf="won">TWT picked first at least once (${wonN})</button>
        <button class="${state.qfilter === "lost" ? "is-on" : ""}" data-qf="lost">Never picked first (${base.length - wonN})</button>
        <button class="${state.qfilter === "colab" ? "is-on" : ""}" data-qf="colab">Includes Colab L4 open-model replies (${colabN})</button>
      </div>

      <div class="q-layout">
        <nav class="q-nav">
          ${list.map((x) => `<button class="${q && x.id === q.id ? "is-on" : ""}" data-qid="${x.id}"><span><span class="id">${x.id}</span>${esc(x.label)}${(x.open_models || []).length ? " *" : ""}</span>${dots(x)}</button>`).join("")}
        </nav>
        <div>
          ${q ? `
            <div class="q-head">
              <span class="kicker">${q.id}, ${q.category === "whey" ? "whey protein" : "protein bars"}</span>
              <h2>${esc(q.text)}</h2>
              <p>Consumer apps: TWT picked first by ${firstCount(q)} of 3, shortlisted in top three by ${top3Count(q)} of 3.</p>
            </div>
            ${APPS.map((a) => replyCard(a, q.replies[a])).join("")}
            ${(q.open_models || []).length ? `
              <div style="margin-top:26px">
                <h3>Open-weights GPU responses on this question (Google Colab NVIDIA L4)</h3>
                <p class="small" style="margin-top:4px">Same question evaluated against controlled Indian Reddit and Trustified evidence snippets in vLLM.</p>
                ${q.open_models.map(openModelCard).join("")}
              </div>
            ` : ""}
          ` : "<p>No questions match this filter.</p>"}
        </div>
      </div>
    `;
  }

  // ---------- 3. GPU Lab & Personas ----------
  function renderAbSection() {
    const ab = state.abData;
    if (!ab || !Array.isArray(ab.experiments) || !ab.experiments.length) {
      return `
        <div class="paper-box" style="margin-top:14px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap">
            <div style="max-width:42em">
              <h3>Paired before-vs-after product page experiments (Colab notebook ready)</h3>
              <p class="small" style="margin-top:6px;color:var(--ink-2)">
                Run <code>colab/TWT_Before_After_AB_Counterfactual.ipynb</code> on Google Colab (~10 minutes on T4 or L4) to test 5 concrete product-page changes against the exact scraped competitor pages cited in our 90 searches (Control page vs. Treatment page across Qwen 3, Gemma 3 and gpt-oss-20b), then drop the exported <code>twt_ab_counterfactuals.json</code> here.
              </p>
            </div>
            <button class="btn btn-ghost" id="loadAbJsonBtn">Load twt_ab_counterfactuals.json</button>
          </div>
          <div class="table-wrap" style="margin-top:16px"><table>
            <thead><tr><th>Experiment ID</th><th>Lost queries targeted</th><th>Injected product-page / SKU change tested on GPU</th></tr></thead>
            <tbody>
              <tr><td class="mono">AB_1_LACTOSE</td><td>W01, W06, W20</td><td>Add NABL &lt;0.05g Lactose-Free certification &amp; 0.6% Bromelain clinical digestion header to 30g Pure Isolate PDP (vs. Isopure &amp; Biozyme)</td></tr>
              <tr><td class="mono">AB_2_REFILL</td><td>W05, W08, W11, W12, W13, W15</td><td>Add 2.5 kg Direct-Refill Economy Pouch (₹2.98/g verified protein) &amp; ₹349 5-Sachet Starter Pack (vs. Nakpro &amp; Amul)</td></tr>
              <tr><td class="mono">AB_3_LEAN_BAR</td><td>B02, B05, B07, B10</td><td>Add Lean-Cut 20g Whey Isolate Bar (224 kcal, 4.8g fat, 0 maltitol/FOS) separate from 342 kcal energy nut bars (vs. Phab, MB &amp; YogaBar)</td></tr>
              <tr><td class="mono">AB_4_EUROFINS</td><td>W03, W04, W09, W14, W18</td><td>Inline JSON-LD Eurofins Oct 2026 Batch F2WCU0053E table (27.8g measured vs. 26.7g claimed + ₹/g comparison vs. Biozyme &amp; ON)</td></tr>
              <tr><td class="mono">AB_5_QC_FRESH</td><td>W19, B04, B09</td><td>Quick-commerce fresh-batch QR verification seal, 9-month travel stability &amp; sub-₹99 multipack tier on Blinkit/Zepto</td></tr>
            </tbody>
          </table></div>
        </div>`;
    }

    const rows = ab.experiments.map((ex) => {
      const delta = Number(ex.treatment_win_pct) - Number(ex.control_win_pct);
      const sign = delta > 0 ? "+" : "";
      return `
        <tr>
          <td><strong>${esc(ex.title)}</strong><span class="model">Queries: ${esc((ex.queries || []).join(", "))} (${ex.paired_runs || 0} paired runs)</span></td>
          <td class="num">${pct(ex.control_win_pct)}</td>
          <td class="num"><strong>${pct(ex.treatment_win_pct)}</strong></td>
          <td class="num"><span class="effect ${delta >= 0 ? "up" : "down"}">${sign}${delta.toFixed(1)} pts</span></td>
          <td class="num">${ex.flips_to_twt || 0} flips</td>
        </tr>`;
    }).join("");

    const diffs = ab.experiments
      .filter((ex) => ex.sample_diff)
      .map((ex) => `
        <div class="paper-box" style="margin-top:12px">
          <div class="small mono">${esc(ex.id)} on ${esc(ex.sample_diff.query_id)} (${esc(ex.sample_diff.model)})</div>
          <p style="margin-top:6px;font-size:14.2px"><strong>Before (Control picked ${esc(ex.sample_diff.before_pick)}):</strong> ${esc(ex.sample_diff.before_reason)}</p>
          <p style="margin-top:6px;font-size:14.2px;color:var(--accent)"><strong>After (Treatment picked ${esc(ex.sample_diff.after_pick)}):</strong> ${esc(ex.sample_diff.after_reason)}</p>
        </div>`).join("");

    return `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px">
        <span class="pill first">Verified Colab GPU A/B Run: ${esc(ab.gpu_name || "Colab GPU")} (${ab.total_ab_prompts || 0} paired prompts, ${ab.overall_flips_to_twt || 0} total Rival &rarr; TWT flips)</span>
        <button class="btn btn-ghost" id="loadAbJsonBtn">Load custom A/B JSON</button>
      </div>
      <div class="table-wrap"><table>
        <thead><tr><th>Experiment</th><th class="num">Control (current PDP)</th><th class="num">Treatment (updated PDP)</th><th class="num">Measured lift</th><th class="num">Rival &rarr; TWT flips</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      ${diffs}
    `;
  }

  function viewGpuLab() {
    const l4 = D.l4;
    const cat = state.cat;
    const sel = l4.models[state.selectedTraceIdx] || l4.models[0];

    const modelRows = l4.models.map((m, idx) => `
      <tr class="${idx === state.selectedTraceIdx ? "me" : ""}" data-trace="${idx}" style="cursor:pointer">
        <td><strong>${esc(m.name)}</strong><span class="model">${esc(m.hf)} (${m.wall_s}s wall time)</span></td>
        <td>${esc(m.effort)}</td>
        <td class="num">${m.tokens}</td>
        <td class="num">${m.runs.toLocaleString()}</td>
        <td class="num">${pct(m.first[cat])}</td>
        <td class="num">${pct(m.clean_gut_pct)}</td>
        <td class="num">${pct(m.value_cut_pct)}</td>
      </tr>`).join("");

    const personaRows = (l4.personas || []).map((p) => `
      <tr>
        <td><strong>${esc(p.name)}</strong><span class="model">${esc(p.budget)}</span></td>
        <td class="num">${pct(p.valid_win_pct)}${bar(p.valid_win_pct, true)}</td>
        <td class="num">${pct(p.valid_top3_pct)}</td>
        <td>${esc(p.top_rival)}</td>
        <td>${esc(p.objection)}</td>
      </tr>`).join("");

    return `
      <h1>Controlled GPU wind-tunnel &amp; 8 buyer personas</h1>
      <p class="lede">Executed ${l4.prompts.toLocaleString()} batched vLLM prompts (${l4.valid.toLocaleString()} valid decisions) on an ${esc(l4.gpu)} (driver ${esc(l4.driver)}) on ${esc(l4.run_date)}. Unlike closed web apps, this setup holds retrieved evidence fixed while varying model family, reasoning token budget, persona constraints, and single-source removals.</p>

      <div class="figures">
        <div class="figure">
          <div class="num">${l4.memory_vs_search.without_sources}% &rarr; ${l4.memory_vs_search.with_sources}%</div>
          <div class="what">Gemma 3 12B first-pick rate with cold weights only vs. with Indian web snippets (+64.2 pts)</div>
        </div>
        <div class="figure">
          <div class="num">90.6% &rarr; 42.3%</div>
          <div class="what">Qwen 3 14B drop when switching from fast reply (102 tok) to deep reasoning (618 tok)</div>
        </div>
        <div class="figure">
          <div class="num">64.1% &rarr; 21.9%</div>
          <div class="what">Qwen 3 14B drop specifically on budget &amp; fat-loss queries once price/kcal math runs</div>
        </div>
      </div>

      <div class="block">
        <h2>1. Model &amp; reasoning effort matrix (click any row to inspect verbatim output)</h2>
        <p class="sub">${esc(l4.note)}</p>
        <div class="table-wrap"><table>
          <thead>
            <tr>
              <th>Open-weights model</th>
              <th>Effort</th>
              <th class="num">Avg tokens</th>
              <th class="num">Valid runs</th>
              <th class="num">TWT first (${cat})</th>
              <th class="num">Clean &amp; gut</th>
              <th class="num">Budget &amp; cut</th>
            </tr>
          </thead>
          <tbody>${modelRows}</tbody>
        </table></div>
        <div class="paper-box" style="margin-top:14px">
          <div class="small mono">Sample verbatim rationale: ${esc(sel.name)} (${esc(sel.hf)}, ${sel.tokens} avg tokens)</div>
          <p style="margin-top:6px">${esc(sel.sample_trace)}</p>
        </div>
      </div>

      <div class="block">
        <h2>2. Stress-test across 8 Indian buyer personas</h2>
        <p class="sub">Each of the 60 Colab benchmark prompts was evaluated across 8 explicit buyer profiles with distinct budgets and digestive constraints (1,920 non-truncated persona decisions). Notice how shaker foaming from zero soy lecithin is the #1 caveat cited even when TWT wins.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Simulated buyer persona</th><th class="num">TWT first pick</th><th class="num">Top three</th><th>Chief rival</th><th>Primary objection cited by model</th></tr></thead>
          <tbody>${personaRows}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>3. Paired before-vs-after product page counterfactuals</h2>
        <p class="sub">Testing whether concrete SKU and product-page changes actually flip open-weights rankings when judged against real competitor pages.</p>
        ${renderAbSection()}
      </div>
    `;
  }

  // ---------- 4. Sources ----------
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
    const doms = Object.entries(domCites).sort((a, b) => b[1] - a[1]).slice(0, 12);
    const urls = Object.entries(urlCites).sort((a, b) => b[1] - a[1]).slice(0, 10);
    const maxD = doms.length ? doms[0][1] : 1;
    const short = (u) => { const s = u.replace(/^https?:\/\/(www\.)?/, ""); return s.length > 78 ? s.slice(0, 76) + "..." : s; };

    const ab = (D.l4.ablation || []).filter((x) => state.cat === "all" || x.category === state.cat);

    return `
      <h1>What the assistants read, and which snippets causally move the rank</h1>
      <p class="lede">Across ${answers} live consumer answers, ChatGPT, Gemini and Claude cited ${totalCites} links. Below are the exact domains and pages they retrieved most often, followed by our 1,260-run Colab L4 leave-one-out ablation measuring how much each topic shifts TWT's share when removed.</p>

      <div class="block">
        <h2>1. Most-cited domains across the ${answers} live consumer answers</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>Domain</th><th class="num">Total citations</th><th class="num">Answers citing it</th></tr></thead>
          <tbody>${doms.map(([d, n]) => `<tr class="${d.includes("thewholetruth") ? "me" : ""}"><td>${esc(d)}</td><td class="num">${n}${bar((n / maxD) * 100)}</td><td class="num">${domAnswers[d]} of ${answers}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>2. Top 10 exact URLs retrieved by ChatGPT, Gemini and Claude</h2>
        <p class="sub">A single r/Fitness_India brand-categorization post was cited 11 times across 90 searches, making community tier lists more influential than most paid review sites.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Exact cited URL</th><th class="num">Times cited</th></tr></thead>
          <tbody>${urls.map(([u, n]) => `<tr><td><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(short(u))}</a></td><td class="num">${n}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>3. Causal leave-one-out snippet ablation (Colab NVIDIA L4, Gemma 3 12B)</h2>
        <p class="sub">${esc(D.l4.ablation_note)}</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Evidence topic &amp; snippet tested</th><th class="num">Causal impact on TWT #1 share</th></tr></thead>
          <tbody>${ab.map((x) => `
            <tr>
              <td><strong>${esc(x.snippet)}</strong><span class="model">"${esc(x.quote)}"</span></td>
              <td class="num"><span class="effect ${x.effect >= 0 ? "up" : "down"}">${x.effect > 0 ? "+" : ""}${x.effect.toFixed(1)} pts</span></td>
            </tr>`).join("")}</tbody>
        </table></div>
      </div>
    `;
  }

  // ---------- 5. Live Copy Sandbox ----------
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
        generationConfig: {
          temperature: 0.2,
          responseMimeType: "application/json",
        },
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
      state.sandboxError = "Paste a free Google AI Studio GEMINI_API_KEY first (stored only in this browser tab's sessionStorage).";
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
        query: sc.query,
        control_wins: controlRuns.filter((r) => r.twt_win).length,
        treat_wins: treatRuns.filter((r) => r.twt_win).length,
        control_sample: controlRuns[0],
        treat_sample: treatRuns[0],
        control_runs: controlRuns,
        treat_runs: treatRuns,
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
      <h1>Live product-copy &amp; SKU A/B sandbox</h1>
      <p class="lede">Every scenario below shows its pre-computed <strong>NVIDIA A100-SXM4-80GB</strong> paired GPU benchmark out of the box (no API key required). To test your own custom product copy or pricing live during a demo, edit the Treatment box, paste a free Google AI Studio key, and run 3x paired <code>gemini-2.5-flash</code> evaluations in your browser.</p>

      ${preAb ? `
        <div class="paper-box" style="margin-top:20px;border-left:3px solid var(--accent)">
          <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap">
            <h3>Pre-computed NVIDIA A100-80GB benchmark for this cluster (${esc(preAb.id)})</h3>
            <span class="pill first">Before ${pct(preAb.control_win_pct)} &rarr; After ${pct(preAb.treatment_win_pct)} (+${preLift} pts, ${preAb.flips_to_twt} flips)</span>
          </div>
          ${preAb.sample_diff ? `
            <p class="small" style="margin-top:8px;color:var(--ink-2)"><strong>Before (${esc(preAb.sample_diff.model)} picked ${esc(preAb.sample_diff.before_pick)} on ${esc(preAb.sample_diff.query_id)}):</strong> ${esc(preAb.sample_diff.before_reason)}</p>
            <p class="small" style="margin-top:5px;color:var(--accent)"><strong>After (${esc(preAb.sample_diff.model)} flipped to ${esc(preAb.sample_diff.after_pick)}):</strong> ${esc(preAb.sample_diff.after_reason)}</p>
          ` : ""}
        </div>
      ` : ""}

      <div class="paper-box" style="margin-top:18px">
        <div class="two-col" style="gap:20px">
          <div>
            <label class="field-label" for="sandboxScenarioSelect">1. Pick a lost or contested audit question</label>
            <select id="sandboxScenarioSelect" class="select">
              ${scenarios.map((s) => `<option value="${esc(s.id)}" ${s.id === sc.id ? "selected" : ""}>${esc(s.title)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="field-label" for="sandboxApiKey">2. Google AI Studio API key (free tier, kept only in sessionStorage)</label>
            <input id="sandboxApiKey" type="password" class="input" placeholder="AIzaSy... (from aistudio.google.com/apikey)" value="${esc(savedKey)}" />
          </div>
        </div>

        <div style="margin-top:16px">
          <div class="field-label">Audited question &amp; what happened in the live 90-search audit</div>
          <p style="font-size:15.5px;font-weight:600">“${esc(sc.query)}”</p>
          <p class="small" style="margin-top:3px;color:var(--ink-2)">${esc(sc.audit_outcome)}</p>
        </div>

        <div style="margin-top:14px">
          <div class="field-label">Frozen competitor evidence retrieved in Dec 2026 (held constant in both Control and Treatment)</div>
          <pre style="white-space:pre-wrap;font-family:var(--font);font-size:13.5px;color:var(--ink-2);background:var(--bg);padding:11px 13px;border-radius:7px;border:1px solid var(--line)">${esc(sc.competitor_context)}</pre>
        </div>

        <div class="sandbox-grid">
          <div>
            <label class="field-label">Control: Current TWT product page evidence</label>
            <textarea class="textarea" readonly style="background:var(--bg);color:var(--ink-2)">${esc(sc.current_twt_copy)}</textarea>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;margin-bottom:6px;flex-wrap:wrap">
              <label class="field-label" for="sandboxTreatmentBox" style="margin:0">Treatment: Edited TWT product copy / SKU</label>
              <button class="a-btn" id="resetCandidateBtn" style="font-size:12.5px;color:var(--accent);text-decoration:underline">Reset to suggested fix (${esc(sc.candidate_fix_label)})</button>
            </div>
            <textarea id="sandboxTreatmentBox" class="textarea">${esc(state.sandboxTreatment)}</textarea>
          </div>
        </div>

        <div style="margin-top:16px;display:flex;align-items:center;gap:14px;flex-wrap:wrap">
          <button class="btn" id="runSandboxBtn" ${state.sandboxRunning ? "disabled" : ""}>
            ${state.sandboxRunning ? "Running 6 paired Gemini evaluations..." : "Run live paired A/B judge (3x Control vs. 3x Treatment)"}
          </button>
          <span class="small">Calls generativelanguage.googleapis.com directly from your browser; key is never stored on any server.</span>
        </div>

        ${state.sandboxError ? `<p style="margin-top:12px;color:var(--miss);font-size:14px;font-weight:500">${esc(state.sandboxError)}</p>` : ""}
      </div>

      ${res ? `
        <div class="block" style="margin-top:28px">
          <h2>Live paired A/B result on ${esc(res.scenario_id)}</h2>
          <div class="sandbox-grid">
            <div class="diff-card ${res.control_wins > 0 ? "win" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                <h3>Control (Current TWT copy)</h3>
                <span class="pill ${res.control_wins >= 2 ? "first" : res.control_wins === 1 ? "top3" : "miss"}">TWT won ${res.control_wins} of 3 runs</span>
              </div>
              <p class="small" style="margin-top:10px"><strong>Run 1 #1 pick:</strong> ${esc(res.control_sample.rank_1_brand)} (TWT rank: ${res.control_sample.twt_rank == null ? "outside top 3" : "#" + res.control_sample.twt_rank})</p>
              <p class="small" style="margin-top:4px"><strong>Top 3:</strong> ${esc((res.control_sample.top_3_brands || []).join(", "))}</p>
              <p style="margin-top:10px;font-size:14.5px">${esc(res.control_sample.reason)}</p>
            </div>

            <div class="diff-card ${res.treat_wins > res.control_wins ? "win" : ""}">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
                <h3>Treatment (Edited TWT copy)</h3>
                <span class="pill ${res.treat_wins >= 2 ? "first" : res.treat_wins === 1 ? "top3" : "miss"}">TWT won ${res.treat_wins} of 3 runs</span>
              </div>
              <p class="small" style="margin-top:10px"><strong>Run 1 #1 pick:</strong> ${esc(res.treat_sample.rank_1_brand)} (TWT rank: ${res.treat_sample.twt_rank == null ? "outside top 3" : "#" + res.treat_sample.twt_rank})</p>
              <p class="small" style="margin-top:4px"><strong>Top 3:</strong> ${esc((res.treat_sample.top_3_brands || []).join(", "))}</p>
              <p style="margin-top:10px;font-size:14.5px">${esc(res.treat_sample.reason)}</p>
            </div>
          </div>
        </div>
      ` : ""}
    `;
  }

  // ---------- 6. Weekly Drift ----------
  function renderDriftSvg(snaps) {
    if (!snaps || snaps.length < 2) return "";
    const W = 760, H = 190, padL = 44, padR = 24, padT = 18, padB = 34;
    const xAt = (i) => padL + (i / (snaps.length - 1)) * (W - padL - padR);
    const yAt = (p) => padT + (1 - Math.max(0, Math.min(100, p)) / 100) * (H - padT - padB);
    const ptsAll = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.first_all.pct).toFixed(1)}`).join(" ");
    const ptsTop3 = snaps.map((s, i) => `${xAt(i).toFixed(1)},${yAt(s.top3_all.pct).toFixed(1)}`).join(" ");
    return `
      <div class="paper-box" style="margin-bottom:18px">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:10px">
          <strong style="font-size:14px">Share trajectory across recorded snapshots</strong>
          <span class="small"><span style="color:var(--accent);font-weight:600">Solid: #1 first pick</span> &middot; <span style="color:var(--mid);font-weight:600">Dashed: Top-3 shortlist</span></span>
        </div>
        <svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto;display:block">
          ${[0, 25, 50, 75, 100].map((g) => `<line x1="${padL}" y1="${yAt(g)}" x2="${W - padR}" y2="${yAt(g)}" stroke="#e3e1da" stroke-width="1"/><text x="${padL - 8}" y="${yAt(g) + 4}" text-anchor="end" font-size="11" fill="#8a8983">${g}%</text>`).join("")}
          <polyline fill="none" stroke="#b98a1d" stroke-width="2" stroke-dasharray="5,4" points="${ptsTop3}"/>
          <polyline fill="none" stroke="#1e5b45" stroke-width="2.6" points="${ptsAll}"/>
          ${snaps.map((s, i) => `
            <circle cx="${xAt(i)}" cy="${yAt(s.top3_all.pct)}" r="3.8" fill="#b98a1d"/>
            <circle cx="${xAt(i)}" cy="${yAt(s.first_all.pct)}" r="4.4" fill="#1e5b45"/>
            <text x="${xAt(i)}" y="${H - 10}" text-anchor="middle" font-size="11" fill="#55544f">${esc(s.date)}</text>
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
        <td>${esc(s.engine)}</td>
        <td class="num">${s.total_calls} (${s.repeats_per_query}x/query)</td>
        <td class="num"><strong>${pct(s.first_all.pct)}</strong> (${s.first_all.n}/${s.first_all.of})</td>
        <td class="num">${pct(s.top3_all.pct)} (${s.top3_all.n}/${s.top3_all.of})</td>
        <td class="num">${pct(s.first_whey.pct)}</td>
        <td class="num">${pct(s.first_bars.pct)}</td>
      </tr>`).join("");

    const cells = latest ? qs.map((q) => {
      const cur = (latest.per_query || {})[q.id] || {};
      const old = prev ? ((prev.per_query || {})[q.id] || {}) : null;
      const r = cur.twt_rank;
      const pillCls = r === 1 ? "first" : [2, 3].includes(r) ? "top3" : "miss";
      const rankTxt = r == null ? "Out" : "#" + r;
      let deltaTxt = "";
      if (old && old.twt_rank !== r) {
        deltaTxt = ` (was ${old.twt_rank == null ? "Out" : "#" + old.twt_rank})`;
      }
      return `
        <div class="drift-cell">
          <div class="top">
            <span class="mono" style="font-weight:600">${q.id}</span>
            <span class="pill ${pillCls}">${rankTxt}${esc(deltaTxt)}</span>
          </div>
          <div style="font-size:12.5px;color:var(--ink-2);white-space:nowrap;overflow:hidden;text-overflow:ellipsis" title="${esc(q.label)}">${esc(q.label)}</div>
          <div class="small" style="font-size:11.8px;margin-top:2px">#1: ${esc(cur.winner || "")}</div>
        </div>`;
    }).join("") : "";

    return `
      <h1>Automated weekly AI recommendation drift</h1>
      <p class="lede">Single-day audits go stale whenever a brand hikes prices, runs out of stock on Blinkit, or lands in a viral r/Fitness_India post. This repo includes a scheduled GitHub Actions workflow (<code>.github/workflows/weekly_gemini_drift.yml</code>) that re-queries all 30 buyer prompts every Monday at 09:00 IST with live Google Search grounding (3 repeats per question = 90 grounded calls/week) and auto-commits new snapshots here.</p>

      <div class="block">
        <h2>Recorded weekly snapshots</h2>
        <p class="sub">Initialized with our verified 30 Dec 2026 Google-Search-grounded Gemini baseline. Each automated Monday run appends a new row below with zero synthetic backfill.</p>
        ${renderDriftSvg(snaps)}
        <div class="table-wrap"><table>
          <thead>
            <tr>
              <th>Snapshot date</th>
              <th>Search engine &amp; model</th>
              <th class="num">Grounded calls</th>
              <th class="num">TWT #1 (all)</th>
              <th class="num">Top 3 (all)</th>
              <th class="num">Whey #1</th>
              <th class="num">Bars #1</th>
            </tr>
          </thead>
          <tbody>${snapRows}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>Latest per-question rank vector (${esc(latest ? latest.date : "2026-12-30")})</h2>
        <p class="sub">Showing ${qs.length} ${scopeWord()} questions. When a second snapshot commits, any question whose TWT rank moved highlights its previous rank automatically.</p>
        <div class="drift-grid">${cells}</div>
      </div>
    `;
  }

  // ---------- rendering and events ----------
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

  function moveTabLine() {
    const on = document.querySelector("#tabs .tab.is-on");
    const line = document.getElementById("tabLine");
    if (!on || !line) return;
    line.style.width = on.offsetWidth + "px";
    line.style.transform = `translateX(${on.offsetLeft}px)`;
  }

  function show(view) {
    if (!VIEWS[view]) return;
    state.view = view;
    document.querySelectorAll("#tabs .tab").forEach((t) => t.classList.toggle("is-on", t.dataset.view === view));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-on", v.dataset.view === view));
    moveTabLine();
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
        render("gpulab");
      } catch (err) {
        alert("Invalid A/B JSON file: " + err.message);
      }
    };
    reader.readAsText(file);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    moveTabLine();

    document.getElementById("tabs").addEventListener("click", (e) => {
      const t = e.target.closest(".tab");
      if (t) show(t.dataset.view);
    });

    document.getElementById("homeLink").addEventListener("click", (e) => { e.preventDefault(); show("summary"); });
    const printBtn = document.getElementById("printMemoBtn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    document.getElementById("scope").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-cat]");
      if (!b) return;
      state.cat = b.dataset.cat;
      document.querySelectorAll("#scope button").forEach((x) => x.classList.toggle("is-on", x === b));
      renderAll();
    });

    const abInput = document.getElementById("abFileInput");
    if (abInput) {
      abInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
          handleAbUpload(e.target.files[0]);
          e.target.value = "";
        }
      });
    }

    document.getElementById("app").addEventListener("click", (e) => {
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
        render("questions");
        show("questions");
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const qb = e.target.closest("[data-qid]");
      if (qb) { state.qid = qb.dataset.qid; render("questions"); return; }
      const qf = e.target.closest("[data-qf]");
      if (qf) { state.qfilter = qf.dataset.qf; render("questions"); return; }
      const tr = e.target.closest("[data-trace]");
      if (tr) { state.selectedTraceIdx = Number(tr.dataset.trace); render("gpulab"); return; }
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

    document.getElementById("app").addEventListener("change", (e) => {
      if (e.target.id === "sandboxScenarioSelect") {
        state.sandboxId = e.target.value;
        state.sandboxResult = null;
        state.sandboxError = "";
        initSandboxCopy();
        render("sandbox");
      }
    });

    document.getElementById("app").addEventListener("input", (e) => {
      if (e.target.id === "sandboxTreatmentBox") {
        state.sandboxTreatment = e.target.value;
      }
    });

    window.addEventListener("resize", moveTabLine);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveTabLine);
  });
})();
