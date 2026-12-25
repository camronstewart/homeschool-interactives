/* Art & Music Detective — Interactive App
   Stewart Homeschooling Resources — Zero external links/requests, zero 404 audio */
(function () {
  "use strict";

  const DATA = window.AMD_DATA;
  const MODES = [
    { id: "gallery", label: "Gallery & Listen" },
    { id: "art", label: "Art Detective" },
    { id: "music", label: "Music Detective" },
    { id: "mix", label: "Mix All Months" },
    { id: "print", label: "Print Match Cards" }
  ];

  // Extra rotation distractors (for 3-choice & period rounds) with monogram crests
  const EXTRA_ARTISTS = [
    { id: "davinci", name: "Leonardo da Vinci", period: "High Renaissance", initials: "LdV" },
    { id: "vangogh", name: "Vincent van Gogh", period: "Post-Impressionism", initials: "VvG" },
    { id: "vermeer", name: "Johannes Vermeer", period: "Dutch Baroque", initials: "JV" },
    { id: "homer", name: "Winslow Homer", period: "American Realism", initials: "WH" }
  ];
  const EXTRA_COMPOSERS = [
    { id: "mozart", name: "Wolfgang Amadeus Mozart", period: "Classical", initials: "WAM" },
    { id: "bach", name: "Johann Sebastian Bach", period: "Baroque", initials: "JSB" },
    { id: "beethoven", name: "Ludwig van Beethoven", period: "Classical → Romantic", initials: "LvB" },
    { id: "tchaikovsky", name: "Pyotr Ilyich Tchaikovsky", period: "Romanticism", initials: "PIT" }
  ];

  const READY_MONTHS = DATA.months.filter((m) => m.ready);

  // State
  const state = {
    monthSlug: defaultMonthSlug(),
    mode: "gallery",
    tier: loadTier(),
    stars: loadStars(),
    availableAudio: new Set(),
    audioEl: null,
    playingId: null,
    round: null,
    roundIndex: 0
  };

  function defaultMonthSlug() {
    const cal = new Date().getMonth() + 1;
    const exact = DATA.months.find((m) => m.calendar === cal && m.ready);
    return exact ? exact.slug : READY_MONTHS[0].slug;
  }

  function loadTier() {
    try {
      const saved = localStorage.getItem("amd_tier_v1");
      if (saved && DATA.tiers.some((t) => t.id === saved)) return saved;
    } catch (_) {}
    return "eliza";
  }

  function saveTier(id) {
    state.tier = id;
    try { localStorage.setItem("amd_tier_v1", id); } catch (_) {}
  }

  function loadStars() {
    try {
      const raw = localStorage.getItem("amd_stars_v1");
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {};
  }

  function addStars(masterId, count) {
    state.stars[masterId] = (state.stars[masterId] || 0) + count;
    try { localStorage.setItem("amd_stars_v1", JSON.stringify(state.stars)); } catch (_) {}
  }

  function totalStars() {
    return Object.values(state.stars).reduce((a, b) => a + b, 0);
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function currentMonth() {
    return DATA.months.find((m) => m.slug === state.monthSlug) || READY_MONTHS[0];
  }

  function stopAudio() {
    if (state.audioEl) {
      try { state.audioEl.pause(); state.audioEl.currentTime = 0; } catch (_) {}
      state.audioEl = null;
    }
    state.playingId = null;
    document.querySelectorAll(".play-btn.playing").forEach((b) => {
      b.classList.remove("playing");
      b.textContent = "▶";
    });
    document.querySelectorAll(".prog-fill").forEach((f) => { f.style.width = "0%"; });
  }

  function toggleClip(clipId, file, btnEl, fillEl) {
    if (!state.availableAudio.has(file)) return;
    if (state.playingId === clipId && state.audioEl) {
      stopAudio();
      return;
    }
    stopAudio();
    const audio = new Audio("audio/" + file);
    state.audioEl = audio;
    state.playingId = clipId;
    if (btnEl) { btnEl.classList.add("playing"); btnEl.textContent = "❚❚"; }
    audio.addEventListener("timeupdate", () => {
      if (fillEl && audio.duration) {
        fillEl.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + "%";
      }
    });
    audio.addEventListener("ended", () => stopAudio());
    audio.play().catch(() => stopAudio());
  }

  // Gentle warm chime via Web Audio API (no external files)
  function playChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.08);
        gain.gain.setValueAtTime(0.0001, now + i * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.09, now + i * 0.08 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.08);
        osc.stop(now + i * 0.08 + 0.45);
      });
      setTimeout(() => { try { ctx.close(); } catch (_) {} }, 900);
    } catch (_) {}
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Weighted picker so less-practiced masters surface more often in Mix All Months
  function pickWeighted(items, getMasterId) {
    const weights = items.map((it) => {
      const s = state.stars[getMasterId(it)] || 0;
      return Math.max(1, 6 - Math.min(5, s));
    });
    const sum = weights.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum;
    for (let i = 0; i < items.length; i++) {
      r -= weights[i];
      if (r <= 0) return items[i];
    }
    return items[0];
  }

  // Render Chrome
  function renderMonths() {
    const el = document.getElementById("amd-months");
    el.innerHTML = DATA.months.map((m) => {
      const sel = m.slug === state.monthSlug;
      return (
        '<button type="button" class="mchip ' + (m.ready ? "ready" : "soon") + '" role="tab" aria-selected="' + sel + '" data-month="' + m.slug + '">' +
          '<span class="dot" aria-hidden="true"></span>' +
          esc(m.name) +
        "</button>"
      );
    }).join("");
  }

  function renderModes() {
    const el = document.getElementById("amd-modes");
    el.innerHTML = MODES.map((m) => (
      '<button type="button" class="modebtn" role="tab" aria-selected="' + (m.id === state.mode) + '" data-mode="' + m.id + '">' +
        esc(m.label) +
      "</button>"
    )).join("");
  }

  function renderTiers() {
    const el = document.getElementById("amd-tiers");
    el.innerHTML = '<span class="tier-label">Detective Level:</span>' + DATA.tiers.map((t) => (
      '<button type="button" class="tierbtn" aria-pressed="' + (t.id === state.tier) + '" data-tier="' + t.id + '">' +
        esc(t.label) + " <small>· " + esc(t.role) + "</small>" +
      "</button>"
    )).join("");
  }

  function renderOfflineCue() {
    const el = document.getElementById("amd-cue-body");
    el.innerHTML =
      '<div class="cue-box"><h4>Picture of the Month</h4><p>' + esc(DATA.offlineCue.picture) + "</p></div>" +
      '<div class="cue-box"><h4>Breakfast / Lunch Listening</h4><p>' + esc(DATA.offlineCue.music) + "</p></div>";
  }

  // Build Print Sheet (US Letter)
  function renderPrintSheet() {
    const sheet = document.getElementById("amd-print-sheet");
    const m = currentMonth();
    const monthsToPrint = m.ready ? [m] : READY_MONTHS;
    const cardsHtml = monthsToPrint.map((mo) => buildMatchCardItems(mo).map((c) => (
      '<article class="print-card">' +
        (c.img ? '<img src="' + esc(c.img) + '" alt="' + esc(c.title) + '">' : "") +
        "<div>" +
          "<h3>" + esc(c.title) + "</h3>" +
          '<p class="pc-meta">' + esc(c.meta) + "</p>" +
          "<p>" + esc(c.body) + "</p>" +
        "</div>" +
      "</article>"
    )).join("")).join("");

    sheet.innerHTML =
      '<div class="print-sheet-head">' +
        "<h1>Art &amp; Music Detective — Match Cards (" + esc(monthsToPrint.map((x) => x.name).join(" & ")) + ")</h1>" +
        "<p>Stewart Homeschooling Resources · Cut along dashed lines</p>" +
      "</div>" +
      '<div class="print-grid">' + cardsHtml + "</div>" +
      '<div class="print-cue-foot">' +
        "<strong>5-Minute Offline Home Cue:</strong> " +
        "<em>Picture:</em> " + esc(DATA.offlineCue.picture) + " · " +
        "<em>Listening:</em> " + esc(DATA.offlineCue.music) +
      "</div>";
  }

  function buildMatchCardItems(mo) {
    const a = mo.artist;
    const c = mo.composer;
    return [
      { img: a.portrait, title: a.name, meta: "Artist · " + a.period + " (" + a.country + ")", body: "Fingerprint: " + a.clues.brushwork },
      { img: a.works[0].img, title: a.works[0].title, meta: a.name + " · " + a.works[0].year, body: a.reveal },
      { img: a.works[1].img, title: a.works[1].title, meta: a.name + " · " + a.works[1].year, body: "Light clue: " + a.clues.light },
      { img: a.works[2].img, title: a.works[2].title, meta: a.name + " · " + a.works[2].year, body: "Subject clue: " + a.clues.subject },
      { img: c.portrait, title: c.name, meta: "Composer · " + c.period + " (" + c.country + ")", body: "Fingerprint: " + c.clues.instruments },
      { img: a.works[3].img, title: a.works[3].title, meta: a.name + " · " + a.works[3].year, body: a.works[3].lookFor },
      { img: c.portrait, title: c.clips[0].title, meta: c.name + " · " + c.period, body: c.reveal },
      { img: c.portrait, title: c.clips[2].title, meta: c.name + " · Sound Clues", body: "Tempo: " + c.clues.tempo + " Mood: " + c.clues.mood }
    ];
  }

  // Mode 1: Gallery & Listen
  function renderGallery() {
    const stage = document.getElementById("amd-stage");
    const m = currentMonth();
    if (!m.ready) {
      stage.innerHTML =
        '<section class="soon-panel">' +
          '<span class="soon-badge">Month ' + m.siteMonth + " · Coming Soon in 12-Month Rotation</span>" +
          "<h2>" + esc(m.name) + "</h2>" +
          "<p>" + esc(m.themes) + "</p>" +
          '<div class="soon-grid">' +
            '<div class="soon-box">' +
              '<p class="kicker">Anchor Artist</p>' +
              "<h3>" + esc(m.preview.artist) + "</h3>" +
              '<span class="period-pill">' + esc(m.preview.artistPeriod) + "</span>" +
              "<p>" + esc(m.preview.artistFingerprints) + "</p>" +
            "</div>" +
            '<div class="soon-box">' +
              '<p class="kicker">Anchor Composer</p>' +
              "<h3>" + esc(m.preview.composer) + "</h3>" +
              '<span class="period-pill">' + esc(m.preview.composerPeriod) + "</span>" +
              "<p>" + esc(m.preview.composerFingerprints) + "</p>" +
            "</div>" +
          "</div>" +
          '<div style="display:flex;flex-wrap:wrap;gap:10px">' +
            '<button type="button" class="btn-primary" data-jump-month="dec">Explore December (Michelangelo &amp; Vivaldi)</button>' +
            '<button type="button" class="btn-secondary" data-jump-month="jan">Explore January (Monet &amp; Debussy)</button>' +
          "</div>" +
        "</section>";
      return;
    }

    const a = m.artist;
    const c = m.composer;
    const worksHtml = a.works.map((w) => (
      '<article class="art-card">' +
        '<button type="button" class="art-frame-btn" data-lb-img="' + esc(w.img) + '" data-lb-cap="' + esc(w.title + " (" + w.year + ") — " + a.name + ". " + w.lookFor) + '">' +
          '<div class="art-frame-inner"><img src="' + esc(w.img) + '" alt="' + esc(w.title + " by " + a.name) + '"></div>' +
        "</button>" +
        '<div class="art-cap">' +
          "<h4>" + esc(w.title) + "</h4>" +
          '<p class="art-sub">' + esc(w.year + " · " + w.medium) + "</p>" +
          '<p class="art-look">' + esc(w.lookFor) + "</p>" +
        "</div>" +
      "</article>"
    )).join("");

    const clipsHtml = c.clips.map((cl) => {
      const ok = state.availableAudio.has(cl.file);
      return (
        '<article class="clip-card">' +
          '<div class="clip-top">' +
            '<button type="button" class="play-btn" data-play-id="' + esc(cl.id) + '" data-play-file="' + esc(cl.file) + '" aria-label="Play ' + esc(cl.title) + '"' + (ok ? "" : " disabled") + ">▶</button>" +
            '<div class="clip-info"><h4>' + esc(cl.title) + "</h4><p>" + esc(cl.subtitle) + "</p></div>" +
          "</div>" +
          '<div class="prog-track"><div class="prog-fill" data-fill-id="' + esc(cl.id) + '"></div></div>' +
          '<p class="clip-listen">' + esc(cl.listenFor) + "</p>" +
        "</article>"
      );
    }).join("");

    stage.innerHTML =
      '<div class="month-banner">' +
        "<div><h2>" + esc(m.name) + " · Month " + m.siteMonth + "</h2><p>" + esc(m.themes) + "</p></div>" +
        '<div class="star-pill">★ ' + totalStars() + " Detective Stars</div>" +
      "</div>" +
      '<section class="master-panel">' +
        '<div class="master-head">' +
          '<div class="portrait-ring"><img src="' + esc(a.portrait) + '" alt="Portrait of ' + esc(a.name) + '"></div>' +
          '<div class="master-meta">' +
            '<p class="kicker">Artist of the Month</p>' +
            "<h3>" + esc(a.name) + "</h3>" +
            '<span class="period-pill">' + esc(a.period) + '</span><span class="years-pill">' + esc(a.country + " · " + a.years) + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="fp-grid">' +
          '<div class="fp-card"><h4>Brushwork</h4><p>' + esc(a.clues.brushwork) + "</p></div>" +
          '<div class="fp-card"><h4>Light</h4><p>' + esc(a.clues.light) + "</p></div>" +
          '<div class="fp-card"><h4>Subject</h4><p>' + esc(a.clues.subject) + "</p></div>" +
        "</div>" +
        '<blockquote class="reveal-quote">' + esc(a.reveal) + "</blockquote>" +
        '<div class="art-grid">' + worksHtml + "</div>" +
      "</section>" +
      '<section class="master-panel">' +
        '<div class="master-head">' +
          '<div class="portrait-ring"><img src="' + esc(c.portrait) + '" alt="Portrait of ' + esc(c.name) + '"></div>' +
          '<div class="master-meta">' +
            '<p class="kicker">Composer of the Month</p>' +
            "<h3>" + esc(c.name) + "</h3>" +
            '<span class="period-pill">' + esc(c.period) + '</span><span class="years-pill">' + esc(c.country + " · " + c.years) + "</span>" +
          "</div>" +
        "</div>" +
        '<div class="fp-grid">' +
          '<div class="fp-card"><h4>Instruments</h4><p>' + esc(c.clues.instruments) + "</p></div>" +
          '<div class="fp-card"><h4>Tempo</h4><p>' + esc(c.clues.tempo) + "</p></div>" +
          '<div class="fp-card"><h4>Mood</h4><p>' + esc(c.clues.mood) + "</p></div>" +
        "</div>" +
        '<blockquote class="reveal-quote">' + esc(c.reveal) + "</blockquote>" +
        '<div class="clip-grid">' + clipsHtml + "</div>" +
      "</section>";
  }

  // Build Detective Round (Art, Music, or Mix All Months)
  function buildRound(kind) {
    stopAudio();
    const isMix = state.mode === "mix";
    const m = currentMonth();
    const poolMonths = isMix || !m.ready ? READY_MONTHS : [m];

    // If Mix mode, alternate or weight Art & Music across all ready months
    let resolvedKind = kind;
    if (isMix) {
      resolvedKind = state.roundIndex % 2 === 0 ? "art" : "music";
    }

    if (resolvedKind === "art") {
      const allWorks = [];
      poolMonths.forEach((mo) => {
        mo.artist.works.forEach((w) => allWorks.push({ month: mo, artist: mo.artist, work: w }));
      });
      // For single-month Art Detective, still allow drawing from all ready months if desired, or focus on selected month
      const target = isMix
        ? pickWeighted(allWorks, (x) => x.artist.id)
        : allWorks[state.roundIndex % allWorks.length];

      // Build choices
      const readyArtists = READY_MONTHS.map((mo) => ({ id: mo.artist.id, name: mo.artist.name, period: mo.artist.period, portrait: mo.artist.portrait }));
      const extraArtist = EXTRA_ARTISTS.find((e) => !readyArtists.some((r) => r.id === e.id));
      const masterChoices = shuffle([...readyArtists, extraArtist].slice(0, 3));

      // Distractor artwork for Luke (from another artist)
      const otherWorks = READY_MONTHS.filter((mo) => mo.artist.id !== target.artist.id).flatMap((mo) => mo.artist.works.map((w) => ({ work: w, artist: mo.artist })));
      const decoy = otherWorks[Math.floor(Math.random() * otherWorks.length)];
      const lukeOptions = shuffle([
        { id: target.work.id, img: target.work.img, cue: target.work.lukeCue, correct: true },
        { id: decoy.work.id, img: decoy.work.img, cue: decoy.work.lukeCue, correct: false }
      ]);

      const periodChoices = shuffle([
        target.artist.period,
        ...shuffle(DATA.periods.filter((p) => p !== target.artist.period)).slice(0, 3)
      ]);

      state.round = {
        kind: "art",
        target,
        masterChoices,
        lukeOptions,
        periodChoices,
        openClues: state.tier === "ian" ? ["brushwork"] : [],
        pickedPeriod: null,
        pickedMaster: null,
        answered: false,
        correct: false,
        earnedStars: 0
      };
    } else {
      const allClips = [];
      poolMonths.forEach((mo) => {
        mo.composer.clips.forEach((cl) => allClips.push({ month: mo, composer: mo.composer, clip: cl }));
      });
      const target = isMix
        ? pickWeighted(allClips, (x) => x.composer.id)
        : allClips[state.roundIndex % allClips.length];

      const readyComposers = READY_MONTHS.map((mo) => ({ id: mo.composer.id, name: mo.composer.name, period: mo.composer.period, portrait: mo.composer.portrait }));
      const extraComposer = EXTRA_COMPOSERS.find((e) => !readyComposers.some((r) => r.id === e.id));
      const masterChoices = shuffle([...readyComposers, extraComposer].slice(0, 3));

      const lukeOptions = shuffle([
        { id: "right", label: target.clip.lukeRight, correct: true },
        { id: "wrong", label: target.clip.lukeWrong, correct: false }
      ]);

      const periodChoices = shuffle([
        target.composer.period,
        ...shuffle(DATA.periods.filter((p) => p !== target.composer.period)).slice(0, 3)
      ]);

      state.round = {
        kind: "music",
        target,
        masterChoices,
        lukeOptions,
        periodChoices,
        openClues: state.tier === "ian" ? ["instruments"] : [],
        pickedPeriod: null,
        pickedMaster: null,
        answered: false,
        correct: false,
        earnedStars: 0
      };
    }
    state.roundIndex++;
  }

  function renderFamiliarityStrip() {
    const masters = READY_MONTHS.flatMap((mo) => [
      { id: mo.artist.id, name: mo.artist.name, portrait: mo.artist.portrait, tag: "Art" },
      { id: mo.composer.id, name: mo.composer.name, portrait: mo.composer.portrait, tag: "Music" }
    ]);
    return (
      '<div class="fam-strip" aria-label="Master familiarity progress">' +
        masters.map((ma) => (
          '<div class="fam-pill">' +
            '<img src="' + esc(ma.portrait) + '" alt="' + esc(ma.name) + '">' +
            "<div><strong>" + esc(ma.name) + "</strong><span>★ " + (state.stars[ma.id] || 0) + " · " + ma.tag + "</span></div>" +
          "</div>"
        )).join("") +
      "</div>"
    );
  }

  function renderDetective() {
    const stage = document.getElementById("amd-stage");
    if (!state.round) buildRound(state.mode === "music" ? "music" : "art");
    const r = state.round;
    const isArt = r.kind === "art";
    const tier = state.tier;
    const master = isArt ? r.target.artist : r.target.composer;
    const clueKeys = isArt
      ? [
          { key: "brushwork", label: "Brushwork" },
          { key: "light", label: "Light" },
          { key: "subject", label: "Subject" }
        ]
      : [
          { key: "instruments", label: "Instruments" },
          { key: "tempo", label: "Tempo" },
          { key: "mood", label: "Mood" }
        ];

    let bodyHtml = "";

    // Top stimulus
    if (tier === "luke") {
      if (isArt) {
        bodyHtml += '<h3 class="game-prompt">' + esc(r.target.work.lukePrompt) + "</h3>";
        bodyHtml +=
          '<div class="luke-pic-grid">' +
            r.lukeOptions.map((opt) => {
              let cls = "luke-pic-btn";
              if (r.answered) {
                if (opt.correct) cls += " is-correct";
                else if (r.pickedMaster === opt.id) cls += " is-wrong";
              }
              return (
                '<button type="button" class="' + cls + '" data-luke-pick="' + esc(opt.id) + '"' + (r.answered ? " disabled" : "") + ">" +
                  '<img src="' + esc(opt.img) + '" alt="Mystery artwork choice">' +
                  "<span>" + esc(opt.cue) + "</span>" +
                "</button>"
              );
            }).join("") +
          "</div>";
      } else {
        const cl = r.target.clip;
        bodyHtml += '<h3 class="game-prompt">' + esc(cl.lukePrompt) + "</h3>";
        bodyHtml += renderMysteryAudio(cl);
        bodyHtml +=
          '<div class="luke-mood-grid">' +
            r.lukeOptions.map((opt) => {
              let cls = "luke-mood-btn";
              if (r.answered) {
                if (opt.correct) cls += " is-correct";
                else if (r.pickedMaster === opt.id) cls += " is-wrong";
              }
              return '<button type="button" class="' + cls + '" data-luke-pick="' + esc(opt.id) + '"' + (r.answered ? " disabled" : "") + ">" + esc(opt.label) + "</button>";
            }).join("") +
          "</div>";
      }
    } else {
      // Ian (6) & Eliza (8)
      const promptText = tier === "eliza"
        ? (isArt ? "Master Detective: Spot BOTH the Period and the Artist!" : "Master Detective: Listen closely — spot BOTH the Period and the Composer!")
        : (isArt ? "Junior Detective: Who created this artwork?" : "Junior Detective: Listen to this motif — who composed it?");
      bodyHtml += '<h3 class="game-prompt">' + esc(promptText) + "</h3>";

      if (isArt) {
        bodyHtml += '<div class="mystery-frame"><img src="' + esc(r.target.work.img) + '" alt="Mystery artwork to identify"></div>';
      } else {
        bodyHtml += renderMysteryAudio(r.target.clip);
      }

      // Clues section
      bodyHtml += '<div class="clues-wrap"><div class="clues-head"><h4>Detective Clues</h4>';
      if (tier === "ian" && r.openClues.length < 3 && !r.answered) {
        bodyHtml += '<button type="button" class="btn-secondary" data-hint-next style="min-height:36px;padding:4px 12px;font-size:13px">Show Another Clue</button>';
      } else if (tier === "eliza") {
        bodyHtml += '<span style="font-size:13px;color:var(--ink-soft);font-weight:700">Tap any clue to reveal · Fewer clues = more stars</span>';
      }
      bodyHtml += '</div><div class="clues-row">';
      clueKeys.forEach((ck) => {
        const isOpen = r.openClues.includes(ck.key) || r.answered;
        bodyHtml +=
          '<button type="button" class="clue-btn' + (isOpen ? " open" : "") + '" data-reveal-clue="' + ck.key + '">' +
            "<strong>" + esc(ck.label) + "</strong>" +
            "<span>" + (isOpen ? esc(master.clues[ck.key]) : "Tap to inspect clue…") + "</span>" +
          "</button>";
      });
      bodyHtml += "</div></div>";

      // Eliza: Step 1 Pick Period
      if (tier === "eliza") {
        bodyHtml += '<div class="pick-section"><p class="pick-label">1. Which Art / Music Period?</p><div class="period-grid">';
        r.periodChoices.forEach((p) => {
          let cls = "period-btn";
          if (r.answered) {
            if (p === master.period) cls += " is-correct";
            else if (r.pickedPeriod === p) cls += " is-wrong";
          } else if (r.pickedPeriod === p) {
            cls += " selected";
          }
          bodyHtml += '<button type="button" class="' + cls + '" data-pick-period="' + esc(p) + '"' + (r.answered ? " disabled" : "") + ">" + esc(p) + "</button>";
        });
        bodyHtml += "</div></div>";
      }

      // Master choice (Ian = direct submit; Eliza = Step 2)
      bodyHtml += '<div class="pick-section"><p class="pick-label">' + (tier === "eliza" ? "2. Which Master?" : "Pick the Master:") + '</p><div class="choice-grid">';
      r.masterChoices.forEach((ch) => {
        let cls = "choice-btn";
        if (r.answered) {
          if (ch.id === master.id) cls += " is-correct";
          else if (r.pickedMaster === ch.id) cls += " is-wrong";
        } else if (r.pickedMaster === ch.id) {
          cls += " selected";
        }
        const avatar = ch.portrait
          ? '<img src="' + esc(ch.portrait) + '" alt="' + esc(ch.name) + '">'
          : esc(ch.initials || ch.name.slice(0, 2));
        bodyHtml +=
          '<button type="button" class="' + cls + '" data-pick-master="' + esc(ch.id) + '"' + (r.answered ? " disabled" : "") + ">" +
            '<span class="choice-avatar">' + avatar + "</span>" +
            "<span>" + esc(ch.name) + "</span>" +
          "</button>";
      });
      bodyHtml += "</div></div>";

      if (tier === "eliza" && !r.answered) {
        const readyToSubmit = Boolean(r.pickedPeriod && r.pickedMaster);
        bodyHtml +=
          '<div style="margin-top:14px">' +
            '<button type="button" class="btn-primary" data-submit-eliza' + (readyToSubmit ? "" : ' disabled style="opacity:.5"') + ">Check My Detective Guess</button>" +
          "</div>";
      }
    }

    // Feedback box (every guess shows the warm 1-sentence reveal!)
    if (r.answered) {
      const workTitle = isArt ? r.target.work.title + " (" + r.target.work.year + ")" : r.target.clip.title;
      const headline = r.correct
        ? "Great detective eye" + (isArt ? "!" : " and ear!") + (r.earnedStars ? " +" + r.earnedStars + " ★" : "")
        : "Good try — here's how to tell!";
      bodyHtml +=
        '<div class="feedback-box' + (r.correct ? "" : " gentle") + '">' +
          "<h4>" + esc(headline) + "</h4>" +
          "<p><strong>" + esc(master.name) + " · " + esc(master.period) + "</strong> — <em>" + esc(workTitle) + "</em></p>" +
          "<p>" + esc(master.reveal) + "</p>" +
          '<div class="feedback-actions">' +
            '<button type="button" class="btn-primary" data-next-round>Next Mystery →</button>' +
          "</div>" +
        "</div>";
    }

    const modeTitle = state.mode === "mix"
      ? "Mix All Months · Cumulative Review"
      : (isArt ? "Art Detective · " + r.target.month.name : "Music Detective · " + r.target.month.name);

    stage.innerHTML =
      (state.mode === "mix" ? renderFamiliarityStrip() : "") +
      '<section class="game-card">' +
        '<div class="game-top">' +
          '<span class="round-pill">' + esc(modeTitle) + "</span>" +
          '<span class="star-pill">★ ' + totalStars() + " Detective Stars</span>" +
        "</div>" +
        bodyHtml +
      "</section>";
  }

  function renderMysteryAudio(cl) {
    const ok = state.availableAudio.has(cl.file);
    return (
      '<div class="mystery-audio">' +
        '<button type="button" class="play-btn" data-play-id="mystery-' + esc(cl.id) + '" data-play-file="' + esc(cl.file) + '" aria-label="Play mystery music clip"' + (ok ? "" : " disabled") + ">▶</button>" +
        '<div class="mystery-audio-meta">' +
          "<h3>Tap to Play the Mystery Motif</h3>" +
          '<div class="prog-track"><div class="prog-fill" data-fill-id="mystery-' + esc(cl.id) + '"></div></div>' +
        "</div>" +
      "</div>"
    );
  }

  // Mode 5: Print Match Cards
  function renderPrintMode() {
    const stage = document.getElementById("amd-stage");
    const m = currentMonth();
    const monthsToPrint = m.ready ? [m] : READY_MONTHS;
    const cards = monthsToPrint.flatMap((mo) => buildMatchCardItems(mo));
    renderPrintSheet();

    stage.innerHTML =
      '<section class="print-preview-head">' +
        "<div>" +
          "<h2>US Letter Art &amp; Composer Match Cards</h2>" +
          "<p>Ready to print for " + esc(monthsToPrint.map((x) => x.name).join(" & ")) + " — cut along the dashed lines for Friday family matching games.</p>" +
        "</div>" +
        '<button type="button" class="btn-primary" data-do-print>Print Match Cards (US Letter)</button>' +
      "</section>" +
      '<div class="match-cards-grid">' +
        cards.map((c) => (
          '<article class="match-card">' +
            (c.img ? '<img src="' + esc(c.img) + '" alt="' + esc(c.title) + '">' : "") +
            "<div>" +
              "<h4>" + esc(c.title) + "</h4>" +
              '<p class="mc-sub">' + esc(c.meta) + "</p>" +
              "<p>" + esc(c.body) + "</p>" +
            "</div>" +
          "</article>"
        )).join("") +
      "</div>";
  }

  function renderAll() {
    renderMonths();
    renderModes();
    renderTiers();
    renderPrintSheet();
    if (state.mode === "gallery") renderGallery();
    else if (state.mode === "print") renderPrintMode();
    else renderDetective();
  }

  // Event delegation
  document.addEventListener("click", (ev) => {
    const t = ev.target;
    if (!(t instanceof Element)) return;

    const mBtn = t.closest("[data-month]");
    if (mBtn) {
      stopAudio();
      state.monthSlug = mBtn.getAttribute("data-month");
      state.round = null;
      renderAll();
      return;
    }

    const jumpBtn = t.closest("[data-jump-month]");
    if (jumpBtn) {
      stopAudio();
      state.monthSlug = jumpBtn.getAttribute("data-jump-month");
      state.round = null;
      renderAll();
      return;
    }

    const modeBtn = t.closest("[data-mode]");
    if (modeBtn) {
      stopAudio();
      state.mode = modeBtn.getAttribute("data-mode");
      state.round = null;
      renderAll();
      return;
    }

    const tierBtn = t.closest("[data-tier]");
    if (tierBtn) {
      stopAudio();
      saveTier(tierBtn.getAttribute("data-tier"));
      state.round = null;
      renderAll();
      return;
    }

    const playBtn = t.closest("[data-play-id]");
    if (playBtn) {
      const id = playBtn.getAttribute("data-play-id");
      const file = playBtn.getAttribute("data-play-file");
      const fill = document.querySelector('[data-fill-id="' + id + '"]');
      toggleClip(id, file, playBtn, fill);
      return;
    }

    const lbBtn = t.closest("[data-lb-img]");
    if (lbBtn) {
      const lb = document.getElementById("amd-lightbox");
      document.getElementById("lb-img").src = lbBtn.getAttribute("data-lb-img");
      document.getElementById("lb-cap").textContent = lbBtn.getAttribute("data-lb-cap");
      lb.hidden = false;
      return;
    }

    if (t.closest("[data-close-lb]")) {
      document.getElementById("amd-lightbox").hidden = true;
      return;
    }

    if (t.closest("[data-do-print]")) {
      renderPrintSheet();
      window.print();
      return;
    }

    // Detective interactions
    const r = state.round;
    if (!r) return;
    const master = r.kind === "art" ? r.target.artist : r.target.composer;

    const clueBtn = t.closest("[data-reveal-clue]");
    if (clueBtn && !r.answered) {
      const k = clueBtn.getAttribute("data-reveal-clue");
      if (!r.openClues.includes(k)) {
        r.openClues.push(k);
        renderDetective();
      }
      return;
    }

    if (t.closest("[data-hint-next]") && !r.answered) {
      const order = r.kind === "art" ? ["brushwork", "light", "subject"] : ["instruments", "tempo", "mood"];
      const next = order.find((k) => !r.openClues.includes(k));
      if (next) {
        r.openClues.push(next);
        renderDetective();
      }
      return;
    }

    const lukeBtn = t.closest("[data-luke-pick]");
    if (lukeBtn && !r.answered) {
      const pick = lukeBtn.getAttribute("data-luke-pick");
      const opt = r.lukeOptions.find((o) => o.id === pick);
      r.pickedMaster = pick;
      r.answered = true;
      r.correct = Boolean(opt && opt.correct);
      if (r.correct) {
        r.earnedStars = 1;
        addStars(master.id, 1);
        playChime();
      }
      renderDetective();
      return;
    }

    const periodBtn = t.closest("[data-pick-period]");
    if (periodBtn && !r.answered) {
      r.pickedPeriod = periodBtn.getAttribute("data-pick-period");
      renderDetective();
      return;
    }

    const masterBtn = t.closest("[data-pick-master]");
    if (masterBtn && !r.answered) {
      const id = masterBtn.getAttribute("data-pick-master");
      r.pickedMaster = id;
      if (state.tier === "ian") {
        r.answered = true;
        r.correct = id === master.id;
        if (r.correct) {
          r.earnedStars = r.openClues.length <= 1 ? 2 : 1;
          addStars(master.id, r.earnedStars);
          playChime();
        }
      }
      renderDetective();
      return;
    }

    if (t.closest("[data-submit-eliza]") && !r.answered && r.pickedPeriod && r.pickedMaster) {
      r.answered = true;
      r.correct = r.pickedPeriod === master.period && r.pickedMaster === master.id;
      if (r.correct) {
        r.earnedStars = r.openClues.length === 0 ? 3 : r.openClues.length <= 2 ? 2 : 1;
        addStars(master.id, r.earnedStars);
        playChime();
      }
      renderDetective();
      return;
    }

    if (t.closest("[data-next-round]")) {
      buildRound(state.mode === "music" ? "music" : "art");
      renderDetective();
      return;
    }
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      const lb = document.getElementById("amd-lightbox");
      if (lb && !lb.hidden) lb.hidden = true;
    }
  });

  // Load audio manifest (zero-404 pattern) then render
  renderOfflineCue();
  fetch("audio/manifest.json")
    .then((res) => (res.ok ? res.json() : { available: [] }))
    .then((m) => {
      (m.available || []).forEach((f) => state.availableAudio.add(f));
    })
    .catch(() => {})
    .finally(() => {
      renderAll();
    });
})();
