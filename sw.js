/* Stewart Homeschooling Resources — offline service worker.
   Shell files stay fresh while online. Activity files are cached only after a
   parent downloads them. Range requests are answered from the full cached file
   so iPad Safari can play saved audio and video. */
"use strict";

const SHELL_CACHE = "shr-shell-v3";
const FILE_CACHE = "shr-files-v3";
const META_CACHE = "shr-meta-v3";
const META_URL = "./offline-state.json";

const SHELL_PATHS = [
  "./",
  "./index.html",
  "./app.js",
  "./catalog.js",
  "./styles.css",
  "./offline.js",
  "./offline.css",
  "./offline-missing.html",
  "./offline-manifest.json",
  "./site-home.css",
  "./site-home.js",
  "./pwa.js",
  "./favicon.ico",
  "./favicon.svg",
  "./apple-touch-icon.png",
  "./manifest.webmanifest",
  "./site.webmanifest",
  "./icons/favicon-32.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-192-maskable.png",
  "./icons/icon-512-maskable.png",
  "./icons/apple-touch-icon.png"
];

function scopeUrl(path) {
  return new URL(path, self.registration.scope).href;
}

function stripUrl(url) {
  const u = new URL(url, self.registration.scope);
  u.hash = "";
  u.search = "";
  return u;
}

function isSameOrigin(url) {
  return stripUrl(url).origin === new URL(self.registration.scope).origin;
}

function isShellPath(pathname) {
  const scopePath = new URL(self.registration.scope).pathname;
  let rel = pathname.slice(scopePath.length);
  if (!rel || rel === "/") return true;
  if (rel.charAt(0) === "/") rel = rel.slice(1);
  return SHELL_PATHS.some((p) => {
    const clean = p.replace(/^\.\//, "");
    return clean === rel || (clean === "" && (rel === "" || rel === "index.html"));
  }) || rel === "index.html";
}

async function readState() {
  const cache = await caches.open(META_CACHE);
  const res = await cache.match(scopeUrl(META_URL));
  if (!res) return { packs: {} };
  try { return await res.json(); } catch (e) { return { packs: {} }; }
}

async function writeState(state) {
  const cache = await caches.open(META_CACHE);
  await cache.put(scopeUrl(META_URL), new Response(JSON.stringify(state), {
    headers: { "Content-Type": "application/json" }
  }));
}

function packUrls(pack) {
  const urls = [];
  (pack.files || []).forEach((f) => urls.push(scopeUrl(f)));
  (pack.aliases || []).forEach((f) => urls.push(scopeUrl(f)));
  return urls;
}

async function matchCached(request) {
  const url = stripUrl(request.url);
  const fileCache = await caches.open(FILE_CACHE);
  const shellCache = await caches.open(SHELL_CACHE);
  const tries = [url.href];
  if (url.pathname.endsWith("/")) tries.push(url.href + "index.html");
  if (url.pathname.endsWith("/index.html")) tries.push(url.href.replace(/index\.html$/, ""));
  for (const href of tries) {
    const hit = await fileCache.match(href) || await shellCache.match(href);
    if (hit) return hit;
  }
  return null;
}

function parseRange(header, size) {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m) return null;
  let start = m[1] === "" ? null : parseInt(m[1], 10);
  let end = m[2] === "" ? null : parseInt(m[2], 10);
  if (start === null && end === null) return null;
  if (start === null) {
    const len = Math.min(end, size);
    start = size - len;
    end = size - 1;
  } else {
    if (end === null || end >= size) end = size - 1;
  }
  if (start < 0 || start >= size || end < start) return { unsatisfiable: true };
  return { start, end };
}

async function rangedResponse(request, cached) {
  const rangeHeader = request.headers.get("Range");
  if (!rangeHeader) return cached;
  const buf = await cached.arrayBuffer();
  const size = buf.byteLength;
  const range = parseRange(rangeHeader, size);
  const type = cached.headers.get("Content-Type") || "application/octet-stream";
  if (!range || range.unsatisfiable) {
    return new Response(null, {
      status: 416,
      headers: {
        "Content-Range": "bytes */" + size,
        "Accept-Ranges": "bytes",
        "Content-Type": type
      }
    });
  }
  const slice = buf.slice(range.start, range.end + 1);
  return new Response(slice, {
    status: 206,
    statusText: "Partial Content",
    headers: {
      "Content-Type": type,
      "Content-Length": String(slice.byteLength),
      "Content-Range": "bytes " + range.start + "-" + range.end + "/" + size,
      "Accept-Ranges": "bytes",
      "Cache-Control": "no-store"
    }
  });
}

