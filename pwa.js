/* Stewart Homeschooling Resources — install help for the family home screen app.
   Activities stay free of this card. The home hub shows it only when the site
   is not already running as an installed app. */
(function () {
  "use strict";

  var deferredPrompt = null;

  function isStandalone() {
    try {
      if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
      if (window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches) return true;
      if (window.matchMedia && window.matchMedia("(display-mode: minimal-ui)").matches) return true;
    } catch (e) {}
    return window.navigator.standalone === true;
  }

  function isIos() {
    var ua = navigator.userAgent || "";
    if (/iPhone|iPad|iPod/i.test(ua)) return true;
    return navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
  }

  function isSafariDesktop() {
    var ua = navigator.userAgent || "";
    return /Macintosh/i.test(ua) && /Safari/i.test(ua) && !/Chrome|Chromium|Edg|Firefox|OPR/i.test(ua);
  }

  function markStandalone() {
    if (!isStandalone()) return;
    document.documentElement.classList.add("shr-standalone");
  }

  function cardHtml() {
    var installBtn = deferredPrompt
      ? '<button type="button" class="pwa-install-btn" id="pwaInstallBtn">Install app</button>'
      : "";
    var hint;
    if (isIos()) {
      hint = "On iPhone or iPad, tap Share, then Add to Home Screen. The icon opens Stewart Homeschooling Resources.";
    } else if (deferredPrompt) {
      hint = "Install Stewart Homeschooling Resources to open it from the home screen without the browser bar.";
    } else if (isSafariDesktop()) {
      hint = "On a Mac, use File, then Add to Dock, or Share, then Add to Dock.";
    } else {
      hint = "Use the browser menu to install Stewart Homeschooling Resources, or Add to Home Screen.";
    }
    return (
      '<div class="pwa-install-card">' +
        '<img src="icons/icon-192.png" alt="" width="48" height="48">' +
        "<div>" +
          "<b>Add to Home Screen</b>" +
          "<p>" + hint + "</p>" +
          installBtn +
        "</div>" +
      "</div>"
    );
  }

  function paint() {
    var slot = document.getElementById("pwaInstall");
    if (!slot) return;
    if (isStandalone()) {
      slot.hidden = true;
      slot.innerHTML = "";
      return;
    }
    slot.hidden = false;
    slot.innerHTML = cardHtml();
    var btn = document.getElementById("pwaInstallBtn");
    if (btn) {
      btn.addEventListener("click", function () {
        if (!deferredPrompt) return;
        var promptEvent = deferredPrompt;
        deferredPrompt = null;
        promptEvent.prompt();
        Promise.resolve(promptEvent.userChoice).catch(function () {}).then(function () {
          paint();
        });
      });
    }
  }

  window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    paint();
  });

  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    document.documentElement.classList.add("shr-standalone");
    paint();
  });

  markStandalone();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", paint);
  else paint();
})();
