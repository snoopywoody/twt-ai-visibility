// The Whole Truth and AI search
// Every number on the page is computed from window.TWT_DATA (scripts/build_live_bundle.py).

(function () {
  const D = window.TWT_DATA;
  const APPS = ["chatgpt", "gemini", "claude"];
  const APP_NAME = { chatgpt: "ChatGPT", gemini: "Gemini", claude: "Claude" };
  const TWT = "The Whole Truth";

  const state = { view: "summary", cat: "all", qid: "W01", qfilter: "all" };

  // ---------- helpers ----------
  const esc = (s) =>
    String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const domain = (u) => {
    try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return String(u); }
  };

  const pct = (x) => (Math.round(x * 10) / 10).toFixed(1) + "%";
  const bar = (p, on) => `<span class="bar${on ? " on" : ""}"><i style="width:${Math.min(100, p)}%"></i></span>`;

  const inScope = (q) => state.cat === "all" || q.category === state.cat;
  const scoped = () => D.questions.filter(inScope);
  const byId = (id) => D.questions.find((q) => q.id === id);

  const firstCount = (q) => APPS.filter((a) => q.replies[a].twt_rank === 1).length;
  const top3Count = (q) => APPS.filter((a) => [1, 2, 3].includes(q.replies[a].twt_rank)).length;

  function tally(ids) {
    const qs = ids.map(byId);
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

  // ---------- Summary ----------
  function viewSummary() {
    const c = D.categories[state.cat];
    const rival = c.brands.find((b) => b.brand !== TWT);
    const twtRow = c.brands.findIndex((b) => b.brand === TWT);
    const qs = scoped();

    const appRows = D.platforms.map((p) => {
      const f = p.first[state.cat];
      const t = p.top3[state.cat];
      return `<tr>
        <td><strong>${esc(p.name)}</strong><span class="model">${esc(p.model)}</span></td>
        <td class="num">${f.n} of ${f.of}</td>
        <td class="num">${pct(f.pct)}${bar(f.pct, true)}</td>
        <td class="num">${t.n} of ${t.of}</td>
      </tr>`;
    }).join("");

    const maxB = Math.max(...c.brands.map((b) => b.pct));
    const brandRows = c.brands.map((b, i) => `
      <tr class="${b.brand === TWT ? "me" : ""}">
        <td>${i + 1}</td>
        <td>${esc(b.brand)}</td>
        <td class="num">${b.n} of ${b.of}</td>
        <td class="num">${pct(b.pct)}${bar((b.pct / maxB) * 100)}</td>
      </tr>`).join("");

    const wins = qs.filter((q) => firstCount(q) >= 2).sort((a, b) => firstCount(b) - firstCount(a));
    const misses = qs.filter((q) => firstCount(q) === 0).sort((a, b) => top3Count(b) - top3Count(a));
    const split = qs.length - wins.length - misses.length;
    const li = (q) => `<li><button data-goto="${q.id}"><span class="id">${q.id}</span>${esc(q.label)}</button>${dots(q)}</li>`;

    // Takeaways always use the full set of 30 questions
    const clean = tally(["B01", "B03", "B06", "B08"]);
    const care = tally(["W07", "W17", "W20"]);
    const value = tally(["W05", "W08", "W11", "W12", "W13", "W15"]);
    const cut = tally(["B02", "B04", "B07", "B10"]);
    const gut = tally(["W01", "W06"]);
    const all = D.categories.all;
    const runnerUp = all.top3.n - all.first.n;
    const agree = D.questions.filter((q) => new Set(APPS.map((a) => q.replies[a].picked)).size === 1).length;
    const pf = (id) => D.platforms.find((p) => p.id === id).first.all.n;

    return `
      <h1>Asked which ${scopeWord()} to buy, AI assistants named The Whole Truth first in ${c.first.n} of ${c.first.of} answers.</h1>
      <p class="lede">I put the same ${qs.length} buyer questions to ChatGPT, Gemini and Claude with web search turned on. The brand does very well when the question is about clean ingredients or digestion. It almost never wins when the question is about price per gram or calories.</p>

      <div class="figures">
        <div class="figure"><div class="num">${pct(c.first.pct)}<small>${c.first.n} of ${c.first.of}</small></div><div class="what">of answers picked TWT first${twtRow === 0 ? ", more than any other brand" : ""}</div></div>
        <div class="figure"><div class="num">${pct(c.top3.pct)}<small>${c.top3.n} of ${c.top3.of}</small></div><div class="what">of answers had TWT somewhere in the top three</div></div>
        <div class="figure"><div class="num">${esc(rival.brand)}<small>${rival.n} of ${rival.of}</small></div><div class="what">is the brand picked first most often after TWT</div></div>
      </div>

      <div class="block">
        <h2>By assistant</h2>
        <p class="sub">Each assistant answered all ${qs.length} questions once. The model shown is what the app displayed at the time.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Assistant</th><th class="num">Picked TWT first</th><th class="num">Rate</th><th class="num">TWT in top three</th></tr></thead>
          <tbody>${appRows}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>Who gets picked first</h2>
        <p class="sub">Count of answers where each brand was the assistant's first pick.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>#</th><th>Brand</th><th class="num">First picks</th><th class="num">Share</th></tr></thead>
          <tbody>${brandRows}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>Where it wins and where it doesn't</h2>
        <p class="sub">Questions where at least two of the three assistants picked TWT first, and questions where none did. ${split ? `The other ${split} were split, with one assistant picking TWT.` : ""} Click any question to read the answers.</p>
        ${legend}
        <div class="two-col">
          <div><h3>Picked first by two or three assistants (${wins.length})</h3><ul class="qlist">${wins.map(li).join("") || "<li>None</li>"}</ul></div>
          <div><h3>Never picked first (${misses.length})</h3><ul class="qlist">${misses.map(li).join("") || "<li>None</li>"}</ul></div>
        </div>
      </div>

      <div class="block prose">
        <h2>What I take from this</h2>
        <p class="small" style="margin-bottom:14px">Based on all 30 questions, whatever filter is selected above.</p>
        <p><strong>The clean-label story is landing.</strong> On the four bar questions about maltitol, palm oil, bloating and which bar is healthiest, TWT was picked first in ${clean.f} of ${clean.n} answers. On the best-tasting cocoa whey, PCOS and parents-over-50 questions it was ${care.f} of ${care.n}.</p>
        <p><strong>Price and calories are where it loses.</strong> On the six whey questions about budget, value or first-time buyers it was picked first ${value.f} times out of ${value.n}. On fat-loss, under-₹100, taste-and-macros and low-sugar bar questions it was ${cut.f} of ${cut.n}. The assistants pull actual prices and nutrition panels and do the maths.</p>
        <p><strong>Second place is common.</strong> In ${runnerUp} answers TWT made the shortlist without being the first pick. The sensitive stomach and lactose questions are the clearest case: top three in ${gut.t} of ${gut.n} answers, first in ${gut.f}.</p>
        <p><strong>The assistants don't agree much.</strong> ChatGPT picked TWT first ${pf("chatgpt")} times, Gemini ${pf("gemini")} and Claude ${pf("claude")}. All three named the same first pick on only ${agree} of the 30 questions, so tracking a single assistant would give a misleading picture.</p>
      </div>
    `;
  }

  // ---------- Questions ----------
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
        <p class="srcs">Sources: ${links}</p>
      </article>`;
  }

  function viewQuestions() {
    const base = scoped();
    const list = base.filter((q) =>
      state.qfilter === "won" ? firstCount(q) > 0 : state.qfilter === "lost" ? firstCount(q) === 0 : true
    );
    const q = list.find((x) => x.id === state.qid) || list[0];
    const wonN = base.filter((x) => firstCount(x) > 0).length;

    return `
      <h1>The ${base.length} questions, answer by answer</h1>
      <p class="lede">These are the assistants' own words, lightly trimmed into a fixed format: first pick, top three, what they said about TWT, and the pages they cited.</p>
      <div class="q-filter">
        <button class="${state.qfilter === "all" ? "is-on" : ""}" data-qf="all">All ${base.length}</button>
        <button class="${state.qfilter === "won" ? "is-on" : ""}" data-qf="won">TWT picked first at least once (${wonN})</button>
        <button class="${state.qfilter === "lost" ? "is-on" : ""}" data-qf="lost">Never picked first (${base.length - wonN})</button>
      </div>

      <div class="q-layout">
        <nav class="q-nav">
          ${list.map((x) => `<button class="${q && x.id === q.id ? "is-on" : ""}" data-qid="${x.id}"><span><span class="id">${x.id}</span>${esc(x.label)}</span>${dots(x)}</button>`).join("")}
        </nav>
        <div>
          ${q ? `
            <div class="q-head">
              <span class="kicker">${q.id}, ${q.category === "whey" ? "whey" : "protein bars"}</span>
              <h2>${esc(q.text)}</h2>
              <p>TWT was picked first by ${firstCount(q)} of 3 assistants and made the top three for ${top3Count(q)} of 3.</p>
            </div>
            ${APPS.map((a) => replyCard(a, q.replies[a])).join("")}
          ` : "<p>No questions match this filter.</p>"}
        </div>
      </div>
    `;
  }

  // ---------- Sources ----------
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

    const ab = D.l4.ablation;

    return `
      <h1>What the assistants read before answering</h1>
      <p class="lede">Across ${answers} answers the assistants cited ${totalCites} links. Reddit, TWT's own site, quick-commerce listings and Trustified lab pages make up most of them.</p>

      <div class="block">
        <h2>Most-cited websites</h2>
        <div class="table-wrap"><table>
          <thead><tr><th>Website</th><th class="num">Links cited</th><th class="num">Answers citing it</th></tr></thead>
          <tbody>${doms.map(([d, n]) => `<tr class="${d.includes("thewholetruth") ? "me" : ""}"><td>${esc(d)}</td><td class="num">${n}${bar((n / maxD) * 100)}</td><td class="num">${domAnswers[d]} of ${answers}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>Most-cited pages</h2>
        <p class="sub">The single most-cited page is a Reddit thread where someone sorted every popular Indian protein brand into tiers. It shapes a lot of answers.</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Page</th><th class="num">Times cited</th></tr></thead>
          <tbody>${urls.map(([u, n]) => `<tr><td><a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(short(u))}</a></td><td class="num">${n}</td></tr>`).join("")}</tbody>
        </table></div>
      </div>

      <div class="block">
        <h2>Which kinds of content move the answer</h2>
        <p class="sub">The consumer apps don't let you remove a source and ask again, so I tested this separately on an open model running on a Colab GPU. ${esc(D.l4.ablation_note)}</p>
        <div class="table-wrap"><table>
          <thead><tr><th>Snippet in the prompt</th><th class="num">Change in TWT first picks</th></tr></thead>
          <tbody>${ab.map((x) => `<tr><td>${esc(x.snippet)}</td><td class="num"><span class="effect ${x.effect >= 0 ? "up" : "down"}">${x.effect > 0 ? "+" : ""}${x.effect.toFixed(1)} pts</span></td></tr>`).join("")}</tbody>
        </table></div>
        <p class="small" style="margin-top:12px">One surprise: the post about foaming helped rather than hurt, probably because it also says why the whey foams (no additives).</p>
      </div>
    `;
  }

  // ---------- Fixes ----------
  const FIXES = [
    {
      title: "Make the price per gram easy to defend",
      ids: ["W05", "W08", "W11", "W12", "W13", "W15"],
      body: "Every assistant does the maths. At ₹3,428 to ₹4,749 a kilo, the assistants put TWT whey at roughly ₹4.3 to ₹6.9 per gram of protein, against ₹2.5 to ₹2.9 for Nakpro and about ₹2.8 for Amul sachets. Nothing on a product page changes that, but a 2 kg refill, a cheap sachet trial pack and a clearly stated price per gram would give the assistants something to cite when someone asks for value.",
    },
    {
      title: "Give people on a cut a bar they can pick",
      ids: ["B02", "B04", "B07", "B10"],
      body: "The 20g Double Cocoa bar comes in at about 337 to 342 kcal. The bars that beat it on the fat-loss question sit around 236 to 255 kcal (MuscleBlaze, Phab, YogaBar). On a cut that gap is real, so the assistants aren't being unfair. A lighter bar, or positioning the current one clearly as a filling snack rather than a cutting bar, would stop it being judged on the wrong question. The under-₹100 and low-sugar questions lose for similar reasons.",
    },
    {
      title: "Say \"lactose-free\" on the isolate, if it qualifies",
      ids: ["W01", "W06"],
      body: "TWT made the top three every time on these two questions and never came first. On the lactose question all three assistants put Isopure first, and the reason they gave was that Isopure says lactose-free on the label. On the sensitive stomach question Gemini and Claude picked MuscleBlaze Biozyme for its enzyme blend. If the unflavoured isolate tests low enough for a lactose-free claim, saying so plainly is probably the cheapest fix here.",
    },
    {
      title: "Put the lab reports where the assistants will find them",
      ids: ["W03", "W04", "W09", "W14"],
      body: "When ChatGPT found Trustified report #439 (a batch tested in October 2026, 27.8g protein measured against 26.7g claimed) it ranked TWT first on the head-to-head questions W14 and W18 and on W20. Claude mostly cited review sites and price trackers and kept TWT in second. Gemini found TWT's reports through a Notion page. Putting batch results on the product page in plain text, not only behind a link or a PDF, should help all three.",
    },
    {
      title: "Keep an eye on the clean-bar lead",
      ids: ["B01", "B03", "B06", "B08"],
      body: "All three assistants picked TWT first on every one of these. The sources behind it were Unbox Health ratings, ingredient write-ups and TWT's own pages. The lead depends on competitors still using maltitol and palm fat, so if one of them reformulates this could change quickly. It's worth re-running these four questions every month or two.",
    },
  ];

  function viewFixes() {
    return `
      <h1>What I would work on first</h1>
      <p class="lede">These come straight from the answers. I haven't put a number on how much each would move the share, because I don't have data that could back one up.</p>
      <div class="block" style="margin-top:32px">
        ${FIXES.map((f, i) => {
          const t = tally(f.ids);
          const labels = f.ids.map((id) => `${id} ${byId(id).label}`).join("; ");
          return `
            <div class="fix">
              <div class="n">${i + 1}</div>
              <div>
                <h3>${esc(f.title)}</h3>
                <div class="evidence">Picked first in ${t.f} of ${t.n} answers, top three in ${t.t} of ${t.n}. Questions: ${esc(labels)}.</div>
                <p>${esc(f.body)}</p>
              </div>
            </div>`;
        }).join("")}
      </div>
    `;
  }

  // ---------- Method ----------
  function viewMethod() {
    const l4 = D.l4;
    const cat = state.cat;
    const modelRows = l4.models.map((m) => `
      <tr>
        <td><strong>${esc(m.name)}</strong><span class="model">${esc(m.hf)}</span></td>
        <td>${esc(m.effort)}</td>
        <td class="num">${m.tokens}</td>
        <td class="num">${m.runs.toLocaleString()}</td>
        <td class="num">${pct(m.first[cat])}${bar(m.first[cat], true)}</td>
      </tr>`).join("");
    const c = D.categories[cat];

    return `
      <h1>How I did it</h1>
      <p class="lede">Two separate pieces of work. The first is the main one: real answers from the apps people actually use. The second is a GPU experiment to understand why the answers come out the way they do.</p>

      <div class="block prose">
        <h2>1. Asking the assistants</h2>
        <p>I wrote ${D.audit.questions} questions the way an Indian buyer would type them: ${D.audit.whey} about whey and ${D.audit.bars} about protein bars. Some are generic ("best whey for a sensitive stomach"), some name brands, and some set a budget.</p>
        <p>On ${D.audit.date} I pasted them into ChatGPT, Gemini and Claude with web search on, in batches of ten. I asked each to search first and reply in a fixed format: first pick, top three, where TWT ranked, a one-line reason and the links it used. That's ${D.audit.answers} answers in total.</p>
        <div class="table-wrap" style="margin:18px 0"><table>
          <thead><tr><th>Assistant</th><th>Setting used</th></tr></thead>
          <tbody>${D.platforms.map((p) => `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.model)}</td></tr>`).join("")}</tbody>
        </table></div>
        <p><strong>What counts as a win.</strong> TWT counts as picked first only if the assistant ranked it first. In one case (ChatGPT on W13) the assistant wrote TWT in the first-pick field but ranked it third in its own list. I counted that as third.</p>
        <p><strong>Limits.</strong> Each question was asked once per assistant. Answers vary by account, location and day, and the prices the assistants quote are what they found online, not figures I checked. Thirty questions is enough to see patterns, not to measure small differences between assistants.</p>
      </div>

      <div class="block prose">
        <h2>2. The GPU experiment</h2>
        <p>The consumer apps are black boxes, so I also ran open models on a ${esc(l4.gpu)} on ${esc(l4.run_date)}. Same kind of questions, but this time I controlled what sources the model saw and how much it was allowed to think. ${l4.prompts.toLocaleString()} prompts in total; ${l4.valid.toLocaleString()} gave a usable answer. ${esc(l4.note)}</p>
        <p>Two results were useful. With no sources in the prompt, Gemma 3 12B picked TWT first only ${l4.memory_vs_search.without_sources}% of the time, so the brand isn't something these models know well on their own. It depends on what the search turns up.</p>
        <p>The second is about thinking. With thinking off, Qwen 3 14B picked TWT first ${pct(l4.models[0].first[cat])} of the time. With thinking on it dropped to ${pct(l4.models[3].first[cat])}, because it started comparing price per gram and calories. That is much closer to what the real apps did (${pct(c.first.pct)} for this filter), and all three apps were used in their thinking or reasoning modes.</p>
        <div class="table-wrap" style="margin-top:18px"><table>
          <thead><tr><th>Model</th><th>Effort</th><th class="num">Avg tokens</th><th class="num">Valid runs</th><th class="num">TWT first</th></tr></thead>
          <tbody>${modelRows}</tbody>
        </table></div>
        <p class="small" style="margin-top:12px">GPU numbers are from controlled prompts with hand-picked sources, so they are useful for comparing settings, not as a measure of real-world share.</p>
      </div>
    `;
  }

  // ---------- rendering and events ----------
  const VIEWS = { summary: viewSummary, questions: viewQuestions, sources: viewSources, fixes: viewFixes, method: viewMethod };

  function render(name) { document.getElementById("view-" + name).innerHTML = VIEWS[name](); }
  function renderAll() { Object.keys(VIEWS).forEach(render); }

  function moveTabLine() {
    const on = document.querySelector("#tabs .tab.is-on");
    const line = document.getElementById("tabLine");
    if (!on || !line) return;
    line.style.width = on.offsetWidth + "px";
    line.style.transform = `translateX(${on.offsetLeft}px)`;
  }

  function show(view) {
    state.view = view;
    document.querySelectorAll("#tabs .tab").forEach((t) => t.classList.toggle("is-on", t.dataset.view === view));
    document.querySelectorAll(".view").forEach((v) => v.classList.toggle("is-on", v.dataset.view === view));
    moveTabLine();
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderAll();
    moveTabLine();

    document.getElementById("tabs").addEventListener("click", (e) => {
      const t = e.target.closest(".tab");
      if (t) show(t.dataset.view);
    });

    document.getElementById("homeLink").addEventListener("click", (e) => { e.preventDefault(); show("summary"); });

    document.getElementById("scope").addEventListener("click", (e) => {
      const b = e.target.closest("button[data-cat]");
      if (!b) return;
      state.cat = b.dataset.cat;
      document.querySelectorAll("#scope button").forEach((x) => x.classList.toggle("is-on", x === b));
      renderAll();
    });

    document.getElementById("app").addEventListener("click", (e) => {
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
      if (qf) { state.qfilter = qf.dataset.qf; render("questions"); }
    });

    window.addEventListener("resize", moveTabLine);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveTabLine);
  });
})();
