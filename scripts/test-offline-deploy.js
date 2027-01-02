#!/usr/bin/env node
/* Prove the deployment build writes a complete offline file list before publish.
   novel-lab loads files in ways a browser crawler can miss. */
"use strict";

const fs = require("fs");
const os = require("os");
const path = require("path");
const http = require("http");
const vm = require("vm");
const { spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");

function assert(cond, message) {
  if (!cond) throw new Error(message);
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

function addNovelLab(site) {
  const catalog = readCatalog(site);
  fs.mkdirSync(path.join(site, "novel-lab/js"), { recursive: true });
  fs.mkdirSync(path.join(site, "novel-lab/data"), { recursive: true });
  fs.mkdirSync(path.join(site, "novel-lab/media/pics"), { recursive: true });
  fs.mkdirSync(path.join(site, "novel-lab/media/scenes"), { recursive: true });
  fs.mkdirSync(path.join(site, "novel-lab/media/voice"), { recursive: true });
  copyFile(site, "poetry-corner/screenshot.jpg", "novel-lab/screenshot.jpg");
  copyFile(site, "ships/assets/obj-apple.webp", "novel-lab/media/pics/card-owl.webp");
  copyFile(site, "ships/assets/obj-rock.webp", "novel-lab/media/pics/card-fox.webp");
  copyFile(site, "ships/assets/obj-duck.webp", "novel-lab/media/scenes/scene_02.webp");
  copyFile(site, "ships/assets/obj-cork.webp", "novel-lab/media/scenes/scene_03.webp");
  copyFile(site, "pattern-train/audio/12_item_red.mp3", "novel-lab/media/voice/voice-owl.mp3");
  copyFile(site, "pattern-train/audio/20_item_apple.mp3", "novel-lab/media/voice/voice-fox.mp3");
  fs.writeFileSync(path.join(site, "novel-lab/data/cards.json"), JSON.stringify({
    cards: [
      { name: "card-owl.webp", voice: "voice-owl.mp3" },
      { name: "card-fox.webp", voice: "voice-fox.mp3" }
    ],
    scenes: [2, 3]
  }, null, 2) + "\n");
  fs.writeFileSync(path.join(site, "novel-lab/js/cards.js"), "export const ready = true;\n");
  fs.writeFileSync(path.join(site, "novel-lab/js/app.js"), `const status = document.getElementById("status");
const pic = document.getElementById("pic");
function asset(name) {
  return new URL("../media/pics/" + name, import.meta.url);
}
const cards = await fetch(new URL("../data/cards.json?v=2", import.meta.url)).then((res) => res.json());
await import("./cards.js");
const first = cards.cards[0];
pic.src = asset(first.name);
const scene = "scene_" + String(cards.scenes[0]).padStart(2, "0") + ".webp";
await fetch(new URL("../media/scenes/" + scene, import.meta.url));
await fetch(new URL("../media/voice/" + first.voice, import.meta.url));
status.textContent = "Novel lab ready";
document.body.setAttribute("data-ready", "1");
`);
  fs.writeFileSync(path.join(site, "novel-lab/index.html"), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Novel Lab — Stewart Homeschooling Resources</title>
<link rel="stylesheet" href="../site-home.css">
</head>
<body>
<h1>Novel Lab</h1>
<p id="status">Loading</p>
<img id="pic" alt="">
<script type="module" src="js/app.js"></script>
<script src="../site-home.js" defer></script>
</body>
</html>
`);
  catalog.apps.unshift({
    id: "novel-lab",
    slug: "novel-lab/",
    title: "Novel Lab",
    summary: "Fixture activity for deployment offline coverage.",
    month: null,
    type: "app",
    ages: ["family"],
    strand: "Test",
    addedOrder: 100,
    img: "novel-lab/screenshot.jpg",
    href: "novel-lab/"
  });
  writeCatalog(site, catalog);
}

function folderFiles(site, folder) {
  const out = [];
  function walk(abs, rel) {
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

function startServer(site) {
  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json",
    ".webp": "image/webp",
    ".jpg": "image/jpeg",
    ".mp3": "audio/mpeg",
    ".png": "image/png"
  };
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
      "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream",
      "Content-Length": data.length,
      "Cache-Control": "no-store"
    });
    res.end(req.method === "HEAD" ? undefined : data);
  });
  return new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server)));
}

async function main() {
  const site = fs.mkdtempSync(path.join(os.tmpdir(), "shr-deploy-"));
  copySite(site);
  addNovelLab(site);
  const stale = JSON.parse(fs.readFileSync(path.join(site, "offline-manifest.json"), "utf8"));
  assert(!stale.items["novel-lab"], "Fixture started with novel-lab already in the manifest.");

  const built = spawnSync(process.execPath, ["scripts/build-offline-manifest.js"], { cwd: site, encoding: "utf8" });
  assert(built.status === 0, "Deployment build failed: " + (built.stderr || built.stdout));

  const manifest = JSON.parse(fs.readFileSync(path.join(site, "offline-manifest.json"), "utf8"));
  const catalog = readCatalog(site);
  const groups = [
    ["apps", catalog.apps],
    ["printables", catalog.printables],
    ["videos", catalog.videos]
  ];
  for (const [name, items] of groups) {
    assert(items && items.length, "Catalog is missing " + name);
    for (const item of items) {
      assert(manifest.items[item.id], "Deployment build omitted " + name + " item " + item.id);
    }
  }

  const novel = manifest.items["novel-lab"];
  const needed = [
    "novel-lab/data/cards.json",
    "novel-lab/media/pics/card-owl.webp",
    "novel-lab/media/pics/card-fox.webp",
    "novel-lab/media/scenes/scene_02.webp",
    "novel-lab/media/scenes/scene_03.webp",
    "novel-lab/media/voice/voice-owl.mp3",
    "novel-lab/media/voice/voice-fox.mp3",
    "novel-lab/js/app.js",
    "novel-lab/js/cards.js",
    "site-home.js",
    "catalog.js"
  ];
  for (const file of needed) {
    assert(novel.files.indexOf(file) !== -1, "Deployment build omitted " + file);
  }
  for (const file of folderFiles(site, "novel-lab")) {
    assert(novel.files.indexOf(file) !== -1, "Deployment build omitted folder file " + file);
  }

  for (const item of catalog.apps) {
    const folder = String(item.href || item.slug).replace(/\/+$/, "").split("/")[0];
    const pack = manifest.items[item.id];
    for (const file of folderFiles(site, folder)) {
      assert(pack.files.indexOf(file) !== -1, item.id + " deployment list omitted " + file);
    }
    assert(pack.files.indexOf("site-home.js") !== -1, item.id + " omitted shared site-home.js");
    assert(pack.files.indexOf("native-speech.js") !== -1, item.id + " omitted shared native-speech.js");
  }
  for (const item of catalog.printables) {
    assert(manifest.items[item.id].files.indexOf(item.href) !== -1, item.id + " omitted its PDF");
  }
  for (const item of catalog.videos) {
    assert(manifest.items[item.id].files.indexOf(item.href) !== -1, item.id + " omitted its video");
  }
  assert(manifest.items["utah-valley"].files.indexOf("vendor/three/examples/jsm/controls/OrbitControls.js") !== -1, "Utah Valley omitted a three.js add-on");
  assert(manifest.items["windmill"].files.indexOf("vendor/three/build/three.module.js") !== -1, "Windmill omitted three.js");

  let puppeteer;
  try { puppeteer = require("puppeteer-core"); } catch (e) {
    spawnSync("npm", ["install", "--no-fund", "--no-audit"], { cwd: ROOT, stdio: "inherit" });
    puppeteer = require("puppeteer-core");
  }
  const chrome = [process.env.CHROME_PATH, "/usr/local/bin/google-chrome", "/usr/bin/google-chrome"].find((file) => file && fs.existsSync(file));
  assert(chrome, "Chrome is required for the deployment offline test.");

  const server = await startServer(site);
  const origin = "http://127.0.0.1:" + server.address().port + "/";
  const browser = await puppeteer.launch({
    executablePath: chrome,
    headless: "new",
    args: ["--no-sandbox", "--disable-gpu"]
  });
  try {
    const page = await browser.newPage();
    page.setDefaultTimeout(60000);
    await page.goto(origin, { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => window.SHR_OFFLINE);
    await page.evaluate(() => window.SHR_OFFLINE.ready);
    const state = await page.evaluate(() => window.SHR_OFFLINE.downloadPack("novel-lab"));
    assert(state && state.status === "complete", "novel-lab download did not complete");
    for (const file of needed) {
      const cached = await page.evaluate(async (path) => {
        const cache = await caches.open("shr-files-v3");
        const hit = await cache.match(new URL(path, location.href).href);
        return !!(hit && hit.ok);
      }, file);
      assert(cached, "novel-lab download did not save " + file);
    }
    await page.setOfflineMode(true);
    await page.goto(origin + "novel-lab/", { waitUntil: "domcontentloaded" });
    await page.waitForFunction(() => document.body.getAttribute("data-ready") === "1" || document.body.getAttribute("data-ready") === "0");
    const ready = await page.evaluate(() => document.body.getAttribute("data-ready"));
    assert(ready === "1", "novel-lab did not open completely offline");
  } finally {
    await browser.close();
    server.close();
    fs.rmSync(site, { recursive: true, force: true });
  }

  console.log("PASS: Deployment build listed every catalog category, shared files, and novel-lab assets.");
  console.log("PASS: novel-lab downloaded from the generated manifest and opened offline.");
}

main().catch((err) => {
  console.error("FAIL:", err && err.stack || err);
  process.exit(1);
});
