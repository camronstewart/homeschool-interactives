#!/usr/bin/env node
/* Build offline-manifest.json from catalog.js and the files on disk.
   The GitHub Pages deploy workflow runs this before publishing, so every
   catalog item is downloadable from its first publication.

     node scripts/build-offline-manifest.js
*/
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const SKIP_NAMES = new Set([".DS_Store", ".gitkeep", "Thumbs.db"]);
const SKIP_EXT = new Set([".md"]);
const SKIP_DIRS = new Set([".git", "node_modules", ".github"]);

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
  "native-speech.js",
  "catalog.js",
  "offline.js",
  "pwa.js",
  "favicon.ico",
  "favicon.svg",
  "apple-touch-icon.png",
  "manifest.webmanifest",
  "site.webmanifest"
];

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

function catalogItems(catalog) {
  const items = [];
  const seen = new Set();
  Object.keys(catalog).forEach((key) => {
    const value = catalog[key];
    if (!Array.isArray(value)) return;
    value.forEach((item) => {
      if (!item || !item.id || !(item.href || item.slug)) return;
      if (seen.has(item.id)) return;
      seen.add(item.id);
      items.push(item);
    });
  });
  return items;
}

function walkFiles(absDir, relDir, out) {
  if (!fs.existsSync(absDir)) return;
  for (const name of fs.readdirSync(absDir)) {
    if (SKIP_NAMES.has(name) || SKIP_DIRS.has(name) || name.startsWith(".")) continue;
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

function cleanHref(item) {
  return String(item.href || item.slug || "").split("#")[0].split("?")[0].replace(/\/+$/, "");
}

function folderForItem(item) {
  const href = cleanHref(item);
  if (!href || href.includes("..") || href.includes("://")) return null;
  const abs = path.join(ROOT, href);
  if (fs.existsSync(abs) && fs.statSync(abs).isDirectory()) return href;
  if (path.extname(href)) return null;
  return href.split("/")[0];
}

function extraAliases(item) {
  const folder = folderForItem(item);
  if (!folder) return [];
  return [folder + "/", folder + "/index.html"];
}

function referencedRoots(folder, catalogFolders) {
  const roots = [];
  const files = [];
  walkFiles(path.join(ROOT, folder), folder, files);
  const text = files.filter((rel) => /\.(html|js|css|json)$/i.test(rel)).map((rel) => {
    try { return fs.readFileSync(path.join(ROOT, rel), "utf8"); } catch (e) { return ""; }
  }).join("\n");
  const re = /(?:\.\.\/)+([A-Za-z0-9._-]+)\//g;
  let match;
  while ((match = re.exec(text))) {
    const root = match[1];
    if (!root || root === folder || SKIP_DIRS.has(root) || catalogFolders.has(root)) continue;
    if (fs.existsSync(path.join(ROOT, root)) && roots.indexOf(root) === -1) roots.push(root);
  }
  if (/vendor\/three|three\/addons|from ['"]three['"]/.test(text) && roots.indexOf("vendor") === -1) {
    roots.push("vendor");
  }
  return roots;
}

function filesForItem(item, catalogFolders) {
  const paths = [];
  const href = cleanHref(item);
  const folder = folderForItem(item);
  if (folder) {
    walkFiles(path.join(ROOT, folder), folder, paths);
    referencedRoots(folder, catalogFolders || new Set()).forEach((root) => {
      if (root === "vendor") walkFiles(path.join(ROOT, "vendor/three"), "vendor/three", paths);
      else walkFiles(path.join(ROOT, root), root, paths);
    });
    if (item.img) paths.push(item.img);
    for (const shared of SHARED_APP_FILES) paths.push(shared);
    return uniqueRecords(paths);
  }
  if (href) paths.push(href);
  if (item.img) paths.push(item.img);
  if (item.type === "video" && item.slug) paths.push("videos/" + item.slug + ".mp4");
  return uniqueRecords(paths);
}

function main() {
  const catalog = readCatalog();
  const items = {};
  const missing = [];
  const all = catalogItems(catalog);
  const catalogFolders = new Set();
  all.forEach((item) => {
    const folder = folderForItem(item);
    if (folder) catalogFolders.add(folder.split("/")[0]);
  });
  catalogFolders.add("printables");
  catalogFolders.add("videos");

  for (const item of all) {
    const files = filesForItem(item, catalogFolders);
    if (!files.length) missing.push(item.id);
    const bytes = files.reduce((n, f) => n + f.bytes, 0);
    items[item.id] = {
      id: item.id,
      title: item.title,
      type: item.type || "resource",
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
