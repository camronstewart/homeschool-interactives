#!/usr/bin/env node
/* Prove that catalog items stay downloadable without a manual manifest rebuild.
   The test copies the site, adds a new activity, printable, and video, leaves
   offline-manifest.json stale, then downloads and opens each item offline. */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const http = require("http");
const vm = require("vm");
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
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".wasm": "application/wasm",
  ".glb": "model/gltf-binary"
};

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

function copySite(dest) {
  fs.cpSync(ROOT, dest, {
    recursive: true,
    filter: (src) => {
      const rel = path.relative(ROOT, src);
      return rel !== ".git" && !rel.startsWith(".git" + path.sep) && rel !== "node_modules" && !rel.startsWith("node_modules" + path.sep);
    }
  });
}

function readCatalog(site) {
  const src = fs.readFileSync(path.join(site, "catalog.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox, { filename: "catalog.js" });
  return sandbox.window.SHR_CATALOG;
}

function writeCatalog(site, catalog) {
  const header = fs.readFileSync(path.join(site, "catalog.js"), "utf8").split("window.SHR_CATALOG")[0];
  fs.writeFileSync(path.join(site, "catalog.js"), header + "window.SHR_CATALOG = " + JSON.stringify(catalog, null, 2) + ";\n");
}

function copyFile(site, from, to) {
  fs.mkdirSync(path.dirname(path.join(site, to)), { recursive: true });
  fs.copyFileSync(path.join(ROOT, from), path.join(site, to));
}

function addFutureItems(site) {
  const catalog = readCatalog(site);
  fs.mkdirSync(path.join(site, "future-lab/img"), { recursive: true });
  fs.mkdirSync(path.join(site, "future-lab/audio"), { recursive: true });
  fs.mkdirSync(path.join(site, "future-lab/assets/fonts"), { recursive: true });
  copyFile(site, "poetry-corner/screenshot.jpg", "future-lab/screenshot.jpg");
  copyFile(site, "ships/assets/obj-apple.webp", "future-lab/img/apple.webp");
  copyFile(site, "pattern-train/audio/12_item_red.mp3", "future-lab/audio/hello.mp3");
  copyFile(site, "poetry-corner/assets/fonts/Nunito.woff2", "future-lab/assets/fonts/Nunito.woff2");
  fs.writeFileSync(path.join(site, "future-lab/audio/manifest.json"), JSON.stringify({ available: ["hello.mp3"] }, null, 2) + "\n");
  fs.writeFileSync(path.join(site, "future-lab/style.css"), "@font-face{font-family:Nunito;src:url('assets/fonts/Nunito.woff2') format('woff2')}body{font-family:Nunito,sans-serif;margin:24px}img{width:160px;height:160px;object-fit:contain}\n");
  fs.writeFileSync(path.join(site, "future-lab/extra.js"), "window.FUTURE_LAB_READY = true;\n");
  copyFile(site, "ships/assets/obj-rock.webp", "future-lab/img/pan1.webp");
  copyFile(site, "ships/assets/obj-apple.webp", "future-lab/img/th-apple.webp");
  fs.writeFileSync(path.join(site, "future-lab/app.js"), `/* Future lab fixture */
(function () {
  const items = [{ id: "apple", audio: "hello", img: "apple.webp" }];
  const img = document.getElementById("pic");
  const status = document.getElementById("status");
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.body.appendChild(s);
    });
  }
  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      const image = new Image();
      image.onload = function () { resolve(image); };
      image.onerror = reject;
      image.src = src;
    });
  }
  loadScript("extra.js").then(function () {
    const item = items[0];
    img.src = "img/" + item.id + ".webp";
    img.style.backgroundImage = "url(img/" + item.img + ")";
    const audio = new Audio("audio/" + item.audio + ".mp3");
    return Promise.all([
      loadImage(img.src),
      loadImage("img/" + item.img),
      loadImage("img/pan" + (0 + 1) + ".webp"),
      loadImage("img/th-" + item.id + ".webp"),
      fetch("audio/manifest.json").then(function (r) { return r.json(); }),
      fetch(audio.src).then(function (r) { if (!r.ok) throw new Error("audio"); return r.arrayBuffer(); })
    ]);
  }).then(function () {
    status.textContent = window.FUTURE_LAB_READY ? "Future lab ready" : "Missing script";
    document.body.setAttribute("data-ready", "1");
  }).catch(function (err) {
    status.textContent = "Failed: " + err.message;
    document.body.setAttribute("data-ready", "0");
  });
})();
`);
  fs.writeFileSync(path.join(site, "future-lab/index.html"), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Future Lab — Stewart Homeschooling Resources</title>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="../site-home.css">
</head>
<body>
<h1>Future Lab</h1>
<p id="status">Loading</p>
<img id="pic" alt="Apple">
<button type="button" id="go">Go</button>
<script src="app.js"></script>
<script src="../site-home.js" defer></script>
</body>
</html>
`);

  copyFile(site, "printables/theo-shield-coloring.pdf", "printables/future-lab-sheet.pdf");
  copyFile(site, "printables/thumbs/theo-shield-coloring.jpg", "printables/thumbs/future-lab-sheet.jpg");
  copyFile(site, "videos/why-do-football-players-wear-eye-black.mp4", "videos/future-lab-clip.mp4");
  copyFile(site, "videos/thumbs/why-do-football-players-wear-eye-black.jpg", "videos/thumbs/future-lab-clip.jpg");

  catalog.apps.unshift({
    id: "future-lab",
    slug: "future-lab/",
    title: "Future Lab",
    summary: "Fixture activity used to prove new catalog items can be downloaded.",
    month: null,
    type: "app",
    ages: ["family"],
    strand: "Test",
    addedOrder: 99,
    img: "future-lab/screenshot.jpg",
    href: "future-lab/"
  });
  catalog.printables.unshift({
    id: "future-lab-sheet",
    slug: "future-lab-sheet",
    title: "Future Lab Sheet",
    summary: "Fixture printable used to prove new PDFs can be downloaded.",
    month: null,
    type: "printable",
    ages: ["family"],
    kids: ["family"],
    pages: 1,
    tag: "Test",
    strand: "Test",
    href: "printables/future-lab-sheet.pdf",
    img: "printables/thumbs/future-lab-sheet.jpg",
    icon: "🖨️"
  });
  catalog.videos.unshift({
    id: "future-lab-clip",
    slug: "future-lab-clip",
    title: "Future Lab Clip",
    summary: "Fixture video used to prove new videos can be downloaded.",
    month: null,
    type: "video",
    ages: ["family"],
    tag: "Test",
    strand: "Test",
    duration: "0:05",
    href: "videos/future-lab-clip.mp4",
    img: "videos/thumbs/future-lab-clip.jpg",
    icon: "🎬"
  });
  writeCatalog(site, catalog);

  const manifestPath = path.join(site, "offline-manifest.json");
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  manifest.items = {};
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
}

function folderFiles(site, folder) {
  const out = [];
  function walk(abs, rel) {
    if (!fs.existsSync(abs)) return;
    for (const name of fs.readdirSync(abs)) {
      if (name.startsWith(".")) continue;
      const next = path.join(abs, name);
      const child = rel + "/" + name;
      if (fs.statSync(next).isDirectory()) walk(next, child);
      else if (!name.endsWith(".md")) out.push(child);
    }
  }
  walk(path.join(site, folder), folder);
  return out;
}

function usedFiles(site, folder) {
  const files = folderFiles(site, folder);
  let text = "";
  for (const rel of files) {
    if (/\.(html|js|css|json)$/i.test(rel)) text += fs.readFileSync(path.join(site, rel), "utf8") + "\n";
  }
  return files.filter((rel) => {
    const base = rel.split("/").pop();
    if (/^(index\.html|screenshot\.jpg|screenshot-overview\.jpg|screenshot-outside\.png)$/.test(base)) return true;
    return text.indexOf(base) !== -1;
  });
}

function addContentToSavedItems(site) {
  copyFile(site, "ships/assets/obj-rock.webp", "future-lab/img/rock.webp");
  copyFile(site, "pattern-train/audio/20_item_apple.mp3", "future-lab/audio/more.mp3");
  const app = fs.readFileSync(path.join(site, "future-lab/app.js"), "utf8")
    .replace('[{ id: "apple", audio: "hello", img: "apple.webp" }]', '[{ id: "apple", audio: "hello", img: "apple.webp" }, { id: "rock", audio: "more", img: "rock.webp" }]');
  copyFile(site, "ships/assets/obj-rock.webp", "future-lab/img/rock.webp");
  fs.writeFileSync(path.join(site, "future-lab/app.js"), app);
  fs.writeFileSync(path.join(site, "future-lab/audio/manifest.json"), JSON.stringify({ available: ["hello.mp3", "more.mp3"] }, null, 2) + "\n");

  copyFile(site, "pattern-train/audio/13_item_blue.mp3", "poetry-corner/audio/future-extra.mp3");
  const poetryManifest = JSON.parse(fs.readFileSync(path.join(site, "poetry-corner/audio/manifest.json"), "utf8"));
  if (poetryManifest.available.indexOf("future-extra.mp3") === -1) poetryManifest.available.push("future-extra.mp3");
  fs.writeFileSync(path.join(site, "poetry-corner/audio/manifest.json"), JSON.stringify(poetryManifest, null, 2) + "\n");
}

function startServer(site) {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, "http://127.0.0.1");
    let rel = decodeURIComponent(url.pathname);
    if (rel.endsWith("/")) rel += "index.html";
    const file = path.join(site, rel);
    if (!file.startsWith(site) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    const data = fs.readFileSync(file);
    res.writeHead(200, {
      "Content-Type": MIME[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Content-Length": data.length,
      "Cache-Control": "no-store",
      "Accept-Ranges": "bytes",
      ETag: '"' + data.length.toString(16) + "-" + Math.trunc(fs.statSync(file).mtimeMs).toString(16) + '"',
      "Last-Modified": fs.statSync(file).mtime.toUTCString()
    });
    res.end(req.method === "HEAD" ? undefined : data);
  });
  return new Promise((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

async function loadPuppeteer() {
  try {
    return require("puppeteer-core");
  } catch (e) {
    const install = spawnSync("npm", ["install", "--no-fund", "--no-audit"], { cwd: ROOT, stdio: "inherit" });
    if (install.status !== 0) throw new Error("Could not install puppeteer-core");
    return require("puppeteer-core");
  }
}

function assert(cond, message) {
  if (!cond) throw new Error(message);
}

async function waitReady(page) {
  await page.waitForFunction(() => window.SHR_OFFLINE && window.SHR_CATALOG);
  await page.evaluate(() => window.SHR_OFFLINE.ready);
}

async function download(page, id) {
  const state = await page.evaluate(async (itemId) => window.SHR_OFFLINE.downloadPack(itemId), id);
  assert(state && state.status === "complete", id + " download status was " + (state && state.status) + " " + (state && state.error));
  return state;
}

async function cached(page, file) {
  return page.evaluate(async (path) => {
    const cache = await caches.open("shr-files-v2");
    const hit = await cache.match(new URL(path, location.href).href);
    return !!(hit && hit.ok);
  }, file);
}

async function main() {
  const puppeteer = await loadPuppeteer();
  const chrome = chromePath();
  assert(chrome, "Chrome is required for the offline download test.");

  const site = fs.mkdtempSync(path.join(os.tmpdir(), "shr-offline-"));
  copySite(site);
  addFutureItems(site);
  const server = await startServer(site);
  const port = server.address().port;
  const origin = "http://127.0.0.1:" + port + "/";
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu"]
  });

  const results = [];
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(120000);
    page.on("pageerror", (err) => console.error("pageerror", err.message));
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await waitReady(page);

    const autoCachedVideo = await cached(page, "videos/future-lab-clip.mp4");
    assert(!autoCachedVideo, "Full-size video was cached before a parent downloaded it.");

    await page.setBypassServiceWorker(true);
    await page.setCacheEnabled(false);
    await page.goto(origin + "?manifest=empty", { waitUntil: "domcontentloaded" });
    await waitReady(page);
    const catalog = await page.evaluate(() => window.SHR_CATALOG);
    const allItems = [].concat(catalog.apps, catalog.printables, catalog.videos);
    let resolveRequests = 0;
    const onReq = () => { resolveRequests += 1; };
    page.on("request", onReq);
    for (const item of allItems) {
      const pack = await page.evaluate(async (id) => window.SHR_OFFLINE.resolvePack(id), item.id);
      if (item.type === "printable" || item.type === "video") {
        assert(pack.files.indexOf(item.href) !== -1 && pack.files.indexOf(item.img) !== -1, item.id + " is missing its printable or video files.");
      } else {
        const folder = String(item.href).replace(/\/+$/, "").split("/")[0];
        const missing = usedFiles(site, folder).filter((file) => pack.files.indexOf(file) === -1);
        assert(!missing.length, item.id + " is missing " + missing.slice(0, 6).join(", "));
        if (folder === "utah-valley" || folder === "windmill") {
          assert(pack.files.indexOf("vendor/three/examples/jsm/controls/OrbitControls.js") !== -1, item.id + " missed a three.js add-on.");
        }
      }
    }
    page.off("request", onReq);
    assert(resolveRequests < 32000, "Discovery used too many requests: " + resolveRequests);
    results.push("Resolved every catalog item with an empty manifest, including used activity files.");

    await page.setBypassServiceWorker(false);
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await waitReady(page);

    const shipsPack = await page.evaluate(() => window.SHR_OFFLINE.resolvePack("ships"));
    assert(shipsPack.files.indexOf("ships/assets/th-egypt.jpg") !== -1, "Ships download missed timeline thumbnails after the manifest was emptied.");
    assert(shipsPack.files.indexOf("ships/assets/obj-apple.webp") !== -1, "Ships download missed dynamically named pictures after the manifest was emptied.");

    await download(page, "poetry-corner");
    await download(page, "future-lab");
    await download(page, "future-lab-sheet");
    await download(page, "future-lab-clip");
    await download(page, "ships");

    for (const file of [
      "future-lab/index.html",
      "future-lab/app.js",
      "future-lab/extra.js",
      "future-lab/img/apple.webp",
      "future-lab/img/pan1.webp",
      "future-lab/img/th-apple.webp",
      "future-lab/audio/hello.mp3",
      "future-lab/assets/fonts/Nunito.woff2",
      "site-home.js",
      "printables/future-lab-sheet.pdf",
      "videos/future-lab-clip.mp4",
      "ships/assets/obj-apple.webp",
      "poetry-corner/index.html"
    ]) {
      assert(await cached(page, file), "Missing cached file " + file);
    }
    results.push("Downloaded new activity, printable, video, and Ships without a rebuilt manifest.");

    await page.setOfflineMode(true);
    await page.goto(origin + "future-lab/", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.getAttribute("data-ready") === "1" || document.body.getAttribute("data-ready") === "0");
    const futureState = await page.evaluate(() => ({
      ready: document.body.getAttribute("data-ready"),
      status: document.getElementById("status").textContent,
      width: document.getElementById("pic").naturalWidth,
      extra: window.FUTURE_LAB_READY === true
    }));
    assert(futureState.ready === "1" && futureState.extra && futureState.width > 0, "Future Lab did not open completely offline: " + JSON.stringify(futureState));

    const pdf = await page.evaluate(async () => {
      const res = await fetch("/printables/future-lab-sheet.pdf");
      return { ok: res.ok, size: (await res.arrayBuffer()).byteLength };
    });
    assert(pdf.ok && pdf.size > 1000, "Printable PDF was not available offline.");

    const video = await page.evaluate(async () => {
      const res = await fetch("/videos/future-lab-clip.mp4");
      return { ok: res.ok, size: (await res.arrayBuffer()).byteLength };
    });
    assert(video.ok && video.size > 1000, "Video was not available offline.");

    await page.goto(origin + "ships/", { waitUntil: "domcontentloaded" });
    const shipImg = await page.evaluate(async () => {
      const img = new Image();
      img.src = "assets/obj-apple.webp";
      await img.decode();
      return img.naturalWidth;
    });
    assert(shipImg > 0, "Existing Ships activity could not load a dynamic picture offline.");
    const shipThumb = await page.evaluate(async () => {
      const img = new Image();
      img.src = "assets/th-egypt.jpg";
      await img.decode();
      return img.naturalWidth;
    });
    assert(shipThumb > 0, "Existing Ships activity could not load a timeline thumbnail offline.");

    await page.goto(origin + "poetry-corner/", { waitUntil: "domcontentloaded" });
    const poetryOk = await page.evaluate(() => !!document.getElementById("listenBtn") || !!document.querySelector("h1, .pc-brandname"));
    assert(poetryOk, "Existing Poetry Corner page did not open offline.");
    results.push("Opened the new activity, printable, video, and existing items offline.");

    await page.setOfflineMode(false);
    addContentToSavedItems(site);
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await waitReady(page);
    await page.evaluate(() => {
      const ev = document.getElementById("offlineManager");
      return window.SHR_OFFLINE.renderManager(document.body.appendChild(Object.assign(document.createElement("div"), { id: "offlineManager" })));
    });
    await page.waitForFunction(() => window.SHR_OFFLINE.needsUpdate("future-lab") && window.SHR_OFFLINE.needsUpdate("poetry-corner"), { timeout: 60000 });
    results.push("Detected updates after new pictures, audio, and Poetry Corner audio were added.");

    await downloadUpdate(page, "future-lab");
    await downloadUpdate(page, "poetry-corner");
    assert(await cached(page, "future-lab/img/rock.webp"), "Updated activity did not save the new picture.");
    assert(await cached(page, "future-lab/audio/more.mp3"), "Updated activity did not save the new audio.");
    assert(await cached(page, "poetry-corner/audio/future-extra.mp3"), "Updated Poetry Corner did not save the new audio.");
    assert(await page.evaluate(() => window.SHR_OFFLINE.isComplete("ships")), "Existing Ships download was lost after other updates.");

    await page.setOfflineMode(true);
    const updated = await page.evaluate(async () => {
      const img = await fetch("/future-lab/img/rock.webp");
      const audio = await fetch("/poetry-corner/audio/future-extra.mp3");
      return img.ok && audio.ok;
    });
    assert(updated, "Updated files were not available offline.");
    results.push("Updated saved items and kept existing downloads.");

    await page.setOfflineMode(false);
    await page.setViewport({ width: 1280, height: 800 });
    await checkSaveControl(page, origin + "future-lab/", "desktop");
    await page.setViewport({ width: 820, height: 1180 });
    await checkSaveControl(page, origin + "future-lab/", "iPad");
    await page.setViewport({ width: 390, height: 844 });
    await checkSaveControl(page, origin + "future-lab/", "iPhone");
    results.push("Save controls stayed clear of activity controls.");
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(site, { recursive: true, force: true });
  }

  results.forEach((line) => console.log("PASS:", line));
}

async function downloadUpdate(page, id) {
  const state = await page.evaluate(async (itemId) => window.SHR_OFFLINE.downloadPack(itemId, { update: true }), id);
  assert(state && state.status === "complete", id + " update failed: " + (state && state.error));
}

async function checkSaveControl(page, url, label) {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForSelector("#shrOffline .shr-offline-chip");
  await new Promise((r) => setTimeout(r, 400));
  const overlap = await page.evaluate(() => {
    const chip = document.querySelector(".shr-offline-chip");
    if (!chip) return "missing";
    const a = chip.getBoundingClientRect();
    const controls = Array.from(document.querySelectorAll("button, a, input, select, textarea"));
    const hit = controls.find((el) => {
      if (el.closest("#shrOffline") || el.classList.contains("shr-home")) return false;
      const b = el.getBoundingClientRect();
      if (b.width < 2 || b.height < 2) return false;
      return !(a.right <= b.left + 1 || a.left >= b.right - 1 || a.bottom <= b.top + 1 || a.top >= b.bottom - 1);
    });
    return hit ? (hit.id || hit.className || hit.tagName) : "";
  });
  assert(!overlap, label + " save control covered " + overlap);
}

main().catch((err) => {
  console.error("FAIL:", err && err.stack || err);
  process.exit(1);
});
