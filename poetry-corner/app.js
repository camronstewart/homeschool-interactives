/* Poetry Corner ("the belle âme way") — Stewart Homeschooling Resources */
(function () {
  "use strict";

  var DATA = window.POETRY_CORNER;
  var MONTHS = DATA.months.slice().sort(function (a, b) { return a.siteMonth - b.siteMonth; });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  function currentCalendarMonth() {
    var q = parseInt(new URLSearchParams(location.search).get("month"), 10);
    if (q >= 1 && q <= 12) return q;
    return new Date().getMonth() + 1;
  }

  var state = {
    calendar: currentCalendarMonth(),
    role: "anchor",
    stage: 0,      // 0 Full, 1 Rhyme Cues, 2 Recall
    stanza: -1,    // -1 = whole poem
    peeked: {}
  };

  var STAGES = [
    { key: "full", label: "Full", hint: "Read the whole poem together." },
    { key: "cues", label: "Rhyme Cues", hint: "The rhyme words stay bright; the other words fade softly." },
    { key: "recall", label: "Recall", hint: "Only first letters remain. Tap any word to peek." }
  ];

  function month() {
    return MONTHS.filter(function (m) { return m.calendar === state.calendar; })[0] || MONTHS[0];
  }
  function poem() {
    var m = month();
    return m.poems.filter(function (p) { return p.role === state.role; })[0] || m.poems[0];
  }
  function roleLabel(role) { return role === "anchor" ? "Family Anchor" : "Little Ears Companion"; }

  /* ---------- Months ---------- */
  function renderMonths() {
    var now = new Date().getMonth() + 1;
    $("#monthScroll").innerHTML = MONTHS.map(function (m) {
      var on = m.calendar === state.calendar;
      return '<button type="button" role="tab" class="monthpill' + (on ? " on" : "") + '" data-cal="' + m.calendar + '"' +
        ' aria-selected="' + on + '" tabindex="' + (on ? "0" : "-1") + '">' +
        esc(m.name) + (m.calendar === now ? '<span class="nowdot" aria-hidden="true"></span><span class="skip"> (this month)</span>' : "") +
        "</button>";
    }).join("");
    var on = $("#monthScroll .monthpill.on");
    if (on && on.scrollIntoView) {
      var sc = $("#monthScroll");
      var left = sc.scrollLeft + (on.getBoundingClientRect().left - sc.getBoundingClientRect().left) - (sc.clientWidth - on.offsetWidth) / 2;
      sc.scrollLeft = Math.max(0, left);
    }
  }

  function renderRoles() {
    ["anchor", "companion"].forEach(function (r) {
      var b = r === "anchor" ? $("#roleAnchor") : $("#roleCompanion");
      var on = state.role === r;
      b.setAttribute("aria-selected", String(on));
      b.classList.toggle("on", on);
    });
  }

  /* ---------- Word fade ---------- */
  var WORD = /[A-Za-zÀ-ÿ0-9’']+/;

  function lastWordIndex(tokens) {
    for (var i = tokens.length - 1; i >= 0; i--) if (WORD.test(tokens[i])) return i;
    return -1;
  }

  function renderLine(line, stanzaIdx, lineIdx) {
    var tokens = line.split(/(\s+)/);
    var last = lastWordIndex(tokens);
    var out = tokens.map(function (tok, i) {
      if (/^\s+$/.test(tok) || !WORD.test(tok)) return esc(tok);
      var key = stanzaIdx + "-" + lineIdx + "-" + i;
      if (state.stage === 0) return '<span class="w">' + esc(tok) + "</span>";
      if (state.stage === 1) {
        return i === last
          ? '<span class="w cue">' + esc(tok) + "</span>"
          : '<span class="w faded">' + esc(tok) + "</span>";
      }
      if (state.peeked[key]) return '<button type="button" class="w peek peeked" data-peek="' + key + '" aria-label="' + esc(tok) + ', shown. Tap to hide">' + esc(tok) + "</button>";
      var m = tok.match(/^([^A-Za-zÀ-ÿ0-9]*)([A-Za-zÀ-ÿ0-9])(.*?)([^A-Za-zÀ-ÿ0-9’']*)$/);
      var lead = m ? m[1] : "";
      var first = m ? m[2] : tok.charAt(0);
      var rest = m ? m[3] : tok.slice(1);
      var tail = m ? m[4] : "";
      var blanks = rest.replace(/[A-Za-zÀ-ÿ0-9’']/g, "_");
      return '<button type="button" class="w peek" data-peek="' + key + '" aria-label="Hidden word starting with ' + esc(first) + '. Tap to peek">' +
        esc(lead) + '<span class="fl">' + esc(first) + '</span><span class="bl" aria-hidden="true">' + esc(blanks) + "</span>" + esc(tail) + "</button>";
    }).join("");
    return '<span class="line">' + out + "</span>";
  }

  function renderVerse(p) {
    var idx = [];
    p.stanzas.forEach(function (_, i) { if (state.stanza === -1 || state.stanza === i) idx.push(i); });
    return '<div class="verse stage-' + state.stage + '">' + idx.map(function (si) {
      return '<div class="stanza" data-stanza="' + (si + 1) + '">' + p.stanzas[si].map(function (line, li) {
        return renderLine(line, si, li);
      }).join("") + "</div>";
    }).join("") + "</div>";
  }

  /* ---------- Poem card ---------- */
  function icon(name) {
    var paths = {
      play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>',
      pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/>',
      stop: '<rect x="6.5" y="6.5" width="11" height="11" rx="1.5" fill="currentColor"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + paths[name] + "</svg>";
  }

  function renderCard() {
    var m = month();
    var p = poem();
    var card = $("#poemCard");
    var head =
      '<header class="poem-head">' +
        '<p class="poem-meta">' + esc(m.name) + " · " + esc(roleLabel(p.role)) + "</p>" +
        "<h2>" + esc(p.title) + "</h2>" +
        '<p class="poem-by">' + esc(p.author) + ", " + p.year + (p.note ? ' <span class="poem-note">(' + esc(p.note) + ")</span>" : "") + "</p>" +
      "</header>";

    if (!p.ready || !p.stanzas.length) {
      card.innerHTML = head +
        '<div class="soon"><p>This poem joins the rotation soon. Its full text will be added here.</p>' +
        '<p class="soon-links">Meanwhile, enjoy <button type="button" class="linkbtn" data-goto="12">December</button> or <button type="button" class="linkbtn" data-goto="1">January</button>.</p></div>';
      renderRhythm();
      renderPrint();
      return;
    }

    var stanzaBtns = '<button type="button" class="stanzapill' + (state.stanza === -1 ? " on" : "") + '" data-stanza="-1" aria-pressed="' + (state.stanza === -1) + '">Whole poem</button>' +
      p.stanzas.map(function (_, i) {
        return '<button type="button" class="stanzapill' + (state.stanza === i ? " on" : "") + '" data-stanza="' + i + '" aria-pressed="' + (state.stanza === i) + '" aria-label="Stanza ' + (i + 1) + '">' + (i + 1) + "</button>";
      }).join("");

    card.innerHTML = head +
      '<div class="listen" role="group" aria-label="Listen to the poem">' +
        '<button type="button" class="btn btn-listen" id="listenBtn" data-audio="idle">' + icon("play") + '<span class="lbl">Listen</span></button>' +
        '<button type="button" class="btn btn-stop" id="stopBtn" aria-label="Stop listening" disabled>' + icon("stop") + '<span class="lbl">Stop</span></button>' +
        '<span class="listen-status" id="listenStatus" aria-live="polite"></span>' +
        '<p class="listen-note" id="listenNote">A parent may read this poem aloud. Listen plays a recording when one is ready, or the device voice.</p>' +
      "</div>" +
      renderVerse(p) +
      '<div class="tools">' +
        '<div class="toolgroup"><p class="toollabel" id="fadeLabel">Gentle Word-Fade</p>' +
          '<div class="pills" role="group" aria-labelledby="fadeLabel">' +
            STAGES.map(function (s, i) {
              return '<button type="button" class="stagepill' + (state.stage === i ? " on" : "") + '" data-stage="' + i + '" aria-pressed="' + (state.stage === i) + '">' + s.label + "</button>";
            }).join("") +
          "</div>" +
          '<p class="toolhint" id="stageHint">' + esc(STAGES[state.stage].hint) + "</p>" +
        "</div>" +
        '<div class="toolgroup"><p class="toollabel" id="stanzaLabel">Stanza Focus</p>' +
          '<div class="pills stanzapills" role="group" aria-labelledby="stanzaLabel">' + stanzaBtns + "</div>" +
        "</div>" +
      "</div>";
    syncListenUI();
    renderRhythm();
    renderPrint();
  }

  /* ---------- Family Rhythm ---------- */
  function renderRhythm() {
    var p = poem();
    var panel = $("#rhythmPanel");
    var r = p.rhythm;
    if (!p.ready || !r) {
      panel.innerHTML = '<p class="rhythm-soon">The Family Rhythm for <i>' + esc(p.title) + "</i> will be added with its text. The daily rhythm stays the same: read aloud, echo and word-fade, copywork and illustration, then a cozy Friday recitation.</p>";
      return;
    }
    panel.innerHTML =
      '<ol class="rhythm-steps">' +
        '<li><h3>Read Aloud Together</h3><p>' + esc(r.listen) + '</p><p class="soft">No quiz. Just listen and enjoy.</p></li>'  +
        '<li><h3>Gentle Memorization</h3><p>' + esc(r.memorize) + '</p><p class="soft">Use the Word-Fade pills: Full, then Rhyme Cues, then Recall.</p></li>'  +
        '<li><h3>Copywork &amp; Illustration</h3><ul class="tiers">'  +
          "<li><b>Eliza (8)</b> " + esc(r.eliza) + "</li>" +
          "<li><b>Ian (6)</b> " + esc(r.ian) + "</li>" +
          "<li><b>Luke (4) &amp; Theo (2)</b> " + esc(r.little) + "</li>" +
        "</ul></li>" +
        "<li><h3>Poetry Tea</h3><p>" + esc(r.tea) + "</p></li>" +
      "</ol>";
  }

  /* ---------- Print sheet ---------- */
  function renderPrint() {
    var p = poem();
    var sheet = $("#printSheet");
    var lines = "";
    for (var i = 0; i < 5; i++) lines += '<div class="pline"></div>';
    var body = (p.ready && p.stanzas.length)
      ? '<div class="print-verse' + (p.stanzas.length > 4 ? " compact" : "") + '">' + p.stanzas.map(function (st) {
          return '<div class="print-stanza">' + st.map(function (l) { return "<span>" + esc(l) + "</span>"; }).join("") + "</div>";
        }).join("") + "</div>"
      : '<p class="print-soon">Write the poem here:</p><div class="print-rules">' + lines + lines + "</div>";
    sheet.innerHTML =
      '<div class="print-brand">Stewart Homeschooling Resources · Poetry Corner</div>' +
      '<h1 class="print-title">' + esc(p.title) + "</h1>" +
      '<p class="print-by">' + esc(p.author) + ", " + p.year + "</p>" +
      body +
      '<div class="print-bottom">' +
        '<div class="print-copy"><h2>Copywork</h2><p class="print-hint">Eliza: copy 2–4 favorite lines. Ian: write or trace one favorite word.</p><div class="print-rules">' + lines + "</div></div>" +
        '<div class="print-draw"><h2>Illustration</h2><div class="print-frame"><span>Draw the poem here</span></div><p class="print-hint">Luke &amp; Theo: draw freely.</p></div>' +
      "</div>" +
      '<div class="print-name">Name ______________________ &nbsp;&nbsp; Date ______________</div>';
  }

  /* ---------- Audio ----------
     audio/manifest.json lists the MP3 files that are present in audio/.
     Listen reads the manifest first, so a missing MP3 never causes a failed
     request; the poem is read with speechSynthesis instead. */
  var player = { mode: "idle", audio: null, manifest: null, token: 0 };

  function loadManifest() {
    if (player.manifest) return Promise.resolve(player.manifest);
    if (!window.fetch) return Promise.resolve([]);
    return fetch(DATA.audioManifest, { cache: "no-cache" })
      .then(function (res) { return res.ok ? res.json() : []; })
      .then(function (json) {
        var list = Array.isArray(json) ? json : (json && Array.isArray(json.available) ? json.available : []);
        player.manifest = list.map(function (f) { return String(f).replace(/^.*\//, ""); });
        return player.manifest;
      })
      .catch(function () { player.manifest = []; return []; });
  }

  function poemText(p) {
    var sts = state.stanza === -1 ? p.stanzas : [p.stanzas[state.stanza]];
    return p.title + ", by " + p.author + ". " + sts.map(function (st) { return st.join(" "); }).join(" ");
  }

  function syncListenUI() {
    var b = $("#listenBtn");
    if (!b) return;
    var stop = $("#stopBtn");
    var status = $("#listenStatus");
    var label = b.querySelector(".lbl");
    b.setAttribute("data-audio", player.mode);
    if (player.mode === "playing") {
      b.innerHTML = icon("pause") + '<span class="lbl">Pause</span>';
      b.setAttribute("aria-label", "Pause listening");
      stop.disabled = false;
    } else if (player.mode === "paused") {
      b.innerHTML = icon("play") + '<span class="lbl">Resume</span>';
      b.setAttribute("aria-label", "Resume listening");
      stop.disabled = false;
    } else {
      b.innerHTML = icon("play") + '<span class="lbl">Listen</span>';
      b.setAttribute("aria-label", "Listen to the poem");
      stop.disabled = true;
    }
    if (status) {
      status.textContent = player.mode === "playing" ? (player.source === "mp3" ? "Playing the narration" : "Reading aloud") : player.mode === "paused" ? "Paused" : "";
    }
    var note = $("#listenNote");
    if (note && player.manifest) {
      var file = poem().audio.replace(/^.*\//, "");
      note.hidden = player.manifest.indexOf(file) !== -1;
    }
    void label;
  }

  function finish(token) {
    if (token !== player.token) return;
    player.mode = "idle";
    player.audio = null;
    syncListenUI();
  }

  function speak(p, token) {
    if (!("speechSynthesis" in window)) { finish(token); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(poemText(p));
      u.rate = 0.82;
      u.pitch = 1.0;
      u.lang = "en-US";
      var voices = window.speechSynthesis.getVoices ? window.speechSynthesis.getVoices() : [];
      var pick = voices.filter(function (v) { return /^en/i.test(v.lang) && /samantha|karen|serena|daniel|google uk english female|natural/i.test(v.name); })[0] ||
        voices.filter(function (v) { return /^en/i.test(v.lang); })[0];
      if (pick) u.voice = pick;
      u.onend = function () { finish(token); };
      u.onerror = function () { finish(token); };
      player.source = "speech";
      player.mode = "playing";
      window.speechSynthesis.speak(u);
      syncListenUI();
    } catch (e) { finish(token); }
  }

  function playMp3(p, token) {
    var a = new Audio(p.audio);
    a.preload = "auto";
    player.audio = a;
    var fellBack = false;
    function fallback() {
      if (fellBack || token !== player.token) return;
      fellBack = true;
      player.audio = null;
      speak(p, token);
    }
    a.addEventListener("ended", function () { finish(token); }, { once: true });
    a.addEventListener("error", fallback, { once: true });
    var pr = a.play();
    if (pr && pr.then) {
      pr.then(function () {
        if (token !== player.token) return;
        player.source = "mp3";
        player.mode = "playing";
        syncListenUI();
      }).catch(fallback);
    } else {
      player.source = "mp3";
      player.mode = "playing";
      syncListenUI();
    }
  }

  function startListen() {
    var p = poem();
    var token = ++player.token;
    player.mode = "playing";
    player.source = "";
    syncListenUI();
    loadManifest().then(function (list) {
      if (token !== player.token) return;
      var file = p.audio.replace(/^.*\//, "");
      if (list.indexOf(file) !== -1) playMp3(p, token);
      else speak(p, token);
    });
  }

  function pauseListen() {
    if (player.audio) { try { player.audio.pause(); } catch (e) {} }
    else if ("speechSynthesis" in window) { try { window.speechSynthesis.pause(); } catch (e) {} }
    player.mode = "paused";
    syncListenUI();
  }

  function resumeListen() {
    if (player.audio) { var pr = player.audio.play(); if (pr && pr.catch) pr.catch(function () {}); }
    else if ("speechSynthesis" in window) { try { window.speechSynthesis.resume(); } catch (e) {} }
    player.mode = "playing";
    syncListenUI();
  }

  function stopListen() {
    player.token++;
    if (player.audio) { try { player.audio.pause(); player.audio.currentTime = 0; } catch (e) {} player.audio = null; }
    if ("speechSynthesis" in window) { try { window.speechSynthesis.cancel(); } catch (e) {} }
    player.mode = "idle";
    syncListenUI();
  }

  /* ---------- Events ---------- */
  function selectMonth(cal) {
    stopListen();
    state.calendar = cal;
    state.stanza = -1;
    state.peeked = {};
    renderMonths();
    renderCard();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("button");
    if (!t) return;
    if (t.classList.contains("monthpill")) { selectMonth(parseInt(t.dataset.cal, 10)); t.focus({ preventScroll: true }); return; }
    if (t.dataset.goto) { selectMonth(parseInt(t.dataset.goto, 10)); return; }
    if (t.dataset.role) {
      if (state.role !== t.dataset.role) { stopListen(); state.role = t.dataset.role; state.stanza = -1; state.peeked = {}; renderRoles(); renderCard(); }
      return;
    }
    if (t.dataset.stage != null) {
      state.stage = parseInt(t.dataset.stage, 10); state.peeked = {}; renderCard();
      var again = $('.stagepill[data-stage="' + state.stage + '"]'); if (again) again.focus({ preventScroll: true });
      return;
    }
    if (t.dataset.stanza != null) {
      stopListen();
      state.stanza = parseInt(t.dataset.stanza, 10); state.peeked = {}; renderCard();
      var s2 = $('.stanzapill[data-stanza="' + state.stanza + '"]'); if (s2) s2.focus({ preventScroll: true });
      return;
    }
    if (t.dataset.peek) {
      var k = t.dataset.peek;
      if (state.peeked[k]) delete state.peeked[k]; else state.peeked[k] = true;
      renderCard();
      var pk = $('[data-peek="' + k + '"]'); if (pk) pk.focus({ preventScroll: true });
      return;
    }
    if (t.id === "listenBtn") {
      if (player.mode === "playing") pauseListen();
      else if (player.mode === "paused") resumeListen();
      else startListen();
      return;
    }
    if (t.id === "stopBtn") { stopListen(); return; }
    if (t.id === "rhythmToggle") {
      var open = t.getAttribute("aria-expanded") === "true";
      t.setAttribute("aria-expanded", String(!open));
      $("#rhythmPanel").hidden = open;
      t.classList.toggle("open", !open);
      return;
    }
    if (t.id === "printBtn") { stopListen(); renderPrint(); window.print(); }
  });

  $("#monthScroll").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var i = MONTHS.map(function (m) { return m.calendar; }).indexOf(state.calendar);
    i = (i + (e.key === "ArrowRight" ? 1 : -1) + MONTHS.length) % MONTHS.length;
    selectMonth(MONTHS[i].calendar);
    var b = $('.monthpill[data-cal="' + MONTHS[i].calendar + '"]'); if (b) b.focus({ preventScroll: true });
    e.preventDefault();
  });

  window.addEventListener("pagehide", stopListen);

  renderMonths();
  renderRoles();
  renderCard();
  loadManifest().then(function () { syncListenUI(); });
})();
