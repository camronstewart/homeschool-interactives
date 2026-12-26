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
    const info = packInfo(id);
    return s.status === "complete" && (!info || s.version === info.version);
  }

  function needsUpdate(id) {
    const s = packState(id);
    const info = packInfo(id);
    return s.status === "complete" && info && s.version !== info.version;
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

  async function downloadPack(id, opts) {
    const update = !!(opts && opts.update);
    if (busyId) throw new Error("Another download is already running.");
    if (!manifest) await loadManifest();
    const info = packInfo(id);
    const item = itemById(id);
    if (!info || !item) throw new Error("This item is not in the offline file list yet. Refresh after the next site update.");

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
    const paths = urlsForPack(info);
    const already = {};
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
          const buf = await res.arrayBuffer();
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
    if (needsUpdate(id)) return "Update available · " + formatSize((packInfo(id) || {}).bytes);
    if (s.status === "complete") return "Saved on this device · " + formatSize(s.bytes || (packInfo(id) || {}).bytes);
    if (s.status === "partial") return "Incomplete download · " + (s.error || "Tap Resume");
    if (s.status === "error") return s.error || "Download failed";
    const info = packInfo(id);
    return info ? formatSize(info.bytes) : "Size unavailable";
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
      actions = '<button type="button" class="off-btn primary" data-off-download="' + item.id + '"' +
        (info ? "" : " disabled") + ">Download</button>";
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
      try { await loadManifest(); } catch (e) {
        root.innerHTML = '<p class="empty">Connect to the internet once so this page can read download sizes.</p>';
        return;
      }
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

  function decorateCards() {
    document.querySelectorAll("a.card, article.pcard, button.vcard, a.xmas-app").forEach((el) => {
      const href = el.getAttribute("href") || (el.querySelector("[href]") && el.querySelector("[href]").getAttribute("href")) || "";
      const item = catalogItems().find((x) => x.href === href || (x.href && href.indexOf(x.href) === 0));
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
  }

  function paintProgress() {
    if (!busyId) return;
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
  }

  function onClick(e) {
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

  window.addEventListener("online", function () { probeNetwork(); paint(); });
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
    try { await loadManifest(); } catch (e) {}
    precacheShell();
    saveState();
    probeNetwork();
    paint();
  })();

  window.SHR_OFFLINE = api;
})();
