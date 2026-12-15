-- TigoMeNote · 145 brain vault sync (Change log #96, Decisions, walang bagong fix)
update brain_notes set body = rtrim(body, E' \n') || $v$

## 2026-12-15 · #96 Our apps: lahat ng app ni Bench (TanawPC, POS, Agent Editor, Game Booster)

- **Hiling:** Kulang ang listahan (wala ang TanawPC); tingnan ang Top repositories sa GitHub at idagdag ang kulang.
- **Ginawa:** `components/apps-list.js`: bawat app ay may listahan ng download (`dl`: android/windows, pangalan ng file o pattern; `tag` kapag hindi "latest"). Idinagdag: TanawPC (`TanawPC.apk` + `TanawPC.exe` → "⬇ Phone" at "⬇ PC"; ang bagay sa device ang naka-highlight), POS (tindahan-pos, `POS.apk`), Agent Editor (tiktok-ig-video-agent, release `apk-latest`, `agent-editor.apk`), Game Booster (Windows, `*-win-x64.zip` mula sa GitHub API; habang wala pa → "GitHub ↗" sa Releases). Sa iPhone: nakatago ang APK; Windows lang ang natitira o "Android only". Hindi isinama ang ppsspp (fork, hindi kay Bench). Mga logo mula sa sariling icon: `app-tanawpc.png` (brand/logo.svg), `app-pos.png`, `app-agenteditor.png`, `app-gamebooster.png` (icon.ico). Ayos: "…" na naiiwan sa tabi ng "GitHub ↗".
- **Files:** `assets/js/components/apps-list.js`, `assets/img/app-tanawpc.png`, `app-pos.png`, `app-agenteditor.png`, `app-gamebooster.png` (bago), `assets/css/pages/settings.css`, `app/guide.html`, `whatsnew.json`, `config.js` (0.11.65)
- **Paano:** Sinubukan ang direct link ng TanawPC.exe, TanawPC.apk, POS.apk at agent-editor.apk (200). appstest (Android 390×844, iPhone 844×390, desktop 1366×800): 9 app na may logo; Phone/PC sa TanawPC. Hindi pa nasubukan: Game Booster download (kailangan ng GitHub API; hindi maabot sa test), version/laki mula sa GitHub API.$v$, updated_by = 'claude', updated_at = now() where lower(title) = 'change log';
update brain_notes set body = replace(body, $v$| 2026-12-09 | Iba pang app ni Bench sa Our apps: link na "releases/latest/download" (laging pinakabago) + GitHub API para sa version | Walang kailangang i-update sa TigoMeNote tuwing may bagong release ang ibang app |
$v$, $v$| 2026-12-09 | Iba pang app ni Bench sa Our apps: link na "releases/latest/download" (laging pinakabago) + GitHub API para sa version | Walang kailangang i-update sa TigoMeNote tuwing may bagong release ang ibang app |
| 2026-12-15 | Our apps = lahat ng sariling app ni Bench sa GitHub (hindi kasama ang fork na ppsspp); app na may phone at PC → dalawang button | Hiling ni Bench: kumpleto gaya ng Top repositories |
$v$), updated_by = 'claude', updated_at = now() where lower(title) = 'decisions';
