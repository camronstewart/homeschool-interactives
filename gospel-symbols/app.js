/* LDS Symbols — Interactive Reference App for Stewart Homeschooling Resources */
(function () {
  "use strict";

  const DATA = window.LDS_SYMBOLS_DATA || { symbols: [], tags: [] };
  const SYMBOLS = DATA.symbols || [];
  const TAGS = DATA.tags || [];
  const TAG_BY_SLUG = Object.fromEntries(TAGS.map(t => [t.slug, t]));
  const SYMBOL_BY_SLUG = Object.fromEntries(SYMBOLS.map((s, idx) => [s.slug, { ...s, _idx: idx }]));

  const FAV_KEY = "shr_lds_symbols_favs_v1";
  const THEME_KEY = "shr_lds_symbols_theme_v1";
  const LAYOUT_KEY = "shr_lds_symbols_layout_v1";

  const QUICK_TAGS = ["number", "jesus-christ", "atonement", "covenant", "initiation", "purification", "resurrection", "unity"];

  let state = {
    view: "symbols", // "symbols" | "themes" | "favorites" | "detail"
    activeSlug: null,
    activeTag: null,
    search: "",
    themeSearch: "",
    layout: loadStorage(LAYOUT_KEY, "grid"),
    favs: new Set(loadJsonStorage(FAV_KEY, [])),
    lightboxItems: [],
    lightboxIdx: 0
  };

  // DOM refs
  const els = {
    brandBtn: document.getElementById("brandBtn"),
    navSymbols: document.getElementById("navSymbols"),
    navThemes: document.getElementById("navThemes"),
    navFavorites: document.getElementById("navFavorites"),
    favBadge: document.getElementById("favBadge"),
    themeToggle: document.getElementById("themeToggle"),
    viewSymbols: document.getElementById("viewSymbols"),
    viewThemes: document.getElementById("viewThemes"),
    viewDetail: document.getElementById("viewDetail"),
    searchInput: document.getElementById("searchInput"),
    searchClear: document.getElementById("searchClear"),
    btnGrid: document.getElementById("btnGrid"),
    btnList: document.getElementById("btnList"),
    filterStrip: document.getElementById("filterStrip"),
    resultsMeta: document.getElementById("resultsMeta"),
    symbolGrid: document.getElementById("symbolGrid"),
    emptyState: document.getElementById("emptyState"),
    emptyTitle: document.getElementById("emptyTitle"),
    emptySub: document.getElementById("emptySub"),
    emptyReset: document.getElementById("emptyReset"),
    themeSearchInput: document.getElementById("themeSearchInput"),
    themesGrid: document.getElementById("themesGrid"),
    detailBack: document.getElementById("detailBack"),
    detailPrev: document.getElementById("detailPrev"),
    detailNext: document.getElementById("detailNext"),
    detailFav: document.getElementById("detailFav"),
    detailFavLabel: document.getElementById("detailFavLabel"),
    detailContent: document.getElementById("detailContent"),
    lightbox: document.getElementById("lightbox"),
    lbImg: document.getElementById("lbImg"),
    lbCaption: document.getElementById("lbCaption"),
    lbClose: document.getElementById("lbClose"),
    lbPrev: document.getElementById("lbPrev"),
    lbNext: document.getElementById("lbNext")
  };

  function loadStorage(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
  }
  function saveStorage(key, val) {
    try { localStorage.setItem(key, val); } catch {}
  }
  function loadJsonStorage(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isAllowedUrl(urlStr) {
    try {
      const h = new URL(urlStr).hostname.toLowerCase();
      return h === "lds.org" || h.endsWith(".lds.org") ||
             h === "churchofjesuschrist.org" || h.endsWith(".churchofjesuschrist.org");
    } catch {
      return false;
    }
  }

  // Safe inline markdown renderer: supports **bold**, *italic*, and allowed lds.org / churchofjesuschrist.org links only
  function renderRichText(raw) {
    if (!raw) return "";
    // Extract markdown links first via placeholders so escaping is airtight
    const links = [];
    let text = String(raw).replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, label, url) => {
      if (isAllowedUrl(url)) {
        const idx = links.length;
        links.push({ label, url });
        return `@@LINK_${idx}@@`;
      }
      return label;
    });
    // Also catch bare allowed URLs
    text = text.replace(/https?:\/\/[^\s)"'<>\]]+/g, (url) => {
      if (isAllowedUrl(url)) {
        const idx = links.length;
        links.push({ label: url.replace(/^https?:\/\/(www\.)?/, ""), url });
        return `@@LINK_${idx}@@`;
      }
      return "";
    });

    let safe = escHtml(text);
    safe = safe.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    safe = safe.replace(/\*([^*]+)\*/g, "<em>$1</em>");
    safe = safe.replace(/\n/g, "<br>");

    safe = safe.replace(/@@LINK_(\d+)@@/g, (_, idxStr) => {
      const item = links[Number(idxStr)];
      if (!item) return "";
      return `<a class="lds-link" href="${escHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escHtml(item.label)}</a>`;
    });
    return safe;
  }

  // Theme (Light/Dark)
  function applyTheme(mode) {
    if (mode === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    saveStorage(THEME_KEY, mode);
  }
  applyTheme(loadStorage(THEME_KEY, "light"));

  els.themeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // Favorites
  function saveFavs() {
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...state.favs])); } catch {}
    updateFavBadge();
  }
  function updateFavBadge() {
    const n = state.favs.size;
    els.favBadge.textContent = String(n);
    els.favBadge.hidden = n === 0;
  }
  function toggleFav(slug) {
    if (state.favs.has(slug)) state.favs.delete(slug);
    else state.favs.add(slug);
    saveFavs();
    if (state.view === "detail" && state.activeSlug === slug) {
      updateDetailFavButton(slug);
    } else {
      renderSymbolGrid();
    }
  }

  // Navigation & Hash routing
  function setNavActive(name) {
    for (const btn of [els.navSymbols, els.navThemes, els.navFavorites]) {
      btn.classList.toggle("is-active", btn.dataset.nav === name);
    }
  }

  function showView(viewName, opts = {}) {
    state.view = viewName;
    els.viewSymbols.hidden = !(viewName === "symbols" || viewName === "favorites");
    els.viewThemes.hidden = viewName !== "themes";
    els.viewDetail.hidden = viewName !== "detail";

    if (viewName === "symbols") {
      setNavActive("symbols");
      renderFilterStrip();
      renderSymbolGrid();
      if (!opts.skipHash) setHash(state.activeTag ? `#theme/${state.activeTag}` : "");
    } else if (viewName === "favorites") {
      setNavActive("favorites");
      renderFilterStrip();
      renderSymbolGrid();
      if (!opts.skipHash) setHash("#favorites");
    } else if (viewName === "themes") {
      setNavActive("themes");
      renderThemes();
      if (!opts.skipHash) setHash("#themes");
    } else if (viewName === "detail" && opts.slug) {
      setNavActive("symbols");
      state.activeSlug = opts.slug;
      renderDetail(opts.slug);
      if (!opts.skipHash) setHash(`#symbol/${opts.slug}`);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function setHash(h) {
    if (window.location.hash === h) return;
    if (!h) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    } else {
      window.location.hash = h;
    }
  }

  function handleHash() {
    const h = (window.location.hash || "").replace(/^#/, "");
    if (h.startsWith("symbol/")) {
      const slug = h.slice("symbol/".length);
      if (SYMBOL_BY_SLUG[slug]) {
        showView("detail", { slug, skipHash: true });
        return;
      }
    }
    if (h === "themes") {
      showView("themes", { skipHash: true });
      return;
    }
    if (h === "favorites") {
      showView("favorites", { skipHash: true });
      return;
    }
    if (h.startsWith("theme/")) {
      const slug = h.slice("theme/".length);
      state.activeTag = TAG_BY_SLUG[slug] ? slug : null;
      showView("symbols", { skipHash: true });
      return;
    }
    showView("symbols", { skipHash: true });
  }

  // Filter Strip
  function renderFilterStrip() {
    if (state.view === "favorites") {
      els.filterStrip.innerHTML = "";
      return;
    }
    const chips = [];
    chips.push(`<button type="button" class="chip ${!state.activeTag ? "is-active" : ""}" data-tag="">All <span class="chip-count">${SYMBOLS.length}</span></button>`);

    const shown = new Set();
    if (state.activeTag && TAG_BY_SLUG[state.activeTag]) {
      const t = TAG_BY_SLUG[state.activeTag];
      shown.add(t.slug);
      chips.push(`<button type="button" class="chip is-active" data-tag="${escHtml(t.slug)}">${escHtml(t.name)} <span class="chip-count">${t.count}</span> &times;</button>`);
    }
    for (const slug of QUICK_TAGS) {
      if (shown.has(slug) || !TAG_BY_SLUG[slug]) continue;
      const t = TAG_BY_SLUG[slug];
      shown.add(slug);
      chips.push(`<button type="button" class="chip" data-tag="${escHtml(t.slug)}">${escHtml(t.name)} <span class="chip-count">${t.count}</span></button>`);
    }
    els.filterStrip.innerHTML = chips.join("");
  }

  els.filterStrip.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-tag]");
    if (!btn) return;
    const slug = btn.dataset.tag || null;
    state.activeTag = state.activeTag === slug ? null : slug;
    setHash(state.activeTag ? `#theme/${state.activeTag}` : "");
    renderFilterStrip();
    renderSymbolGrid();
  });

  // Symbol Filtering & Rendering
  function getFilteredSymbols() {
    const q = state.search.trim().toLowerCase();
    return SYMBOLS.filter((s) => {
      if (state.view === "favorites" && !state.favs.has(s.slug)) return false;
      if (state.view !== "favorites" && state.activeTag && !s.tags.includes(state.activeTag)) return false;
      if (!q) return true;
      if (s.name.toLowerCase().includes(q)) return true;
      if ((s.summary || "").toLowerCase().includes(q)) return true;
      for (const tSlug of s.tags) {
        const t = TAG_BY_SLUG[tSlug];
        if (t && t.name.toLowerCase().includes(q)) return true;
      }
      for (const sec of s.sections) {
        if ((sec.title || "").toLowerCase().includes(q)) return true;
      }
      return false;
    });
  }

  function renderSymbolGrid() {
    const items = getFilteredSymbols();
    els.symbolGrid.classList.toggle("is-list", state.layout === "list");
    els.btnGrid.classList.toggle("is-active", state.layout === "grid");
    els.btnList.classList.toggle("is-active", state.layout === "list");

    if (state.view === "favorites") {
      els.resultsMeta.textContent = items.length
        ? `Showing ${items.length} saved favorite${items.length === 1 ? "" : "s"}`
        : "";
    } else if (state.activeTag || state.search.trim()) {
      const parts = [`Showing ${items.length} of ${SYMBOLS.length} symbols`];
      if (state.activeTag && TAG_BY_SLUG[state.activeTag]) {
        parts.push(`Theme: ${TAG_BY_SLUG[state.activeTag].name}`);
      }
      els.resultsMeta.textContent = parts.join(" · ");
    } else {
      els.resultsMeta.textContent = `${SYMBOLS.length} sacred symbols`;
    }

    if (!items.length) {
      els.symbolGrid.innerHTML = "";
      els.emptyState.hidden = false;
      if (state.view === "favorites" && state.favs.size === 0) {
        els.emptyTitle.textContent = "No favorites saved yet";
        els.emptySub.textContent = "Open any symbol and tap Save to build your personal study list.";
      } else {
        els.emptyTitle.textContent = "No matching symbols";
        els.emptySub.textContent = "Try a different search term or clear your active theme filter.";
      }
      return;
    }

    els.emptyState.hidden = true;
    els.symbolGrid.innerHTML = items.map((s) => {
      const isFav = state.favs.has(s.slug);
      const tagPills = s.tags.slice(0, 5).map(sl => TAG_BY_SLUG[sl]?.name).filter(Boolean)
        .map(n => `<span class="mini-tag">${escHtml(n)}</span>`).join("");
      return `<button type="button" class="sym-card" data-slug="${escHtml(s.slug)}" aria-label="${escHtml(s.name)}">
        <div class="sym-thumb">
          <img src="${escHtml(s.img)}" alt="${escHtml(s.name)}" loading="lazy" decoding="async">
        </div>
        <div class="sym-card-foot">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
              <span class="sym-name">${escHtml(s.name)}</span>
              ${isFav ? '<span class="sym-star-dot" aria-label="Saved favorite">&#9733;</span>' : ""}
            </div>
            <p class="sym-list-summary">${escHtml(s.summary)}</p>
            <div class="sym-list-tags">${tagPills}</div>
          </div>
        </div>
      </button>`;
    }).join("");
  }

  els.symbolGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-slug]");
    if (!card) return;
    showView("detail", { slug: card.dataset.slug });
  });

  // Themes View
  function renderThemes() {
    const q = state.themeSearch.trim().toLowerCase();
    const list = q ? TAGS.filter(t => t.name.toLowerCase().includes(q)) : TAGS;
    els.themesGrid.innerHTML = list.map((t) =>
      `<button type="button" class="theme-card" data-theme-slug="${escHtml(t.slug)}">
        <span class="theme-card-name">${escHtml(t.name)}</span>
        <span class="theme-card-count">${t.count}</span>
      </button>`
    ).join("");
  }

  els.themesGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-theme-slug]");
    if (!card) return;
    state.activeTag = card.dataset.themeSlug;
    state.search = "";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    showView("symbols");
  });

  // Symbol Detail View
  function updateDetailFavButton(slug) {
    const isFav = state.favs.has(slug);
    els.detailFav.classList.toggle("is-fav", isFav);
    els.detailFavLabel.textContent = isFav ? "Saved" : "Save";
  }

  function renderDetail(slug) {
    const sym = SYMBOL_BY_SLUG[slug];
    if (!sym) return;

    updateDetailFavButton(slug);

    const prevSym = SYMBOLS[(sym._idx - 1 + SYMBOLS.length) % SYMBOLS.length];
    const nextSym = SYMBOLS[(sym._idx + 1) % SYMBOLS.length];
    els.detailPrev.onclick = () => showView("detail", { slug: prevSym.slug });
    els.detailNext.onclick = () => showView("detail", { slug: nextSym.slug });
    els.detailFav.onclick = () => toggleFav(slug);

    // Build lightbox list for this symbol (inline block images + gallery images)
    const lbItems = [];

    const tagsHtml = sym.tags.map((tslug) => {
      const t = TAG_BY_SLUG[tslug];
      if (!t) return "";
      return `<button type="button" class="detail-tag" data-jump-tag="${escHtml(t.slug)}">${escHtml(t.name)}</button>`;
    }).join("");

    // TOC
    const tocItems = sym.sections.map((sec, i) =>
      `<a class="toc-pill" href="#sec-${i}">${escHtml(sec.title)}</a>`
    );
    if (sym.gallery.length) {
      tocItems.push(`<a class="toc-pill" href="#sec-gallery">Gallery (${sym.gallery.length})</a>`);
    }
    const tocHtml = tocItems.length > 2
      ? `<nav class="toc-card" aria-label="Symbol sections">
           <p class="toc-label">Jump to Section</p>
           <div class="toc-pills">${tocItems.join("")}</div>
         </nav>`
      : "";

    // Sections
    const sectionsHtml = sym.sections.map((sec, i) => {
      const blocksHtml = sec.blocks.map((b) => {
        if (b.t === "quote") {
          return `<blockquote class="blk-quote">
            <p class="blk-quote-text">${renderRichText(b.c)}</p>
            ${b.r ? `<footer class="blk-quote-ref">&mdash; ${renderRichText(b.r)}</footer>` : ""}
          </blockquote>`;
        }
        if (b.t === "bullets") {
          const lines = String(b.c || "").split(/\r?\n/).map(l => l.trim()).filter(Boolean);
          return `<ul class="blk-bullets">${lines.map(l => `<li>${renderRichText(l)}</li>`).join("")}</ul>`;
        }
        if (b.t === "image") {
          const lbIdx = lbItems.length;
          lbItems.push({ img: b.img, caption: b.ref || sym.name });
          return `<figure class="blk-figure">
            <img src="${escHtml(b.img)}" alt="${escHtml(b.ref || sym.name)}" loading="lazy" decoding="async" data-lb="${lbIdx}">
            ${b.ref ? `<figcaption>${renderRichText(b.ref)}</figcaption>` : ""}
          </figure>`;
        }
        return `<p class="blk-p">${renderRichText(b.c)}</p>`;
      }).join("");

      return `<section class="sym-section" id="sec-${i}">
        <h2 class="sym-section-title">${escHtml(sec.title)}</h2>
        ${blocksHtml}
      </section>`;
    }).join("");

    // Gallery
    let galleryHtml = "";
    if (sym.gallery.length) {
      const itemsHtml = sym.gallery.map((g) => {
        const lbIdx = lbItems.length;
        lbItems.push({ img: g.img, caption: g.caption || sym.name });
        return `<figure class="gal-item" data-lb="${lbIdx}">
          <div class="gal-img-wrap">
            <img src="${escHtml(g.img)}" alt="${escHtml(g.caption || sym.name)}" loading="lazy" decoding="async">
          </div>
          ${g.caption ? `<figcaption class="gal-cap">${escHtml(g.caption)}</figcaption>` : ""}
        </figure>`;
      }).join("");
      galleryHtml = `<section class="gallery-section" id="sec-gallery">
        <h2 class="sym-section-title">Visual Gallery (${sym.gallery.length})</h2>
        <div class="gallery-grid">${itemsHtml}</div>
      </section>`;
    }

    state.lightboxItems = lbItems;

    const pagerHtml = `<div class="detail-pager">
      <button type="button" class="pager-card" data-pager-slug="${escHtml(prevSym.slug)}">
        <img class="pager-thumb" src="${escHtml(prevSym.img)}" alt="">
        <div>
          <span class="pager-kicker">&larr; Previous</span>
          <span class="pager-name">${escHtml(prevSym.name)}</span>
        </div>
      </button>
      <button type="button" class="pager-card is-next" data-pager-slug="${escHtml(nextSym.slug)}">
        <div>
          <span class="pager-kicker">Next &rarr;</span>
          <span class="pager-name">${escHtml(nextSym.name)}</span>
        </div>
        <img class="pager-thumb" src="${escHtml(nextSym.img)}" alt="">
      </button>
    </div>`;

    els.detailContent.innerHTML = `
      <header class="detail-hero">
        <div class="detail-hero-img">
          <img src="${escHtml(sym.img)}" alt="${escHtml(sym.name)}">
        </div>
        <div>
          <h1 class="detail-title">${escHtml(sym.name)}</h1>
          <p class="detail-summary">${renderRichText(sym.summary)}</p>
          <div class="detail-tags">${tagsHtml}</div>
        </div>
      </header>
      ${tocHtml}
      <div class="detail-sections">${sectionsHtml}</div>
      ${galleryHtml}
      ${pagerHtml}
    `;
  }

  els.detailContent.addEventListener("click", (e) => {
    const tagBtn = e.target.closest("[data-jump-tag]");
    if (tagBtn) {
      state.activeTag = tagBtn.dataset.jumpTag;
      state.search = "";
      els.searchInput.value = "";
      els.searchClear.hidden = true;
      showView("symbols");
      return;
    }
    const pagerBtn = e.target.closest("[data-pager-slug]");
    if (pagerBtn) {
      showView("detail", { slug: pagerBtn.dataset.pagerSlug });
      return;
    }
    const lbEl = e.target.closest("[data-lb]");
    if (lbEl) {
      openLightbox(Number(lbEl.dataset.lb));
      return;
    }
    // Smooth scroll for TOC anchors without clobbering #symbol/<slug> hash
    const tocLink = e.target.closest("a.toc-pill");
    if (tocLink) {
      e.preventDefault();
      const target = document.querySelector(tocLink.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

  // Lightbox
  function openLightbox(idx) {
    if (!state.lightboxItems.length) return;
    state.lightboxIdx = (idx + state.lightboxItems.length) % state.lightboxItems.length;
    const item = state.lightboxItems[state.lightboxIdx];
    els.lbImg.src = item.img;
    els.lbImg.alt = item.caption || "";
    els.lbCaption.textContent = item.caption || "";
    els.lbPrev.hidden = state.lightboxItems.length <= 1;
    els.lbNext.hidden = state.lightboxItems.length <= 1;
    els.lightbox.hidden = false;
  }
  function closeLightbox() {
    els.lightbox.hidden = true;
    els.lbImg.src = "";
  }
  els.lbClose.addEventListener("click", closeLightbox);
  els.lbPrev.addEventListener("click", () => openLightbox(state.lightboxIdx - 1));
  els.lbNext.addEventListener("click", () => openLightbox(state.lightboxIdx + 1));
  els.lightbox.addEventListener("click", (e) => {
    if (e.target === els.lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (els.lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") openLightbox(state.lightboxIdx - 1);
    else if (e.key === "ArrowRight") openLightbox(state.lightboxIdx + 1);
  });

  // Top nav & controls wiring
  els.brandBtn.addEventListener("click", () => {
    state.activeTag = null;
    state.search = "";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    showView("symbols");
  });
  els.navSymbols.addEventListener("click", () => showView("symbols"));
  els.navThemes.addEventListener("click", () => showView("themes"));
  els.navFavorites.addEventListener("click", () => showView("favorites"));
  els.detailBack.addEventListener("click", () => showView("symbols"));

  els.searchInput.addEventListener("input", () => {
    state.search = els.searchInput.value;
    els.searchClear.hidden = !state.search;
    renderSymbolGrid();
  });
  els.searchClear.addEventListener("click", () => {
    state.search = "";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    renderSymbolGrid();
    els.searchInput.focus();
  });
  els.themeSearchInput.addEventListener("input", () => {
    state.themeSearch = els.themeSearchInput.value;
    renderThemes();
  });
  els.emptyReset.addEventListener("click", () => {
    state.activeTag = null;
    state.search = "";
    els.searchInput.value = "";
    els.searchClear.hidden = true;
    showView("symbols");
  });

  els.btnGrid.addEventListener("click", () => {
    state.layout = "grid";
    saveStorage(LAYOUT_KEY, "grid");
    renderSymbolGrid();
  });
  els.btnList.addEventListener("click", () => {
    state.layout = "list";
    saveStorage(LAYOUT_KEY, "list");
    renderSymbolGrid();
  });

  window.addEventListener("hashchange", handleHash);

  updateFavBadge();
  handleHash();
})();
