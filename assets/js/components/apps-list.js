/* TigoMeNote · components/apps-list.js — Settings → "Our apps": logo, version at laki ng bawat app + diretsong ⬇ Download (GitHub Releases)
   Galing sa app-version.json (ginagawa ng .github/workflows/apk.yml). Hindi kasama ang "tigo" (nasa loob na ng TigoMeNote).
   Sa APK: sa loob ng app ang download at install (plugin TmnUpdate, sinusuri ang laki at SHA-256); ang app na bukas ngayon = "This app".
   Sa Android browser: diretsong GitHub link, binubuksan sa Chrome. Sa iPhone: "Android only".
   TMN_APPS_LIST.mount(el) */
(function () {
  var C = window.TMN_CONFIG, UI = window.TMN_UI, esc = UI.esc, I = window.TMN_ICON;
  var Cap = window.Capacitor, U = (Cap && Cap.Plugins && Cap.Plugins.TmnUpdate) || null;
  var MINE = window.TMN_APP_ID || "main", inApk = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
  var APPS = [
    { key: "main", logo: "app-main.png", about: "Daily, Explore, photos, Safety and the Tigo game" },
    { key: "chat", logo: "app-chat.png", about: "Messages and calls" },
  ];
  var ua = navigator.userAgent, isAndroid = /Android/i.test(ua);
  var isIOS = /iP(hone|ad|od)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var code = function (v) { var p = String(v || "0.0.0").split(".").map(Number); return (p[0] || 0) * 1000000 + (p[1] || 0) * 1000 + (p[2] || 0); };
  function mb(n) { return n ? (n / 1048576).toFixed(1) + " MB" : ""; }
  // Android browser: sa Chrome mismo ang download (sa ibang browser madalas natitigil)
  function chrome(url) {
    var u = new URL(url, location.href);
    return "intent://" + u.host + u.pathname + u.search + "#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=" + encodeURIComponent(u.href) + ";end";
  }

  function mount(el) {
    if (!el) return;
    el.innerHTML = APPS.map(function (a) {
      return '<div class="set-item app-row" data-app="' + a.key + '"><img class="app-logo" src="../assets/img/' + a.logo + '" alt="" width="44" height="44">' +
        '<span class="set-txt"><b translate="no">' + (a.key === "chat" ? "TigoMeNote Chat" : "TigoMeNote") + '</b><span class="faint small app-meta">' + esc(a.about) + "</span>" +
        '<span class="app-bar hidden" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></span></span><span class="app-act"><span class="faint small">…</span></span></div>';
    }).join("") +
      '<a class="set-item" href="' + esc(C.apps.getPage) + '"><span class="set-ic">' + I("download", "ic-sm") + '</span><span class="set-txt"><b>All download options</b><span class="faint small">iPhone, computer and QR code</span></span><span class="set-chev">' + I("chevronR", "ic-sm") + "</span></a>";
    fetch((inApk ? C.apps.remoteVersion : C.apps.versionJson) + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (v) {
      APPS.forEach(function (a) { paint(el.querySelector('[data-app="' + a.key + '"]'), v[a.key]); });
    }).catch(function () {
      el.querySelectorAll(".app-act").forEach(function (x) { x.innerHTML = '<span class="faint small">Offline</span>'; });
    });
  }

  function paint(row, info) {
    var act = row.querySelector(".app-act"), meta = row.querySelector(".app-meta");
    if (!info || !info.url) { act.innerHTML = '<span class="faint small">Soon</span>'; return; }
    meta.textContent = "Version " + info.version + (info.size ? " · " + mb(info.size) : "");
    var isMine = inApk && row.dataset.app === MINE;
    if (isMine && (info.code || code(info.version)) <= code(C.version)) { act.innerHTML = '<span class="app-ok">✓ This app</span>'; return; }
    if (isIOS) { act.innerHTML = '<span class="faint small">Android only</span>'; return; }
    var direct = info.github || info.url;
    if (U) {   // APK: download + install sa loob ng app
      act.innerHTML = '<button type="button" class="btn btn-primary btn-sm app-dl">' + (isMine ? "⬇ Update" : "⬇ Download") + "</button>";
      act.querySelector(".app-dl").addEventListener("click", function () { inApp(row, info, this); });
      return;
    }
    var a = document.createElement("a");
    a.className = "btn btn-primary btn-sm app-dl"; a.rel = "noopener"; a.textContent = "⬇ Download";
    a.href = isAndroid ? chrome(direct) : direct;
    a.setAttribute("download", "");
    a.title = (info.name || "") + " · Version " + info.version;
    act.innerHTML = ""; act.appendChild(a);
  }

  // ---------- APK: i-download sa loob ng app (may progress), suriin, buksan ang installer ----------
  var busy = false;
  async function inApp(row, info, btn) {
    if (busy) return;
    var bar = row.querySelector(".app-bar"), meta = row.querySelector(".app-meta");
    if (btn.dataset.path) return install(btn, meta);
    busy = true; btn.disabled = true; btn.textContent = "Downloading…"; bar.classList.remove("hidden");
    var h = U.addListener ? await U.addListener("progress", function (p) {
      if (!p) return; var t = p.total || info.size || 0, pct = t ? (p.done / t) * 100 : 0;
      bar.querySelector("i").style.width = Math.max(2, Math.min(100, pct)) + "%"; bar.setAttribute("aria-valuenow", String(Math.round(pct)));
      meta.textContent = (p.done / 1048576).toFixed(1) + (t ? " / " + mb(t) : " MB");
    }) : null;
    try {
      var r = await U.download({ name: row.dataset.app + "-" + info.version, url: info.github || info.url, url2: info.url, sha256: info.sha256 || "", size: info.size || 0 });
      btn.dataset.path = r.path; bar.classList.add("hidden");
      await install(btn, meta);
    } catch (e) {
      bar.classList.add("hidden"); btn.disabled = false; btn.textContent = "⬇ Try again";
      meta.textContent = ((e && e.message) || "Download failed.") + " Check your internet.";
    } finally { busy = false; if (h && h.remove) h.remove(); }
  }
  async function install(btn, meta) {
    btn.disabled = false; btn.textContent = "Install";
    try {
      var r = await U.install({ path: btn.dataset.path });
      if (r && r.needPermission) { meta.textContent = 'Allow "Install unknown apps" for TigoMeNote, then tap Install again.'; U.openInstallSettings(); return; }
      meta.textContent = "Tap Install on the next screen.";
    } catch (e) { meta.textContent = (e && e.message) || "Couldn't open the installer."; }
  }

  window.TMN_APPS_LIST = { mount: mount };
  mount(document.getElementById("sApps"));   // Settings
})();
