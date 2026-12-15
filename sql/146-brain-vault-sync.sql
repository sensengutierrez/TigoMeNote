-- TigoMeNote · 146 brain vault sync (Change log #97, walang bagong fix)
update brain_notes set body = rtrim(body, E' \n') || $v$

## 2026-12-15 · #97 Our apps: tag kung pang-Phone o pang-PC

- **Hiling:** Ilagay kung pang-PC ba o pang-phone ang bawat app.
- **Ginawa:** `components/apps-list.js`: sa tabi ng pangalan, "📱 Phone" (Android) at/o "💻 PC" (Windows), mula sa mga download ng app (`dl[].os`; BlueTimpla: `os: ["android"]`); may title na "Android phone or tablet" / "Windows 10 or 11 computer". `pages/settings.css`: app-name, app-plat.
- **Files:** `assets/js/components/apps-list.js`, `assets/css/pages/settings.css`, `app/guide.html`, `whatsnew.json`, `config.js` (0.11.66)
- **Paano:** appstest (Android 390×844, iPhone 844×390, desktop 1366×800): tama ang tag ng 9 app (TanawPC = Phone + PC, Game Booster = PC, iba = Phone). Hindi pa nasubukan: wala nang bago.$v$, updated_by = 'claude', updated_at = now() where lower(title) = 'change log';
