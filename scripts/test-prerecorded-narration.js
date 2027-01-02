#!/usr/bin/env node
/* Fail if an in-scope page's normal narration path calls speechSynthesis.speak.
   Device speech remains allowed only after a clip fails to load. */
"use strict";

const fs = require("fs");
const http = require("http");
const path = require("path");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const PAGES = [
  { slug: "colonial-town", open: ".read, .pill.read" },
  { slug: "earth-layers", open: ".read" },
  { slug: "george-map", open: "#homeSpeak, #helpBtn" },
  { slug: "inside-a-tree", open: "#homeSpeak, #helpBtn" },
  { slug: "liberty-hall", open: ".hs, .read" },
  { slug: "man-of-war", open: "#homeSpeak, #helpBtn" },
  { slug: "math-trail", open: "#helpBtn, .speak, button" },
  { slug: "rock-cycle", open: "#readBtn" },
  { slug: "rock-lab", open: ".slot, .bin, .read" },
  { slug: "roman-clock", open: "#homeSpeak, #helpBtn" },
  { slug: "roman-road", open: "#homeSpeak, #helpBtn" },
  { slug: "round-table", open: "#homeSpeak, #helpBtn" },
  { slug: "ships", open: "#homeSpeak, #helpBtn" },
  { slug: "sistine-ceiling", open: "#homeSpeak, #helpBtn" },
  { slug: "squire-to-knight", open: "#homeSpeak, #helpBtn" },
  { slug: "studio-coach", open: "#speakBtn" },
  { slug: "valley-forge", open: "#homeSpeak, #helpBtn" },
  { slug: "venice", open: "#homeSpeak, #helpBtn" },
  { slug: "poetry-corner", open: "#listenBtn" },
  { slug: "articles-of-faith", open: "#btnWelcomeAudio" },
  { slug: "christmas-tree", open: "#homeSpeak, #helpBtn" },
  { slug: "delaware", open: "#homeSpeak, #helpBtn" },
  { slug: "doctrinal-mastery", open: "#welcomeAudioBtn" },
  { slug: "early-church-history", open: "#btnWelcomeAudio" },
  { slug: "heraldry-workshop", open: "#homeSpeak, #helpBtn" },
  { slug: "journey-to-bethlehem", open: "#homeSpeak, #helpBtn, .mini-speak" },
  { slug: "letter-sound-hunt", open: "button" },
  { slug: "names-of-the-savior", open: "#homeSpeak, #helpBtn" },
  { slug: "number-bond-shop", open: "#welcomeSpeakBtn" },
  { slug: "parables-and-miracles", open: "#coverListenBtn" },
  { slug: "pattern-train", open: "button" },
  { slug: "plan-of-salvation", open: "#btnWelcomeSpeak" },
  { slug: "poetry-rhyme-builder", open: "#welcomeSpeakBtn" },
  { slug: "prophets-birth", open: "#homeSpeak, #helpBtn" },
  { slug: "rhythm-echo", open: ".mode-card" },
  { slug: "temple-and-manger", open: "#homeSpeak, #helpBtn" },
  { slug: "two-worlds", open: "#homeSpeak, #helpBtn" }
];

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
  return [
    process.env.CHROME_PATH,
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
    "/usr/bin/chromium"
  ].filter(Boolean).find((file) => fs.existsSync(file));
}

async function loadPuppeteer() {
  try { return require("puppeteer-core"); } catch (e) {
    spawnSync("npm", ["install", "--no-fund", "--no-audit"], { cwd: ROOT, stdio: "inherit" });
    return require("puppeteer-core");
  }
}

