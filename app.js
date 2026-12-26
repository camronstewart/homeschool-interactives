/* Stewart Homeschooling Resources — v2 home, library, and hash routing. */
(function () {
  const C = window.SHR_CATALOG;
  const APPS = C.apps;
  const PRINTABLES = C.printables;
  const VIDEOS = C.videos;
  const MONTHS = C.months;
  const KIDS = C.kids;
  const ACCENT = C.accents;
  const ALL = APPS.concat(PRINTABLES, VIDEOS);

  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const monthInfo = (w) => MONTHS.find((m) => m.month === w);
  const label = (w) => { const m = monthInfo(w); return "Month " + w + " — " + m.name; };
  const shortMonth = (w) => { const m = monthInfo(w); return "Month " + w + " · " + m.name.slice(0, 3); };
  const accent = (w) => ACCENT[w == null ? "anytime" : w] || ACCENT.default;
  const byNewest = (a, b) => (b.addedOrder || 0) - (a.addedOrder || 0);
  const kidName = (id) => (KIDS.find((k) => k.id === id) || { name: id }).name;

  function calendarMonth() {
    const q = parseInt(new URLSearchParams(location.search).get("month"), 10);
    return q >= 1 && q <= 12 ? q - 1 : new Date().getMonth();
  }
  const NOW_CAL = calendarMonth();
  const NOW = MONTHS.find((m) => m.calendar === NOW_CAL + 1) || MONTHS[NOW_CAL];

  const isAdventPrintable = (item) => item.type === "printable" && /^advent-/.test(item.id || "");
  const isChristmas = (item) => item.category === "christmas" || item.alsoChristmas || isAdventPrintable(item);
  const isGospel = (item) => item.category === "gospel" || item.alsoGospel;
  const itemsForMonth = (w) => ALL.filter((x) => x.month === w);
  const games = () => APPS.filter((a) => a.type === "game").sort(byNewest);
  const christmasItems = () => ALL.filter(isChristmas);
  const christmasApps = () => APPS.filter(isChristmas);
  const adventPrintables = () => PRINTABLES.filter(isAdventPrintable);
  const gospelItems = () => ALL.filter(isGospel).sort(byNewest);

  function christmasHighlightActive(now) {
    const d = now || new Date();
    const year = d.getFullYear();
    const month = d.getMonth();
    const day = d.getDate();
    return year === 2026 && month === 11 && day >= 24 && day <= 27;
  }

  function haystack(item) {
    const month = item.month ? label(item.month) + " " + monthInfo(item.month).name : "Anytime";
    const ages = (item.ages || []).join(" ");
    return [item.title, item.summary, item.strand, item.tag, month, ages, item.type, (item.kids || []).map(kidName).join(" ")].join(" ").toLowerCase();
  }

  function matchesAge(item, age) {
    if (!age || age === "all") return true;
    const ages = item.ages || ["family"];
    if (age === "family") return ages.includes("family");
    return ages.includes(age) || ages.includes("family");
  }

  function cardAccent(a) {
    if (a.category === "christmas" || a.alsoChristmas) return ACCENT.christmas;
    if (isGospel(a)) return ACCENT.gospel || ACCENT.default;
    if (a.type === "game") return ACCENT.games;
    return accent(a.month);
  }

  function appCard(a) {
    return '<article class="card-slot" data-shr-id="' + esc(a.id) + '">' +
      '<a class="card" href="' + a.href + '" style="--accent:' + cardAccent(a) + '">' +
      '<span class="pic"><img src="' + a.img + '" alt="" decoding="async"><span class="ico" aria-hidden="true">' + a.icon + "</span></span>" +
      '<span class="txt"><h3>' + esc(a.title) + "</h3><p>" + esc(a.summary) + "</p>" +
      '<span class="strand">' + esc(a.strand || "") + "</span></span></a>" +
      '<div class="card-offline" data-off-host="' + esc(a.id) + '"></div></article>';
  }

  function printableCard(p) {
    const who = (p.kids || []).map(kidName).join(", ");
    return '<article class="pcard" data-shr-id="' + esc(p.id) + '">' +
      '<span class="pflag">Printable · ' + p.pages + "p</span>" +
      '<a class="pthumb" href="' + p.href + '" target="_blank" rel="noopener" aria-label="Open ' + esc(p.title) + " (" + esc(who) + ') PDF">' +
      '<img src="' + p.img + '" alt="First page of ' + esc(p.title) + '" loading="lazy" decoding="async" width="495" height="640"></a>' +
      '<div class="pbody"><h3>' + esc(p.title) + "</h3><p>" + esc(p.summary) + "</p>" +
      '<div class="pmeta">' + (p.kids || []).map((id) => '<span class="tag kid">' + esc(kidName(id)) + "</span>").join("") +
      '<span class="tag">' + esc(p.tag) + "</span></div>" +
      '<div class="pact"><a class="pbtn open" href="' + p.href + '" target="_blank" rel="noopener">Open / Print PDF</a>' +
      '<a class="pbtn" href="' + p.href + '" download>Download PDF</a></div>' +
      '<div class="card-offline" data-off-host="' + esc(p.id) + '"></div></div></article>';
  }

  function videoCard(v) {
    return '<article class="card-slot" data-shr-id="' + esc(v.id) + '">' +
      '<button type="button" class="vcard" data-video="' + v.slug + '" aria-label="Play ' + esc(v.title) + " (" + v.duration + ')">' +
      '<span class="pic"><img src="' + v.img + '" alt="" loading="lazy" decoding="async" width="1280" height="720">' +
      '<span class="vflag">Video · ' + v.duration + '</span><span class="vplay" aria-hidden="true"></span><span class="vdur">' + v.duration + "</span></span>" +
      '<span class="txt"><h3>' + esc(v.title) + "</h3><p>" + esc(v.summary) + "</p>" +
      '<span class="strand">' + esc(v.tag) + "</span></span></button>" +
      '<div class="card-offline" data-off-host="' + esc(v.id) + '"></div></article>';
  }

  function renderGroup(title, items) {
    if (!items.length) return "";
    const apps = items.filter((x) => x.type === "app" || x.type === "game");
    const prints = items.filter((x) => x.type === "printable");
    const vids = items.filter((x) => x.type === "video");
    let html = '<div class="group"><h3>' + esc(title) + "</h3>";
    if (apps.length) html += '<div class="grid">' + apps.map(appCard).join("") + "</div>";
    if (vids.length) html += (apps.length ? '<div class="group"><h3>Videos</h3>' : "") + '<div class="vgrid">' + vids.map(videoCard).join("") + "</div>" + (apps.length ? "</div>" : "");
    if (prints.length) html += (apps.length || vids.length ? '<div class="group"><h3>Printables</h3>' : "") + '<div class="pgrid">' + prints.map(printableCard).join("") + "</div>" + (apps.length || vids.length ? "</div>" : "");
    return html + "</div>";
  }

  function groupedMonth(items) {
    const apps = items.filter((x) => x.type === "app" || x.type === "game");
    const prints = items.filter((x) => x.type === "printable");
    const vids = items.filter((x) => x.type === "video");
    let html = "";
    if (apps.length) html += '<div class="group"><h3>Apps</h3><div class="grid">' + apps.map(appCard).join("") + "</div></div>";
    if (prints.length) html += '<div class="group"><h3>Printables</h3><div class="pgrid">' + prints.map(printableCard).join("") + "</div></div>";
    if (vids.length) html += '<div class="group"><h3>Videos</h3><div class="vgrid">' + vids.map(videoCard).join("") + "</div></div>";
    return html || '<p class="empty">Nothing on this shelf yet.</p>';
  }

  let gameAge = "all";

  function christmasAppTile(a) {
    return '<article class="xmas-slot" data-shr-id="' + esc(a.id) + '">' +
      '<a class="xmas-app" href="' + a.href + '">' +
      '<span class="xmas-pic"><img src="' + a.img + '" alt="" decoding="async"></span>' +
      '<span class="xmas-name">' + esc(a.title) + "</span></a>" +
      '<div class="card-offline" data-off-host="' + esc(a.id) + '"></div></article>';
  }

  function adventPrintLink(p) {
    const sunday = /^advent-(\d)-/.exec(p.id || "");
    const kicker = p.id === "advent-2026-all" ? "Complete set" : sunday ? "Sunday " + sunday[1] : "Advent";
    const name = p.id === "advent-2026-all" ? "All four Sundays" : (p.title.replace(/^Advent \d+:\s*/, "") || p.title);
    return '<a class="xmas-print" href="' + p.href + '" target="_blank" rel="noopener" aria-label="Open ' + esc(p.title) + ' PDF">' +
      '<span class="xmas-print-kicker">' + esc(kicker) + "</span><b>" + esc(name) + "</b></a>";
  }

  function renderChristmasHighlight() {
    if (!christmasHighlightActive()) return "";
    const apps = christmasApps();
    const prints = adventPrintables();
    return (
      '<section class="block xmas-home" id="christmas-home" aria-labelledby="xmas-home-title">' +
        '<div class="xmas-panel">' +
          '<div class="xmas-head">' +
            "<div>" +
              '<p class="kicker xmas-kicker">Christmas</p>' +
              '<h2 id="xmas-home-title">A Christmas collection</h2>' +
              '<p class="lead">Stories, names of the Savior, evergreen traditions, and Advent pages.</p>' +
            "</div>" +
            '<a class="xmas-cta" href="#christmas">Open full Christmas collection</a>' +
          "</div>" +
          '<div class="xmas-apps">' + apps.map(christmasAppTile).join("") + "</div>" +
          '<div class="xmas-prints-head"><h3>Advent printables</h3></div>' +
          '<div class="xmas-prints">' + prints.map(adventPrintLink).join("") + "</div>" +
        "</div>" +
      "</section>"
    );
  }

  function renderPoetryFeature(poetry) {
    if (!poetry) return "";
    return (
      '<section class="block poetry-home" id="poetry-home" aria-labelledby="poetry-home-title">' +
        '<div class="feature poetry-feature">' +
          '<a class="poetry-pic" href="' + poetry.href + '" tabindex="-1" aria-hidden="true"><img src="' + poetry.img + '" alt="" decoding="async" width="1280" height="800"></a>' +
          '<div class="copy"><h2 id="poetry-home-title">Poetry Corner</h2>' +
          '<p class="poetry-flavor">the belle âme way</p>' +
          "<p>" + esc(poetry.summary) + "</p>" +
          '<a class="cta" href="' + poetry.href + '">Open Poetry Corner</a>' +
          '<div class="quicklinks"><a href="poetry-rhyme-builder/">Poetry &amp; Rhyme Builder</a></div>' +
          "</div></div>" +
      "</section>"
    );
  }

  function renderArtMusicFeature(amd) {
    if (!amd) return "";
    return (
      '<section class="block amd-home" id="art-music-home" aria-labelledby="amd-home-title">' +
        '<div class="feature amd-feature">' +
          '<a class="amd-pic" href="' + amd.href + '" tabindex="-1" aria-hidden="true"><img src="' + amd.img + '" alt="" decoding="async" width="1280" height="800"></a>' +
          '<div class="copy"><h2 id="amd-home-title">Art &amp; Music Detective</h2>' +
          '<p class="amd-flavor">spot the fingerprints of great art &amp; music</p>' +
          "<p>" + esc(amd.summary) + "</p>" +
          '<a class="cta" href="' + amd.href + '">Open Art &amp; Music Detective</a>' +
          "</div></div>" +
      "</section>"
    );
  }

  function renderHome() {
    const monthItems = itemsForMonth(NOW.month);
    const recent = [...APPS].sort(byNewest).slice(0, 6);
    const populated = [...new Set(ALL.filter((x) => x.month != null).map((x) => x.month))].sort((a, b) => a - b);
    const gameList = games().filter((g) => gameAge === "all" || (g.ages || []).includes(gameAge));
    const studio = APPS.find((a) => a.id === "studio-coach");
    const poetry = APPS.find((a) => a.id === "poetry-corner");
    const artMusic = APPS.find((a) => a.id === "art-music-detective");
    const utah = APPS.find((a) => a.id === "utah-valley");

    const offlineHome = window.SHR_OFFLINE ? SHR_OFFLINE.renderHomeSection() : "";
    const offlineNow = window.SHR_OFFLINE && SHR_OFFLINE.isOffline ? SHR_OFFLINE.isOffline() : navigator.onLine === false;
    const offlineFirst = offlineNow ? offlineHome : "";
    const offlineLater = offlineNow ? "" : offlineHome;

    return (
      offlineFirst +
      renderChristmasHighlight() +
      offlineLater +
      renderPoetryFeature(poetry) +
      renderArtMusicFeature(artMusic) +
      '<section class="block" id="this-month-home">' +
        '<div class="rowhead"><div><p class="kicker">📅 This Month</p><h2>' + esc(label(NOW.month)) + "</h2>" +
        '<p class="themes">' + esc(NOW.themes) + "</p></div>" +
        '<a class="seeall" href="#this-month">Open this month</a></div>' +
        groupedMonth(monthItems) +
      "</section>" +

      '<section class="block" id="games-home">' +
        '<div class="rowhead"><div><p class="kicker">🎲 Games</p><h2>Pick an age</h2>' +
        '<p class="lead">Big picture games with warm voiceovers. Choose Age 8, Age 6, or Age 4.</p></div>' +
        '<a class="seeall" href="#games">All games</a></div>' +
        ageButtons() +
        '<div class="agetools"><button type="button" class="chip" data-game-age="all" aria-pressed="' + (gameAge === "all") + '">All Ages</button></div>' +
        '<div class="grid">' + gameList.map(appCard).join("") + "</div>" +
      "</section>" +

      '<section class="block" id="gospel-home">' +
        '<div class="rowhead"><div><p class="kicker">📖 Gospel</p><h2>Gospel &amp; Church History</h2>' +
        '<p class="lead">Doctrinally verified scripture memorization, Church history, and the Plan of Salvation.</p></div>' +
        '<a class="seeall" href="#gospel">All Gospel</a></div>' +
        '<div class="grid">' + gospelItems().map(appCard).join("") + "</div>" +
      "</section>" +

      '<section class="block" id="studio-home">' +
        '<p class="kicker">✏️ Studio Coach</p>' +
        '<div class="feature">' +
          '<img src="' + studio.img + '" alt="">' +
          '<div class="copy"><h2>Studio Coach</h2><p>' + esc(studio.summary) + "</p>" +
          '<a class="cta" href="studio-coach/">Open Studio Coach</a>' +
          '<div class="quicklinks">' +
            '<a href="' + utah.href + '">Utah Valley in 3D</a>' +
            '<a href="#library?type=video">Videos</a>' +
            '<a href="#library?month=anytime">Anytime shelf</a>' +
          "</div></div></div>" +
      "</section>" +

      '<section class="block" id="recent-home">' +
        '<p class="kicker">✨ Recently Added</p><h2>New on the shelf</h2>' +
        '<div class="recentstrip">' + recent.map((a, i) =>
          '<span class="recent-slot" data-shr-id="' + esc(a.id) + '"><a href="' + a.href + '"><img src="' + a.img + '" alt=""><span>' + esc(a.title) + "</span>" +
          (i === 0 ? '<span class="new">New</span>' : "") + '</a><span class="card-offline" data-off-host="' + esc(a.id) + '"></span></span>').join("") +
        "</div>" +
      "</section>" +

      '<section class="block" id="library-home">' +
        '<div class="rowhead"><div><p class="kicker">📚 Monthly Library</p><h2>Open a month</h2>' +
        '<p class="lead">Each tile opens that month’s apps, printables, and videos.</p></div>' +
        '<a class="seeall" href="#library">Full library</a></div>' +
        '<div class="tiles">' +
          populated.map((w) => {
            const m = monthInfo(w);
            const n = itemsForMonth(w).length;
            return '<a class="tile' + (w === NOW.month ? " now" : "") + '" href="#month-' + w + '">' +
              "<b><span class=\"dot\" style=\"background:" + accent(w) + '"></span>Month ' + w + "</b>" +
              '<span class="mn">' + esc(m.name) + "</span><small>" + n + " items" + (w === NOW.month ? " · this month" : "") + "</small></a>";
          }).join("") +
          '<a class="tile" href="#gospel"><b>📖 Gospel</b><small>' + gospelItems().length + " items</small></a>" +
          '<a class="tile" href="#christmas"><b>🎄 Christmas</b><small>' + christmasItems().length + " items</small></a>" +
        "</div>" +
      "</section>"
    );
  }

  function ageButtons() {
    return '<div class="ages" role="group" aria-label="Choose an age">' +
      '<button type="button" class="agebtn" data-game-age="age8" aria-pressed="' + (gameAge === "age8") + '"><span class="emo" aria-hidden="true">📘</span><b>Age 8</b><small>Longer stories &amp; math</small></button>' +
      '<button type="button" class="agebtn" data-game-age="age6" aria-pressed="' + (gameAge === "age6") + '"><span class="emo" aria-hidden="true">🥁</span><b>Age 6</b><small>Rhythm, shops &amp; counting</small></button>' +
      '<button type="button" class="agebtn" data-game-age="age4" aria-pressed="' + (gameAge === "age4") + '"><span class="emo" aria-hidden="true">🚂</span><b>Age 4</b><small>Sounds, trains &amp; pictures</small></button>' +
      "</div>";
  }

  function renderThisMonth() {
    return '<section class="viewhead"><p class="kicker">📅 This Month</p><h2>' + esc(label(NOW.month)) + "</h2>" +
      '<p class="themes">' + esc(NOW.themes) + "</p></section>" + groupedMonth(itemsForMonth(NOW.month));
  }

  function renderGames() {
    const gameList = games().filter((g) => gameAge === "all" || (g.ages || []).includes(gameAge));
    return '<section class="viewhead"><p class="kicker">🎲 Games</p><h2>Learning games</h2>' +
      '<p class="lead">Pick Age 8, Age 6, or Age 4. All Ages shows every game.</p></section>' +
      ageButtons() +
      '<div class="agetools"><button type="button" class="chip" data-game-age="all" aria-pressed="' + (gameAge === "all") + '">All Ages</button></div>' +
      '<div class="grid">' + gameList.map(appCard).join("") + "</div>";
  }

  function renderStudio() {
    const studio = APPS.find((a) => a.id === "studio-coach");
    const utah = APPS.find((a) => a.id === "utah-valley");
    const anytimePrints = PRINTABLES.filter((p) => p.month == null);
    return '<section class="viewhead"><p class="kicker">✏️ Studio Coach</p><h2>Drawing studio</h2></section>' +
      '<div class="feature"><img src="' + studio.img + '" alt=""><div class="copy"><h2>Studio Coach</h2><p>' + esc(studio.summary) +
      '</p><a class="cta" href="studio-coach/">Open Studio Coach</a>' +
      '<div class="quicklinks"><a href="' + utah.href + '">Utah Valley in 3D</a><a href="#library?type=video">Videos</a></div></div></div>' +
      '<div class="group"><h3>Anytime favorites</h3><div class="grid">' + appCard(utah) + "</div></div>" +
      '<div class="group"><h3>Videos</h3><div class="vgrid">' + VIDEOS.filter((v) => v.month == null).map(videoCard).join("") + "</div></div>" +
      '<div class="group"><h3>Anytime printables</h3><div class="pgrid">' + anytimePrints.map(printableCard).join("") + "</div></div>";
  }

  function filterState(params, defaults) {
    return {
      q: (params.get("q") || defaults.q || "").trim(),
      age: params.get("age") || defaults.age || "all",
      type: params.get("type") || defaults.type || "all",
      month: params.get("month") || defaults.month || "all"
    };
  }

  function applyFilters(list, f) {
    return list.filter((item) => {
      if (!matchesAge(item, f.age)) return false;
      if (f.type !== "all" && item.type !== f.type) return false;
      if (f.month === "christmas") { if (!isChristmas(item)) return false; }
      else if (f.month === "gospel") { if (!isGospel(item)) return false; }
      else if (f.month === "anytime") { if (item.month != null) return false; }
      else if (f.month !== "all" && String(item.month) !== String(f.month)) return false;
      if (f.q && !haystack(item).includes(f.q.toLowerCase())) return false;
      return true;
    });
  }

  function filterBar(f, includeTypes) {
    const ages = [["all", "All"], ["age8", "Age 8"], ["age6", "Age 6"], ["age4", "Age 4"], ["family", "Family/Any"]];
    const types = includeTypes || [["all", "All"], ["game", "Game"], ["app", "App"], ["video", "Video"], ["printable", "Printable"]];
    const months = [["all", "All months"], ["anytime", "Anytime"], ["gospel", "Gospel"], ["christmas", "Christmas"]].concat(
      [...new Set(ALL.filter((x) => x.month != null).map((x) => x.month))].sort((a, b) => a - b).map((w) => [String(w), shortMonth(w)])
    );
    const chip = (group, value, text, on) =>
      '<button type="button" class="chip" data-filter-group="' + group + '" data-filter-value="' + value + '" aria-pressed="' + on + '">' + esc(text) + "</button>";
    return '<div class="filters">' +
      '<div class="searchbox"><label class="skip" for="libSearch">Search</label>' +
      '<input id="libSearch" type="search" placeholder="Search title, topic, month, or age" value="' + esc(f.q) + '"></div>' +
      '<div class="filterrow"><span class="lbl">Age</span>' + ages.map(([v, t]) => chip("age", v, t, f.age === v)).join("") + "</div>" +
      (includeTypes === false ? "" : '<div class="filterrow"><span class="lbl">Type</span>' + types.map(([v, t]) => chip("type", v, t, f.type === v)).join("") + "</div>") +
      '<div class="filterrow"><span class="lbl">Month</span>' + months.map(([v, t]) => chip("month", v, t, f.month === v)).join("") + "</div>" +
      "</div>";
  }

  function renderResults(items) {
    if (!items.length) return '<p class="empty">No matches. Try another age, type, month, or search.</p>';
    const apps = items.filter((x) => x.type === "app" || x.type === "game");
    const prints = items.filter((x) => x.type === "printable");
    const vids = items.filter((x) => x.type === "video");
    let html = '<p class="lead">' + items.length + (items.length === 1 ? " item" : " items") + "</p>";
    if (apps.length) html += '<div class="group"><h3>Apps &amp; games</h3><div class="grid">' + apps.map(appCard).join("") + "</div></div>";
    if (vids.length) html += '<div class="group"><h3>Videos</h3><div class="vgrid">' + vids.map(videoCard).join("") + "</div></div>";
    if (prints.length) html += '<div class="group"><h3>Printables</h3><div class="pgrid">' + prints.map(printableCard).join("") + "</div></div>";
    return html;
  }

  function yearOverview() {
    const order = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    return '<section class="year"><h2>12-Month Rotation</h2>' +
      '<p class="lead">The year starts in September. Months without items yet stay quiet here.</p>' +
      '<div class="months">' + order.map((w) => {
        const m = monthInfo(w);
        const n = itemsForMonth(w).length;
        const now = w === NOW.month;
        const inner = "<b>Month " + w + "</b><span class=\"mn\">" + esc(m.name) + "</span><small>" +
          (n ? n + " items" : "Coming later") + (now ? " · this month" : "") + "</small>";
        const cls = "mo" + (now ? " now" : "") + (n ? "" : " quiet");
        return n ? '<a class="' + cls + '" href="#month-' + w + '">' + inner + "</a>" : '<div class="' + cls + '">' + inner + "</div>";
      }).join("") + "</div></section>";
  }

  function renderLibrary(params) {
    const f = filterState(params, {});
    const items = applyFilters(ALL, f);
    return '<section class="viewhead"><p class="kicker">📚 Library</p><h2>All resources</h2>' +
      '<p class="lead">Search and combine age, type, and month. Every app, printable, and video is here.</p></section>' +
      filterBar(f) + renderResults(items) + yearOverview();
  }

  function renderPrintables(params) {
    const f = filterState(params, { type: "printable" });
    f.type = "printable";
    const items = applyFilters(PRINTABLES, f);
    return '<section class="viewhead"><p class="kicker">🖨️ Printables</p><h2>Print &amp; go</h2>' +
      '<p class="lead">Worksheets and family pages. Filter by age or month, or search by title.</p></section>' +
      filterBar(f, false) + renderResults(items);
  }

  function renderMonth(w) {
    const m = monthInfo(w);
    if (!m) return renderHome();
    return '<section class="viewhead"><p class="kicker">📅 Month ' + w + "</p><h2>" + esc(label(w)) + "</h2>" +
      '<p class="themes">' + esc(m.themes) + "</p></section>" + groupedMonth(itemsForMonth(w));
  }

  function renderGospel() {
    return '<section class="viewhead"><p class="kicker">📖 Gospel</p><h2>Gospel &amp; Church History</h2>' +
      '<p class="lead">Articles of Faith, Doctrinal Mastery, Early Church History, and the Plan of Salvation.</p></section>' +
      groupedMonth(gospelItems());
  }

  function renderChristmas() {
    return '<section class="viewhead"><p class="kicker">🎄 Christmas</p><h2>Christmas collection</h2>' +
      '<p class="lead">Christ-centered Christmas stories, names of the Savior, evergreen traditions, and Advent printables.</p></section>' +
      groupedMonth(christmasItems());
  }

  function parseRoute() {
    let raw = (location.hash || "#home").replace(/^#\/?/, "");
    if (!raw) raw = "home";
    const qIndex = raw.indexOf("?");
    const path = (qIndex >= 0 ? raw.slice(0, qIndex) : raw) || "home";
    const params = new URLSearchParams(qIndex >= 0 ? raw.slice(qIndex + 1) : "");
    return { path, params };
  }

  function navKey(path) {
    if (path === "home" || path === "") return "home";
    if (path === "this-month") return "this-month";
    if (path === "games") return "games";
    if (path === "gospel") return "gospel";
    if (path === "studio-coach") return "studio-coach";
    if (path === "printables") return "printables";
    if (path === "offline") return "home";
    if (path === "library" || path === "videos" || path === "anytime" || path === "christmas" || /^month-\d+$/.test(path)) return path === "printables" ? "printables" : "library";
    return "home";
  }

  function setCurrentNav(path) {
    const key = navKey(path);
    document.querySelectorAll("[data-nav]").forEach((a) => {
      const on = a.dataset.nav === key || (key === "library" && a.dataset.nav === "library") || (path === "printables" && a.dataset.nav === "printables");
      if (a.dataset.nav === "printables") a.setAttribute("aria-current", path === "printables" ? "page" : "false");
      else if (a.dataset.nav === "library") a.setAttribute("aria-current", key === "library" && path !== "printables" ? "page" : "false");
      else a.setAttribute("aria-current", a.dataset.nav === key ? "page" : "false");
    });
  }

  let keepScroll = false;
  function render() {
    const y = window.scrollY;
    const { path, params } = parseRoute();
    const main = $("#main");
    let html = "";
    if (path === "home") html = renderHome();
    else if (path === "this-month") html = renderThisMonth();
    else if (path === "games") html = renderGames();
    else if (path === "gospel") html = renderGospel();
    else if (path === "studio-coach") html = renderStudio();
    else if (path === "library") html = renderLibrary(params);
    else if (path === "printables") html = renderPrintables(params);
    else if (path === "offline") html = '<div id="offlineManager"><p class="lead">Loading download sizes…</p></div>';
    else if (path === "christmas") html = renderChristmas();
    else if (path === "videos") html = renderLibrary(new URLSearchParams("type=video"));
    else if (path === "anytime") html = renderLibrary(new URLSearchParams("month=anytime"));
    else if (/^month-(\d+)$/.test(path)) html = renderMonth(+path.slice(6));
    else html = renderHome();
    main.innerHTML = html;
    setCurrentNav(path);
    const lib = $("#libSearch");
    if (lib) {
      lib.addEventListener("input", () => {
        const next = new URLSearchParams(params);
        if (lib.value) next.set("q", lib.value); else next.delete("q");
        const base = path === "printables" ? "printables" : "library";
        history.replaceState(null, "", location.pathname + location.search + "#" + base + (next.toString() ? "?" + next.toString() : ""));
        keepScroll = true;
        render();
        const again = $("#libSearch");
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
    if (keepScroll) { keepScroll = false; window.scrollTo(0, y); }
    else window.scrollTo(0, 0);
    document.dispatchEvent(new Event("shr:rendered"));
  }

  function writeFilters(path, params) {
    const hash = "#" + path + (params.toString() ? "?" + params.toString() : "");
    if (location.hash !== hash) location.hash = hash;
    else render();
  }

  document.addEventListener("click", (e) => {
    const ageBtn = e.target.closest("[data-game-age]");
    if (ageBtn) {
      gameAge = ageBtn.dataset.gameAge;
      render();
      return;
    }
    const chip = e.target.closest("[data-filter-group]");
    if (chip) {
      const { path, params } = parseRoute();
      const group = chip.dataset.filterGroup;
      const value = chip.dataset.filterValue;
      if (value === "all") params.delete(group); else params.set(group, value);
      writeFilters(path === "printables" ? "printables" : "library", params);
      return;
    }
    const vid = e.target.closest("[data-video]");
    if (vid) { e.preventDefault(); openVideo(vid.dataset.video, vid); return; }
    if (e.target === $("#vmodal") || e.target.closest("#vmClose")) closeVideo();
  });

  $("#navSearchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("#navSearch").value.trim();
    location.hash = "#library" + (q ? "?q=" + encodeURIComponent(q) : "");
  });
  $("#navSearch").addEventListener("keydown", (e) => {
    if (e.key === "Enter") $("#navSearchForm").requestSubmit();
  });

  window.addEventListener("hashchange", render);

  /* Video modal */
  const vmodal = $("#vmodal"), vmVideo = $("#vmVideo");
  let vmOpener = null;
  function openVideo(slug, opener) {
    const v = VIDEOS.find((x) => x.slug === slug);
    if (!v) return;
    const src = "videos/" + v.slug + ".mp4";
    vmOpener = opener || null;
    $("#vmTitle").textContent = v.title;
    $("#vmDur").textContent = v.duration;
    $("#vmSummary").textContent = v.summary;
    $("#vmOpen").href = src;
    $("#vmDl").href = src;
    $("#vmDl").setAttribute("download", v.slug + ".mp4");
    vmVideo.poster = v.img;
    vmVideo.src = src;
    vmVideo.load();
    vmodal.hidden = false;
    document.body.classList.add("vlock");
    $("#vmClose").focus();
    const play = vmVideo.play();
    if (play && play.catch) play.catch(() => {});
  }
  function closeVideo() {
    if (vmodal.hidden) return;
    try { vmVideo.pause(); } catch (e) {}
    try { if (document.fullscreenElement) document.exitFullscreen(); } catch (e) {}
    try { vmVideo.currentTime = 0; } catch (e) {}
    vmVideo.removeAttribute("src");
    vmVideo.load();
    vmodal.hidden = true;
    document.body.classList.remove("vlock");
    if (vmOpener && document.contains(vmOpener)) vmOpener.focus({ preventScroll: true });
    vmOpener = null;
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !vmodal.hidden) closeVideo();
  });

  document.addEventListener("shr-offline-change", () => {
    const { path } = parseRoute();
    if (path === "home") {
      keepScroll = true;
      render();
    }
  });
  window.addEventListener("online", () => { keepScroll = true; render(); });
  window.addEventListener("offline", () => { keepScroll = true; render(); });

  if (!location.hash) history.replaceState(null, "", location.pathname + location.search + "#home");
  render();
})();
