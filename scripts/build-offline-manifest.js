#!/usr/bin/env node
/* Build offline-manifest.json from catalog.js and the files on disk.
   Run this after adding or changing a catalog app, printable, or video:

     node scripts/build-offline-manifest.js

   GitHub Pages serves the committed manifest as a static file. The download
   screen reads it for sizes and file lists. Rebuilding is helpful, but it is
   not required for a new catalog item to be downloadable: offline.js discovers
   live files, including dynamically loaded images, audio, scripts, and later
   additions to an existing item.
*/
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SKIP_NAMES = new Set([".DS_Store", ".gitkeep", "Thumbs.db"]);
const SKIP_EXT = new Set([".md"]);

const SHELL_FILES = [
  "index.html",
  "app.js",
  "catalog.js",
  "styles.css",
  "offline.js",
  "offline.css",
  "offline-missing.html",
  "offline-manifest.json",
  "site-home.css",
  "site-home.js",
  "pwa.js",
  "favicon.ico",
  "favicon.svg",
  "apple-touch-icon.png",
  "manifest.webmanifest",
  "site.webmanifest",
  "icons/favicon-32.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-192-maskable.png",
  "icons/icon-512-maskable.png",
  "icons/apple-touch-icon.png"
];

const SHARED_APP_FILES = [
  "site-home.css",
  "site-home.js",
  "catalog.js",
  "offline.js",
  "pwa.js",
  "favicon.ico",
  "favicon.svg",
  "apple-touch-icon.png",
  "manifest.webmanifest",
  "site.webmanifest"
];

const THREE_APPS = new Set(["utah-valley", "windmill"]);

function readCatalog() {
  const src = fs.readFileSync(path.join(ROOT, "catalog.js"), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(src, sandbox, { filename: "catalog.js" });
  const catalog = sandbox.window.SHR_CATALOG;
  if (!catalog || !Array.isArray(catalog.apps)) {
    throw new Error("catalog.js did not define window.SHR_CATALOG.apps");
  }
  return catalog;
}

function walkFiles(absDir, relDir, out) {
  if (!fs.existsSync(absDir)) return;
  for (const name of fs.readdirSync(absDir)) {
    if (SKIP_NAMES.has(name) || name.startsWith(".")) continue;
    const abs = path.join(absDir, name);
    const rel = relDir ? relDir + "/" + name : name;
    const st = fs.statSync(abs);
    if (st.isDirectory()) walkFiles(abs, rel, out);
    else if (st.isFile() && !SKIP_EXT.has(path.extname(name).toLowerCase())) out.push(rel);
  }
}

function fileRecord(rel) {
  const abs = path.join(ROOT, rel);
  if (!fs.existsSync(abs) || !fs.statSync(abs).isFile()) return null;
  const buf = fs.readFileSync(abs);
  return {
    path: rel.replace(/\\/g, "/"),
    bytes: buf.length,
    hash: crypto.createHash("sha256").update(buf).digest("hex").slice(0, 16)
  };
}

function uniqueRecords(paths) {
  const seen = new Set();
  const files = [];
  for (const rel of paths) {
    const rec = fileRecord(rel);
    if (!rec || seen.has(rec.path)) continue;
    seen.add(rec.path);
    files.push(rec);
  }
  files.sort((a, b) => a.path.localeCompare(b.path));
  return files;
}

function packVersion(files) {
  const h = crypto.createHash("sha256");
  for (const f of files) h.update(f.path + ":" + f.hash + ":" + f.bytes + "\n");
  return h.digest("hex").slice(0, 16);
}

function folderForApp(item) {
  const href = String(item.href || item.slug || "").replace(/\/+$/, "");
  if (!href || href.includes("..") || href.includes("://")) return null;
  return href.split("/")[0];
}

function extraAliases(item) {
  const aliases = [];
  if (item.type === "printable" || item.type === "video") return aliases;
  const folder = folderForApp(item);
  if (!folder) return aliases;
  aliases.push(folder + "/");
  aliases.push(folder + "/index.html");
  return aliases;
}

function filesForItem(item) {
  const paths = [];
  if (item.type === "printable" || item.type === "video") {
    if (item.href) paths.push(item.href);
    if (item.img) paths.push(item.img);
    return uniqueRecords(paths);
  }
  const folder = folderForApp(item);
  if (!folder) return [];
  walkFiles(path.join(ROOT, folder), folder, paths);
  if (item.img) paths.push(item.img);
  for (const shared of SHARED_APP_FILES) paths.push(shared);
  const folderText = paths.filter((rel) => rel.indexOf(folder + "/") === 0 && /\.(html|js|css)$/i.test(rel)).map((rel) => {
    try { return fs.readFileSync(path.join(ROOT, rel), "utf8"); } catch (e) { return ""; }
  }).join("\n");
  if (THREE_APPS.has(item.id) || THREE_APPS.has(folder) || /vendor\/three|three\/addons|from ['"]three['"]/.test(folderText)) {
    walkFiles(path.join(ROOT, "vendor/three"), "vendor/three", paths);
  }
  return uniqueRecords(paths);
}

function main() {
  const catalog = readCatalog();
  const items = {};
  const missing = [];
  const all = []
    .concat(catalog.apps || [])
    .concat(catalog.printables || [])
    .concat(catalog.videos || []);

  for (const item of all) {
    const files = filesForItem(item);
    if (!files.length) missing.push(item.id);
    const bytes = files.reduce((n, f) => n + f.bytes, 0);
    items[item.id] = {
      id: item.id,
      title: item.title,
      type: item.type,
      href: item.href,
      img: item.img,
      version: packVersion(files),
      bytes,
      files: files.map((f) => f.path),
      aliases: extraAliases(item)
    };
  }

  const cardImages = all.map((item) => item.img).filter(Boolean);
  const shellFiles = uniqueRecords(SHELL_FILES.filter((p) => p !== "offline-manifest.json").concat(cardImages));
  const manifest = {
    brand: "Stewart Homeschooling Resources",
    generatedAt: new Date().toISOString(),
    shell: {
      version: packVersion(shellFiles),
      bytes: shellFiles.reduce((n, f) => n + f.bytes, 0),
      files: shellFiles.map((f) => f.path)
    },
    items
  };

  const outPath = path.join(ROOT, "offline-manifest.json");
  fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2) + "\n");

  const shellRec = fileRecord("offline-manifest.json");
  if (shellRec) {
    manifest.shell.files.push("offline-manifest.json");
    manifest.shell.files.sort();
    manifest.shell.bytes += shellRec.bytes;
    fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2) + "\n");
  }

  const total = Object.values(items).reduce((n, it) => n + it.bytes, 0);
  console.log("Wrote offline-manifest.json");
  console.log("  items:", Object.keys(items).length);
  console.log("  shell:", manifest.shell.files.length, "files,", manifest.shell.bytes, "bytes");
  console.log("  catalog packs:", total, "bytes");
  if (missing.length) {
    console.error("Missing files for:", missing.join(", "));
    process.exitCode = 1;
  }
}

main();
