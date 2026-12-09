-- TigoMeNote · 144 brain vault sync (Change log #95, Decisions, walang bagong fix)
update brain_notes set body = rtrim(body, E' \n') || $v$

## 2026-12-09 · #95 Our apps: Linis Cleaner, VideokeTana at BlueTimpla (iba pang app ni Bench)

- **Hiling:** Sa Our apps, bukod sa apps natin: TigoMeNote, Linis Cleaner, VideokeTana at Generic Bluetooth, bawat isa may Download (gaya ng Popular repositories sa GitHub).
- **Ginawa:** `components/apps-list.js`: MORE = Linis Cleaner (`releases/latest/download/linis-cleaner.apk`), VideokeTana (`releases/latest/download/VideokeTana.apk`), BlueTimpla (repo Generic-Bluetooth-device-; walang APK sa Release → "GitHub ↗"); diretsong link agad, ang version at laki ay idinadagdag kapag sumagot ang GitHub API (public); sa APK: download at install sa loob ng app. Mga logo mula sa sariling icon ng bawat app: `assets/img/app-linis.png` at `app-bluetimpla.png` (mula sa vector icon ng Android, ginawang PNG), `app-videoketana.png` (icon-192 ng VideokeTana).
- **Files:** `assets/js/components/apps-list.js`, `assets/img/app-linis.png`, `app-videoketana.png`, `app-bluetimpla.png` (bago), `assets/css/pages/settings.css`, `app/guide.html`, `whatsnew.json`, `config.js` (0.11.64)
- **Paano:** Sinubukan ang 2 direct link (200, APK). appstest (Android 390×844, iPhone 844×390, desktop 1366×800): 5 app na may logo; Android = Chrome intent, iPhone = "Android only", BlueTimpla = GitHub. Hindi pa nasubukan: version/laki mula sa GitHub API (walang internet sa test), install sa loob ng APK. Paalala: walang Release ang BlueTimpla (artifact lang ang build) → kailangang lagyan ng release step ang workflow nito para may Download.$v$, updated_by = 'claude', updated_at = now() where lower(title) = 'change log';
update brain_notes set body = replace(body, $v$| 2026-12-09 | Settings → Our apps: diretsong GitHub Releases link (hindi tigomenote.com/dl) | Hiling ni Bench: "download site direct" sa GitHub |
$v$, $v$| 2026-12-09 | Settings → Our apps: diretsong GitHub Releases link (hindi tigomenote.com/dl) | Hiling ni Bench: "download site direct" sa GitHub |
| 2026-12-09 | Iba pang app ni Bench sa Our apps: link na "releases/latest/download" (laging pinakabago) + GitHub API para sa version | Walang kailangang i-update sa TigoMeNote tuwing may bagong release ang ibang app |
$v$), updated_by = 'claude', updated_at = now() where lower(title) = 'decisions';
