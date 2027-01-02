/* Stewart Homeschooling Resources — device speechSynthesis helper.
   iPhone and iPad Safari drop narration unless speak stays inside a tap,
   cancel is not followed immediately by speak, and a silent or missing
   voice is retried with the engine default. */
(function (global) {
  "use strict";

  var synth = global.speechSynthesis;
  var Utterance = global.SpeechSynthesisUtterance;
  var supported = !!(synth && Utterance);

  var CANCEL_GAP_MS = 80;
  var WATCHDOG_MS = 1500;
  var TAP_SLOP = 16;
  var CLICK_SKIP_MS = 500;

  var unlocked = false;
  var forceDefault = false;
  var provenVoice = null;
  var failedVoices = [];
  var speakToken = 0;
  var watchdogTimer = 0;
  var gapTimer = 0;
  var held = [];
  var speaking = false;
  var silentLoop = null;
  var silentUrl = "";
  var clip = null;

  function setPlaybackSession() {
    try {
      if (global.navigator && navigator.audioSession && "type" in navigator.audioSession) {
        navigator.audioSession.type = "playback";
      }
    } catch (e) {}
  }

  function silentWavUrl() {
    if (silentUrl) return silentUrl;
    var sampleRate = 8000, samples = 800, bytes = 44 + samples * 2;
    var buf = new ArrayBuffer(bytes), view = new DataView(buf);
    function writeStr(offset, text) {
      for (var i = 0; i < text.length; i++) view.setUint8(offset + i, text.charCodeAt(i));
    }
    writeStr(0, "RIFF");
    view.setUint32(4, bytes - 8, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, samples * 2, true);
    silentUrl = URL.createObjectURL(new Blob([buf], { type: "audio/wav" }));
    return silentUrl;
  }

  function unlockPlayback() {
    setPlaybackSession();
    try {
      if (!silentLoop) {
        silentLoop = new global.Audio(silentWavUrl());
        silentLoop.loop = true;
        silentLoop.preload = "auto";
        silentLoop.playsInline = true;
        silentLoop.setAttribute("playsinline", "");
        silentLoop.setAttribute("aria-hidden", "true");
        silentLoop.volume = 0.01;
      }
      var play = silentLoop.play();
      if (play && typeof play.catch === "function") play.catch(function () {});
    } catch (e) {}
  }

  function resumeEngine() {
    if (!supported) return;
    try { synth.resume(); } catch (e) {}
  }

  function busy() {
    if (!supported) return false;
    try { return !!(synth.speaking || synth.pending); } catch (e) { return false; }
  }

  function hold(u) {
    held.push(u);
    if (held.length > 8) held.shift();
  }

  function voiceKey(v) {
    if (!v) return "";
    return String(v.voiceURI || "") + "|" + String(v.name || "") + "|" + String(v.lang || "");
  }

  function voiceFailed(v) {
    var key = voiceKey(v);
    for (var i = 0; i < failedVoices.length; i++) if (failedVoices[i] === key) return true;
    return false;
  }

  function markFailed(v) {
    var key = voiceKey(v);
    if (key && !voiceFailed(v)) failedVoices.push(key);
  }

  function scoreVoice(v) {
    if (!v) return -1;
    var name = String(v.name || "");
    var lang = String(v.lang || "");
    if (!/^en\b/i.test(lang) && !/^en[-_]/i.test(lang)) return -1;
    if (voiceFailed(v)) return -1;
    var score = 0;
    if (/^en[-_]US\b/i.test(lang) || /^en_US/i.test(lang)) score += 80;
    else if (/^en[-_]GB\b/i.test(lang)) score += 28;
    else score += 18;
    if (/premium/i.test(name)) score += 20;
    if (/enhanced/i.test(name)) score += 16;
    if (/natural|neural/i.test(name)) score += 18;
    if (/\bsiri\b/i.test(name)) score += 14;
    if (/\bava\b/i.test(name)) score += 22;
    if (/samantha/i.test(name)) score += 26;
    if (/google us english/i.test(name)) score += 24;
    if (/nicky|zoe|karen|moira|allison|susan/i.test(name)) score += 8;
    if (v.localService) score += 10;
    if (v.default) score += 6;
    if (/compact|eloquence/i.test(name)) score -= 8;
    return score;
  }

  function listVoices() {
    if (!supported) return [];
    try { return synth.getVoices() || []; } catch (e) { return []; }
  }

  function pickVoice() {
    if (forceDefault) return null;
    if (provenVoice && !voiceFailed(provenVoice)) return provenVoice;
    var list = listVoices();
    var best = null;
    var bestScore = -1;
    for (var i = 0; i < list.length; i++) {
      var next = scoreVoice(list[i]);
      if (next > bestScore) {
        bestScore = next;
        best = list[i];
      }
    }
    return bestScore >= 0 ? best : null;
  }

  function clearWatchdog() {
    if (watchdogTimer) {
      global.clearTimeout(watchdogTimer);
      watchdogTimer = 0;
    }
  }

  function clearGap() {
    if (gapTimer) {
      global.clearTimeout(gapTimer);
      gapTimer = 0;
    }
  }

  function cancelEngine() {
    if (!supported) return;
    if (!busy() && !speaking) return;
    try { synth.cancel(); } catch (e) {}
  }

  function stopClip() {
    if (!clip) return;
    var current = clip;
    clip = null;
    try { current.pause(); } catch (e) {}
    try { current.removeAttribute("src"); current.load(); } catch (e) {}
  }

  function stop() {
    speakToken += 1;
    speaking = false;
    clearWatchdog();
    clearGap();
    cancelEngine();
    stopClip();
  }

  function utter(text, voice, lang) {
    var u = new Utterance(text);
    u.lang = lang || (voice && voice.lang) || "en-US";
    if (voice) u.voice = voice;
    return u;
  }

  function speakNow(text, opts, token, retried) {
    if (token !== speakToken) return;
    resumeEngine();
    setPlaybackSession();
    var voice = retried || forceDefault ? null : pickVoice();
    var u = utter(text, voice, "en-US");
    if (opts.rate != null) u.rate = opts.rate;
    if (opts.pitch != null) u.pitch = opts.pitch;
    u.volume = opts.volume != null ? opts.volume : 1;
    hold(u);

    var started = false;
    u.onstart = function () {
      if (token !== speakToken) return;
      started = true;
      speaking = true;
      clearWatchdog();
      if (u.voice) provenVoice = u.voice;
      if (typeof opts.onstart === "function") opts.onstart(u);
    };
    u.onend = function () {
      if (token !== speakToken) return;
      speaking = false;
      clearWatchdog();
      if (typeof opts.onend === "function") opts.onend(u);
    };
    u.onerror = function (ev) {
      if (token !== speakToken) return;
      speaking = false;
      clearWatchdog();
      if (typeof opts.onerror === "function") opts.onerror(ev, u);
    };

    try { synth.speak(u); } catch (e) {
      if (typeof opts.onerror === "function") opts.onerror(e, u);
      return;
    }

    clearWatchdog();
    watchdogTimer = global.setTimeout(function () {
      watchdogTimer = 0;
      if (token !== speakToken || started) return;
      if (!retried) {
        if (u.voice) markFailed(u.voice);
        forceDefault = true;
        provenVoice = null;
        speakToken += 1;
        var retryToken = speakToken;
        cancelEngine();
        gapTimer = global.setTimeout(function () {
          gapTimer = 0;
          speakNow(text, opts, retryToken, true);
        }, CANCEL_GAP_MS);
        return;
      }
      speaking = false;
      if (typeof opts.onerror === "function") opts.onerror();
      else if (typeof opts.onend === "function") opts.onend();
    }, WATCHDOG_MS);
  }

  function speak(text, opts) {
    opts = opts || {};
    var line = String(text || "").replace(/\s+/g, " ").trim();
    if (!line) {
      if (typeof opts.onend === "function") opts.onend();
      return;
    }
    if (!supported) {
      if (typeof opts.onerror === "function") opts.onerror();
      return;
    }
    unlockPlayback();
    resumeEngine();
    unlocked = true;
    stopClip();

    var needsGap = busy() || speaking;
    speakToken += 1;
    var token = speakToken;
    clearWatchdog();
    clearGap();
    if (needsGap) {
      cancelEngine();
      speaking = false;
      gapTimer = global.setTimeout(function () {
        gapTimer = 0;
        speakNow(line, opts, token, false);
      }, CANCEL_GAP_MS);
      return;
    }
    speakNow(line, opts, token, false);
  }

  function play(url, opts) {
    opts = opts || {};
    var text = String(opts.text || "").replace(/\s+/g, " ").trim();
    unlockPlayback();
    setPlaybackSession();
    unlocked = true;
    speakToken += 1;
    var token = speakToken;
    clearWatchdog();
    clearGap();
    cancelEngine();
    stopClip();

    function fallback() {
      if (token !== speakToken) return;
      speaking = false;
      clip = null;
      if (text) speak(text, opts);
      else if (typeof opts.onerror === "function") opts.onerror();
      else if (typeof opts.onend === "function") opts.onend();
    }

    if (!url) {
      fallback();
      return;
    }

    var audio = new global.Audio(url);
    audio.preload = "auto";
    audio.playsInline = true;
    audio.setAttribute("playsinline", "");
    clip = audio;
    speaking = true;
    if (typeof opts.onstart === "function") opts.onstart(audio);
    audio.onended = function () {
      if (token !== speakToken) return;
      speaking = false;
      if (clip === audio) clip = null;
      if (typeof opts.onend === "function") opts.onend(audio);
    };
    audio.onerror = function () { fallback(); };
    try {
      var started = audio.play();
      if (started && typeof started.catch === "function") started.catch(function () { fallback(); });
    } catch (e) {
      fallback();
    }
  }

  function unlock() {
    unlocked = true;
    unlockPlayback();
    resumeEngine();
    pickVoice();
  }

  function onTap(el, fn) {
    if (!el || typeof fn !== "function") return;
    var sx = 0, sy = 0, armed = false, skipClick = false, skipTimer = 0;

    function fire(e) {
      unlock();
      fn(e);
    }

    function moved(x, y) {
      return Math.hypot(x - sx, y - sy) >= TAP_SLOP;
    }

    function armSkipClick() {
      skipClick = true;
      if (skipTimer) global.clearTimeout(skipTimer);
      skipTimer = global.setTimeout(function () {
        skipClick = false;
        skipTimer = 0;
      }, CLICK_SKIP_MS);
    }

    el.addEventListener("pointerdown", function (e) {
      sx = e.clientX;
      sy = e.clientY;
      armed = true;
    });
    el.addEventListener("pointercancel", function () {
      armed = false;
    });
    el.addEventListener("touchend", function (e) {
      if (!armed) return;
      var t = e.changedTouches && e.changedTouches[0];
      if (t && moved(t.clientX, t.clientY)) {
        armed = false;
        return;
      }
      armed = false;
      armSkipClick();
      fire(e);
    }, { passive: true });
    el.addEventListener("click", function (e) {
      armed = false;
      if (skipClick) {
        skipClick = false;
        if (skipTimer) {
          global.clearTimeout(skipTimer);
          skipTimer = 0;
        }
        return;
      }
      fire(e);
    });
  }

  if (supported) {
    pickVoice();
    try {
      if (typeof synth.addEventListener === "function") synth.addEventListener("voiceschanged", pickVoice);
      else synth.onvoiceschanged = pickVoice;
    } catch (e) {
      synth.onvoiceschanged = pickVoice;
    }
  }

  setPlaybackSession();

  global.SHRSpeech = {
    supported: supported,
    cancelGapMs: CANCEL_GAP_MS,
    watchdogMs: WATCHDOG_MS,
    unlock: unlock,
    unlockPlayback: unlockPlayback,
    speak: speak,
    play: play,
    stop: stop,
    onTap: onTap,
    pickVoice: pickVoice,
    isUnlocked: function () { return unlocked; },
    isSpeaking: function () { return speaking || busy() || !!(clip && !clip.paused && !clip.ended); },
    usingDefaultVoice: function () { return forceDefault; },
    setPlaybackSession: setPlaybackSession
  };
})(typeof window !== "undefined" ? window : this);
