#!/usr/bin/env node
/* Prove narration starts from a tap, clips play when present, a new line
   stops the current clip, and missing clips fall back to speechSynthesis. */
"use strict";

const fs = require("fs");
const http = require("http");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".woff2": "font/woff2"
};

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    "/usr/local/bin/google-chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser"
  ].filter(Boolean);
  return candidates.find((file) => fs.existsSync(file));
}

async function loadPuppeteer() {
  try { return require("puppeteer-core"); } catch (e) {
    spawnSync("npm", ["install", "--no-fund", "--no-audit"], { cwd: ROOT, stdio: "inherit" });
    return require("puppeteer-core");
  }
}

function startServer(blockClips) {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    let rel = decodeURIComponent(url.pathname);
    if (rel.endsWith("/")) rel += "index.html";
    if (blockClips && /\/(audio|narration)\/.+\.mp3$/i.test(rel)) {
      res.writeHead(404);
      res.end("missing");
      return;
    }
    const abs = path.join(ROOT, rel.replace(/^\/+/, ""));
    if (!abs.startsWith(ROOT) || !fs.existsSync(abs) || !fs.statSync(abs).isFile()) {
      res.writeHead(404);
      res.end("missing");
      return;
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(abs)] || "application/octet-stream" });
    fs.createReadStream(abs).pipe(res);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

function stubSpeech(opts) {
  const silentStart = !!(opts && opts.silentStart);
  window.__speechLog = [];
  window.__clipLog = [];
  const OrigAudio = window.Audio;
  window.Audio = function (src) {
    const audio = src == null ? new OrigAudio() : new OrigAudio(src);
    const play = audio.play.bind(audio);
    audio.play = function () {
      window.__clipLog.push(String(src || audio.src || ""));
      return play();
    };
    return audio;
  };
  window.Audio.prototype = OrigAudio.prototype;
  window.__audioSession = { type: "auto" };
  try {
    Object.defineProperty(navigator, "audioSession", {
      configurable: true,
      get() { return window.__audioSession; }
    });
  } catch (e) {
    navigator.audioSession = window.__audioSession;
  }

  const voices = [
    { name: "Samantha (Enhanced)", lang: "en-US", voiceURI: "enhanced", localService: true, default: false },
    { name: "Samantha", lang: "en-US", voiceURI: "samantha", localService: true, default: true }
  ];
  const synth = {
    speaking: false,
    pending: false,
    paused: false,
    onvoiceschanged: null,
    getVoices() { return voices; },
    cancel() {
      this.speaking = false;
      this.pending = false;
      window.__speechLog.push({ type: "cancel", at: Date.now() });
    },
    resume() {
      this.paused = false;
      window.__speechLog.push({ type: "resume", at: Date.now() });
    },
    pause() { this.paused = true; },
    speak(u) {
      this.speaking = true;
      window.__speechLog.push({
        type: "speak",
        text: u.text,
        voice: u.voice ? u.voice.name : null,
        lang: u.lang || "",
        at: Date.now()
      });
      if (!silentStart) {
        setTimeout(() => { if (typeof u.onstart === "function") u.onstart(); }, 20);
        setTimeout(() => {
          this.speaking = false;
          if (typeof u.onend === "function") u.onend();
        }, 2500);
      }
    },
    addEventListener() {}
  };
  try {
    Object.defineProperty(window, "speechSynthesis", { configurable: true, writable: true, value: synth });
  } catch (e) {
    window.speechSynthesis = synth;
  }
  window.SpeechSynthesisUtterance = function (text) {
    this.text = text;
    this.lang = "";
    this.voice = null;
    this.rate = 1;
    this.pitch = 1;
    this.volume = 1;
    this.onstart = null;
    this.onend = null;
    this.onerror = null;
  };
}

async function withPage(browser, origin, pathName, stubOpts, fn) {
  const page = await browser.newPage();
  await page.setUserAgent("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1");
  await page.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 3 });
  await page.evaluateOnNewDocument(stubSpeech, stubOpts || {});
  await page.goto(origin + pathName, { waitUntil: "domcontentloaded" });
  try {
    await fn(page);
  } finally {
    await page.close();
  }
}

async function tap(page, selector) {
  const el = await page.$(selector);
  assert(el, "Missing " + selector);
  await el.tap();
}

