/* Art & Music — device speechSynthesis only.
   Stewart Homeschooling Resources
   No recorded clips, no paid TTS, no network voices. */
(function (global) {
  "use strict";

  const synth = global.speechSynthesis;
  const supported = !!(synth && global.SpeechSynthesisUtterance);

  let voice = null;
  let muted = false;
  let unlocked = false;
  let speaking = false;
  let currentText = "";
  let pendingText = "";
  let pendingDone = null;
  let speakToken = 0;
  let keepAlive = 0;
  let onChange = null;

  function notify() {
    if (typeof onChange === "function") {
      onChange({
        supported: supported,
        muted: muted,
        unlocked: unlocked,
        speaking: speaking,
        available: supported && !!voice,
        text: currentText
      });
    }
  }

  function scoreVoice(v) {
    if (!v) return -1;
    const name = String(v.name || "");
    const lang = String(v.lang || "");
    if (!/^en\b/i.test(lang) && !/^en[-_]/i.test(lang)) return -1;
    let score = 0;
    if (/^en[-_]US\b/i.test(lang) || /^en_US/i.test(lang)) score += 80;
    else if (/^en[-_]GB\b/i.test(lang)) score += 28;
    else score += 18;
    if (/premium/i.test(name)) score += 50;
    if (/enhanced/i.test(name)) score += 44;
    if (/natural/i.test(name)) score += 40;
    if (/neural/i.test(name)) score += 40;
    if (/\bsiri\b/i.test(name)) score += 36;
    if (/\bava\b/i.test(name)) score += 30;
    if (/samantha/i.test(name)) score += 26;
    if (/google us english/i.test(name)) score += 34;
    if (/google uk english female/i.test(name)) score += 16;
    if (/nicky|zoe|samantha|karen|moira|allison|susan|samantha/i.test(name)) score += 8;
    if (v.localService) score += 6;
    if (v.default) score += 3;
    if (/compact|eloquence/i.test(name)) score -= 12;
    return score;
  }

  function pickVoice() {
    if (!supported) {
      voice = null;
      return null;
    }
    let list = [];
    try { list = synth.getVoices() || []; } catch (_) { list = []; }
    let best = null;
    let bestScore = -1;
    for (let i = 0; i < list.length; i++) {
      const next = scoreVoice(list[i]);
      if (next > bestScore) {
        bestScore = next;
        best = list[i];
      }
    }
    voice = bestScore >= 0 ? best : null;
    notify();
    return voice;
  }

  function clearKeepAlive() {
    if (keepAlive) {
      global.clearInterval(keepAlive);
      keepAlive = 0;
    }
  }

  function startKeepAlive() {
    clearKeepAlive();
    keepAlive = global.setInterval(function () {
      if (!supported || muted || !speaking) return;
      try {
        if (synth.speaking && !synth.paused) {
          synth.pause();
          synth.resume();
        }
      } catch (_) {}
    }, 9000);
  }

  function finishSpeak(token, done) {
    if (token !== speakToken) return;
    speaking = false;
    clearKeepAlive();
    notify();
    if (typeof done === "function") done();
  }

  function cancel() {
    speakToken += 1;
    pendingText = "";
    pendingDone = null;
    speaking = false;
    clearKeepAlive();
    if (supported) {
      try { synth.cancel(); } catch (_) {}
    }
    notify();
  }

  function speakNow(text, done) {
    const line = String(text || "").replace(/\s+/g, " ").trim();
    currentText = line;
    if (!line) {
      if (typeof done === "function") done();
      return;
    }
    if (muted) {
      speaking = false;
      notify();
      if (typeof done === "function") done();
      return;
    }
    if (!supported) {
      speaking = false;
      notify();
      if (typeof done === "function") done();
      return;
    }
    if (!unlocked) {
      pendingText = line;
      pendingDone = done || null;
      notify();
      return;
    }
    pickVoice();
    const token = ++speakToken;
    speaking = true;
    notify();
    try { synth.cancel(); } catch (_) {}
    global.setTimeout(function () {
      if (token !== speakToken) return;
      try {
        const u = new SpeechSynthesisUtterance(line);
        u.lang = (voice && voice.lang) || "en-US";
        if (voice) u.voice = voice;
        u.rate = 0.92;
        u.pitch = 1.02;
        u.volume = 1;
        u.onend = function () { finishSpeak(token, done); };
        u.onerror = function () { finishSpeak(token, done); };
        synth.speak(u);
        startKeepAlive();
      } catch (_) {
        finishSpeak(token, done);
      }
    }, 40);
  }

  function unlock() {
    if (unlocked) return;
    unlocked = true;
    if (supported) {
      try {
        const warm = new SpeechSynthesisUtterance(" ");
        warm.volume = 0;
        warm.rate = 1;
        synth.speak(warm);
      } catch (_) {}
    }
    notify();
    if (pendingText && !muted) {
      const text = pendingText;
      const done = pendingDone;
      pendingText = "";
      pendingDone = null;
      speakNow(text, done);
    } else if (pendingDone) {
      const done = pendingDone;
      pendingText = "";
      pendingDone = null;
      done();
    }
  }

  function speak(text, done) {
    pendingText = "";
    pendingDone = null;
    speakNow(text, done);
  }

  function replay(done) {
    if (!currentText) {
      if (typeof done === "function") done();
      return;
    }
    speak(currentText, done);
  }

  function setMuted(next) {
    muted = !!next;
    if (muted) cancel();
    notify();
    return muted;
  }

  function toggleMute() {
    return setMuted(!muted);
  }

  if (supported) {
    pickVoice();
    try { synth.addEventListener("voiceschanged", pickVoice); } catch (_) {
      synth.onvoiceschanged = pickVoice;
    }
  }

  global.AMD_SPEECH = {
    supported: supported,
    unlock: unlock,
    speak: speak,
    cancel: cancel,
    replay: replay,
    setMuted: setMuted,
    toggleMute: toggleMute,
    isMuted: function () { return muted; },
    isUnlocked: function () { return unlocked; },
    isSpeaking: function () { return speaking; },
    current: function () { return currentText; },
    setCurrent: function (text) { currentText = String(text || ""); },
    voiceName: function () { return voice ? voice.name : ""; },
    hasVoice: function () { return !!voice; },
    onChange: function (fn) { onChange = fn; notify(); }
  };
})(window);
