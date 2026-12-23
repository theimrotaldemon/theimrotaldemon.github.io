/* LEARN & FUN — app: routing, views, search and filters.
   Content comes from js/data.js; drawings from js/art.js. */
{
  const S = window.SITE;
  const { art, hero, PAL, gallery } = window.ART;
  const app = document.getElementById("app");

  /* ---------- helpers ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const slugify = s => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmtMonth = d => { if (!d) return ""; const [y, m] = String(d).split("-"); return m ? `${MONTHS[+m - 1]} ${y}` : y; };
  const fmtDay = d => { if (!d) return ""; const [y, m, dd] = String(d).split("-"); return dd ? `${+dd} ${MONTHS[+m - 1]} ${y}` : fmtMonth(d); };
  const catOf = id => S.categories.find(c => c.id === id) || { id, name: id, blurb: "" };
  const colorOf = id => (PAL[id] || PAL.python).bg;
  const byDate = (a, b) => String(b.date || "").localeCompare(String(a.date || ""));
  const projects = S.projects.slice().sort(byDate);
  const techs = (() => {
    const m = new Map();
    projects.forEach(p => p.tech.forEach(t => m.set(t, (m.get(t) || 0) + 1)));
    return [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([name, n]) => ({ name, n, id: slugify(name) }));
  })();
  const stClass = s => (/complete|built|main/i.test(s) ? "c" : /progress/i.test(s) ? "p" : "x");
  const isDone = p => /complete|built/i.test(p.status);
  const ico = {
    arrow: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    check: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    search: `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="2"/></svg>`,
    code: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    user: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    play: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9v6l5-3z" fill="currentColor"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="9" r="2.5" fill="currentColor"/></svg>`,
    page: `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 3h8l4 4v14H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`
  };
  const store = {
    get(k, d) { try { const v = localStorage.getItem("lf-" + k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem("lf-" + k, JSON.stringify(v)); } catch { /* storage unavailable */ } }
  };
  const toastEl = document.getElementById("toast");
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("show"), 2400);
  }
  async function copy(text, label) {
    try { await navigator.clipboard.writeText(text); toast(`${label} copied`); }
    catch { toast("Copy was blocked here. Select the text and press Ctrl+C."); }
  }

  /* ---------- search ---------- */
  const tokens = q => String(q || "").toLowerCase().split(/\s+/).filter(Boolean);
  const hay = p => [p.title, p.summary, p.overview, p.tech.join(" "), catOf(p.category).name, p.status, p.level || "", p.features.join(" "), fmtMonth(p.date)].join(" ").toLowerCase();
  function score(p, toks) {
    if (!toks.length) return 1;
    const h = hay(p), t = p.title.toLowerCase(), te = p.tech.join(" ").toLowerCase();
    let s = 0;
    for (const k of toks) {
      if (!h.includes(k)) return 0;
      s += 1 + (t.includes(k) ? 5 : 0) + (t.startsWith(k) ? 3 : 0) + (te.includes(k) ? 2 : 0);
    }
    return s;
  }
  function hl(text, toks) {
    const raw = String(text ?? "");
    if (!toks.length) return esc(raw);
    const re = new RegExp("(" + toks.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")", "ig");
    return raw.split(re).map((part, i) => (i % 2 ? `<mark>${esc(part)}</mark>` : esc(part))).join("");
  }

  /* ---------- shared pieces ---------- */
  const thumb = (p, v) => p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : art(p, v);
  function card(p, i = 0, toks = [], showStar = false, big = false) {
    const c = catOf(p.category);
    const pic = big && !p.image ? art(p, 2).replace('preserveAspectRatio="xMidYMid slice"', 'preserveAspectRatio="xMidYMid meet"') : thumb(p, 2);
    return `<article class="card" style="animation-delay:${Math.min(i, 8) * 50}ms">
      <div class="thumb"${big ? ` style="background:${(PAL[p.category] || PAL.python).b}"` : ""}>${pic}</div>
      ${p.play ? `<span class="star">▶ Playable</span>` : showStar && p.featured ? `<span class="star">Featured</span>` : ""}
      <span class="go">${ico.arrow}</span>
      <div class="body">
        <div class="meta"><span class="tag"><i class="dot" style="background:${colorOf(p.category)}"></i>${esc(c.name)}</span>${p.date ? `<span>${esc(fmtMonth(p.date))}</span>` : ""}<span class="st ${stClass(p.status)}">${esc(p.status)}</span></div>
        <h3><a href="#project-${esc(p.slug)}">${hl(p.title, toks)}</a></h3>
        <p>${hl(p.summary, toks)}</p>
        <div class="tags">${p.tech.slice(0, 4).map(t => `<span class="tag">${hl(t, toks)}</span>`).join("")}${p.tech.length > 4 ? `<span class="tag">+${p.tech.length - 4}</span>` : ""}</div>
      </div>
    </article>`;
  }
  const catCount = id => projects.filter(p => p.category === id).length;
  const catTiles = () => S.categories.map(c => `<a class="cat" href="#cat-${esc(c.id)}"><span class="sw">${art({ slug: c.id + "-tile", title: c.name, category: c.id }, 2)}</span><span><b>${esc(c.name)}</b><span>${catCount(c.id)} project${catCount(c.id) === 1 ? "" : "s"}</span></span></a>`).join("");
  const cta = () => `<section class="ctaband band"><div class="wrap"><div><h2>Building something similar?</h2><p>Questions, ideas and collaborations are always welcome.</p></div><a class="btn" href="#contact">Get in touch <span class="arr">${ico.arrow}</span></a></div></section>`;

  /* ---------- views ---------- */
  const views = {};

  views.home = () => {
    const feat = projects.filter(p => p.featured).slice(0, 6);
    const fresh = projects.filter(p => !p.featured).slice(0, 6);
    const done = projects.filter(isDone).length;
    return `<section class="hero"><div class="hero-in">
      <div class="hero-copy rise">
        <span class="pill"><i></i>${esc(S.owner.available)}</span>
        <h1>LEARN <span class="amp">&amp;</span> FUN</h1>
        <p class="kicker">${esc(S.owner.name)} · software, robotics and research</p>
        <p class="lead">${esc(S.owner.intro)}</p>
        <div class="cta"><a class="btn" href="#projects">Explore projects <span class="arr">${ico.arrow}</span></a><a class="btn ghost" href="#about">About me</a></div>
        <div class="stats"><div><b>${projects.length}</b><span>projects</span></div><div><b>${S.categories.length}</b><span>categories</span></div><div><b>${techs.length}</b><span>tools and technologies</span></div><div><b>${done}</b><span>built</span></div></div>
      </div>
      <div class="hero-art">${hero()}</div>
    </div></section>

    <section class="band"><div class="wrap">
      <div class="sh"><div><h2>One workshop, every kind of build</h2><p>Every project lives in a category. Pick one to see everything I have built there.</p></div><a class="btn ghost sm" href="#projects">All projects <span class="arr">${ico.arrow}</span></a></div>
      <div class="cats">${catTiles()}</div>
    </div></section>

    <section class="band" style="background:var(--panel)"><div class="wrap">
      <div class="sh"><div><h2>Featured projects</h2><p>The builds I am proudest of, from Windows desktop apps to an Arduino robot car.</p></div></div>
      <div class="feat">${feat.map((p, i) => card(p, i, [], false, i === 0)).join("")}</div>
    </div></section>

    <section class="band"><div class="wrap">
      <div class="sh"><div><h2>More from the lab</h2><p>Smaller builds, experiments and research.</p></div><a class="btn ghost sm" href="#projects">See everything <span class="arr">${ico.arrow}</span></a></div>
      <div class="grid">${fresh.map((p, i) => card(p, i)).join("")}</div>
    </div></section>

    <section class="band blue"><div class="wrap">
      <div class="sh"><div><h2>Learning is the project</h2><p>Every build follows the same loop. Mistakes are part of the plan.</p></div><a class="btn sm" href="#learning">See my roadmap <span class="arr">${ico.arrow}</span></a></div>
      ${loop()}
    </div></section>
    ${cta()}`;
  };

  const loop = () => `<div class="loop">${[
    ["Learn", "Read, watch and ask until the idea makes sense."],
    ["Build", "Turn it into a working prototype as early as possible."],
    ["Break", "Test the edges, find what fails and fix it."],
    ["Share", "Write it up so the next learner goes faster."]
  ].map(([b, p]) => `<div><b>${b}</b><p>${p}</p></div>`).join("")}</div>`;

  /* projects page: state lives here so filters survive page changes */
  const F = Object.assign({ q: "", cat: "all", status: "all", tech: "all", sort: "order" }, store.get("filters", {}));
  if (!["order", "az", "rel"].includes(F.sort)) F.sort = "order";
  if (F.cat !== "all" && !S.categories.some(c => c.id === F.cat)) F.cat = "all";
  if (F.tech !== "all" && !techs.some(t => t.name === F.tech)) F.tech = "all";

  views.projects = () => {
    const statuses = [...new Set(projects.map(p => p.status))];
    return `<section class="ph"><div class="wrap rise">
      <div class="crumbs"><a href="#home">Home</a><span>/</span><span>Projects</span></div>
      <h1>All projects</h1>
      <p class="lead">${projects.length} builds across ${S.categories.length} categories. Search by name, tool or idea, or narrow it down with the filters.</p>
    </div></section>
    <div class="tools"><div class="wrap">
      <div class="row">
        <label class="search">${ico.search}<input id="q" type="search" placeholder="Search, e.g. ESP32, CustomTkinter, PSX" value="${esc(F.q)}" aria-label="Search projects" autocomplete="off"><button class="clr" id="clr" type="button" aria-label="Clear search" ${F.q ? "" : "hidden"}>×</button></label>
        <select class="sel" id="fStatus" aria-label="Filter by status"><option value="all">Any status</option>${statuses.map(s => `<option ${F.status === s ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
        <select class="sel" id="fTech" aria-label="Filter by technology"><option value="all">Any technology</option>${techs.map(t => `<option value="${esc(t.name)}" ${F.tech === t.name ? "selected" : ""}>${esc(t.name)} (${t.n})</option>`).join("")}</select>
        <select class="sel" id="fSort" aria-label="Sort projects">${[["order", "Featured first"], ["az", "A to Z"], ["rel", "Best match"]].map(([v, l]) => `<option value="${v}" ${F.sort === v ? "selected" : ""}>${l}</option>`).join("")}</select>
      </div>
      <div class="chips" id="chips" role="group" aria-label="Filter by category">
        <button class="chip" type="button" data-cat="all" aria-pressed="${F.cat === "all"}">All <small>${projects.length}</small></button>
        ${S.categories.map(c => `<button class="chip" type="button" data-cat="${esc(c.id)}" aria-pressed="${F.cat === c.id}"><i class="dot" style="background:${colorOf(c.id)}"></i>${esc(c.name)} <small>${catCount(c.id)}</small></button>`).join("")}
      </div>
    </div></div>
    <section class="wrap" style="padding-bottom:96px">
      <div class="result" id="result"></div>
      <div id="list"></div>
    </section>`;
  };

  function filtered() {
    const toks = tokens(F.q);
    let list = projects
      .filter(p => F.cat === "all" || p.category === F.cat)
      .filter(p => F.status === "all" || p.status === F.status)
      .filter(p => F.tech === "all" || p.tech.includes(F.tech))
      .map(p => ({ p, s: score(p, toks) }))
      .filter(x => x.s > 0);
    if (F.sort === "order") list.sort((a, b) => (b.p.featured ? 1 : 0) - (a.p.featured ? 1 : 0));
    else if (F.sort === "az") list.sort((a, b) => a.p.title.localeCompare(b.p.title));
    else if (F.sort === "rel") list.sort((a, b) => b.s - a.s || byDate(a.p, b.p));
    return { list: list.map(x => x.p), toks };
  }

  function drawList() {
    const { list, toks } = filtered();
    const active = [F.q && `“${F.q}”`, F.cat !== "all" && catOf(F.cat).name, F.status !== "all" && F.status, F.tech !== "all" && F.tech].filter(Boolean);
    document.getElementById("result").innerHTML = `<span>Showing <b>${list.length}</b> of ${projects.length} projects${active.length ? " for " + active.map(esc).join(", ") : ""}</span>${active.length ? `<button class="linkbtn" type="button" id="reset">Clear all filters</button>` : ""}`;
    document.getElementById("list").innerHTML = list.length
      ? `<div class="grid">${list.map((p, i) => card(p, i, toks, true)).join("")}</div>`
      : `<div class="empty">${ico.search.replace('width="18" height="18"', 'width="48" height="48"')}<h3>No projects match</h3><p class="muted">Try a shorter search or clear a filter.</p><button class="btn sm" type="button" id="reset2">Clear all filters</button></div>`;
    store.set("filters", F);
    document.querySelectorAll("#chips .chip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.cat === F.cat)));
    const clr = document.getElementById("clr");
    if (clr) clr.hidden = !F.q;
    const plain = F.status === "all" && !F.q;
    const want = plain && F.cat !== "all" && F.tech === "all" ? "cat-" + F.cat
      : plain && F.tech !== "all" && F.cat === "all" ? "tech-" + slugify(F.tech) : "projects";
    if (location.hash.slice(1) !== want && /^(projects|cat-|tech-)/.test(location.hash.slice(1) || "projects")) {
      try { history.replaceState(null, "", "#" + want); } catch { /* sandboxed */ }
      current = want;
    }
  }

  function bindProjects() {
    const q = document.getElementById("q");
    let t;
    q.addEventListener("input", () => { clearTimeout(t); t = setTimeout(() => { F.q = q.value.trim(); drawList(); }, 120); });
    q.addEventListener("keydown", e => { if (e.key === "Escape") { q.value = ""; F.q = ""; drawList(); } });
    document.getElementById("clr").addEventListener("click", () => { q.value = ""; F.q = ""; drawList(); q.focus(); });
    document.getElementById("fStatus").addEventListener("change", e => { F.status = e.target.value; drawList(); });
    document.getElementById("fTech").addEventListener("change", e => { F.tech = e.target.value; drawList(); });
    document.getElementById("fSort").addEventListener("change", e => { F.sort = e.target.value; drawList(); });
    document.getElementById("chips").addEventListener("click", e => {
      const b = e.target.closest(".chip"); if (!b) return;
      F.cat = b.dataset.cat; drawList();
    });
    drawList();
  }

  views.project = slug => {
    const i = projects.findIndex(p => p.slug === slug);
    if (i < 0) return null;
    const p = projects[i], c = catOf(p.category);
    const prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length];
    const related = projects.filter(x => x.category === p.category && x.slug !== p.slug).slice(0, 3);
    const more = related.length ? related : projects.filter(x => x.slug !== p.slug).slice(0, 3);
    const links = [p.links?.code && `<a class="btn" href="${esc(p.links.code)}" target="_blank" rel="noopener">View code <span class="arr">${ico.arrow}</span></a>`, p.links?.demo && `<a class="btn ghost" href="${esc(p.links.demo)}" target="_blank" rel="noopener">Live demo</a>`].filter(Boolean);
    document.title = `${p.title} · LEARN & FUN`;
    return `<section class="band" style="padding-bottom:40px"><div class="wrap">
      <div class="crumbs"><a href="#home">Home</a><span>/</span><a href="#projects">Projects</a><span>/</span><a href="#cat-${esc(c.id)}">${esc(c.name)}</a></div>
      <div class="dhero">
        <div class="rise">
          <span class="tag" style="margin-bottom:14px"><i class="dot" style="background:${colorOf(p.category)}"></i>${esc(c.name)}</span>
          <h1 style="font-size:clamp(34px,4.6vw,56px)">${esc(p.title)}</h1>
          <p class="lead">${esc(p.summary)}</p>
          <dl class="facts"><div><dt>Category</dt><dd>${esc(c.name)}</dd></div><div><dt>Status</dt><dd class="st ${stClass(p.status)}">${esc(p.status)}</dd></div>${p.date ? `<div><dt>Built</dt><dd>${esc(fmtMonth(p.date))}</dd></div>` : ""}${p.level ? `<div><dt>Level</dt><dd>${esc(p.level)}</dd></div>` : ""}${p.tech.length ? `<div><dt>Tools</dt><dd>${p.tech.length}</dd></div>` : ""}</dl>
          <div class="row">${links.join("") || `<a class="btn" href="#contact" data-subject="${esc(p.title)}">Ask about this project <span class="arr">${ico.arrow}</span></a>`}</div>
        </div>
        <div class="art rise" style="animation-delay:.1s">${thumb(p, 2)}</div>
      </div>
    </div></section>
    <section class="wrap" style="padding-bottom:72px"><div class="dcols">
      <div>
        <h2>Overview</h2>
        <p class="bigp">${esc(p.overview)}</p>
        ${p.play && window.GAMES && window.GAMES[p.play] ? `<section class="play" aria-label="Play ${esc(p.title)}"><div class="play-head"><h2>Play it now</h2><span class="tag">Runs in your browser</span></div><p class="muted">${esc(window.GAMES[p.play].hint)}</p><div class="game game-${esc(p.play)}" id="game"></div></section>` : ""}
        <h2>Gallery</h2>
        <div class="gal" id="gal" tabindex="0" aria-label="Project gallery"><figure${p.cover && p.cover.photo ? ' class="ref"' : ""}>${thumb(p, 0)}<figcaption>${esc((p.cover && p.cover.caption) || "Cover")}</figcaption></figure>${(p.concepts || []).map(g => `<figure class="ref"><img src="${esc(g.src)}" alt="${esc(p.title + ": " + g.caption)}" loading="lazy"><figcaption>${esc(g.caption)}</figcaption></figure>`).join("")}${(p.gallery && p.gallery.length ? p.gallery.map(g => `<figure><img src="${esc(g.src)}" alt="${esc(p.title + ": " + g.caption)}" loading="lazy"><figcaption>${esc(g.caption)}</figcaption></figure>`) : gallery(p).map(g => `<figure>${g.svg}<figcaption>${esc(g.caption)}</figcaption></figure>`)).join("")}${(p.references || []).map(g => `<figure class="ref"><img src="${esc(g.src)}" alt="Inspiration image: ${esc(g.credit)}" loading="lazy"><figcaption>Inspiration · ${esc(g.credit)}</figcaption></figure>`).join("")}</div>
        <p class="note" style="margin:-4px 0 8px">${p.gallery && p.gallery.length ? "Screenshots of the real app." : p.cover && p.cover.photo ? "The first image is a photo of the real build; the mock-ups after it are illustrations." : p.cover && p.cover.concept ? `${p.concepts && p.concepts.length ? "The first images are concept designs" : "The first image is a concept design"} for this project, not screenshots of the finished build; the mock-ups after them are illustrations.` : "The cover and mock-ups are illustrations, not real screenshots."}${p.references && p.references.length ? " Images marked Inspiration are by other creators, credited in the caption, and show ideas behind this project, not my build." : ""}</p>
        <div class="galnav"><button type="button" id="gPrev" aria-label="Previous image">←</button><button type="button" id="gNext" aria-label="Next image">→</button></div>
        ${p.features.length ? `<h2>What it does</h2>
        <ul class="feats">${p.features.map(f => `<li>${ico.check}<span>${esc(f)}</span></li>`).join("")}</ul>` : ""}
        ${p.challenge || p.learned ? `<h2>Build notes</h2>
        <div class="story">${p.challenge ? `<div><h3>The hardest part</h3><p>${esc(p.challenge)}</p></div>` : ""}${p.learned ? `<div><h3>What I learned</h3><p>${esc(p.learned)}</p></div>` : ""}</div>` : ""}
      </div>
      <aside class="side">
        ${p.tech.length ? `<div class="box"><h3>Built with</h3><div class="cloud">${p.tech.map(t => `<a href="#tech-${esc(slugify(t))}">${esc(t)}</a>`).join("")}</div></div>` : ""}
        <div class="box"><h3>Questions about ${esc(p.title)}?</h3><p class="muted" style="margin:0">Ask how it works or suggest an improvement.</p><a class="btn sm dark" href="#contact" data-subject="${esc(p.title)}">Send a message</a></div>
      </aside>
    </div></section>
    <section class="band" style="background:var(--panel)"><div class="wrap">
      <div class="sh"><div><h2>${related.length ? "More in " + esc(c.name) : "More projects"}</h2></div><a class="btn ghost sm" href="#cat-${esc(c.id)}">All ${esc(c.name.toLowerCase())} <span class="arr">${ico.arrow}</span></a></div>
      <div class="grid" style="margin-bottom:32px">${more.map((x, k) => card(x, k)).join("")}</div>
      <nav class="pn" aria-label="Project navigation"><a href="#project-${esc(prev.slug)}"><span>← Previous project</span><b>${esc(prev.title)}</b></a><a href="#project-${esc(next.slug)}"><span>Next project →</span><b>${esc(next.title)}</b></a></nav>
    </div></section>`;
  };

  views.learning = () => {
    const cloud = techs.map(t => `<a href="#tech-${esc(t.id)}">${esc(t.name)} <small>${t.n}</small></a>`).join("");
    return `<section class="ph"><div class="wrap rise">
      <div class="crumbs"><a href="#home">Home</a><span>/</span><span>Learning</span></div>
      <h1>Learning roadmap</h1>
      <p class="lead">What I have learned, what I am working on now and what comes next. Each ticked step has a project behind it.</p>
    </div></section>
    <section class="band blue"><div class="wrap"><div class="sh"><div><h2>How I learn</h2><p>A simple loop that turns curiosity into finished projects.</p></div></div>${loop()}</div></section>
    <section class="band"><div class="wrap">
      <div class="sh"><div><h2>Learning tracks</h2><p>Progress is counted from the steps ticked in each track.</p></div></div>
      <div class="tracks">${S.tracks.map((t, i) => {
        const d = t.steps.filter(s => s.done).length, pc = Math.round(d / t.steps.length * 100);
        return `<article class="track rise" style="animation-delay:${i * 80}ms"><h3>${esc(t.name)}</h3><p class="muted" style="margin:0">${esc(t.note)}</p>
          <div class="bar" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(t.name)} progress"><i style="width:${pc}%"></i></div>
          <div class="pct"><span><b>${d}</b> of ${t.steps.length} steps</span><b>${pc}%</b></div>
          <ul class="steps">${t.steps.map(s => `<li class="${s.done ? "d" : ""}"><i></i>${esc(s.t)}</li>`).join("")}</ul></article>`;
      }).join("")}</div>
    </div></section>
    <section class="band" style="background:var(--panel)"><div class="wrap two">
      <div><h2>Now building</h2><p class="muted">What I am working on next.</p><div class="log" style="margin-top:28px">${S.journal.map(j => `<article>${j.date ? `<time datetime="${esc(j.date)}">${esc(fmtDay(j.date))}</time>` : ""}<h3>${esc(j.title)}</h3><p>${esc(j.text)}</p></article>`).join("")}</div></div>
      <div><h2>Toolbox</h2><p class="muted">Every tool used across my projects. The number is how many projects use it; pick one to see them.</p><div class="cloud" style="margin-top:28px">${cloud}</div></div>
    </div></section>
    ${cta()}`;
  };

  views.about = () => {
    const done = projects.filter(isDone).length;
    const ini = String(S.owner.initials || "LF");
    return `<section class="band"><div class="wrap">
      <div class="crumbs"><a href="#home">Home</a><span>/</span><span>About</span></div>
      <div class="two" style="align-items:center">
        <div class="portrait rise">${S.owner.photo ? `<img src="${esc(S.owner.photo)}" alt="${esc(S.owner.name)}">` : `<b>${esc(ini.slice(0, 1))}<i>${esc(ini.slice(1))}</i></b>`}</div>
        <div class="rise" style="animation-delay:.1s">
          <span class="tag" style="margin-bottom:16px">${esc(S.owner.role)}</span>
          <h1 style="font-size:clamp(34px,4.6vw,56px)">Hi, I'm ${esc(S.owner.name)}.</h1>
          ${S.owner.about.map(t => `<p class="bigp">${esc(t)}</p>`).join("")}
          <div class="row" style="margin-top:20px"><a class="btn" href="#projects">See my work <span class="arr">${ico.arrow}</span></a><a class="btn ghost" href="#contact">Contact me</a></div>
        </div>
      </div>
      <div class="nums"><div><b>${projects.length}</b><span>projects built</span></div><div><b>${done}</b><span>built</span></div><div><b>${S.categories.length}</b><span>categories</span></div><div><b>${techs.length}</b><span>tools used</span></div></div>
    </div></section>
    <section class="band" style="background:var(--panel)"><div class="wrap">
      <div class="sh"><div><h2>What I build</h2><p>Four areas I keep coming back to.</p></div></div>
      <div class="journey">${S.journey.map(j => `<div><b>${esc(j.year)}</b><h3>${esc(j.title)}</h3><p>${esc(j.text)}</p></div>`).join("")}</div>
    </div></section>
    <section class="band"><div class="wrap">
      <div class="sh"><div><h2>What I work in</h2><p>Categories I build in, and how many projects each holds.</p></div></div>
      <div class="cats">${catTiles()}</div>
    </div></section>
    ${cta()}`;
  };

  let pendingSubject = "";
  views.contact = () => {
    const o = S.owner;
    const way = (icon, label, val, url, copyable) => `<div class="way"><span class="ic">${icon}</span><span><b>${label}</b>${url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(val)}</a>` : `<span>${esc(val)}</span>`}${copyable ? ` · <button class="copy" type="button" data-copy="${esc(val)}" data-label="${label}">Copy</button>` : ""}</span></div>`;
    const topics = ["A question about a project", "Collaboration idea", "Mentoring or teaching", "Freelance build", "Just saying hello"];
    return `<section class="band"><div class="wrap two">
      <div class="rise">
        <div class="crumbs"><a href="#home">Home</a><span>/</span><span>Contact</span></div>
        <h1 style="font-size:clamp(34px,4.6vw,56px)">Let's build something together</h1>
        <p class="bigp muted">Have a question about a project, an idea to collaborate on or something you would like me to teach? Write a few lines and I will reply.</p>
        <div class="ways" style="margin-top:28px">
          ${o.email ? way(ico.mail, "Email", o.email, "", true) : ""}
          ${o.github ? way(ico.code, "GitHub", o.github, o.githubUrl) : ""}
          ${o.linkedin ? way(ico.user, "LinkedIn", o.linkedin, o.linkedinUrl) : ""}
          ${o.youtube ? way(ico.play, "YouTube", o.youtube, o.youtubeUrl) : ""}
          ${o.location ? way(ico.pin, "Based in", o.location, "") : ""}
        </div>
      </div>
      <div class="rise" style="animation-delay:.1s">
        <form class="form" id="cform" novalidate>
          <div class="f2">
            <div class="fld"><label for="cName">Your name</label><input id="cName" name="name" autocomplete="name" required><span class="err" id="eName"></span></div>
            <div class="fld"><label for="cEmail">Your email</label><input id="cEmail" name="email" type="email" autocomplete="email" required><span class="err" id="eEmail"></span></div>
          </div>
          <div class="fld"><label for="cTopic">Topic</label><select id="cTopic">${topics.map(t => `<option>${t}</option>`).join("")}</select></div>
          <div class="fld"><label for="cMsg">Message</label><textarea id="cMsg" required placeholder="Tell me what you have in mind">${pendingSubject ? esc(`Hi! I have a question about ${pendingSubject}: `) : ""}</textarea><span class="err" id="eMsg"></span></div>
          <button class="btn" type="submit" style="justify-self:start">Prepare message <span class="arr">${ico.arrow}</span></button>
          <div id="cDone" aria-live="polite"></div>
        </form>
      </div>
    </div></section>`;
  };

  function bindContact() {
    const f = document.getElementById("cform");
    if (pendingSubject) { document.getElementById("cTopic").value = "A question about a project"; pendingSubject = ""; }
    const draft = store.get("draft", null);
    if (draft && !document.getElementById("cMsg").value) {
      document.getElementById("cName").value = draft.name || "";
      document.getElementById("cEmail").value = draft.email || "";
      document.getElementById("cMsg").value = draft.msg || "";
    }
    f.addEventListener("input", () => store.set("draft", { name: f.cName.value, email: f.cEmail.value, msg: f.cMsg.value }));
    f.addEventListener("submit", e => {
      e.preventDefault();
      const name = f.cName.value.trim(), email = f.cEmail.value.trim(), msg = f.cMsg.value.trim(), topic = f.cTopic.value;
      const errs = { Name: !name && "Please add your name.", Email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && "Please add a valid email address.", Msg: msg.length < 10 && "Please write at least a short sentence." };
      let first = null;
      for (const k of ["Name", "Email", "Msg"]) {
        document.getElementById("e" + k).textContent = errs[k] || "";
        document.getElementById("c" + k).closest(".fld").classList.toggle("bad", !!errs[k]);
        document.getElementById("c" + k).setAttribute("aria-invalid", String(!!errs[k]));
        if (errs[k] && !first) first = document.getElementById("c" + k);
      }
      if (first) { first.focus(); return; }
      const body = `${msg}\n\n${name}\n${email}`;
      const mailto = `mailto:${S.owner.email}?subject=${encodeURIComponent("LEARN & FUN: " + topic)}&body=${encodeURIComponent(body)}`;
      document.getElementById("cDone").innerHTML = `<div class="done"><b>Your message is ready.</b><span class="muted">Open it in your email app, or copy it and send it to ${esc(S.owner.email)}.</span><pre id="cOut">${esc("Subject: LEARN & FUN: " + topic + "\n\n" + body)}</pre><div class="row"><a class="btn sm" href="${esc(mailto)}">Open in email app</a><button class="btn sm ghost" type="button" id="cCopy">Copy message</button></div></div>`;
      document.getElementById("cCopy").addEventListener("click", () => copy(document.getElementById("cOut").textContent, "Message"));
    });
  }

  views.notfound = () => `<section class="wrap nf"><h1>Page not found</h1><p class="muted">That page does not exist, or the project was renamed.</p><div class="row" style="justify-content:center"><a class="btn" href="#home">Go home</a><a class="btn ghost" href="#projects">Browse projects</a></div></section>`;

  /* ---------- router ---------- */
  let current = null, stopGame = null;
  const TITLES = { home: "LEARN & FUN", projects: "Projects · LEARN & FUN", learning: "Learning · LEARN & FUN", about: "About · LEARN & FUN", contact: "Contact · LEARN & FUN" };

  function route() {
    const h = decodeURIComponent(location.hash.slice(1)) || "home";
    if (h === current) return;
    // plain in-page anchors (e.g. #top, #app) just scroll
    if (!/^(home|projects|learning|about|contact|project-|cat-|tech-)/.test(h) && document.getElementById(h)) {
      document.getElementById(h).scrollIntoView();
      return;
    }
    current = h;
    let html, after, nav = h;
    document.title = TITLES[h] || "LEARN & FUN";
    if (h.startsWith("project-")) { html = views.project(h.slice(8)); nav = "projects"; }
    else if (h.startsWith("cat-")) {
      const id = h.slice(4);
      if (S.categories.some(c => c.id === id)) { Object.assign(F, { cat: id, q: "", status: "all", tech: "all" }); html = views.projects(); after = bindProjects; nav = "projects"; document.title = `${catOf(id).name} · LEARN & FUN`; }
    } else if (h.startsWith("tech-")) {
      const t = techs.find(x => x.id === h.slice(5));
      if (t) { Object.assign(F, { tech: t.name, cat: "all", q: "", status: "all" }); html = views.projects(); after = bindProjects; nav = "projects"; document.title = `${t.name} projects · LEARN & FUN`; }
    } else if (views[h] && h !== "project" && h !== "notfound") {
      html = views[h]();
      if (h === "projects") after = bindProjects;
      if (h === "contact") after = bindContact;
    }
    if (!html) { html = views.notfound(); nav = ""; document.title = "Not found · LEARN & FUN"; }
    app.innerHTML = `<div class="view">${html}</div>`;
    if (after) after();
    if (stopGame) { stopGame(); stopGame = null; }
    if (h.startsWith("project-")) {
      bindGallery();
      const box = document.getElementById("game"), pr = projects.find(x => x.slug === h.slice(8));
      if (box && pr && window.GAMES[pr.play]) stopGame = window.GAMES[pr.play].mount(box);
    }
    document.querySelectorAll("#links a").forEach(a => {
      const on = a.dataset.r === nav;
      a.classList.toggle("on", on);
      if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    closeMenu();
    track(h);
    const root = document.documentElement;
    root.style.scrollBehavior = "auto"; window.scrollTo(0, 0); root.style.scrollBehavior = "";
    app.focus({ preventScroll: true });
  }

  function bindGallery() {
    const g = document.getElementById("gal");
    if (!g) return;
    const step = dir => { const w = g.querySelector("figure").getBoundingClientRect().width + 14; g.scrollBy({ left: dir * w, behavior: "smooth" }); };
    document.getElementById("gPrev").addEventListener("click", () => step(-1));
    document.getElementById("gNext").addEventListener("click", () => step(1));
    g.addEventListener("keydown", e => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
  }

  /* ---------- global UI ---------- */
  const burger = document.getElementById("burger"), links = document.getElementById("links");
  function closeMenu() { links.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Open menu"); }
  burger.addEventListener("click", () => {
    const open = !links.classList.contains("open");
    links.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  document.addEventListener("click", e => {
    const s = e.target.closest("[data-subject]");
    if (s) pendingSubject = s.dataset.subject;
    const c = e.target.closest("[data-copy]");
    if (c) copy(c.dataset.copy, c.dataset.label || "Text");
    if (e.target.closest("#reset, #reset2")) {
      Object.assign(F, { q: "", cat: "all", status: "all", tech: "all" });
      document.getElementById("q").value = ""; document.getElementById("fStatus").value = "all"; document.getElementById("fTech").value = "all";
      drawList();
    }
    if (e.target.closest("#toTop")) { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    const a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href").slice(1) === current) { window.scrollTo({ top: 0, behavior: "smooth" }); closeMenu(); }
  });

  /* search palette */
  const pal = document.getElementById("pal"), palIn = document.getElementById("palIn"), palList = document.getElementById("palList");
  let palSel = 0, palItems = [];
  const PAGES = [["home", "Home", "Start page"], ["projects", "Projects", "Browse and filter every project"], ["learning", "Learning", "Roadmap, notebook and toolbox"], ["about", "About", "Who I am and my journey"], ["contact", "Contact", "Send a message"]];
  function palDraw() {
    const toks = tokens(palIn.value);
    const pages = PAGES.filter(([, n, d]) => toks.every(t => (n + " " + d).toLowerCase().includes(t))).map(([h, n, d]) => ({ h, html: `<span class="sw">${ico.page}</span><span><b>${hl(n, toks)}</b><span>${esc(d)}</span></span>` }));
    const cats = toks.length ? S.categories.filter(c => toks.every(t => c.name.toLowerCase().includes(t))).map(c => ({ h: "cat-" + c.id, html: `<span class="sw"><i class="dot" style="width:14px;height:14px;border-radius:50%;background:${colorOf(c.id)}"></i></span><span><b>${hl(c.name, toks)}</b><span>Category · ${catCount(c.id)} projects</span></span>` })) : [];
    const projs = projects.map(p => ({ p, s: score(p, toks) })).filter(x => x.s > 0).sort((a, b) => b.s - a.s).slice(0, toks.length ? 8 : 5)
      .map(({ p }) => ({ h: "project-" + p.slug, html: `<span class="sw">${art(p, 2)}</span><span><b>${hl(p.title, toks)}</b><span>${esc(catOf(p.category).name)} · ${esc(p.tech.slice(0, 3).join(", "))}</span></span>` }));
    palItems = [...projs, ...cats, ...pages];
    palSel = Math.min(palSel, Math.max(0, palItems.length - 1));
    palList.innerHTML = palItems.length ? palItems.map((it, i) => `<li role="option" aria-selected="${i === palSel}"><a href="#${esc(it.h)}" class="${i === palSel ? "act" : ""}">${it.html}</a></li>`).join("") : `<li class="none">Nothing found for “${esc(palIn.value)}”.</li>`;
  }
  function palOpen() { pal.hidden = false; palIn.value = ""; palSel = 0; palDraw(); setTimeout(() => palIn.focus(), 0); document.body.style.overflow = "hidden"; }
  function palClose() { pal.hidden = true; document.body.style.overflow = ""; }
  document.getElementById("openSearch").addEventListener("click", palOpen);
  document.getElementById("palClose").addEventListener("click", palClose);
  pal.addEventListener("click", e => { if (e.target === pal || e.target.closest("#palList a")) palClose(); });
  palIn.addEventListener("input", () => { palSel = 0; palDraw(); });
  palIn.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!palItems.length) return;
      palSel = (palSel + (e.key === "ArrowDown" ? 1 : -1) + palItems.length) % palItems.length;
      palDraw();
      palList.querySelector(".act")?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && palItems[palSel]) {
      e.preventDefault();
      location.hash = palItems[palSel].h; palClose();
    }
  });
  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.hidden ? palOpen() : palClose(); return; }
    if (e.key === "Escape") { if (!pal.hidden) palClose(); closeMenu(); return; }
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "");
    if (e.key === "/" && !typing && pal.hidden) { e.preventDefault(); const q = document.getElementById("q"); q ? q.focus() : palOpen(); }
  });

  /* footer */
  document.getElementById("footCats").insertAdjacentHTML("beforeend", S.categories.map(c => `<a href="#cat-${esc(c.id)}">${esc(c.name)}</a>`).join(""));
  document.getElementById("footMail").innerHTML = `${esc(S.owner.email)}${S.owner.githubUrl ? `<br><a href="${esc(S.owner.githubUrl)}" target="_blank" rel="noopener" style="color:#c8cde0">${esc(S.owner.github)}</a>` : ""}`;
  document.getElementById("footTag").textContent = S.owner.role;
  document.getElementById("year").textContent = `© ${new Date().getFullYear()} ${S.owner.name} · LEARN & FUN`;

  /* visitor stats: GoatCounter, counting each page of this one-page site separately */
  const gc = S.analytics && S.analytics.goatcounter;
  const gcQueue = [];
  function track(h) {
    if (!gc) return;
    const path = "/" + (h === "home" ? "" : h);
    if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title: document.title });
    else gcQueue.push({ path, title: document.title });
  }
  if (gc && /^[a-z0-9-]+$/i.test(gc) && /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname)) {
    window.goatcounter = { no_onload: true };
    const sc = document.createElement("script");
    sc.async = true;
    sc.src = "https://gc.zgo.at/count.js";
    sc.dataset.goatcounter = `https://${gc}.goatcounter.com/count`;
    sc.onload = () => { while (gcQueue.length) window.goatcounter.count(gcQueue.shift()); };
    document.head.appendChild(sc);
  }

  window.addEventListener("hashchange", route);
  route();
}
