/* Lazy-load images/PDF frames: never block first paint. */
(function(){try{var mark=function(el){if(el&&el.tagName&&/^(IMG|IFRAME)$/.test(el.tagName)){if(!el.getAttribute("loading"))el.setAttribute("loading","lazy");if(el.tagName==="IMG"&&!el.getAttribute("decoding"))el.setAttribute("decoding","async");}};
new MutationObserver(function(ms){ms.forEach(function(m){m.addedNodes&&m.addedNodes.forEach(function(n){if(n.nodeType===1){mark(n);n.querySelectorAll&&n.querySelectorAll("img,iframe").forEach(mark);}});});}).observe(document.documentElement,{childList:true,subtree:true});}catch(e){}})();
;
/* Every screen opens from the top — website and APK alike (the APK
   loads this same page). Covers first open / reopen, tab and menu
   navigation, any screen whose heading changes (subject, unit,
   lesson, chapter, exam, settings, notes, admin…), dialogs/PDF
   viewers, and the side menu drawer. Buro is never touched: while
   her chat is on screen this does nothing at all, and her message
   list is always excluded from scrolling. */
(function () {
  "use strict";
  try { if ("scrollRestoration" in history) history.scrollRestoration = "manual"; } catch (e) {}
  var interactAt = 0;
  ["pointerdown", "touchstart", "wheel", "keydown"].forEach(function (type) {
    document.addEventListener(type, function () { interactAt = Date.now(); }, { passive: true, capture: true });
  });
  function buroPresent() { return !!document.querySelector(".buro-messages"); }
  function topAll() {
    if (buroPresent()) return;
    try {
      var root = document.querySelector("[data-generated-space-root]");
      if (root) { root.scrollTop = 0; root.scrollLeft = 0; }
      window.scrollTo(0, 0);
      if (document.documentElement) document.documentElement.scrollTop = 0;
      if (document.body) document.body.scrollTop = 0;
      /* Inner scroll areas too (menu drawer, passage box, panels) —
         never Buro's chat, and never inside an open dialog/PDF,
         whose own opening is handled separately below. */
      var els = document.querySelectorAll("aside, section, div, main, ul");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.scrollTop > 0 && !el.closest(".buro-messages") && !el.closest("[role='dialog']")) {
          el.scrollTop = 0;
        }
      }
    } catch (e) {}
  }
  function topSoon(token) {
    [40, 200, 500].forEach(function (delay) {
      setTimeout(function () {
        if (interactAt > token + 90) return; /* student already interacting */
        topAll();
      }, delay);
    });
  }
  /* Identity of the open screen: its first headings. A changed
     heading after a tap means a new screen opened. */
  function signature() {
    var heads = document.querySelectorAll("h1, h2");
    var parts = [];
    for (var i = 0; i < heads.length && parts.length < 4; i++) {
      var h = heads[i];
      if (h.closest("header, nav, aside, [role='dialog']")) continue;
      if (!h.getClientRects().length) continue;
      parts.push((h.textContent || "").replace(/\s+/g, " ").trim());
    }
    var dlg = document.querySelector("[role='dialog']");
    if (dlg) parts.push("dialog:" + (dlg.getAttribute("aria-label") || ""));
    return parts.join(" | ");
  }
  document.addEventListener("click", function (ev) {
    if (buroPresent()) return; /* don't touch Buro */
    var el = ev.target && ev.target.closest ? ev.target.closest("button, a, [role='button']") : null;
    if (!el || el.disabled) return;
    if (el.closest("[aria-label='Answer choices']")) return;
    var label = ((el.getAttribute && el.getAttribute("aria-label")) || el.textContent || "")
      .replace(/\s+/g, " ").trim();
    if (/study room|buro/i.test(label)) return; /* opening Buro: untouched */
    var token = Date.now();
    if (/^(open menu|more menu)$/i.test(label)) {
      /* Side menu drawer always opens from its top. */
      [30, 200].forEach(function (delay) {
        setTimeout(function () {
          var menu = document.querySelector("aside[aria-label='Menu']");
          if (menu) menu.scrollTop = 0;
        }, delay);
      });
      return;
    }
    var before = signature();
    var isNav = !!el.closest("nav[aria-label='Main'], aside[aria-label='Menu']");
    [40, 200, 500].forEach(function (delay) {
      setTimeout(function () {
        if (interactAt > token + 90) return;
        if (buroPresent()) return;
        if (isNav || signature() !== before) topAll();
      }, delay);
    });
  }, true);
  /* Dialogs and PDF/file viewers open from their top. */
  try {
    new MutationObserver(function (mutations) {
      mutations.forEach(function (m) {
        if (!m.addedNodes) return;
        m.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          var dialogs = [];
          if (node.matches && node.matches("[role='dialog']")) dialogs.push(node);
          if (node.querySelectorAll) node.querySelectorAll("[role='dialog']").forEach(function (d) { dialogs.push(d); });
          dialogs.forEach(function (dlg) {
            if (dlg.querySelector(".buro-messages")) return;
            var reset = function () {
              if (dlg.scrollTop > 0) dlg.scrollTop = 0;
              dlg.querySelectorAll("div, section").forEach(function (el) {
                if (el.scrollTop > 0 && !el.closest(".buro-messages")) el.scrollTop = 0;
              });
            };
            reset();
            requestAnimationFrame(reset);
            setTimeout(reset, 250);
          });
        });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}
  /* First open, reopen, back/forward-cache restore: from the top. */
  window.addEventListener("pageshow", function () { topSoon(Date.now()); });
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { topSoon(Date.now()); });
  } else topSoon(Date.now());
  /* Returning to the app after a while: from the top again. */
  var hiddenAt = 0;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) hiddenAt = Date.now();
    else if (hiddenAt && Date.now() - hiddenAt > 20000) topSoon(Date.now());
  });
})();
;
/* Remedial UOG 2019 — auto-update.
   Students never need to refresh manually: this checks whether a newer
   version of the site has been uploaded (file fingerprint via HEAD, plus
   the build token below for tabs opened from an old cache), then reloads
   itself with a cache-busting URL. Sign-in and progress already persist
   (localStorage/Firestore); the current screen, scroll position and any
   typed text are snapshotted and restored after the reload. */
