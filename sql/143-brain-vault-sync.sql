-- TigoMeNote · 143 brain vault sync (Change log #94, Decisions, walang bagong fix)
update brain_notes set body = rtrim(body, E' \n') || $v$

## 2026-12-09 · #94 Settings → Our apps: logo, version at diretsong download ng mga app

- **Hiling:** Sa pinakababa ng Settings, ilagay ang mga app natin (sa GitHub) na may logo, at diretsong download.
- **Ginawa:** `components/apps-list.js` (bago): binabasa ang app-version.json (APK: tigomenote.com; web: sariling site); TigoMeNote at TigoMeNote Chat na may logo (`assets/img/app-main.png`, `app-chat.png`), version at laki; ⬇ Download = diretsong GitHub Releases link (sa Android browser: binubuksan sa Chrome; sa iPhone: "Android only"); sa APK: download at install sa loob ng app gamit ang TmnUpdate (may progress, sinusuri ang laki at SHA-256, "Install unknown apps" kung kailangan), ang bukas na app = "✓ This app" (o "⬇ Update" kung may bago); "All download options" → Get app page. `app/settings.html`: bagong "Our apps" sa ibaba. `pages/settings.css`: app-row, logo, progress bar.
- **Files:** `assets/js/components/apps-list.js` (bago), `app/settings.html`, `assets/css/pages/settings.css`, `app/guide.html`, `whatsnew.json`, `config.js` (0.11.63)
- **Paano:** appstest (390×844 Android, 844×390 iPhone, 1366×800 desktop): 2 app na may logo, version at laki; Android = Chrome intent sa GitHub link; iPhone = "Android only"; desktop = GitHub link; walang page error. Hindi pa nasubukan: download at install sa loob ng APK (kailangan ng phone).$v$, updated_by = 'claude', updated_at = now() where lower(title) = 'change log';
update brain_notes set body = replace(body, $v$| 2026-11-27 | Tinanggal ang sariling camera live (Cloudflare) sa app at server; link na lang ang Live | Hiling ni Bench: walang posibleng bayad |
$v$, $v$| 2026-11-27 | Tinanggal ang sariling camera live (Cloudflare) sa app at server; link na lang ang Live | Hiling ni Bench: walang posibleng bayad |
| 2026-12-09 | Settings → Our apps: diretsong GitHub Releases link (hindi tigomenote.com/dl) | Hiling ni Bench: "download site direct" sa GitHub |
$v$), updated_by = 'claude', updated_at = now() where lower(title) = 'decisions';
