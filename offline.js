/* Stewart Homeschooling Resources — selective offline downloads. */
(function () {
  "use strict";

  const FILE_CACHE = "shr-files-v1";
  const SHELL_CACHE = "shr-shell-v1";
  const STATE_KEY = "shr-offline-packs";
  const CONCURRENCY = 3;

  const listeners = [];
  let manifest = null;
  let state = loadState();
  let busyId = null;
  let abortCtl = null;
  let filter = "all";
  let netDown = typeof navigator !== "undefined" && navigator.onLine === false;

  function loadState() {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && parsed.packs) return parsed;
    } catch (e) {}
    return { packs: {} };
  }

  function saveState() {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch (e) {}
    if (navigator.serviceWorker && navigator.serviceWorker.controller) {
      navigator.serviceWorker.controller.postMessage({ type: "SHR_OFFLINE_STATE", state: state });
    }
    listeners.forEach((fn) => { try { fn(api); } catch (e) {} });
    document.dispatchEvent(new Event("shr-offline-change"));
  }

  function siteRoot() {
    const el = document.querySelector('script[src*="offline.js"], script[src*="site-home.js"]');
    if (el) {
      const src = el.getAttribute("src") || "";
      if (src.indexOf("offline.js") !== -1) return src.replace(/offline\.js.*$/, "") || "./";
      if (src.indexOf("site-home.js") !== -1) return src.replace(/site-home\.js.*$/, "") || "./";
    }
    return "./";
  }

  function abs(path) {
    return new URL(path, new URL(siteRoot(), location.href)).href;
  }

  function formatSize(bytes) {
    const n = Number(bytes) || 0;
    if (n < 1024) return n + " B";
    if (n < 1024 * 1024) return (n / 1024).toFixed(n < 10 * 1024 ? 1 : 0) + " KB";
    return (n / (1024 * 1024)).toFixed(n < 10 * 1024 * 1024 ? 1 : 0) + " MB";
  }

  function catalogItems() {
    const c = window.SHR_CATALOG || {};
    return [].concat(c.apps || [], c.printables || [], c.videos || []);
  }

  function itemById(id) {
    return catalogItems().find((x) => x.id === id) || null;
  }

  function packInfo(id) {
    return (manifest && manifest.items && manifest.items[id]) || null;
  }

  function packState(id) {
    return state.packs[id] || { status: "none", bytesDone: 0, filesDone: 0 };
  }

  function isComplete(id) {
    const s = packState(id);
    return s.status === "complete" && !needsUpdate(id);
  }

  function needsUpdate(id) {
    const s = packState(id);
    if (s.status !== "complete") return false;
    if (s.stale) return true;
    const info = packInfo(id);
    if (info && s.files && info.files && info.files.some((path) => s.files.indexOf(path) === -1)) return true;
    if (info && s.version && info.version && s.version !== info.version && !/^live-/.test(s.version)) return true;
    return false;
  }

  async function loadManifest() {
    const res = await fetch(abs("offline-manifest.json"), { cache: "no-store" });
    if (!res.ok) throw new Error("Could not read the offline file list.");
    manifest = await res.json();
    return manifest;
  }

  async function openCache(name) {
    if (!window.caches) throw new Error("This browser cannot save activities for offline use.");
    return caches.open(name);
  }

  async function cachePut(cache, path, response) {
    await cache.put(abs(path), response);
  }

  async function fetchFile(path, signal) {
    const res = await fetch(abs(path), { cache: "reload", signal: signal });
    if (!res.ok) throw new Error(path + " (" + res.status + ")");
    return res;
  }

  function urlsForPack(info) {
    const paths = (info.files || []).slice();
    (info.aliases || []).forEach((p) => { if (paths.indexOf(p) === -1) paths.push(p); });
    return paths;
  }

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
  const discovered = {};
  const ASSET_EXT = "html|js|css|json|png|jpe?g|webp|gif|svg|mp3|mp4|pdf|woff2?|ttf|otf|glb|hdr|wasm|bin";
  const DISCOVER_LIMIT = 2500;

  function folderOf(item) {
    const href = String((item && (item.href || item.slug)) || "").replace(/\/+$/, "");
    return href.split("/")[0] || "";
  }

  function cleanPath(path) {
    return String(path || "").replace(/^\.\//, "").split("#")[0].split("?")[0];
  }

  function resolveRef(fromFile, ref) {
    if (!ref || /^(data:|blob:|mailto:|javascript:)/i.test(ref) || ref.charAt(0) === "#") return null;
    if (/^https?:/i.test(ref)) {
      try {
        const url = new URL(ref);
        if (url.origin !== location.origin) return null;
        const root = new URL(siteRoot(), location.href);
        if (url.pathname.indexOf(root.pathname) !== 0) return null;
        return cleanPath(url.pathname.slice(root.pathname.length));
      } catch (e) { return null; }
    }
    try {
      const base = new URL(fromFile, new URL(siteRoot(), location.href));
      const url = new URL(ref, base);
      const root = new URL(siteRoot(), location.href);
      if (url.origin !== root.origin || url.pathname.indexOf(root.pathname) !== 0) return null;
      return cleanPath(url.pathname.slice(root.pathname.length));
    } catch (e) { return null; }
  }

  function looksLikeAssetPath(path) {
    if (!path || path.indexOf("..") !== -1) return false;
    if (/[${}+#\s,()<>%'"\\]/.test(path)) return false;
    if (path.slice(-1) === "/") return /^[\w-]+\/$/.test(path);
    return new RegExp("\\.(" + ASSET_EXT + ")$", "i").test(path);
  }

  function allowedDiscovery(item, path) {
    if (!looksLikeAssetPath(path)) return false;
    if (item.type === "printable" || item.type === "video") {
      if (path === item.href || path === item.img) return true;
      if (item.type === "video" && item.slug && path === "videos/" + item.slug + ".mp4") return true;
      const href = String(item.href || "");
      if (/\.(html?)$/i.test(href) || href.slice(-1) === "/") {
        const folder = href.replace(/\/+$/, "").split("/")[0];
        if (folder && path.indexOf(folder + "/") === 0) return true;
      }
      return false;
    }
    const folder = folderOf(item);
    if (folder && path.indexOf(folder + "/") === 0) return true;
    if (SHARED_APP_FILES.indexOf(path) !== -1) return true;
    if (path.indexOf("vendor/") === 0) return true;
    if (path.indexOf("printables/") === 0 || path.indexOf("videos/") === 0) return true;
    return false;
  }

  function pageFileFor(item, fromFile) {
    if (!item || item.type === "printable" || item.type === "video") return fromFile;
    const folder = folderOf(item);
    if (folder && /\.(js|json)$/i.test(fromFile) && fromFile.indexOf(folder + "/") === 0) {
      return folder + "/index.html";
    }
    return fromFile;
  }

  function extractRawRefs(text) {
    const refs = [];
    const patterns = [
      /(?:src|href)=["']([^"']+)["']/gi,
      /url\(\s*["']?([^"')]+)["']?\s*\)/gi,
      new RegExp("[\"']((?:\\.\\.?\\/)?[\\w./-]+\\.(?:" + ASSET_EXT + "))[\"']", "gi"),
      /(?:import|from)\s*["']([^"']+)["']/gi,
      /import\s*\(\s*["']([^"']+)["']\s*\)/gi
    ];
    patterns.forEach((re) => {
      let match;
      while ((match = re.exec(text))) refs.push(match[1]);
    });
    const templates = /`([^`]*)`/g;
    let tmpl;
    while ((tmpl = templates.exec(text))) {
      if (tmpl[1].indexOf("${") === -1 && /\.[a-z0-9]{2,5}$/i.test(tmpl[1])) refs.push(tmpl[1]);
    }
    return refs;
  }

  function parseImportMap(text) {
    const map = {};
    const block = /<script[^>]*type=["']importmap["'][^>]*>([\s\S]*?)<\/script>/i.exec(text);
    if (!block) return map;
    try {
      const json = JSON.parse(block[1]);
      const imports = (json && json.imports) || {};
      Object.keys(imports).forEach((key) => { map[key] = imports[key]; });
    } catch (e) {}
    return map;
  }

  function resolveImport(fromFile, spec, importMap) {
    if (!spec) return null;
    if (importMap[spec]) return resolveRef(fromFile, importMap[spec]);
    const keys = Object.keys(importMap).filter((key) => key.slice(-1) === "/" && spec.indexOf(key) === 0);
    keys.sort((a, b) => b.length - a.length);
    if (keys.length) return resolveRef(fromFile, importMap[keys[0]] + spec.slice(keys[0].length));
    if (spec.charAt(0) === "." || spec.charAt(0) === "/") return resolveRef(fromFile, spec);
    return null;
  }

  function resolveCandidates(item, fromFile, ref) {
    const bases = [fromFile];
    const page = pageFileFor(item, fromFile);
    if (page && bases.indexOf(page) === -1) bases.push(page);
    const out = [];
    bases.forEach((base) => {
      const path = resolveRef(base, ref);
      if (path && out.indexOf(path) === -1) out.push(path);
    });
    return out;
  }

  function collectIds(text) {
    const ids = [];
    const re = /\b(?:id|key|slug|clip|file|img|audio|photo|tile|art|thumb|tex|k)\s*[:=]\s*["']([\w./-]+)["']/gi;
    let match;
    while ((match = re.exec(text))) {
      if (ids.indexOf(match[1]) === -1) ids.push(match[1]);
    }
    return ids;
  }

  function collectTokens(text) {
    const tokens = [];
    function remember(token) {
      token = String(token || "");
      if (!token || tokens.indexOf(token) !== -1) return;
      if (token.length > 120 || /\s/.test(token)) return;
      tokens.push(token);
    }
    const quoted = /["']([A-Za-z0-9][\w./-]{0,120})["']/g;
    let match;
    while ((match = quoted.exec(text))) remember(match[1]);
    const bare = new RegExp("(?:^|[^\\w./-])([\\w-]+\\.(?:" + ASSET_EXT + "))", "gi");
    while ((match = bare.exec(text))) remember(match[1]);
    return tokens;
  }

  function collectFilenames(text) {
    const names = [];
    const re = new RegExp("[\"']([\\w./-]+\\.(?:" + ASSET_EXT + "))[\"']", "gi");
    let match;
    while ((match = re.exec(text))) {
      const raw = match[1];
      const name = raw.split("/").pop();
      if (name && /^[\w-]+\.[A-Za-z0-9]{2,5}$/.test(name) && name.length <= 80 && names.indexOf(name) === -1) names.push(name);
      if (raw.indexOf("/") !== -1 && /^[\w./-]+$/.test(raw) && names.indexOf(raw) === -1) names.push(raw);
    }
    return names;
  }

  function collectDirs(text) {
    const dirs = ["", "assets/", "audio/", "img/", "images/", "js/"];
    const re = /(?:^|["'`(=]|url\()((?:\.\.?\/)?(?:assets|audio|img|images|js|fonts)\/)/gi;
    let match;
    while ((match = re.exec(text))) {
      const dir = match[1].replace(/^\.\//, "");
      if (dirs.indexOf(dir) === -1) dirs.push(dir);
    }
    return dirs;
  }

  function collectPatterns(text) {
    const patterns = [];
    function add(prefix, suffix) {
      prefix = String(prefix || "").replace(/^url\(/, "").replace(/^\.\//, "");
      suffix = String(suffix || "").replace(/\).*$/, "");
      if (!prefix && !suffix) return;
      if (/[${}\s<>]/.test(prefix + suffix)) return;
      if (prefix && !/^[\w./-]+$/.test(prefix)) return;
      if (suffix && !/^[\w./-]*$/.test(suffix)) return;
      if (prefix.indexOf("/") === -1 && !/\.[A-Za-z0-9]{2,5}$/.test(suffix) && !/[_-]$/.test(prefix)) return;
      if (!/[\/._-]/.test(prefix) && !/\.[A-Za-z0-9]{2,5}$/.test(suffix)) return;
      if (patterns.some((p) => p.prefix === prefix && p.suffix === suffix)) return;
      patterns.push({ prefix: prefix, suffix: suffix });
    }
    let match;
    const concat = /(["'])([^"']*)\1\s*\+\s*((?:[^'"\n;]|\([^)]*\))+?)\s*\+\s*(["'])([^"']*)\4/g;
    while ((match = concat.exec(text))) add(match[2], match[5]);
    const prefixOnly = /(["'])([^"']*\/)\1\s*\+\s*[A-Za-z_$]/g;
    while ((match = prefixOnly.exec(text))) add(match[2], "");
    const stem = /(["'])([^"']*[_-])\1\s*\+\s*[A-Za-z_$]/g;
    while ((match = stem.exec(text))) add(match[2], "");
    const tmpl = /((?:url\()?[\w./-]*?)\$\{[^}]+\}([\w./-]*)/g;
    while ((match = tmpl.exec(text))) add(match[1], match[2]);
    return patterns;
  }

  function applyPattern(pattern, token) {
    let mid = String(token || "");
    if (!mid || /\s/.test(mid) || mid.length > 80) return null;
    if (pattern.prefix && mid.indexOf(pattern.prefix) === 0) mid = mid.slice(pattern.prefix.length);
    if (pattern.suffix && mid.length > pattern.suffix.length && mid.slice(-pattern.suffix.length) === pattern.suffix) {
      mid = mid.slice(0, -pattern.suffix.length);
    }
    if (!mid || mid.indexOf("/") !== -1 && pattern.prefix && pattern.prefix.indexOf("/") !== -1) {
      if (!mid) return null;
    }
    if (!mid || mid.indexOf("/") !== -1) return null;
    if (pattern.suffix && /\.[a-z0-9]{2,5}$/i.test(mid) && /^\.[a-z0-9]{2,5}$/i.test(pattern.suffix)) return null;
    if (!/^[\w.-]+$/.test(mid)) return null;
    if (!pattern.suffix && /\.[a-z0-9]{2,5}$/i.test(mid) && /\/$/.test(pattern.prefix)) {
      return pattern.prefix + mid;
    }
    if (pattern.suffix && !/\.[a-z0-9]{2,5}$/i.test(pattern.suffix) && /\.[a-z0-9]{2,5}$/i.test(mid)) return null;
    return pattern.prefix + mid + pattern.suffix;
  }

  function walkJsonStrings(value, out) {
    if (typeof value === "string") out.push(value);
    else if (Array.isArray(value)) value.forEach((entry) => walkJsonStrings(entry, out));
    else if (value && typeof value === "object") Object.keys(value).forEach((key) => walkJsonStrings(value[key], out));
  }

  async function readText(path) {
    const res = await fetch(abs(path), { cache: "no-store" });
    if (!res.ok) return null;
    return res.text();
  }

  async function fileExists(path) {
    if (/\/$/.test(path)) return /^[\w-]+\/$/.test(path);
    const fp = await liveFingerprint(path);
    return !!fp;
  }

  async function discoverFiles(item) {
    const found = [];
    const seen = {};
    const crawled = {};
    const probed = {};
    const fingerprints = {};
    function add(path) {
      path = cleanPath(path);
      if (!path || seen[path] || !allowedDiscovery(item, path)) return false;
      seen[path] = true;
      found.push(path);
      return true;
    }
    async function addIfPresent(path) {
      path = cleanPath(path);
      if (!path || seen[path] || !allowedDiscovery(item, path)) return false;
      if (/\/$/.test(path)) return add(path);
      if (probed[path] === false) return false;
      if (probed[path] !== true) {
        const fp = await liveFingerprint(path);
        probed[path] = !!fp;
        if (fp) fingerprints[path] = fp;
      }
      if (!probed[path]) return false;
      return add(path);
    }

    if (item.img) await addIfPresent(item.img);
    if (item.type === "printable" || item.type === "video") {
      if (item.href) await addIfPresent(item.href);
      if (item.type === "video" && item.slug) await addIfPresent("videos/" + item.slug + ".mp4");
      const href = String(item.href || "");
      if (!(/\.(html?)$/i.test(href) || href.slice(-1) === "/")) {
        found.fingerprints = fingerprints;
        return found;
      }
    }

    const folder = folderOf(item);
    const queue = [];
    const tokens = [];
    const ids = [];
    const filenames = [];
    const dirs = ["", "assets/", "audio/", "img/", "images/", "js/"];
    const patterns = [];
    const importMap = {};
    function rememberToken(token) {
      if (token && tokens.indexOf(token) === -1) tokens.push(token);
    }
    function rememberId(id) {
      if (id && ids.indexOf(id) === -1) ids.push(id);
      rememberToken(id);
    }
    function rememberName(name) {
      if (name && filenames.indexOf(name) === -1) filenames.push(name);
    }
    function rememberDir(dir) {
      if (dir && dirs.indexOf(dir) === -1) dirs.push(dir);
    }
    function rememberPattern(pattern) {
      if (!patterns.some((p) => p.prefix === pattern.prefix && p.suffix === pattern.suffix)) patterns.push(pattern);
    }
    function enqueue(path) {
      if (!path || crawled[path] === 1) return;
      if (SHARED_APP_FILES.indexOf(path) !== -1) return;
      if (path === "app.js" || path === "sw.js" || path === "styles.css" || path === "offline.css") return;
      if (/\.(html|css|js|json|webmanifest)$/i.test(path)) queue.push(path);
    }
    async function consider(path) {
      if (await addIfPresent(path)) enqueue(path);
    }

    if (item.href && item.type !== "printable" && item.type !== "video") {
      add(folder + "/");
      await consider(folder + "/index.html");
      queue.push(folder + "/index.html");
      await consider(folder + "/screenshot.jpg");
      await consider(folder + "/assets/credits.json");
      await consider(folder + "/credits.json");
    } else if (item.href) {
      const start = /\/$/.test(item.href) ? item.href + "index.html" : item.href;
      await consider(start);
      queue.push(start);
    }
    SHARED_APP_FILES.forEach(add);

    const audioManifest = folder + "/audio/manifest.json";
    if (await addIfPresent(audioManifest)) queue.push(audioManifest);

    async function crawlQueue() {
      while (queue.length && found.length < DISCOVER_LIMIT) {
        const current = queue.shift();
        if (crawled[current]) continue;
        crawled[current] = 1;
        if (!/\.(html|css|js|json|webmanifest)$/i.test(current) && current.slice(-1) !== "/") continue;
        let text = null;
        try { text = await readText(current === folder + "/" ? folder + "/index.html" : current); } catch (e) { text = null; }
        if (!text) continue;
        const vendorFile = current.indexOf("vendor/") === 0;
        if (!vendorFile) {
          collectFilenames(text).forEach(rememberName);
          collectDirs(text).forEach(rememberDir);
          if (/\.(js|json)$/i.test(current)) {
            collectIds(text).forEach(rememberId);
            collectTokens(text).forEach(rememberToken);
            collectPatterns(text).forEach(rememberPattern);
          } else {
            collectPatterns(text).forEach(rememberPattern);
          }
        }
        if (/\.html?$/i.test(current) || current.slice(-1) === "/") {
          const parsed = parseImportMap(text);
          Object.keys(parsed).forEach((key) => { importMap[key] = parsed[key]; });
        }
        if (/\.json$/i.test(current)) {
          try {
            const json = JSON.parse(text);
            const strings = [];
            walkJsonStrings(json, strings);
            const dir = current.replace(/\/[^/]+$/, "/");
            for (const value of strings) {
              rememberToken(value);
              rememberId(value);
              rememberName(String(value).split("/").pop());
              const refs = [value];
              if (String(value).indexOf("/") === -1) refs.push(dir + value);
            for (const ref of refs) {
              const cleaned = cleanPath(ref);
              if (cleaned.indexOf(folder + "/") === 0 || cleaned.indexOf("vendor/") === 0) {
                await consider(cleaned);
              } else if (String(ref).indexOf("/") !== -1) {
                const pagePath = resolveRef(folder + "/index.html", ref);
                if (pagePath) await consider(pagePath);
              } else {
                const dirPath = resolveRef(current, ref);
                if (dirPath) await consider(dirPath);
              }
            }
            }
          } catch (e) {}
        }
        const fromFile = current === folder + "/" ? folder + "/index.html" : current;
        const rawRefs = extractRawRefs(text);
        for (const ref of rawRefs) {
          const imported = resolveImport(fromFile, ref, importMap);
          if (imported) await consider(imported);
          const candidates = resolveCandidates(item, fromFile, ref);
          for (const path of candidates) await consider(path);
        }
        if (/setDecoderPath\s*\(\s*["']([^"']+)["']/.test(text)) {
          const decoder = resolveRef(fromFile, RegExp.$1);
          if (decoder) {
            await consider(decoder.replace(/\/?$/, "/") + "draco_decoder.js");
            await consider(decoder.replace(/\/?$/, "/") + "draco_wasm_wrapper.js");
            await consider(decoder.replace(/\/?$/, "/") + "draco_decoder.wasm");
          }
        }
      }
    }

    await crawlQueue();

    const bases = [folder + "/index.html", folder + "/"];
    async function considerBuilt(built) {
      if (!built || /[\s%'"]/.test(built)) return;
      if (built.indexOf(folder + "/") === 0 || built.indexOf("vendor/") === 0) {
        await consider(built);
        return;
      }
      const path = resolveRef(folder + "/index.html", built);
      if (path) await consider(path);
      if (built.indexOf("/") === -1 && /\.[A-Za-z0-9]{2,5}$/.test(built)) {
        for (const dir of dirs) {
          if (!dir) continue;
          const nested = resolveRef(folder + "/index.html", dir + built);
          if (nested) await consider(nested);
        }
      }
    }

    for (const name of filenames) {
      await considerBuilt(name);
    }

    const builtTried = {};
    async function considerBuiltOnce(built) {
      if (!built || builtTried[built]) return false;
      builtTried[built] = true;
      const before = found.length;
      await considerBuilt(built);
      return found.length > before;
    }

    const baseIds = ids.slice();
    const baseTokens = tokens.slice();
    for (const pattern of patterns) {
      if (pattern.prefix.indexOf("/") !== -1 || /\.[A-Za-z0-9]{2,5}$/.test(pattern.suffix || "")) continue;
      const stemTokens = baseIds.concat(baseTokens.filter((token) => /^[a-z]{2,16}$/.test(token) || /^[\w]+_[\w]+$/.test(token)));
      for (const token of stemTokens) {
        const built = applyPattern(pattern, token);
        if (built && built.indexOf(".") === -1 && built.length <= 80) rememberToken(built);
      }
    }
    for (const pattern of patterns) {
      if (pattern.prefix.indexOf("/") === -1 && !/\.[A-Za-z0-9]{2,5}$/.test(pattern.suffix || "")) continue;
      const patternTokens = ids.concat(filenames.filter((name) => name.indexOf("/") === -1)).concat(tokens.filter((token) => /^\d+_[\w]+$/.test(token) || /^[\w]+_[\w]+$/.test(token)));
      for (const token of patternTokens) {
        await considerBuiltOnce(applyPattern(pattern, token));
      }
      if (!/\/$/.test(pattern.prefix) && /\.[A-Za-z0-9]{2,5}$/.test(pattern.suffix) && /[A-Za-z]$/.test(pattern.prefix)) {
        for (let n = 1; n <= 24; n++) {
          await considerBuiltOnce(pattern.prefix + n + pattern.suffix);
        }
      }
    }

    await crawlQueue();

    if (found.some((path) => path.indexOf("vendor/three/") === 0 || path === "vendor/three/build/three.module.js")) {
      await consider("vendor/three/build/three.module.js");
      await crawlQueue();
    }
    found.fingerprints = fingerprints;
    return found;
  }

  async function liveFingerprint(path) {
    let res = null;
    try { res = await fetch(abs(path), { method: "HEAD", cache: "no-store" }); } catch (e) { res = null; }
    if (res && (res.status === 404 || res.status === 410)) return null;
    if (!res || !res.ok) {
      try { res = await fetch(abs(path), { cache: "no-store" }); } catch (e) { return null; }
    }
    if (!res || !res.ok) return null;
    return {
      etag: res.headers.get("etag") || "",
      lastModified: res.headers.get("last-modified") || "",
      bytes: Number(res.headers.get("content-length") || 0)
    };
  }

  function fingerprintChanged(saved, live) {
    if (!saved || !live) return true;
    if (saved.etag && live.etag) return saved.etag !== live.etag;
    if (saved.lastModified && live.lastModified && saved.lastModified !== live.lastModified) return true;
    if (saved.bytes && live.bytes && saved.bytes !== live.bytes) return true;
    return false;
  }

  async function resolvePack(item) {
    if (discovered[item.id] && discovered[item.id].files) return discovered[item.id];
    const info = packInfo(item.id);
    const files = [];
    const seen = {};
    function add(path) {
      path = cleanPath(path);
      if (!path || seen[path]) return;
      seen[path] = true;
      files.push(path);
    }
    let livePrints = {};
    if (navigator.onLine !== false && !netDown) {
      try {
        const live = await discoverFiles(item);
        live.forEach(add);
        livePrints = live.fingerprints || {};
      } catch (e) {}
      if (info) {
        for (const path of urlsForPack(info)) {
          if (seen[cleanPath(path)]) continue;
          if (/\/$/.test(path) || await liveFingerprint(path)) add(path);
        }
      }
    } else if (info) {
      urlsForPack(info).forEach(add);
    }
    if (!files.length) throw new Error("Could not find the files for " + item.title + ".");
    let bytes = 0;
    if (navigator.onLine !== false && !netDown) {
      for (const path of files) {
        if (/\/$/.test(path)) continue;
        const fp = livePrints[path] || await liveFingerprint(path);
        if (fp && fp.bytes) bytes += fp.bytes;
      }
    }
    if (!bytes && info && info.bytes) bytes = info.bytes;
    const pack = {
      id: item.id,
      title: item.title,
      files: files,
      aliases: info && info.aliases ? info.aliases : (folderOf(item) && item.type !== "printable" && item.type !== "video" ? [folderOf(item) + "/", folderOf(item) + "/index.html"] : []),
      bytes: bytes,
      version: info && info.version && files.every((path) => urlsForPack(info).indexOf(path) !== -1) && urlsForPack(info).every((path) => files.indexOf(path) !== -1 || /\/$/.test(path))
        ? info.version
        : ("live-" + files.length + "-" + bytes)
    };
    discovered[item.id] = pack;
    return pack;
  }

  async function revalidateSaved() {
    if (navigator.onLine === false || netDown) return;
    const ids = Object.keys(state.packs);
    let changed = false;
    for (const id of ids) {
      const saved = state.packs[id];
      const item = itemById(id);
      if (!saved || saved.status !== "complete" || !item) continue;
      delete discovered[id];
      let pack;
      try { pack = await resolvePack(item); } catch (e) { continue; }
      const savedFiles = saved.files || [];
      let stale = pack.files.some((path) => savedFiles.indexOf(path) === -1 && !/\/$/.test(path));
      const prints = saved.fingerprints || {};
      if (!stale) {
        for (const path of savedFiles) {
          if (/\/$/.test(path)) continue;
          const live = await liveFingerprint(path);
          if (!live) continue;
          if (prints[path]) {
            if (fingerprintChanged(prints[path], live)) { stale = true; break; }
          } else if (live.lastModified && saved.updatedAt) {
            const modified = Date.parse(live.lastModified);
            if (modified && modified > saved.updatedAt + 2000) { stale = true; break; }
          } else if (live.bytes && saved.bytes && live.bytes !== saved.bytes && savedFiles.length <= 3) {
            stale = true;
            break;
          }
        }
      }
      if (!!saved.stale !== !!stale) {
        saved.stale = !!stale;
        changed = true;
      }
    }
    if (changed) saveState();
  }

  async function downloadPack(id, opts) {
    const update = !!(opts && opts.update);
    if (busyId) throw new Error("Another download is already running.");
    if (!manifest) {
      try { await loadManifest(); } catch (e) { manifest = { items: {}, shell: { files: [] } }; }
    }
    const item = itemById(id);
    if (!item) throw new Error("This item is not in the catalog.");
    delete discovered[id];
    const info = await resolvePack(item);

    if (navigator.storage && navigator.storage.estimate) {
      try {
        const est = await navigator.storage.estimate();
        const free = (est.quota || 0) - (est.usage || 0);
        if (est.quota && free < info.bytes + 2 * 1024 * 1024) {
          throw new Error("Not enough free space on this device for " + formatSize(info.bytes) + ".");
        }
      } catch (e) {
        if (e && /Not enough free space/.test(e.message)) throw e;
      }
    }
    if (navigator.storage && navigator.storage.persist) {
      try { await navigator.storage.persist(); } catch (e) {}
    }

    busyId = id;
    abortCtl = typeof AbortController !== "undefined" ? new AbortController() : null;
    const signal = abortCtl ? abortCtl.signal : undefined;
    const cache = await openCache(FILE_CACHE);
    const paths = info.files.slice();
    (info.aliases || []).forEach((p) => { if (paths.indexOf(p) === -1) paths.push(p); });
    const already = {};
    const fingerprints = {};
    if (!update) {
      for (const path of paths) {
        const hit = await cache.match(abs(path));
        if (hit) already[path] = true;
      }
    }

    state.packs[id] = {
      status: "downloading",
      version: info.version,
      title: item.title,
      bytes: info.bytes,
      bytesDone: 0,
      filesDone: 0,
      filesTotal: paths.length,
      error: "",
      updatedAt: Date.now()
    };
    saveState();
    paintProgress();

    let bytesDone = 0;
    let filesDone = 0;
    const failed = [];

    async function one(path) {
      if (already[path] && !update) {
        const hit = await cache.match(abs(path));
        const size = hit ? (await hit.clone().blob()).size : 0;
        bytesDone += size;
        filesDone += 1;
        state.packs[id].bytesDone = bytesDone;
        state.packs[id].filesDone = filesDone;
        paintProgress();
        return;
      }
      let lastErr = null;
      const optionalAlias = /\/$/.test(path);
      for (let attempt = 0; attempt < 3; attempt++) {
        try {
          const res = await fetchFile(path, signal);
          fingerprints[path] = {
            etag: res.headers.get("etag") || "",
            lastModified: res.headers.get("last-modified") || "",
            bytes: Number(res.headers.get("content-length") || 0)
          };
          const buf = await res.arrayBuffer();
          if (!fingerprints[path].bytes) fingerprints[path].bytes = buf.byteLength;
          const stored = new Response(buf, {
            status: 200,
            headers: {
              "Content-Type": res.headers.get("Content-Type") || guessType(path),
              "Content-Length": String(buf.byteLength),
              "Accept-Ranges": "bytes",
              "Cache-Control": "no-store"
            }
          });
          await cachePut(cache, path, stored);
          bytesDone += buf.byteLength;
          filesDone += 1;
          state.packs[id].bytesDone = bytesDone;
          state.packs[id].filesDone = filesDone;
          paintProgress();
          return;
        } catch (err) {
          lastErr = err;
          if (signal && signal.aborted) throw err;
        }
      }
      if (optionalAlias) {
        filesDone += 1;
        state.packs[id].filesDone = filesDone;
        paintProgress();
        return;
      }
      failed.push(path + (lastErr ? " — " + lastErr.message : ""));
    }

    try {
      let i = 0;
      async function worker() {
        while (i < paths.length) {
          const path = paths[i++];
          await one(path);
        }
      }
      const workers = [];
      for (let w = 0; w < Math.min(CONCURRENCY, paths.length); w++) workers.push(worker());
      await Promise.all(workers);

      if (failed.length) {
        state.packs[id].status = "partial";
        state.packs[id].error = "Saved " + filesDone + " of " + paths.length + " files. " + failed[0];
      } else {
        if (update) await dropUnused(id, paths);
        state.packs[id].status = "complete";
        state.packs[id].error = "";
        state.packs[id].bytesDone = info.bytes;
        state.packs[id].filesDone = paths.length;
        state.packs[id].files = paths.slice();
        state.packs[id].fingerprints = fingerprints;
        state.packs[id].stale = false;
        state.packs[id].bytes = bytesDone || info.bytes;
      }
    } catch (err) {
      const aborted = abortCtl && abortCtl.signal.aborted;
      state.packs[id].status = filesDone ? "partial" : "error";
      state.packs[id].error = aborted ? "Download stopped. Saved files were kept so you can resume." : (err && err.message) || "Download failed.";
    }

    busyId = null;
    abortCtl = null;
    saveState();
    paint();
    return state.packs[id];
  }

  function guessType(path) {
    const ext = (path.split(".").pop() || "").toLowerCase();
    return ({
      html: "text/html; charset=utf-8",
      js: "text/javascript; charset=utf-8",
      css: "text/css; charset=utf-8",
      json: "application/json",
      webmanifest: "application/manifest+json",
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      svg: "image/svg+xml",
      mp3: "audio/mpeg",
      mp4: "video/mp4",
      pdf: "application/pdf",
      woff2: "font/woff2",
      wasm: "application/wasm",
      glb: "model/gltf-binary",
      hdr: "application/octet-stream"
    })[ext] || "application/octet-stream";
  }

  function filesInUse(exceptId) {
    const used = new Set();
    Object.keys(state.packs).forEach((id) => {
      if (id === exceptId) return;
      const st = state.packs[id];
      if (!st || (st.status !== "complete" && st.status !== "partial" && st.status !== "downloading")) return;
      const stored = st.files || [];
      const info = packInfo(id);
      (stored.length ? stored : (info ? urlsForPack(info) : [])).forEach((p) => used.add(p));
    });
    if (manifest && manifest.shell) (manifest.shell.files || []).forEach((p) => used.add(p));
    return used;
  }

  async function dropUnused(id, keepPaths) {
    const cache = await openCache(FILE_CACHE);
    const used = filesInUse(id);
    (keepPaths || []).forEach((p) => used.add(p));
    const info = packInfo(id);
    const previous = (state.packs[id] && state.packs[id].files) || (info ? urlsForPack(info) : []);
    for (const path of previous) {
      if (!used.has(path)) await cache.delete(abs(path));
    }
  }

  async function removePack(id) {
    if (busyId === id && abortCtl) abortCtl.abort();
    if (!manifest) {
      try { await loadManifest(); } catch (e) {}
    }
    const cache = window.caches ? await openCache(FILE_CACHE) : null;
    const info = packInfo(id);
    const stored = (state.packs[id] && state.packs[id].files) || [];
    const paths = stored.length ? stored : (info ? urlsForPack(info) : []);
    const used = filesInUse(id);
    if (cache) {
      for (const path of paths) {
        if (!used.has(path)) await cache.delete(abs(path));
      }
    }
    delete state.packs[id];
    saveState();
    paint();
  }

  function cancelDownload() {
    if (abortCtl) abortCtl.abort();
  }

  async function storageText() {
    if (!navigator.storage || !navigator.storage.estimate) return "Storage size is not available in this browser.";
    try {
      const est = await navigator.storage.estimate();
      const used = formatSize(est.usage || 0);
      const quota = est.quota ? formatSize(est.quota) : "unknown";
      return "This device is using about " + used + " of " + quota + " available for saved site files.";
    } catch (e) {
      return "Storage size is not available in this browser.";
    }
  }

  function completedItems() {
    return catalogItems().filter((item) => isComplete(item.id) || needsUpdate(item.id) || packState(item.id).status === "partial");
  }

  function statusLabel(id) {
    const s = packState(id);
    if (busyId === id || s.status === "downloading") {
      const pct = s.filesTotal ? Math.round((s.filesDone / s.filesTotal) * 100) : 0;
      return "Downloading " + pct + "% · " + formatSize(s.bytesDone) + " of " + formatSize(s.bytes);
    }
    if (needsUpdate(id)) return "Update available · " + formatSize(s.bytes || (packInfo(id) || {}).bytes);
    if (s.status === "complete") return "Saved on this device · " + formatSize(s.bytes || (packInfo(id) || {}).bytes);
    if (s.status === "partial") return "Incomplete download · " + (s.error || "Tap Resume");
    if (s.status === "error") return s.error || "Download failed";
    const info = packInfo(id);
    if (info) return formatSize(info.bytes);
    if (discovered[id] && discovered[id].bytes) return formatSize(discovered[id].bytes);
    return "Ready to download";
  }

  function rowHtml(item) {
    const info = packInfo(item.id);
    const s = packState(item.id);
    const downloading = busyId === item.id || s.status === "downloading";
    const pct = s.filesTotal ? Math.round((s.filesDone / s.filesTotal) * 100) : 0;
    const warn = s.status === "partial" || s.status === "error" || needsUpdate(item.id);
    let actions = "";
    if (downloading) {
      actions = '<button type="button" class="off-btn" data-off-cancel="' + item.id + '">Stop</button>';
    } else if (needsUpdate(item.id)) {
      actions = '<button type="button" class="off-btn primary" data-off-update="' + item.id + '">Update</button>' +
        '<button type="button" class="off-btn danger" data-off-remove="' + item.id + '">Remove</button>';
    } else if (s.status === "complete") {
      actions = '<a class="off-btn" href="' + item.href + '">Open</a>' +
        '<button type="button" class="off-btn danger" data-off-remove="' + item.id + '">Remove</button>';
    } else if (s.status === "partial" || s.status === "error") {
      actions = '<button type="button" class="off-btn primary" data-off-download="' + item.id + '">Resume</button>' +
        '<button type="button" class="off-btn danger" data-off-remove="' + item.id + '">Remove</button>';
    } else {
      actions = '<button type="button" class="off-btn primary" data-off-download="' + item.id + '">Download</button>';
    }
    return '<article class="off-row" data-off-id="' + item.id + '">' +
      '<img src="' + item.img + '" alt="">' +
      "<div><h3>" + escapeHtml(item.title) + "</h3>" +
      '<p class="off-meta"><span class="off-status' + (warn ? " warn" : "") + '">' + escapeHtml(statusLabel(item.id)) + "</span>" +
      " · " + escapeHtml(item.type) + "</p>" +
      (downloading ? '<div class="off-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' : "") +
      "</div>" +
      '<div class="off-row-actions">' + actions + "</div></article>";
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function visibleItems() {
    const items = catalogItems();
    if (filter === "saved") return items.filter((x) => packState(x.id).status === "complete" || packState(x.id).status === "partial");
    if (filter === "apps") return items.filter((x) => x.type === "app" || x.type === "game");
    if (filter === "printables") return items.filter((x) => x.type === "printable");
    if (filter === "videos") return items.filter((x) => x.type === "video");
    return items;
  }

  async function renderManager(root) {
    if (!root) return;
    if (!manifest) {
      try { await loadManifest(); } catch (e) { manifest = { items: {}, shell: { files: [] } }; }
    }
    if (navigator.onLine !== false && !netDown && Date.now() - (renderManager.checkedAt || 0) > 15000) {
      renderManager.checkedAt = Date.now();
      revalidateSaved().then(function () { paint(); }).catch(function () {});
    }
    const store = await storageText();
    const saved = catalogItems().filter((x) => packState(x.id).status === "complete").length;
    root.innerHTML =
      '<section class="viewhead"><p class="kicker">Offline downloads</p><h2>Save activities for later</h2>' +
      '<p class="lead">Choose a few apps, printables, or videos and download them to this iPad. The whole site is too large to save at once. Downloaded activities keep their pictures, fonts, and audio.</p></section>' +
      '<p class="off-storage" id="offStorage">' + escapeHtml(store) + " " + saved + " saved.</p>" +
      '<div class="off-filters" role="group" aria-label="Filter downloads">' +
        chip("all", "All") + chip("saved", "Saved") + chip("apps", "Apps") + chip("printables", "Printables") + chip("videos", "Videos") +
      "</div>" +
      '<div class="off-list">' + visibleItems().map(rowHtml).join("") + "</div>";
  }

  function chip(id, label) {
    return '<button type="button" class="chip" data-off-filter="' + id + '" aria-pressed="' + (filter === id) + '">' + label + "</button>";
  }

  function renderHomeSection() {
    const saved = catalogItems().filter((x) => isComplete(x.id) || needsUpdate(x.id));
    const offline = netDown || navigator.onLine === false;
    let html = "";
    if (offline) {
      html += '<div class="off-banner" role="status"><p><b>You are offline.</b> Saved activities still work. Other activities need Wi-Fi.</p>' +
        '<a class="seeall" href="#offline">Offline downloads</a></div>';
    }
    html += '<section class="block" id="offline-home"><div class="off-home">' +
      '<p class="kicker">Offline downloads</p><h2>Save a few activities for the car</h2>' +
      '<p class="lead">Download only what you choose. Each activity keeps its pictures, fonts, and audio. You can remove or update a download later.</p>' +
      '<div class="off-actions"><a class="cta" href="#offline">Choose downloads</a></div>';
    if (saved.length) {
      html += '<div class="off-ready">' + saved.map((item) =>
        '<a href="' + item.href + '"><img src="' + item.img + '" alt=""><span>' + escapeHtml(item.title) + "</span></a>"
      ).join("") + "</div>";
    } else {
      html += '<p class="off-storage">Nothing is saved on this device yet.</p>';
    }
    html += "</div></section>";
    return html;
  }

  function currentActivity() {
    const parts = location.pathname.split("/").filter(Boolean);
    let folder = parts.length ? parts[parts.length - 1] : "";
    if (folder === "index.html") folder = parts[parts.length - 2] || "";
    if (!folder) return null;
    return catalogItems().find((item) => {
      if (item.type !== "app" && item.type !== "game") return false;
      return folderOf(item) === folder;
    }) || null;
  }

  function listingActions(item) {
    const s = packState(item.id);
    const downloading = busyId === item.id || s.status === "downloading";
    if (downloading) {
      const pct = s.filesTotal ? Math.round((s.filesDone / s.filesTotal) * 100) : 0;
      return '<button type="button" class="off-btn" data-off-cancel="' + item.id + '">Saving ' + pct + "%</button>";
    }
    if (needsUpdate(item.id)) {
      return '<button type="button" class="off-btn primary" data-off-update="' + item.id + '">Update</button>' +
        '<button type="button" class="off-btn danger" data-off-remove="' + item.id + '">Remove</button>';
    }
    if (s.status === "complete") {
      return '<span class="off-saved">Saved offline</span>' +
        '<button type="button" class="off-btn danger" data-off-remove="' + item.id + '">Remove</button>';
    }
    if (s.status === "partial" || s.status === "error") {
      return '<button type="button" class="off-btn primary" data-off-download="' + item.id + '">Retry</button>' +
        '<button type="button" class="off-btn danger" data-off-remove="' + item.id + '">Remove</button>';
    }
    return '<button type="button" class="off-btn primary" data-off-download="' + item.id + '">' +
      (item.type === "printable" ? "Save for offline" : "Save offline") + "</button>";
  }

  function decorateCards() {
    document.querySelectorAll("a.card, article.pcard, button.vcard, a.xmas-app").forEach((el) => {
      const href = el.getAttribute("href") || (el.querySelector("[href]") && el.querySelector("[href]").getAttribute("href")) || "";
      const slot = el.closest("[data-shr-id]");
      const item = (slot && itemById(slot.getAttribute("data-shr-id"))) ||
        catalogItems().find((x) => x.href === href || (x.href && href.indexOf(x.href) === 0));
      if (!item) return;
      const host = el.matches("article.pcard") ? el.querySelector(".pthumb") || el : (el.querySelector(".pic, .xmas-pic, .pthumb") || el);
      const old = host.querySelector(".off-flag");
      if (old) old.remove();
      if (isComplete(item.id) || needsUpdate(item.id)) {
        const flag = document.createElement("span");
        flag.className = "off-flag";
        flag.textContent = needsUpdate(item.id) ? "Update" : "Saved";
        host.appendChild(flag);
      }
    });
    document.querySelectorAll("[data-off-host]").forEach((host) => {
      const item = itemById(host.getAttribute("data-off-host"));
      if (!item) return;
      host.innerHTML = listingActions(item);
    });
  }

  function renderActivityControl() {
    const item = currentActivity();
    if (!item) return;
    let box = document.getElementById("shrOffline");
    if (!box) {
      box = document.createElement("aside");
      box.id = "shrOffline";
      box.className = "shr-offline";
      box.setAttribute("aria-label", "Save this activity for offline use");
      document.body.appendChild(box);
    }
    const s = packState(item.id);
    const downloading = busyId === item.id || s.status === "downloading";
    const pct = s.filesTotal ? Math.round((s.filesDone / s.filesTotal) * 100) : 0;
    let chip = "Save offline";
    let shortChip = "Save";
    let icon = "↓";
    if (downloading) { chip = "Saving " + pct + "%"; shortChip = pct + "%"; icon = "…"; }
    else if (needsUpdate(item.id)) { chip = "Update available"; shortChip = "Update"; icon = "↻"; }
    else if (s.status === "complete") { chip = "Saved offline"; shortChip = "Saved"; icon = "✓"; }
    else if (s.status === "partial" || s.status === "error") { chip = "Download problem"; shortChip = "Retry"; icon = "!"; }
    const open = box.getAttribute("data-open") === "1" || downloading || s.status === "error" || s.status === "partial";
    box.setAttribute("data-chip", chip);
    box.setAttribute("data-short", shortChip);
    box.setAttribute("data-icon", icon);
    box.innerHTML =
      '<button type="button" class="shr-offline-chip" data-off-toggle aria-expanded="' + (open ? "true" : "false") + '" aria-label="' + escapeHtml(chip) + '">' +
        escapeHtml(chip) + "</button>" +
      (open
        ? '<div class="shr-offline-panel">' +
            "<b>" + escapeHtml(item.title) + "</b>" +
            '<p class="off-status' + ((s.status === "error" || s.status === "partial" || needsUpdate(item.id)) ? " warn" : "") + '">' +
              escapeHtml(statusLabel(item.id)) + "</p>" +
            (downloading ? '<div class="off-bar" aria-hidden="true"><i style="width:' + pct + '%"></i></div>' : "") +
            '<div class="shr-offline-actions">' + listingActions(item) +
              (downloading ? "" : '<button type="button" class="off-btn" data-off-toggle>Close</button>') +
            "</div></div>"
        : "");
    placeActivityControl();
    window.setTimeout(placeActivityControl, 250);
    window.setTimeout(placeActivityControl, 900);
    window.setTimeout(placeActivityControl, 2000);
  }

  function rectsOverlap(a, b) {
    return !(a.right <= b.left + 1 || a.left >= b.right - 1 || a.bottom <= b.top + 1 || a.top >= b.bottom - 1);
  }

  function isShown(el) {
    let node = el;
    while (node && node.nodeType === 1) {
      const style = window.getComputedStyle(node);
      if (style.display === "none" || style.visibility === "hidden" || Number(style.opacity) === 0) return false;
      node = node.parentElement;
    }
    return true;
  }

  function visibleControls() {
    return Array.prototype.filter.call(document.querySelectorAll("button, a, input, select, textarea, [role='button']"), function (el) {
      if (el.closest("#shrOffline") || el.classList.contains("shr-home")) return false;
      const style = window.getComputedStyle(el);
      if (style.pointerEvents === "none" || !isShown(el)) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 2 && rect.height > 2 && rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    });
  }

  function chipHitsControls(chip) {
    const rect = chip.getBoundingClientRect();
    return visibleControls().some(function (el) { return rectsOverlap(rect, el.getBoundingClientRect()); });
  }

  function visibleHeadings() {
    return Array.prototype.filter.call(document.querySelectorAll("h1, h2, .kicker, .tb-title, .tb-center, #tbTitle, .home-title, .app-title, .cover-title, #title"), function (el) {
      if (el.closest("#shrOffline") || !isShown(el)) return false;
      const rect = el.getBoundingClientRect();
      return rect.width > 2 && rect.height > 2 && rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
    });
  }

  function chipHitsHeadings(chip) {
    const rect = chip.getBoundingClientRect();
    return visibleHeadings().some(function (el) { return rectsOverlap(rect, el.getBoundingClientRect()); });
  }

  function syncChromeInsets() {
    const home = document.querySelector(".shr-home");
    const chip = document.querySelector(".shr-offline-chip");
    if (!home || !chip) return null;
    const homeRect = home.getBoundingClientRect();
    const chipRect = chip.getBoundingClientRect();
    const chrome = {
      left: Math.min(homeRect.left, chipRect.left),
      top: Math.min(homeRect.top, chipRect.top),
      right: Math.max(homeRect.right, chipRect.right),
      bottom: Math.max(homeRect.bottom, chipRect.bottom)
    };
    const root = document.documentElement;
    root.style.setProperty("--shr-chrome-right", Math.ceil(chrome.right + 10) + "px");
    root.style.setProperty("--shr-chrome-bottom", Math.ceil(chrome.bottom + 8) + "px");
    return chrome;
  }

  function clearChromeBlocks() {
    document.querySelectorAll(".shr-clear-chrome").forEach(function (el) {
      el.classList.remove("shr-clear-chrome");
    });
    if (window.innerWidth > 720) return;
    const chrome = syncChromeInsets();
    if (!chrome) return;
    const nodes = document.querySelectorAll("header.top, .topbar, .home-topbar, .home-chrome, .home-head, .home-title, #title, #tbTitle, .tb-center, .cover-title, h1, .kicker");
    Array.prototype.forEach.call(nodes, function (el) {
      if (el.closest("#shrOffline") || el.classList.contains("shr-home")) return;
      if (!isShown(el)) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2 || rect.bottom < 0 || rect.top > window.innerHeight) return;
      if (!rectsOverlap(chrome, rect)) return;
      const block = el.closest("header.top, .topbar, .home-topbar, .home-chrome, .home-head, #title") || el;
      if (block.closest("#shrOffline")) return;
      if (block.parentElement && block.parentElement.closest(".shr-clear-chrome")) return;
      block.classList.add("shr-clear-chrome");
    });
    Array.prototype.forEach.call(document.querySelectorAll("h1, .kicker, .home-title, #title, #tbTitle, .tb-center, .cover-title"), function (el) {
      if (el.closest("#shrOffline") || !isShown(el)) return;
      const rect = el.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return;
      if (rectsOverlap(chrome, rect)) el.classList.add("shr-clear-chrome");
    });
  }

  function placeActivityControl() {
    const box = document.getElementById("shrOffline");
    const home = document.querySelector(".shr-home");
    const chip = box && box.querySelector(".shr-offline-chip");
    if (!box || !home || !chip) return;
    const homeRect = home.getBoundingClientRect();
    const gap = 8;
    const safeTop = homeRect.top;
    const safeLeft = homeRect.left;
    const safeRight = Math.max(8, window.innerWidth - 10);
    const safeBottom = Math.max(8, window.innerHeight - 10);

    function apply(mode, label, iconOnly) {
      box.classList.toggle("shr-offline-below", mode === "below");
      chip.classList.toggle("shr-offline-icon", !!iconOnly);
      chip.textContent = iconOnly ? (box.getAttribute("data-icon") || "↓") : label;
      box.style.right = "auto";
      box.style.bottom = "auto";
      if (mode === "beside") {
        box.style.top = safeTop + "px";
        box.style.left = (homeRect.right + gap) + "px";
      } else if (mode === "below") {
        box.style.top = (homeRect.bottom + gap) + "px";
        box.style.left = safeLeft + "px";
      } else if (mode === "top-right") {
        box.style.top = safeTop + "px";
        box.style.left = "auto";
        box.style.right = Math.max(10, window.innerWidth - safeRight) + "px";
      } else {
        box.style.top = "auto";
        box.style.left = safeLeft + "px";
        box.style.bottom = Math.max(10, window.innerHeight - safeBottom) + "px";
      }
      document.documentElement.setAttribute("data-shr-save", mode === "beside" ? "beside" : "away");
    }

    function fits() {
      syncChromeInsets();
      clearChromeBlocks();
      const rect = chip.getBoundingClientRect();
      return rect.right <= window.innerWidth - 6 && rect.left >= 6 &&
        rect.bottom <= window.innerHeight - 6 && rect.top >= 6 &&
        !chipHitsControls(chip) &&
        !chipHitsHeadings(chip) &&
        !rectsOverlap(rect, home.getBoundingClientRect());
    }

    const full = box.getAttribute("data-chip") || "Save offline";
    const shortLabel = box.getAttribute("data-short") || "Save";
    const narrow = window.innerWidth < 430;
    const tries = [
      ["beside", narrow ? shortLabel : full, false],
      ["beside", shortLabel, false],
      ["beside", shortLabel, true],
      ["top-right", shortLabel, true],
      ["bottom-left", shortLabel, true],
      ["below", shortLabel, true]
    ];
    for (let i = 0; i < tries.length; i++) {
      apply(tries[i][0], tries[i][1], tries[i][2]);
      if (fits()) return;
    }

    chip.classList.add("shr-offline-icon");
    chip.textContent = box.getAttribute("data-icon") || "↓";
    box.style.right = "auto";
    box.style.bottom = "auto";
    document.documentElement.setAttribute("data-shr-save", "away");
    const size = 48;
    for (let y = 8; y <= window.innerHeight - size - 8; y += 8) {
      for (let x = 8; x <= window.innerWidth - size - 8; x += 8) {
        box.style.top = y + "px";
        box.style.left = x + "px";
        if (fits()) return;
      }
    }
  }

  function paintProgress() {
    if (!busyId) return;
    decorateCards();
    renderActivityControl();
    const row = document.querySelector('.off-row[data-off-id="' + busyId + '"]');
    if (!row) return;
    const s = packState(busyId);
    const pct = s.filesTotal ? Math.round((s.filesDone / s.filesTotal) * 100) : 0;
    const status = row.querySelector(".off-status");
    if (status) status.textContent = statusLabel(busyId);
    let bar = row.querySelector(".off-bar i");
    if (!bar) {
      const wrap = document.createElement("div");
      wrap.className = "off-bar";
      wrap.innerHTML = "<i></i>";
      const meta = row.querySelector(".off-meta");
      if (meta) meta.after(wrap);
      bar = wrap.querySelector("i");
    }
    if (bar) bar.style.width = pct + "%";
  }

  function paint() {
    const manager = document.getElementById("offlineManager");
    if (manager) renderManager(manager);
    decorateCards();
    renderActivityControl();
  }

  function onClick(e) {
    const toggle = e.target.closest("[data-off-toggle]");
    if (toggle) {
      const box = document.getElementById("shrOffline");
      if (box) {
        box.setAttribute("data-open", box.getAttribute("data-open") === "1" ? "0" : "1");
        renderActivityControl();
      }
      return;
    }
    const filterBtn = e.target.closest("[data-off-filter]");
    if (filterBtn) {
      filter = filterBtn.getAttribute("data-off-filter");
      paint();
      return;
    }
    const dl = e.target.closest("[data-off-download]");
    if (dl) {
      e.preventDefault();
      downloadPack(dl.getAttribute("data-off-download")).catch((err) => {
        alert(err.message || "Download failed.");
      });
      return;
    }
    const up = e.target.closest("[data-off-update]");
    if (up) {
      e.preventDefault();
      downloadPack(up.getAttribute("data-off-update"), { update: true }).catch((err) => {
        alert(err.message || "Update failed.");
      });
      return;
    }
    const rm = e.target.closest("[data-off-remove]");
    if (rm) {
      e.preventDefault();
      const id = rm.getAttribute("data-off-remove");
      const item = itemById(id);
      if (confirm("Remove " + ((item && item.title) || "this download") + " from this device?")) {
        removePack(id);
      }
      return;
    }
    const stop = e.target.closest("[data-off-cancel]");
    if (stop) {
      e.preventDefault();
      cancelDownload();
    }
  }

  async function registerWorker() {
    if (!("serviceWorker" in navigator)) return null;
    const root = siteRoot();
    try {
      const reg = await Promise.race([
        navigator.serviceWorker.register(root + "sw.js", { scope: root, updateViaCache: "none" }),
        new Promise(function (_, reject) { setTimeout(function () { reject(new Error("sw timeout")); }, 4000); })
      ]);
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.controller.postMessage({ type: "SHR_OFFLINE_STATE", state: state });
      }
      navigator.serviceWorker.addEventListener("controllerchange", () => {
        if (navigator.serviceWorker.controller) {
          navigator.serviceWorker.controller.postMessage({ type: "SHR_OFFLINE_STATE", state: state });
        }
      });
      return reg;
    } catch (e) {
      return null;
    }
  }

  async function precacheShell() {
    if (!window.caches || navigator.onLine === false) return;
    try {
      if (!manifest) await loadManifest();
      const cache = await openCache(SHELL_CACHE);
      const files = (manifest.shell && manifest.shell.files) || [];
      for (const path of files.concat(["./", "index.html"])) {
        try {
          const res = await fetch(abs(path), { cache: "reload" });
          if (res.ok) await cache.put(abs(path), res);
        } catch (e) {}
      }
    } catch (e) {}
  }

  const api = {
    formatSize: formatSize,
    isComplete: isComplete,
    needsUpdate: needsUpdate,
    packState: packState,
    isOffline: function () { return netDown || navigator.onLine === false; },
    renderHomeSection: renderHomeSection,
    renderManager: renderManager,
    downloadPack: downloadPack,
    removePack: removePack,
    resolvePack: async function (id) {
      const item = itemById(id);
      if (!item) throw new Error("This item is not in the catalog.");
      delete discovered[id];
      return resolvePack(item);
    },
    completedItems: completedItems,
    onChange: function (fn) { listeners.push(fn); },
    ready: null
  };

  document.addEventListener("click", onClick);
  function markNetwork(down) {
    if (down !== netDown) {
      netDown = down;
      document.dispatchEvent(new Event("shr-offline-change"));
    }
  }

  function probeNetwork() {
    if (navigator.onLine === false) {
      markNetwork(true);
      return;
    }
    const run = function () {
      const ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
      const timer = setTimeout(function () { if (ctl) ctl.abort(); }, 2500);
      fetch(abs("offline-network-probe.txt?t=" + Date.now()), { cache: "no-store", signal: ctl ? ctl.signal : undefined }).then(function (res) {
        clearTimeout(timer);
        markNetwork(!res || res.status === 504 || res.status === 503 || res.status === 0);
      }).catch(function () {
        clearTimeout(timer);
        markNetwork(true);
      });
    };
    if (navigator.serviceWorker && navigator.serviceWorker.controller) run();
    else if (navigator.serviceWorker) {
      navigator.serviceWorker.ready.then(run).catch(run);
    } else run();
  }

  window.addEventListener("resize", function () { placeActivityControl(); });
  window.addEventListener("online", function () { probeNetwork(); renderManager.checkedAt = 0; paint(); });
  window.addEventListener("pageshow", function () { renderManager.checkedAt = 0; paint(); });
  window.addEventListener("offline", function () { netDown = true; paint(); });
  document.addEventListener("shr:rendered", () => {
    const manager = document.getElementById("offlineManager");
    if (manager) renderManager(manager);
    decorateCards();
  });

  probeNetwork();
  api.ready = (async function () {
    probeNetwork();
    await registerWorker();
    try { await loadManifest(); } catch (e) { manifest = { items: {}, shell: { files: [] } }; }
    if (!currentActivity()) precacheShell();
    saveState();
    probeNetwork();
    paint();
  })();

  window.SHR_OFFLINE = api;
})();
