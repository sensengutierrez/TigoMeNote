/* TigoMeNote · components/apps-list.js — Settings → "Our apps": logo, version at laki ng bawat app + diretsong ⬇ Download (GitHub Releases)
   TigoMeNote at Chat: galing sa app-version.json (ginagawa ng .github/workflows/apk.yml). Hindi kasama ang "tigo" (nasa loob na ng TigoMeNote).
   Iba pang app ni Bench (0.11.64–65): TanawPC (phone + PC), Linis Cleaner, VideokeTana, POS, Agent Editor, Game Booster (Windows), BlueTimpla —
     diretsong "releases/latest/download/<file>" sa GitHub; ang version at laki ay galing sa GitHub API (public, walang token);
     kapag walang file sa Release → "GitHub" (page ng repo). May Phone at PC na button kapag dalawa ang file.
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
  var GH = "https://github.com/";
  // dl: { os: "android" | "windows", file: pangalan ng asset (o match: RegExp kapag nagbabago ang pangalan) }
  //   tag: kapag hindi "latest" ang release (hal. apk-latest ng Agent Editor)
  var MORE = [
    { key: "tanawpc", name: "TanawPC", logo: "app-tanawpc.png", about: "See and hear your Windows PC from your phone", repo: "sensengutierrez/tanaw-pc",
      dl: [{ os: "android", file: "TanawPC.apk" }, { os: "windows", file: "TanawPC.exe" }] },
    { key: "linis", name: "Linis Cleaner", logo: "app-linis.png", about: "Storage cleaner and file organizer", repo: "sensengutierrez/linis-cleaner", dl: [{ os: "android", file: "linis-cleaner.apk" }] },
    { key: "videoke", name: "VideokeTana", logo: "app-videoketana.png", about: "Home videoke, phone as the mic", repo: "sensengutierrez/VideokeTana", dl: [{ os: "android", file: "VideokeTana.apk" }] },
    { key: "pos", name: "POS", logo: "app-pos.png", about: "Simple store POS, works offline", repo: "sensengutierrez/tindahan-pos", dl: [{ os: "android", file: "POS.apk" }] },
    { key: "agent", name: "Agent Editor", logo: "app-agenteditor.png", about: "AI video editor for TikTok and Reels", repo: "sensengutierrez/tiktok-ig-video-agent", tag: "apk-latest", dl: [{ os: "android", file: "agent-editor.apk" }] },
    { key: "booster", name: "Game Booster", logo: "app-gamebooster.png", about: "Faster games on older Windows PCs", repo: "sensengutierrez/game-booster", dl: [{ os: "windows", match: /-win-x64\.zip$/i }] },
    { key: "bluetimpla", name: "BlueTimpla", logo: "app-bluetimpla.png", about: "Tune any Bluetooth device", repo: "sensengutierrez/Generic-Bluetooth-device-", dl: [], os: ["android"] },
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
    // 📱 Phone (Android) / 💻 PC (Windows): kung saan gagana ang app
    var plat = function (a) {
      var os = a.os || (a.dl ? a.dl.map(function (d) { return d.os; }) : ["android"]);
      return '<span class="app-plats">' + (os.indexOf("android") >= 0 ? '<span class="app-plat" title="Android phone or tablet">📱 Phone</span>' : "") +
        (os.indexOf("windows") >= 0 ? '<span class="app-plat" title="Windows 10 or 11 computer">💻 PC</span>' : "") + "</span>";
    };
    var row = function (a, name) {
      return '<div class="set-item app-row" data-app="' + a.key + '"><img class="app-logo" src="../assets/img/' + a.logo + '" alt="" width="44" height="44">' +
        '<span class="set-txt"><span class="app-name"><b translate="no">' + esc(name) + "</b>" + plat(a) + '</span><span class="faint small app-meta">' + esc(a.about) + "</span>" +
        '<span class="app-bar hidden" role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></span></span><span class="app-act"><span class="faint small">…</span></span></div>';
    };
    el.innerHTML = APPS.map(function (a) { return row(a, a.key === "chat" ? "TigoMeNote Chat" : "TigoMeNote"); }).join("") +
      MORE.map(function (a) { return row(a, a.name); }).join("") +
      '<a class="set-item" href="' + esc(C.apps.getPage) + '"><span class="set-ic">' + I("download", "ic-sm") + '</span><span class="set-txt"><b>All download options</b><span class="faint small">iPhone, computer and QR code</span></span><span class="set-chev">' + I("chevronR", "ic-sm") + "</span></a>";
    fetch((inApk ? C.apps.remoteVersion : C.apps.versionJson) + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (v) {
      APPS.forEach(function (a) { paint(el.querySelector('[data-app="' + a.key + '"]'), v[a.key]); });
    }).catch(function () {
      APPS.forEach(function (a) { el.querySelector('[data-app="' + a.key + '"] .app-act').innerHTML = '<span class="faint small">Offline</span>'; });
    });
    MORE.forEach(function (a) { more(el.querySelector('[data-app="' + a.key + '"]'), a); });
  }

  // Iba pang app: diretsong link agad; idagdag ang version at laki kapag sumagot ang GitHub API
  function more(row, a) {
    var page = GH + a.repo, base = page + "/releases/" + (a.tag ? "download/" + a.tag : "latest/download") + "/";
    var files = a.dl.map(function (d) { return { os: d.os, match: d.match, file: d.file, url: d.file ? base + d.file : "" }; });
    if (isIOS) files = files.filter(function (f) { return f.os !== "android"; });   // iPhone: walang APK
    var draw = function (ver) {
      var act = row.querySelector(".app-act"), ok = files.filter(function (f) { return f.url; });
      if (!a.dl.length) return link(row, page);
      if (!ok.length) {   // iPhone at Android-only na app → "Android only"; walang tiyak na pangalan ng file pa (Game Booster) → page ng Releases
        act.innerHTML = "";
        if (isIOS && !files.length) act.innerHTML = '<span class="faint small">Android only</span>'; else link(row, page + "/releases");
        return;
      }
      // sukat at version: ang file na bagay sa device (Android sa phone, Windows sa computer)
      var pick = ok.filter(function (f) { return f.os === (isAndroid ? "android" : "windows"); })[0] || ok[0];
      if (ver || pick.size) row.querySelector(".app-meta").textContent = (ver ? "Version " + ver : "") + (ver && pick.size ? " · " : "") + (pick.size ? mb(pick.size) : "");
      act.innerHTML = "";
      ok.forEach(function (f) {
        var label = ok.length > 1 ? (f.os === "android" ? "⬇ Phone" : "⬇ PC") : (f.os === "windows" ? "⬇ Windows" : "⬇ Download");
        if (U && f.os === "android") {   // APK: download + install sa loob ng app
          var b = document.createElement("button"); b.type = "button"; b.className = "btn btn-primary btn-sm app-dl"; b.textContent = label;
          b.addEventListener("click", function () { inApp(row, { version: ver, url: f.url, github: f.url, size: f.size || 0, sha256: "" }, b); });
          act.appendChild(b); return;
        }
        var l = document.createElement("a");
        l.className = "btn btn-sm app-dl " + (f.os === (isAndroid ? "android" : "windows") || ok.length === 1 ? "btn-primary" : "app-alt");
        l.rel = "noopener"; l.textContent = label; l.title = a.name + (f.os === "windows" ? " for Windows" : " for Android");
        l.href = isAndroid && !U && f.os === "android" ? chrome(f.url) : f.url;
        if (U) l.target = "_blank";
        act.appendChild(l);
      });
    };
    draw("");
    fetch("https://api.github.com/repos/" + a.repo + "/releases/" + (a.tag ? "tags/" + a.tag : "latest"), { headers: { Accept: "application/vnd.github+json" } })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (rel) {
        if (!rel) return;
        files.forEach(function (f) {
          var as = (rel.assets || []).filter(function (x) { return f.match ? f.match.test(x.name) : x.name === f.file; })[0];
          if (as) { f.size = as.size; f.url = as.browser_download_url; }
        });
        var ver = a.tag ? "" : String(rel.tag_name || "").replace(/^[a-z]+-v?/i, "").replace(/^v/i, "");
        draw(ver);
      }).catch(function () {});
  }
  function link(row, page) {
    row.querySelector(".app-act").innerHTML = '<a class="btn btn-sm app-gh" href="' + esc(page) + '" target="_blank" rel="noopener">GitHub ↗</a>';
  }

  function paint(row, info) {
    var act = row.querySelector(".app-act"), meta = row.querySelector(".app-meta");
    if (!info || !info.url) { act.innerHTML = '<span class="faint small">Soon</span>'; return; }
    if (info.version || info.size) meta.textContent = (info.version ? "Version " + info.version : "") + (info.version && info.size ? " · " : "") + (info.size ? mb(info.size) : "");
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