function startServer() {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    let rel = decodeURIComponent(url.pathname);
    if (rel.endsWith("/")) rel += "index.html";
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

async function checkPage(browser, origin, pageInfo) {
  const page = await browser.newPage();
  page.setDefaultTimeout(20000);
  await page.evaluateOnNewDocument(() => {
    window.__speechCalls = [];
    window.__clipPlays = [];
    const synth = {
      speaking: false,
      pending: false,
      paused: false,
      speak(u) { window.__speechCalls.push(String(u && u.text || "")); },
      cancel() {},
      resume() {},
      pause() {},
      getVoices() { return []; },
      addEventListener() {},
    };
    window.speechSynthesis = synth;
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
    const origPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () {
      window.__clipPlays.push(String(this.src || ""));
      // Pretend the clip started and finished so pages can continue.
      setTimeout(() => {
        try { this.dispatchEvent(new Event("ended")); } catch (e) {}
      }, 20);
      return Promise.resolve();
    };
    void origPlay;
  });

  await page.goto(origin + "/" + pageInfo.slug + "/", { waitUntil: "domcontentloaded" });
  await new Promise((r) => setTimeout(r, 300));

  // Intro / home read-aloud controls
  await page.evaluate((selector) => {
    const nodes = Array.from(document.querySelectorAll(selector));
    for (const el of nodes.slice(0, 6)) {
      const r = el.getBoundingClientRect();
      const x = r.left + 4, y = r.top + 4;
      el.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, clientX: x, clientY: y, pointerId: 1 }));
      el.dispatchEvent(new PointerEvent("pointerup", { bubbles: true, clientX: x, clientY: y, pointerId: 1 }));
      el.dispatchEvent(new MouseEvent("click", { bubbles: true, clientX: x, clientY: y }));
    }
  }, pageInfo.open);
  await new Promise((r) => setTimeout(r, 250));

  // Open a view or hotspot, then try read-aloud controls again.
  await page.evaluate(() => {
    document.querySelectorAll(".tile, [data-go], .hs, .mini-speak, #helpBtn, #homeSpeak, #listenBtn, #speakBtn, .read").forEach((el, i) => {
      if (i > 12) return;
      try { el.click(); } catch (e) {}
    });
  });
  await new Promise((r) => setTimeout(r, 300));
  await page.evaluate(() => {
    document.querySelectorAll(".read, .mini-speak, #helpBtn, #listenBtn, #speakBtn").forEach((el, i) => {
      if (i > 6) return;
      try { el.click(); } catch (e) {}
    });
  });
  await new Promise((r) => setTimeout(r, 250));

  if (pageInfo.slug === "liberty-hall") {
    await page.evaluate(() => { const b = document.querySelector(".hs"); if (b) b.click(); });
    await new Promise((r) => setTimeout(r, 250));
    await page.evaluate(() => { const b = document.querySelector(".read"); if (b) b.click(); });
    await new Promise((r) => setTimeout(r, 200));
  }
  if (pageInfo.slug === "rock-lab") {
    await page.evaluate(() => { const b = document.querySelector(".slot"); if (b) b.click(); });
    await new Promise((r) => setTimeout(r, 150));
    await page.evaluate(() => { const b = document.querySelector(".bin.igneous"); if (b) b.click(); });
    await new Promise((r) => setTimeout(r, 250));
    await page.evaluate(() => { const b = document.querySelector(".read"); if (b) b.click(); });
    await new Promise((r) => setTimeout(r, 200));
  }

  const result = await page.evaluate(() => ({
    speech: window.__speechCalls.slice(),
    clips: window.__clipPlays.slice(),
    hasPlay: !!(window.SHRSpeech && window.SHRSpeech.play)
  }));
  await page.close();

  const live = result.speech.filter((t) => t && t.trim() && t.trim() !== "");
  assert(result.hasPlay, pageInfo.slug + " did not load SHRSpeech.play");
  assert(live.length === 0, pageInfo.slug + " normal narration called speechSynthesis.speak: " + live.slice(0, 3).join(" | "));
  const narration = result.clips.filter((src) => /\.mp3(?:$|\?)/.test(src));
  assert(narration.length > 0, pageInfo.slug + " did not play a narration clip");
}

async function main() {
  const puppeteer = await loadPuppeteer();
  const chrome = chromePath();
  assert(chrome, "Chrome is required for the prerecorded narration test.");
  const server = await startServer();
  const origin = "http://127.0.0.1:" + server.address().port;
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu", "--autoplay-policy=no-user-gesture-required"]
  });
  try {
    const failed = [];
    for (const pageInfo of PAGES) {
      try {
        await checkPage(browser, origin, pageInfo);
        console.log("PASS", pageInfo.slug);
      } catch (err) {
        failed.push(pageInfo.slug + ": " + (err && err.message || err));
        console.error("FAIL", pageInfo.slug, err && err.message || err);
      }
    }
    if (failed.length) throw new Error(failed.join("\n"));
    console.log("PASS: In-scope pages play prerecorded clips on the normal narration path.");
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch((err) => {
  console.error("FAIL:", err && err.stack || err);
  process.exit(1);
});