async function networkFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  try {
    const fresh = await fetch(request, { cache: "no-store" });
    if (fresh && fresh.ok && request.method === "GET" && !request.headers.get("Range")) {
      cache.put(stripUrl(request.url).href, fresh.clone()).catch(function () {});
    }
    return fresh;
  } catch (err) {
    const cached = await matchCached(request);
    if (cached) return rangedResponse(request, cached);
    throw err;
  }
}

async function cacheFirst(request) {
  const cached = await matchCached(request);
  if (cached) return rangedResponse(request, cached);
  const fresh = await fetch(request);
  return fresh;
}

function looksLikeActivity(pathname) {
  const scopePath = new URL(self.registration.scope).pathname;
  let rel = pathname.slice(scopePath.length);
  if (rel.charAt(0) === "/") rel = rel.slice(1);
  if (!rel || rel === "index.html") return false;
  if (SHELL_PATHS.some((p) => p.replace(/^\.\//, "") === rel)) return false;
  return true;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    let paths = SHELL_PATHS.slice();
    try {
      const man = await fetch(scopeUrl("./offline-manifest.json"), { cache: "reload" });
      if (man && man.ok) {
        const data = await man.json();
        if (data.shell && data.shell.files) paths = paths.concat(data.shell.files.map((p) => "./" + p));
        await cache.put(scopeUrl("./offline-manifest.json"), man);
      }
    } catch (e) {}
    await Promise.all(paths.map(async (path) => {
      try {
        const res = await fetch(scopeUrl(path), { cache: "reload" });
        if (res && res.ok) await cache.put(scopeUrl(path), res);
      } catch (e) {}
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, FILE_CACHE, META_CACHE]);
    const names = await caches.keys();
    await Promise.all(names.map((name) => keep.has(name) ? null : caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  const data = event.data || {};
  if (data.type === "SHR_OFFLINE_STATE") {
    event.waitUntil(writeState(data.state || { packs: {} }));
  }
  if (data.type === "SHR_SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  if (!isSameOrigin(request.url)) return;

  event.respondWith((async () => {
    const url = stripUrl(request.url);
    const state = await readState();
    const downloaded = Object.keys(state.packs || {}).some((id) => {
      const pack = state.packs[id];
      if (!pack || (pack.status !== "complete" && pack.status !== "partial")) return false;
      return packUrls(pack).indexOf(url.href) !== -1 ||
        (url.pathname.endsWith("/") && packUrls(pack).indexOf(url.href + "index.html") !== -1) ||
        (pack.aliases || []).some((alias) => scopeUrl(alias) === url.href);
    });
    const shell = isShellPath(url.pathname) || url.pathname === new URL(self.registration.scope).pathname;

    if (request.mode === "navigate") {
      try {
        const fresh = await fetch(request, { cache: "no-store" });
        if (fresh && fresh.ok && !request.headers.get("Range") && (shell || downloaded)) {
          const cache = await caches.open(shell ? SHELL_CACHE : FILE_CACHE);
          cache.put(url.href, fresh.clone()).catch(function () {});
        }
        return fresh;
      } catch (e) {}
      const cached = await matchCached(request);
      if (cached) return cached;
      if (shell) {
        const home = await matchCached(new Request(scopeUrl("./index.html")));
        if (home) return home;
      }
      return Response.redirect(scopeUrl("./offline-missing.html"), 302);
    }

    try {
      const fresh = await fetch(request, request.headers.get("Range") ? undefined : { cache: "no-store" });
      if (fresh && fresh.ok && !request.headers.get("Range") && (downloaded || shell)) {
        const cache = await caches.open(downloaded ? FILE_CACHE : SHELL_CACHE);
        cache.put(url.href, fresh.clone()).catch(function () {});
      }
      return fresh;
    } catch (e) {
      const cached = await matchCached(request);
      if (cached) return rangedResponse(request, cached);
      if (looksLikeActivity(url.pathname)) {
        return new Response("Not saved offline", { status: 504, statusText: "Offline" });
      }
      throw e;
    }
  })());
});