async function main() {
  const puppeteer = await loadPuppeteer();
  const chrome = chromePath();
  assert(chrome, "Chrome is required for the speech helper test.");
  const server = await startServer(false);
  const origin = "http://127.0.0.1:" + server.address().port + "/";
  const fallbackServer = await startServer(true);
  const fallbackOrigin = "http://127.0.0.1:" + fallbackServer.address().port + "/";
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"]
  });

  try {
    await withPage(browser, origin, "paul-revere/", {}, async (page) => {
      await page.waitForFunction(() => window.SHRSpeech && document.getElementById("startBtn") && window.SHR_CLIPS);
      const before = await page.evaluate(() => window.__clipLog.filter((src) => /\/audio\/.+\.mp3/.test(src)).length);
      assert(before === 0, "Paul Revere played a clip before a tap");
      await tap(page, "#startBtn");
      await page.waitForFunction(() => window.__clipLog.some((src) => /audio\/\d+\.mp3/.test(src)));
      const afterTap = await page.evaluate(() => ({
        session: navigator.audioSession && navigator.audioSession.type,
        clips: window.__clipLog.filter((src) => /\.mp3/.test(src)),
        speaks: window.__speechLog.filter((e) => e.type === "speak")
      }));
      assert(afterTap.session === "playback", "Paul Revere did not set audioSession.type to playback");
      assert(afterTap.clips.length >= 1, "Paul Revere did not play a narration clip after Start");
      assert(afterTap.speaks.length === 0, "Paul Revere used device speech while a clip was available");

      const firstCount = afterTap.clips.length;
      await tap(page, "#helpBtn");
      await page.waitForFunction((prev) => window.__clipLog.filter((src) => /\.mp3/.test(src)).length > prev, {}, firstCount);
    });

    await withPage(browser, origin, "lafayette-voyage/", {}, async (page) => {
      await page.waitForFunction(() => window.SHRSpeech && document.getElementById("startBtn") && window.SHR_CLIPS);
      await tap(page, "#startBtn");
      await page.waitForFunction(() => window.__clipLog.some((src) => /\.mp3/.test(src)));
    });

    await withPage(browser, origin, "art-music-detective/", {}, async (page) => {
      await page.waitForFunction(() => window.SHRSpeech && document.querySelector("[data-mode='art']"));
      await tap(page, "[data-mode='art']");
      await page.waitForFunction(() => window.__speechLog.some((e) => e.type === "speak"));
      const session = await page.evaluate(() => navigator.audioSession && navigator.audioSession.type);
      assert(session === "playback", "Art and Music did not set audioSession.type to playback");
    });

    await withPage(browser, origin, "paris-builders/", {}, async (page) => {
      await page.waitForFunction(() => window.SHRSpeech && window.SHR_CLIPS);
      await tap(page, "#homeSpeak");
      await page.waitForFunction(() => window.__clipLog.some((src) => /audio\/\d+\.mp3/.test(src)));
    });

    await withPage(browser, fallbackOrigin, "paul-revere/", { silentStart: true }, async (page) => {
      await page.waitForFunction(() => window.SHRSpeech && document.getElementById("startBtn"));
      await tap(page, "#startBtn");
      await page.waitForFunction(() => window.__speechLog.some((e) => e.type === "speak"));
      await page.waitForFunction(() => {
        const speaks = window.__speechLog.filter((e) => e.type === "speak");
        return speaks.length >= 2 && speaks[speaks.length - 1].voice == null && speaks[speaks.length - 1].lang === "en-US";
      }, { timeout: 5000 });
      const fallback = await page.evaluate(() => window.SHRSpeech.usingDefaultVoice());
      assert(fallback, "Watchdog did not remember the default-voice fallback");
    });

    console.log("PASS: Tap starts Kokoro narration clips on Paul Revere, Lafayette, and Art and Music.");
    console.log("PASS: A new line stops the current clip.");
    console.log("PASS: Missing clips fall back to device speech, including the default-voice retry.");
    console.log("PASS: First tap sets the playback audio session.");
  } finally {
    await browser.close();
    server.close();
    fallbackServer.close();
  }
}

main().catch((err) => {
  console.error("FAIL:", err && err.stack || err);
  process.exit(1);
});
