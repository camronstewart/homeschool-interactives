/* Art & Music — device speechSynthesis only.
   Stewart Homeschooling Resources
   No recorded clips, no paid TTS, no network voices. */
(function (global) {
  "use strict";

  const helper = global.SHRSpeech;
  const supported = !!(helper && helper.supported);

  let muted = false;
  let unlocked = false;
  let speaking = false;
  let currentText = "";
  let pendingText = "";
  let pendingDone = null;
  let speakToken = 0;
  let onChange = null;

  function notify() {
    if (typeof onChange === "function") {
      onChange({
        supported: supported,
        muted: muted,
        unlocked: unlocked,
        speaking: speaking,
        available: supported,
        text: currentText
      });
    }
  }

  function finishSpeak(token, done) {
    if (token !== speakToken) return;
    speaking = false;
    notify();
    if (typeof done === "function") done();
  }

  function cancel() {
    speakToken += 1;
    pendingText = "";
    pendingDone = null;
    speaking = false;
    if (helper) helper.stop();
    notify();
  }

  function clipFor(text) {
    const clips = global.SHR_CLIPS || {};
    return clips[text] || "";
  }

  function playParts(parts, index, token, done) {
    if (token !== speakToken) return;
    if (index >= parts.length) {
      finishSpeak(token, done);
      return;
    }
    const line = parts[index];
    const clip = clipFor(line);
    const opts = {
      text: line,
      rate: 0.92,
      pitch: 1.02,
      volume: 1,
      onend: function () { playParts(parts, index + 1, token, done); },
      onerror: function () { playParts(parts, index + 1, token, done); }
    };
    if (clip && helper.play) helper.play(clip, opts);
    else helper.speak(line, opts);
  }

  function speakNow(text, done) {
    const parts = Array.isArray(text)
      ? text.map(function (part) { return String(part || "").replace(/\s+/g, " ").trim(); }).filter(Boolean)
      : [String(text || "").replace(/\s+/g, " ").trim()].filter(Boolean);
    const line = parts.join(" ");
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
    const token = ++speakToken;
    speaking = true;
    notify();
    playParts(parts, 0, token, done);
  }

  function unlock() {
    if (helper) helper.unlock();
    if (unlocked) return;
    unlocked = true;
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
    voiceName: function () {
      const voice = helper && helper.pickVoice ? helper.pickVoice() : null;
      return voice ? voice.name : "";
    },
    hasVoice: function () { return supported; },
    onChange: function (fn) { onChange = fn; notify(); }
  };
})(window);
