(function () {
  window.__SYNCHRO_SPLASH_DISMISSED = false;

  function dismissSplash() {
    if (window.__SYNCHRO_SPLASH_DISMISSED) return;
    window.__SYNCHRO_SPLASH_DISMISSED = true;

    const splash = document.getElementById("intro-splash-screen");
    if (!splash) return;

    splash.classList.add("splash-fade-out");
    setTimeout(function () {
      try {
        splash.remove();
      } catch (_) {}
    }, 280);
  }

  window.__dismissEarlySplash = dismissSplash;

  function onKey(e) {
    const card = document.getElementById("splash-updater-card");
    if (card && card.style.display !== "none") return;
    dismissSplash();
  }

  function onClick(e) {
    if (e.target && e.target.closest && e.target.closest("#splash-updater-card")) {
      return;
    }
    dismissSplash();
  }

  try {
    window.focus();
    if (document.body) {
      document.body.focus();
    }
  } catch (_) {}

  window.addEventListener("keydown", onKey, true);
  document.addEventListener("keydown", onKey, true);
  window.addEventListener("click", onClick, true);

  // Safety fallback: if anything hangs during boot, dismiss splash within 3.5s
  setTimeout(function () {
    const card = document.getElementById("splash-updater-card");
    if (!card || card.style.display === "none") {
      dismissSplash();
    }
  }, 3500);
})();
