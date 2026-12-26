(function () {
  if (window.__shrHome) return;
  window.__shrHome = true;

  var parts = location.pathname.split("/").filter(Boolean);
  var app = parts.length ? parts[parts.length - 1] : "";
  if (app === "index.html") app = parts[parts.length - 2] || "";
  document.documentElement.setAttribute("data-shr-app", app);
  document.documentElement.classList.add("shr-home-on");
  try {
    if ((window.matchMedia && (window.matchMedia("(display-mode: standalone)").matches ||
        window.matchMedia("(display-mode: fullscreen)").matches ||
        window.matchMedia("(display-mode: minimal-ui)").matches)) ||
        window.navigator.standalone === true) {
      document.documentElement.classList.add("shr-standalone");
    }
  } catch (e) {}

  function menuSvg() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" width="28" height="28">' +
      '<path d="M5 7h14M5 12h14M5 17h14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>' +
      "</svg>";
  }

  function upgradeMenuButtons() {
    document.querySelectorAll("#homeBtn, .tb-btn.home").forEach(function (btn) {
      if (btn.dataset.shrMenu === "1") return;
      btn.dataset.shrMenu = "1";
      btn.setAttribute("aria-label", "Menu");
      btn.setAttribute("title", "Menu");
      btn.innerHTML = menuSvg();
    });
  }

  function hideOldSiteLinks() {
    document.querySelectorAll('a[href="../"], a[href="../index.html"], a[href="/"]').forEach(function (a) {
      if (a.classList.contains("shr-home")) return;
      a.setAttribute("hidden", "");
      a.setAttribute("aria-hidden", "true");
      a.tabIndex = -1;
    });
  }

  function inject() {
    if (document.querySelector(".shr-home")) return;
    var a = document.createElement("a");
    a.className = "shr-home";
    a.href = "../";
    a.setAttribute("aria-label", "Back to Stewart Homeschooling Resources home");
    a.innerHTML = '<span class="shr-ico" aria-hidden="true">←</span><span class="shr-txt">Home</span>';
    document.body.appendChild(a);
  }

  function siteRoot() {
    var src = "";
    var scripts = document.getElementsByTagName("script");
    for (var i = 0; i < scripts.length; i++) {
      if (/site-home\.js/.test(scripts[i].getAttribute("src") || "")) {
        src = scripts[i].getAttribute("src") || "";
        break;
      }
    }
    return src.replace(/site-home\.js.*$/, "") || "./";
  }

  function registerOffline() {
    if (!("serviceWorker" in navigator)) return;
    var root = siteRoot();
    navigator.serviceWorker.register(root + "sw.js", { scope: root, updateViaCache: "none" }).catch(function () {});
  }

  function loadScript(src) {
    return new Promise(function (resolve) {
      if (document.querySelector('script[src="' + src + '"]')) {
        resolve();
        return;
      }
      var s = document.createElement("script");
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { resolve(); };
      document.body.appendChild(s);
    });
  }

  function loadOfflineTools() {
    var root = siteRoot();
    var catalogReady = window.SHR_CATALOG ? Promise.resolve() : loadScript(root + "catalog.js");
    catalogReady.then(function () {
      if (!window.SHR_OFFLINE) return loadScript(root + "offline.js");
    });
  }

  function boot() {
    inject();
    hideOldSiteLinks();
    upgradeMenuButtons();
    registerOffline();
    loadOfflineTools();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