(function () {
  "use strict";
  var BUILD = "1.1.1";
  var LEGACY_BUILD = "2026-12-23.39";
  /* Version scheme (from 1.1.1): 1.1.1, 1.1.2, ... 1.1.10, then
     1.2.0, 1.2.1, ... 1.2.10, then 1.3.0, and so on. This is the
     only version students/admin ever see.
     MIGRATION: APKs and tabs still on the old date scheme
     (live: 2026-12-23.37) compare versions numerically, so a plain
     "1.1.1" would look OLDER than 2026-12-23.37 and they would
     never update (or stay force-locked). index.html therefore
     carries TWO reduog-build metas: FIRST a legacy ordering token
     the old comparators read (1.1.1 = 2026-12-23.39, 1.1.2 = .40,
     ... 1.1.10 = .48, 1.2.0 = .49, +1 per release, same date
     prefix forever), then the real semantic version. New code
     always prefers the semantic one and treats a legacy token and
     its semantic twin as the SAME version, and every semantic
     version as newer than every old date build. Never remove the
     legacy meta and never reuse a legacy number. */
  function semanticFromLegacySeq(seq) {
    var n = seq - 39; // 2026-12-23.39 is version 1.1.1
    if (n < 0) return "";
    if (n < 10) return "1.1." + (n + 1);
    var rest = n - 10; // 1.2.0, 1.2.1, ... 1.2.10, 1.3.0, ...
    return "1." + (2 + Math.floor(rest / 11)) + "." + (rest % 11);
  }
  function displayBuild(v) {
    v = String(v || "");
    var m = v.match(/^2026-12-23\.(\d+)$/);
    if (m) return semanticFromLegacySeq(parseInt(m[1], 10)) || v;
    return v;
  }
  function buildRank(v) {
    v = String(v || "");
    var sem = displayBuild(v).match(/^(\d+)\.(\d+)\.(\d+)$/);
    if (sem) return [1, +sem[1], +sem[2], +sem[3]];
    var parts = v.split(/[.-]/).map(function (p) { return parseInt(p, 10) || 0; });
    return [0].concat(parts);
  }
  function compareBuilds(a, b) {
    var ra = buildRank(a), rb = buildRank(b);
    for (var i = 0; i < Math.max(ra.length, rb.length); i++) {
      var x = i < ra.length ? ra[i] : 0;
      var y = i < rb.length ? rb[i] : 0;
      if (x !== y) return x - y;
    }
    return 0;
  }
  /* Pick the real version out of a fetched index.html: the semantic
     meta when present, otherwise the legacy/date one. */
  function pickBuildToken(text) {
    var all = [], re = /name="reduog-build" content="([^"]+)"/g, m;
    var slice = String(text || "").slice(0, 65536);
    while ((m = re.exec(slice)) !== null) all.push(m[1]);
    for (var i = 0; i < all.length; i++) {
      if (/^\d+\.\d+\.\d+$/.test(all[i])) return all[i];
    }
    return all[0] || null;
  }
  function normalizeVersionText(msg) {
    return String(msg || "").replace(/2026-12-23\.(\d+)/g, function (whole, seq) {
      return semanticFromLegacySeq(parseInt(seq, 10)) || whole;
    });
  }
  /* The index.html build token is the version the APK updater
     actually installed, so it wins whenever it is newer than the
     fallback above. A stale hardcoded BUILD once left updated APKs
     locked forever: the native updater reported the latest version
     while this file still claimed an older one, so the force-update
     lock never saw the app as up to date. */
  try {
    var metas = document.querySelectorAll('meta[name="reduog-build"]');
    var semanticMeta = "", legacyMeta = "";
    for (var mi = 0; mi < metas.length; mi++) {
      var mv = metas[mi].getAttribute("content") || "";
      if (/^\d+\.\d+\.\d+$/.test(mv) && !semanticMeta) semanticMeta = mv;
      if (/^\d{4}-\d{2}-\d{2}\.\d+$/.test(mv) && !legacyMeta) legacyMeta = mv;
    }
    if (legacyMeta) LEGACY_BUILD = legacyMeta;
    if (semanticMeta) BUILD = semanticMeta;
    else if (legacyMeta && compareBuilds(legacyMeta, BUILD) > 0) {
      BUILD = displayBuild(legacyMeta);
    }
  } catch (e) {}
  /* Current build, exposed for the offline APK's native updater
     (window.ReduogApp) to compare against the latest website build.
     The Settings "Check for updates" button renders ONLY when that
     native bridge is present — the normal website never shows it.
     IMPORTANT for whoever uploads: every assets/*.js filename hash
     must equal the first 8 hex chars of the file's SHA-256, and a
     changed part must be renamed to its new hash. The APK verifies
     this before applying an update; editing a part in place under
     its old hashed name makes every APK update fail. Upload new
     assets first, index.html last. */
  try {
    /* __reduogBuild is the displayed semantic version. ReduogBuild
       stays the legacy ordering token for the native APK updater,
       whose comparator predates the semantic scheme. */
    window.__reduogBuild = BUILD;
    window.__reduogLegacyBuild = LEGACY_BUILD;
    window.ReduogBuild = LEGACY_BUILD;
  } catch (e) {}

  /* ---- APK update/download (native bridge + resilient JS driver) ----
     The native bridge downloads the live index + assets, verifies
     them, swaps them in and reloads. This driver makes that hard to
     fail: it pre-flights the live build from several fallback URLs
     with cache-busting and timeouts, confirms the new assets are
     really downloadable before handing over, retries automatically
     with backoff when a check fails, and runs by itself on open and
     when the connection comes back. */
  var UPDATE_SOURCES = [
    { index: "https://bereket-gif.github.io/RedUOG/index.html",
      base: "https://bereket-gif.github.io/RedUOG/" },
    { index: "https://bereket-gif.github.io/RedUOG/",
      base: "https://bereket-gif.github.io/RedUOG/" },
    { index: "https://raw.githubusercontent.com/bereket-gif/RedUOG/main/index.html",
      base: "https://raw.githubusercontent.com/bereket-gif/RedUOG/main/" }
  ];
  var updAttempt = 0, updBusy = false, updTimer = null, updWatchdog = null;
  var UPD_MAX_ATTEMPTS = 4, UPD_DELAYS = [6000, 15000, 30000];

  function isApk() {
    try {
      return !!((window.ReduogApp &&
          typeof window.ReduogApp.checkForUpdates === "function") ||
        location.hostname === "reduog.local" ||
        !/^https?:$/.test(location.protocol));
    } catch (e) { return false; }
  }
  function setUpdateStatus(msg) {
    try {
      window.__reduogLastUpdateStatus = String(msg || "");
      var el = document.getElementById("reduog-update-status");
      if (el) el.textContent = window.__reduogLastUpdateStatus;
    } catch (e) {}
  }
  function updFinish(msg) {
    updBusy = false; updAttempt = 0;
    if (updTimer) { clearTimeout(updTimer); updTimer = null; }
    if (updWatchdog) { clearTimeout(updWatchdog); updWatchdog = null; }
    if (msg) setUpdateStatus(msg);
  }
  function updScheduleRetry(reason) {
    if (updWatchdog) { clearTimeout(updWatchdog); updWatchdog = null; }
    if (updAttempt >= UPD_MAX_ATTEMPTS) {
      updFinish("Update check failed. Check your connection, then tap " +
        "Check for updates to try again. Your current version (" + BUILD +
        ") still works offline.");
      return;
    }
    var delay = UPD_DELAYS[Math.min(updAttempt - 1, UPD_DELAYS.length - 1)] || 15000;
    setUpdateStatus(reason + " Retrying automatically (" + (updAttempt + 1) +
      " of " + UPD_MAX_ATTEMPTS + ")…");
    if (updTimer) clearTimeout(updTimer);
    updTimer = setTimeout(function () { updRunAttempt(); }, delay);
  }
  /* Native status pushes land here. A failure is not the end: retry
     with backoff. Success / already-latest ends the cycle. */
  try {
    window.__reduogUpdateStatus = function (msg) {
      var text = normalizeVersionText(msg);
      if (/already have the latest|updated to/i.test(text)) { updFinish(text); return; }
      if (/update check failed|you are offline/i.test(text) && updBusy) {
        updScheduleRetry("Update check failed.");
        return;
      }
      setUpdateStatus(text);
    };
  } catch (e) {}

  function timedFetch(url, ms, method) {
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    /* No custom headers here: a Cache-Control request header makes
       this cross-origin fetch preflight, and GitHub Pages/raw answer
       OPTIONS with 405/403 and no CORS grant, so every APK update
       check failed before it started. cache:"no-store" plus the ?t=
       cache-buster already guarantee a fresh copy. */
    var opts = { method: method || "GET", cache: "no-store",
      credentials: "omit" };
    if (ctrl) {
      opts.signal = ctrl.signal;
      setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, ms);
    }
    return fetch(url, opts);
  }
  function fetchLiveIndex() {
    var i = 0;
    function next() {
      if (i >= UPDATE_SOURCES.length) return Promise.resolve(null);
      var src = UPDATE_SOURCES[i++];
      var url = src.index + (src.index.indexOf("?") === -1 ? "?" : "&") +
        "t=" + Date.now();
      return timedFetch(url, 15000).then(function (res) {
        if (!res.ok) return next();
        return res.text().then(function (text) {
          var buildToken = pickBuildToken(text);
          if (!buildToken) return next();
          var assets = [], seen = {}, re = /assets\/[A-Za-z0-9._\/-]+\.(?:js|css)/g, a;
          while ((a = re.exec(text)) !== null) {
            if (!seen[a[0]]) { seen[a[0]] = 1; assets.push(a[0]); }
          }
          return { build: buildToken, assets: assets, base: src.base };
        });
      }).catch(function () { return next(); });
    }
    return next();
  }
  function verifyAssets(info) {
    if (!info.assets.length) return Promise.resolve(false);
    return Promise.all(info.assets.map(function (a) {
      var url = info.base + a + "?t=" + Date.now();
      return timedFetch(url, 20000, "HEAD").then(function (res) {
        if (res.ok) return true;
        return timedFetch(url, 20000).then(function (r2) {
          try { if (r2.body && r2.body.cancel) r2.body.cancel(); } catch (e) {}
          return r2.ok;
        }).catch(function () { return false; });
      }).catch(function () { return false; });
    })).then(function (oks) {
      return oks.every(function (ok) { return ok; });
    });
  }
  function nativeTrigger() {
    var app = window.ReduogApp;
    if (!app || typeof app.checkForUpdates !== "function") return false;
    try { app.checkForUpdates(); return true; } catch (e) { return false; }
  }
  function updWatch() {
    /* Native success reloads the app and a manual failure pushes a
       status, but a silent failure pushes nothing — never wait
       forever, retry instead. */
    if (updWatchdog) clearTimeout(updWatchdog);
    updWatchdog = setTimeout(function () {
      if (updBusy) updScheduleRetry("Update check timed out.");
    }, 60000);
  }
  function updRunAttempt() {
    updAttempt += 1;
    setUpdateStatus("Checking for updates…");
    fetchLiveIndex().then(function (info) {
      if (info && compareBuilds(info.build, BUILD) <= 0) {
        updFinish("You already have the latest version (" + BUILD + ").");
        return;
      }
      if (info) {
        setUpdateStatus("New version " + info.build + " found. Downloading…");
        return verifyAssets(info).then(function (ok) {
          if (!ok) {
            /* Upload may still be in progress (index before assets):
               wait and retry rather than failing the whole update. */
            updScheduleRetry("New version " + info.build +
              " is still uploading.");
            return;
          }
          if (nativeTrigger()) { updWatch(); return; }
          updFinish("New version " + info.build + " is ready. Open the " +
            "website once to get it, or reinstall the app.");
        });
      }
      /* Live index unreachable from JS: the native downloader may
         still succeed on its own network stack — hand over to it. */
      if (nativeTrigger()) { updWatch(); return; }
      updScheduleRetry("Could not reach the update server.");
    }).catch(function () {
      if (nativeTrigger()) { updWatch(); return; }
      updScheduleRetry("Could not reach the update server.");
    });
  }
  function apkCheck() {
    if (!isApk()) {
      return Promise.resolve({ status: "unavailable", current: BUILD,
        message: "Update check is available in the app." });
    }
    if (updBusy) {
      return Promise.resolve({ status: "native", current: BUILD,
        message: window.__reduogLastUpdateStatus || "Checking for updates…" });
    }
    updBusy = true; updAttempt = 0;
    try { localStorage.setItem("reduog-apk-update-check-at", String(Date.now())); } catch (e) {}
    updRunAttempt();
    return Promise.resolve({ status: "native", current: BUILD,
      message: "Checking for updates…" });
  }
  function nativeCheck() { return apkCheck(); }
  if (isApk()) {
    /* Offline APK: the bridge + driver above own update checks.
       Auto-check on open (throttled) and when back online, so a
       student never has to hunt for the button. */
    try { window.__reduogCheckForUpdates = apkCheck; } catch (e) {}
    var autoCheck = function () {
      var last = 0;
      try { last = Number(localStorage.getItem("reduog-apk-update-check-at") || 0); } catch (e) {}
      if (!updBusy && Date.now() - last > 10 * 60 * 1000 &&
          navigator.onLine !== false) apkCheck();
    };
    setTimeout(autoCheck, 3500);
    window.addEventListener("online", function () {
      try { localStorage.removeItem("reduog-apk-update-check-at"); } catch (e) {}
      setTimeout(autoCheck, 1500);
    });
    return;
  }
  var GUARD_KEY = "reduog-autoupdate-guard";
  var RESTORE_KEY = "reduog-autoupdate-restore";
  var TRAIL_KEY = "reduog-autoupdate-trail";
  var CHECK_EVERY = 60 * 1000;
  var baseline = null;      // fingerprint of the version this tab loaded
  var pendingTarget = null; // newer version waiting for a quiet moment
  var pendingSince = 0;
  var lastCheck = 0;
  var lastInteract = Date.now();
  var checking = false;
  var tokenChecked = false;

  function store(key, val) {
    try {
      if (val == null) sessionStorage.removeItem(key);
      else sessionStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }
  function read(key) {
    try { return JSON.parse(sessionStorage.getItem(key) || "null"); } catch (e) { return null; }
  }
  function pageUrl() {
    var u = new URL(location.href);
    u.searchParams.delete("_reduog_v");
    u.searchParams.delete("_reduog_check");
    u.hash = "";
    return u;
  }
  function fingerprint(res) {
    var etag = res.headers.get("etag") || "";
    var modified = res.headers.get("last-modified") || "";
    var length = res.headers.get("content-length") || "";
    if (!etag && !modified && !length) return null;
    return etag + "|" + modified + "|" + length;
  }
  function shortHash(text) {
    var h = 5381;
    for (var i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  /* ---- remember where the student is (safe navigation clicks only) ---- */
  var DANGEROUS = /sign out|log out|delete|submit|finish|save|reset|block|unban|unlock|lock back|pay|start timed|begin exam|confirm|yes,|remove/i;
  function labelOf(el) {
    var label = (el.getAttribute && (el.getAttribute("aria-label") || "")) || el.innerText || el.textContent || "";
    return label.replace(/\s+/g, " ").trim().slice(0, 90);
  }
  document.addEventListener("click", function (ev) {
    lastInteract = Date.now();
    var el = ev.target && ev.target.closest ? ev.target.closest("button, a, [role='button']") : null;
    if (!el || el.disabled) return;
    if (el.closest && el.closest("[aria-label='Answer choices']")) return;
    var label = labelOf(el);
    if (!label || label.length > 90 || DANGEROUS.test(label)) return;
    if (/^[A-D][).:]\s/.test(label)) return; // exam/study answer option
    var trail = read(TRAIL_KEY) || [];
    if (/^back\b/i.test(label)) trail.pop();
    else if (trail[trail.length - 1] !== label) trail.push(label);
    store(TRAIL_KEY, trail.slice(-16));
  }, true);
  ["keydown", "touchstart", "wheel"].forEach(function (type) {
    document.addEventListener(type, function () { lastInteract = Date.now(); }, { passive: true, capture: true });
  });

  function snapshot() {
    var root = document.querySelector("[data-generated-space-root]");
    var inputs = [];
    document.querySelectorAll("input, textarea").forEach(function (el) {
      if (!el.value || /password/i.test(el.type || "")) return;
      inputs.push({ key: el.getAttribute("aria-label") || el.placeholder || el.name || "", value: el.value });
    });
    return {
      at: Date.now(),
      trail: read(TRAIL_KEY) || [],
      scrollRoot: root ? root.scrollTop : 0,
      scrollWin: window.scrollY || 0,
      inputs: inputs.slice(0, 6)
    };
  }

  function toast() {
    try {
      var el = document.createElement("div");
      el.textContent = "New version ready — updating…";
      el.setAttribute("role", "status");
      el.style.cssText = "position:fixed;left:50%;bottom:max(20px,env(safe-area-inset-bottom,0px));" +
        "transform:translateX(-50%);z-index:2147483647;background:#14532D;color:#fff;" +
        "font:700 14px Nunito,system-ui,sans-serif;padding:10px 18px;border-radius:999px;" +
        "box-shadow:0 8px 24px rgba(0,0,0,.25);pointer-events:none;white-space:nowrap";
      document.body.appendChild(el);
    } catch (e) {}
  }

  function reloadTo(target, force) {
    var guard = read(GUARD_KEY) || { count: 0, windowStart: 0, target: "", at: 0 };
    var now = Date.now();
    if (now - guard.windowStart > 60 * 60 * 1000) guard = { count: 0, windowStart: now, target: "", at: 0 };
    if (!force && guard.count >= 4) return;              // never loop
    if (!force && guard.target === target && now - guard.at < 5 * 60 * 1000) return;
    guard.count += 1; guard.target = target; guard.at = now;
    store(GUARD_KEY, guard);
    store(RESTORE_KEY, snapshot());
    toast();
    var u = pageUrl();
    u.searchParams.set("_reduog_v", target);
    u.hash = location.hash;
    setTimeout(function () { location.replace(u.toString()); }, document.hidden ? 0 : 900);
  }

  function typingNow() {
    var el = document.activeElement;
    return !!(el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable));
  }
  function maybeReload(target) {
    pendingTarget = target;
    if (!pendingSince) pendingSince = Date.now();
    var quiet = document.hidden || (!typingNow() && Date.now() - lastInteract > 10000);
    var waitedTooLong = Date.now() - pendingSince > 10 * 60 * 1000;
    if (quiet || waitedTooLong) { pendingTarget = null; pendingSince = 0; reloadTo(target); }
    else setTimeout(function () { if (pendingTarget) maybeReload(pendingTarget); }, 15000);
  }

  /* Read only the head of the page to compare build tokens (cheap even
     though the full page is large): stream and stop once found. */
  function fetchBuildToken(url) {
    var ctrl = ("AbortController" in window) ? new AbortController() : null;
    var opts = { cache: "no-store", credentials: "same-origin", headers: { "Cache-Control": "no-cache" } };
    if (ctrl) opts.signal = ctrl.signal;
    return fetch(url, opts).then(function (res) {
      if (!res.ok) return null;
      if (!res.body || !res.body.getReader) {
        return res.text().then(function (t) { return pickBuildToken(t); });
      }
      var reader = res.body.getReader();
      var decoder = new TextDecoder();
      var text = "";
      function step() {
        return reader.read().then(function (part) {
          if (part.value) text += decoder.decode(part.value, { stream: true });
          var token = pickBuildToken(text);
          var semanticSeen = token && /^\d+\.\d+\.\d+$/.test(token);
          if (semanticSeen || part.done || text.length > 8192) {
            try { if (ctrl) ctrl.abort(); } catch (e) {}
            return token;
          }
          return step();
        });
      }
      return step();
    }).catch(function () { return null; });
  }

  function check(force) {
    var now = Date.now();
    if (checking || (!force && now - lastCheck < 15000)) return;
    checking = true; lastCheck = now;
    var u = pageUrl();
    u.searchParams.set("_reduog_check", String(now));
    var url = u.toString();
    fetch(url, { method: "HEAD", cache: "no-store", credentials: "same-origin", headers: { "Cache-Control": "no-cache" } })
      .then(function (res) {
        var fp = res.ok ? fingerprint(res) : null;
        if (fp && !baseline) baseline = fp;
        if (fp && baseline && fp !== baseline) {
          // Confirm once so a flapping CDN header cannot cause a reload.
          return new Promise(function (resolve) { setTimeout(resolve, 3000); }).then(function () {
            var u2 = pageUrl(); u2.searchParams.set("_reduog_check", String(Date.now()));
            return fetch(u2.toString(), { method: "HEAD", cache: "no-store", credentials: "same-origin" })
              .then(function (res2) {
                var fp2 = res2.ok ? fingerprint(res2) : null;
                if (fp2 && fp2 !== baseline) maybeReload(shortHash(fp2));
              }).catch(function () {});
          });
        }
        // Fingerprint unchanged (or unavailable): one token check catches
        // a tab opened from an old cached copy after an upload. Later
        // checks use the cheap fingerprint only.
        if (tokenChecked) return null;
        tokenChecked = true;
        return fetchBuildToken(url).then(function (token) {
          if (token && token !== BUILD) maybeReload(token);
        });
      })
      .catch(function () {
        return fetchBuildToken(url).then(function (token) {
          if (token && token !== BUILD) maybeReload(token);
        });
      })
      .then(function () { checking = false; }, function () { checking = false; });
  }

  /* Manual update check, used by the APK-only Settings button via the
     native bridge. On the website (no bridge, no button) it compares
     the latest build token and refreshes at once if newer. */
  try {
    window.__reduogCheckForUpdates = function () {
      if (window.ReduogApp && typeof window.ReduogApp.checkForUpdates === "function") {
        return nativeCheck();
      }
      var u = pageUrl();
      u.searchParams.set("_reduog_check", String(Date.now()));
      return fetchBuildToken(u.toString()).then(function (token) {
        if (!token) {
          return { status: "error", current: BUILD,
            message: "Could not check for updates. Check your connection and try again." };
        }
        if (token !== BUILD) {
          reloadTo(token, true);
          return { status: "updating", current: BUILD, latest: token,
            message: "New version " + token + " found — updating…" };
        }
        return { status: "current", current: BUILD, latest: token,
          message: "You're up to date (version " + BUILD + ")." };
      });
    };
  } catch (e) {}

  /* ---- restore screen / scroll / typed text after an auto-reload ---- */
  function findByLabel(label) {
    var els = document.querySelectorAll("button, a, [role='button']");
    for (var i = 0; i < els.length; i++) {
      if (!els[i].disabled && labelOf(els[i]) === label) return els[i];
    }
    return null;
  }
  function restore() {
    var snap = read(RESTORE_KEY);
    store(RESTORE_KEY, null);
    if (!snap || Date.now() - snap.at > 3 * 60 * 1000) return;
    /* Auto-update reload, not a reopen: core restores the student's
       screen instead of sending them to the Library home. */
    try { window.__reduogAutoRestore = true; } catch (e) {}
    var cancelled = false;
    ["pointerdown", "keydown", "touchstart", "wheel"].forEach(function (type) {
      document.addEventListener(type, function () { cancelled = true; }, { passive: true, capture: true, once: true });
    });
    var trail = (snap.trail || []).filter(function (l) { return l && !DANGEROUS.test(l); });
    var deadline = Date.now() + 25000;
    function restoreScrollAndInputs() {
      // Every opened screen starts scrolled to the top after an
      // auto-update reload too — except Buro, whose chat scroll and
      // typing behavior are left exactly as they are.
      if (!document.querySelector(".buro-messages")) {
        var root = document.querySelector("[data-generated-space-root]");
        if (root) { root.scrollTop = 0; root.scrollLeft = 0; }
        window.scrollTo(0, 0);
      }
      (snap.inputs || []).forEach(function (item) {
        if (!item.key) return;
        document.querySelectorAll("input, textarea").forEach(function (el) {
          var key = el.getAttribute("aria-label") || el.placeholder || el.name || "";
          if (key === item.key && !el.value) {
            var proto = el.tagName === "TEXTAREA" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
            var setter = Object.getOwnPropertyDescriptor(proto, "value");
            if (setter && setter.set) setter.set.call(el, item.value); else el.value = item.value;
            el.dispatchEvent(new Event("input", { bubbles: true }));
          }
        });
      });
    }
    function step(i) {
      if (cancelled || i >= trail.length || Date.now() > deadline) {
        if (!cancelled) { restoreScrollAndInputs(); setTimeout(restoreScrollAndInputs, 800); }
        return;
      }
      var label = trail[i];
      var waited = 0;
      (function poll() {
        if (cancelled) return;
        var el = findByLabel(label);
        if (el) { el.click(); setTimeout(function () { step(i + 1); }, 550); }
        else if (waited < 3000 && Date.now() < deadline) { waited += 300; setTimeout(poll, 300); }
        else step(i + 1); // screen changed in new version: skip, keep going
      })();
    }
    setTimeout(function () { step(0); }, 1200);
  }

  /* Clean our cache-bust parameter out of the address bar. */
  try {
    if (location.search.indexOf("_reduog_v=") !== -1) {
      var clean = pageUrl(); clean.hash = location.hash;
      history.replaceState(history.state, "", clean.toString());
    }
  } catch (e) {}

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", restore);
  else restore();

  setTimeout(function () { check(true); }, 20000);
  setInterval(function () { check(false); }, CHECK_EVERY);
  document.addEventListener("visibilitychange", function () { if (!document.hidden) check(false); });
  window.addEventListener("focus", function () { check(false); });
  window.addEventListener("online", function () { check(true); });
  window.addEventListener("pageshow", function (ev) { if (ev.persisted) check(true); });
})();
