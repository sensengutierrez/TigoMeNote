---
tags: [decision]
updated: 2026-10-24
---
# Decisions

| Petsa | Desisyon | Bakit |
|---|---|---|
| 2026-10-23 | Pangalan: **TigoMeNote** | Pinili ni Bench |
| 2026-10-23 | Tema: **plain white + dark mode** setting | Pinili ni Bench |
| 2026-10-23 | Hosting: **GitHub Pages** muna (`sensengutierrez.github.io/TigoMeNote/`) | Libre; custom domain mamaya |
| 2026-10-23 | **Hiwalay na Supabase account at project** (sensengutierrez) | Hindi maghahati sa free-plan limits ng Lalabella |
| 2026-10-23 | **Public repo**, No license | Libre ang Pages sa public; "no license" = all rights reserved. Walang secret sa code. |
| 2026-10-23 | GitHub Desktop para sa updates | Kasama ang dotfiles, kita ang binago bago i-push |
| 2026-10-23 | Unang nag-register = Admin | Si Bench dapat ang mauna |
| 2026-10-23 | **Email verification: required + verify**, 6-digit code | Pinili ni Bench; code kaysa link para gumana rin sa APK |
| 2026-10-23 | Email sender: **Gmail** (App Password) muna | Libre at mabilis; lilipat sa Resend + domain pag lumaki |
| 2026-10-23 | **Desktop/laptop = full UI/UX** (buong lapad) | Rule ni Bench |
| 2026-10-23 | **Gallery sa device lang** (IndexedDB), walang upload | Tugma sa "sa device mag-save"; walang gastos sa server storage |
| 2026-10-23 | Weather: **Open-Meteo** + GPS/IP auto-detect | Libre, walang API key |
| 2026-10-23 | Posts: **maliit na copy** sa server (photo 1600 px JPEG, video 720p) | Pinili ni Bench; kasya sa 1 GB na libre |
| 2026-10-23 | Video sa post: **max 15 segundo** | Pinili ni Bench |
| 2026-10-23 | **Visibility bawat post** (Public / Followers / Ako lang) | Pinili ni Bench |
| 2026-10-23 | **Offline queue** sa device + schedule sa server (`publish_at`) | Idea ni Bench; gumagana kahit walang net |
| 2026-10-23 | Profile photo + cover sa **public** bucket `profile-media`; upload via `profile-fast` lang | Nakikita naman talaga ng iba; mabilis at naka-cache |
| 2026-10-23 | Cover = **3:1** (1500×500), photo = 600×600, may crop | Pareho ang itsura sa desktop at phone |
| 2026-10-23 | **Explore = feed + status** (parang Instagram) | Pinili ni Bench |
| 2026-10-23 | **Share = repost + share link**; kita kung sino ang nag-share | Pinili ni Bench |
| 2026-10-23 | Status ay para sa **mga fina-follow mo** (hindi mutual) | Pinili ni Bench |
| 2026-10-23 | 6 na reaction (❤️ 😂 😮 😢 🔥 👏), isa bawat tao | Simple at mabilis bilangin |
| 2026-10-24 | **English ang default**; Language setting: English, Arabic (RTL), Filipino | Hiling ni Bench; pang-Bahrain at Pinas |
| 2026-10-24 | Text sa code = English; isinasalin ng `i18n.js` gamit ang dictionary (hindi ang laman ng users) | Isang source ng text, madaling magdagdag ng wika |
| 2026-10-24 | View = ≥60% nakita nang 1.5 s o binuksan; isang beses bawat tao bawat 6 oras; hindi binibilang ang sarili | Patas na bilang, hindi madaling dayain |
| 2026-10-24 | Pin hanggang **3** (parang TikTok) | Hiling ni Bench |
| 2026-10-24 | Cache busting gamit ang `?v=<version>` sa HTML | Para makuha agad ng phone ang bagong code |
| 2026-10-24 | **Safety ang pundasyon ng app**: Family/Friends circle, Locate, SOS | Hiling ni Bench. Detalye: [[Plan - Safety, family and wellbeing]] |
| 2026-10-24 | Location history **30 araw**; Friends na pinili puwedeng mag-Locate; laging invite + accept | Pinili ni Bench |
| 2026-10-24 | May **age limit**, **parental**, **auto sleep**, **give a break** | Hiling ni Bench; SOS laging gumagana |
| 2026-10-24 | Minimum age **13+**; Teen 13–17 = private account + sleep naka-on | Ok kay Bench ("tama ung analyse mo") |
| 2026-10-24 | Break reminder default **60 min** (adults) | Hindi nakakaistorbo pero may paalala; puwedeng palitan |
| 2026-10-24 | Sariling Web Push code + VAPID key sa `app_keys` (hindi external service) | Libre, walang dagdag na account; FCM kapag APK na |
| 2026-10-24 | Supervision: magulang nag-iimbita, teen nag-a-accept, laging nakikita ng teen | Walang lihim na tracking |
| 2026-10-24 | Messenger: sa web, nasa loob ng TigoMeNote; sa APK, hiwalay na **Tigo Messenger** app (parehong code at account) | Hiling ni Bench; magaan ang main app at may sariling notifications ang chat |
| 2026-10-24 | Message requests kung hindi ka fina-follow; teen = mutual followers at Family/Friends lang | Iwas spam at proteksyon ng bata |
| 2026-10-24 | Real-time = Realtime broadcast "ping" sa lihim na channel + poll bilang backup | Custom login (walang Supabase Auth), kaya walang laman ng message na dumadaan sa Realtime |
| 2026-10-24 | Kopya ng data = .zip (csv + gpx + json) sa TigoMeNote folder; APK: Documents/TigoMeNote + `hasFragileUserData` | Naiiwan ang kopya kahit i-uninstall; Android mismo ang nagtatanong kung itatabi ang app data |
| 2026-10-24 | Status ring: sariling disenyo (rounded-square, coral → amber → mint, may hati bawat status) | Hindi kopya ng Instagram; tugma sa "Note" ng TigoMeNote |
| 2026-10-24 | Notifications: Off / In app / Push bawat uri; laging naka-on ang SOS at account notices | Kontrol sa user pero hindi nawawala ang mahalagang abiso |
| 2026-10-24 | Push ng notifications ay sa `notify-fast` lang (tinatawag ng `notify.ts` gamit ang service key) | Isang lugar ang VAPID/web push; hindi bumabagal ang like/comment |
| 2026-10-24 | Iisang rules sa server at browser: `tools/build-moderation-client.mjs` ang gumagawa ng `moderation-check.js` | Live na babala habang nagta-type, pero ang server pa rin ang huling bantay |
| 2026-10-24 | Baliktad na buong text: block rules lang; baliktad na bawat salita: pati flag | Iwas mali-maling flag sa normal na text |
| 2026-10-24 | Teen: bawal ang phone, email, address at ibang chat app sa post/comment/bio | Proteksyon laban sa grooming at pribadong usapan sa labas ng app |
| 2026-10-24 | Keep-warm (pg_cron bawat 3 min) sa 8 function na gamit sa bawat page | Iwas 2–3 s na cold start; ~115k invocations/buwan (free: 500k). Tanggalin kapag marami nang users |
| 2026-10-24 | Token sa body at `text/plain` sa lahat ng tawag (walang custom header) | Walang CORS preflight = kalahati ng biyahe bawat tawag |
| 2026-10-24 | GIFs = **KLIPY** (libre) sa pamamagitan ng `gifs-fast`; hiwalay na key para sa TigoMeNote | Hindi nakikita ang key sa browser; hiwalay na limit at settings sa ibang web app; mahigpit na rating para sa teen |
| 2026-10-24 | Stickers = sariling "Tigo" stickers na gawa sa SVG sa code (walang character ng iba) | Libre, walang copyright, maliit (id lang ang naka-save) |
| 2026-10-24 | Emoji font: Noto Color Emoji (Google Fonts) bilang fallback | Pareho at kumpleto ang emoji kahit lumang Windows; dina-download lang ang emoji na ginamit |
| 2026-10-24 | Local sounds ayon sa time zone at wika ng device (hindi GPS) | Walang hinihinging permiso; Pinas = Asia/Manila o Filipino, Gulf = Bahrain/Saudi/UAE/… o Arabic |
| 2026-10-24 | Sounds = **sariling music na ginagawa sa device** (Web Audio), hindi sikat na kanta | Libre, offline, walang copyright; ang hit songs ay kailangan ng bayad na lisensya |
| 2026-10-24 | Filters ay naka-"bake" sa file; ang sound ay `id` lang sa post (tinutugtog habang pinapanood) | Pareho ang itsura kahit saan; walang dagdag na upload |
| 2026-10-24 | Text filter: **block** (malinaw na bawal) o **flag** (ipa-review sa admin) | Iwas mali-maling harang sa normal na usapan |
| 2026-10-24 | Kusang itago kapag 3+ report o may child-safety report | Mabilis na proteksyon habang hinihintay ang admin |
| 2026-10-24 | Photos/videos: Report + admin review muna (walang image AI) | Walang libreng paraan para sa violence/baril sa larawan; pipili mamaya |
| 2026-10-24 | Policies sa English; batas = Kingdom of Bahrain; contact = Report button hangga't walang email | Ipa-review sa abogado bago mag-Play Store |
| 2026-10-23 | Lipat sa **Brevo** (free 300/araw) | Ayaw tanggapin ng Gmail ang App Password; walang domain na kailangan sa Brevo. SMS ay hindi pinili kasi may bayad. |
| 2026-10-24 | Label sa circle ("Sino siya sa iyo") ay pribado: bawat panig may sariling label | Iba ang tawag ng anak sa magulang at ng magulang sa anak; walang ibang nakakakita |
| 2026-10-24 | Explore post: route sa `posts.activity` (jsonb, ≤800 points), kinukuwenta ulit ng server ang layo | Isang table lang (walang bagong table), mabilis i-load sa feed, hindi madadaya ang distance |
| 2026-10-24 | Static na mapa sa feed = SVG (OSM tiles + guhit); interactive (Leaflet) lang kapag binuksan | Mabilis ang feed kahit maraming route; hindi gumagawa ng maraming Leaflet map |
| 2026-10-24 | GPS recording sa browser: kailangang bukas ang screen (Wake Lock) | Pinapatigil ng browser ang GPS kapag naka-lock; sa APK, ang location history (Safety) ang puwedeng gamitin |
| 2026-10-24 | Background = naka-save sa account (users.appearance + bg_desktop/bg_phone sa profile-media) | Pinili ni Bench; pareho sa lahat ng device |
| 2026-10-24 | My music = sariling playlist sa device lang (IndexedDB), hindi ina-upload | Pinili ni Bench (ako lang); walang copyright problem |
| 2026-10-24 | Tuloy-tuloy na music kahit lumipat ng page o naka-lock = sa APK na | Pinili ni Bench; sa web, humihinto ang audio kapag nagpalit ng page |
| 2026-10-24 | Daily notes = nasa device lang; reminders/alarms = nasa server | Pribado ang notes; ang reminder ay kailangang nasa server para may push sa tamang oras kahit sarado ang app |
| 2026-10-24 | Cron ng reminders: sariling random key (app_keys `cron_daily`), hindi service key | Walang secret sa SQL o notes; ang key ay ginawa sa database mismo |
| 2026-10-24 | Tigo = sariling character (note na may mukha), hindi Tamagotchi | Trademark ng Bandai ang Tamagotchi; kapareho ng stickers natin ang Tigo |
| 2026-10-24 | 3D gamit ang three.js r170 na naka-vendor sa `assets/vendor/three` (hindi CDN) | Gumagana sa APK at offline na cache; na-test dito; ini-load lang sa Tigo page |
| 2026-10-24 | Gather: magkaibigan lang (mutual follow o Family/Friends), naka-on sa dalawa, distansya lang (hindi lokasyon), ~100 m na katumpakan, 20 min | Kaligtasan, lalo na sa mga bata/teen |
| 2026-10-24 | Hindi namamatay si Tigo | Hindi nakaka-stress; nalulungkot lang kapag napabayaan |
| 2026-10-24 | Tigo v2: ang presyo/level ng shop ay nasa server (`pet-fast` ITEMS) at kinokopya lang sa `catalog.js` | Hindi madadaya ang coins o items sa browser |
| 2026-10-24 | Coin Rush: max 30 coins bawat laro, 10 laro bawat araw, 20 s pagitan, at sinusuri ang tagal ng laro | Hindi ma-spam ang coins |
| 2026-10-24 | Meet nearby: ≤200 m, ~10 m na katumpakan, tinatanggihan ang GPS na >150 m ang lapad | Ayon kay Bench "dapat magkalapit sila ng GPS"; distansya lang pa rin ang nakikita ng kaibigan |
| 2026-10-24 | Sayaw/Hi-5/Habulan/Ikot ay sa screen mo lang (hindi live na sabay sa phone ng kaibigan) | Walang realtime na koneksyon ang Tigo; puwedeng idagdag sa susunod |
| 2026-10-24 | Boses ni Tigo = synth sa browser (WebAudio), hindi recorded na audio | Walang file na ida-download, gumagana offline at sa APK, sariling tunog; may "Baby words" gamit ang speech ng device |
| 2026-10-24 | Sound settings ay naka-save sa device lang | Iba-iba ang gusto bawat device (phone vs laptop); walang kailangang server |
| 2026-10-24 | Pac-Tigo at Racing: sariling disenyo (Gloomies, Tigo karts) | Hindi kopya ng Pac-Man o ibang racing game (trademark) |
| 2026-10-24 | Feed media: hugis ayon sa photo (4:5 hanggang 1.91:1), `cover` sa loob | Parang Facebook: walang itim na gilid at walang scroll sa loob; ang sobrang tangkad/lapad ay bahagyang napuputol |
| 2026-10-24 | Trending sounds = TigoMeNote Sounds lang (bilang sa posts + status, 7 araw), walang commercial na kanta | Ang mga kanta sa TikTok/FB/IG ay may lisensya; bawal gamitin dito nang walang kasunduan |
| 2026-10-24 | ❤️ sa status ay naka-save sa `story_views.liked_at` (walang bagong table) | Isang row bawat nanood; kasama ang view at like |
| 2026-10-24 | Desktop Explore: 560 px na feed | Masyadong malaki ang post sa buong lapad; parang Facebook/Instagram ang sukat |
| 2026-10-24 | Functions naka-pin sa ap-south-1 (Mumbai) | Katabi ng database; mas mabilis kaysa function na malapit sa user pero malayo sa DB |
| 2026-10-24 | Feed preview photo ginagawa sa phone (≤960 px), hindi Supabase image transform | Bayad na feature ang image transform; libre ang canvas sa phone |
| 2026-10-24 | Keep-warm at reminders cron ay tumatakbo lang kapag kailangan | Tipid sa 500k invocations/buwan ng Free plan |
| 2026-10-24 | Tigo camera sa phone: kanang joystick + Jump/View/Zoom; isang daliri sa screen = tap lang | Ayon kay Bench; iwas aksidenteng ikot habang naglalakad |
| 2026-10-24 | Loob ng bahay = hiwalay na kwarto (6×5) sa parehong scene, walang kisame, bumababa ang dingding na nakaharang | Parang dollhouse; kita ang loob mula sa kahit anong anggulo |
| 2026-10-24 | Ayos ng bahay sa `pets.room` (jsonb), walang bagong table | Isang row bawat user; validated ng pet-fast |
| 2026-10-24 | Sound Maker = recipe (JSON) na tinutugtog ng device, hindi audio file | Walang storage/egress; pareho ang tunog sa lahat ng device |
| 2026-10-24 | Recipe ng sariling tunog ay kinokopya sa post/status (galing sa server, hindi sa browser) | Tumutugtog kahit burahin; hindi madadaya ang pangalan/may-ari |
| 2026-10-25 | Tigo sa phone = game UI (lahat ng function sa loob ng stage); landscape = buong screen na laro | Ayon kay Bench; hindi maiiwan sa ibaba ang mga function (para sa APK) |
| 2026-10-25 | Camera: swipe sa gitna + isang camera button (4 view); pinalitan ang pangalawang joystick | Parang MIR4; mas maluwag ang screen |
| 2026-10-25 | Full screen = buong page (documentElement), hindi ang stage lang | Nakikita pa rin ang mga modal (Feed, Games, Sound) |
| 2026-11-01 | Si Tigo sa widgets at music notification = 3D na larawan (render mula sa pet-model.js, tools/make-widget-3d.py) | Hindi kaya ng widget ang live 3D; pareho pa rin ang itsura sa Tigo app. Login: 2D (magaan) |
| 2026-11-01 | Panahon sa Messages widget: lokasyon mula sa IP (geojs/ipapi) + Open-Meteo, bawat 30 min | Walang GPS permission at walang API key; sapat ang lungsod para sa panahon |
| 2026-11-01 | Bubble ng chat (linaw + glossy) pareho sa lahat ng nasa chat (`conversations.bubble_alpha/bubble_gloss`), walang system message | Kasama ng theme/wallpaper; slider kaya hindi dapat mag-spam ng message |
| 2026-11-01 | Tigo app: laging buong screen (status bar nakatago) at ⛶ → ✕ Exit; sa website/TigoMeNote may Full pa rin | Ayon kay Bench |
| 2026-11-01 | Edge functions (messages-fast, pet-fast) dine-deploy bilang maliit na `index.ts` na nag-i-import ng code mula sa GitHub sa eksaktong commit (raw.githubusercontent.com/…/<sha>/backend/…) | Public ang repo; pareho ang deployed at ang nasa repo, at hindi na kailangang kopyahin ang buong code sa deploy. Laging naka-pin sa commit, hindi sa branch |
| 2026-11-02 | Walang video upload (posts at status = photo lang); ang video ay sa phone lang | Free plan: 1 GB storage at 5 GB egress; isang video (2.5 MB) ay ~60% ng lahat ng post noon |
| 2026-11-02 | Ang phone ang storage: capture → Pictures/TigoMeNote, Daily → Documents/TigoMeNote (backup), server = ipinost lang | Hindi nabubura kapag in-uninstall; ang IndexedDB ng app ay nabubura. Hindi kayang magtanong ng app sa pag-uninstall (Android) — `hasFragileUserData` lang |
| 2026-11-02 | Pangalan/cover ng phone folder: sa TigoMeNote lang (alias sa device) | Hindi pinapayagan ng Android na palitan ang folder ng ibang apps |
| 2026-11-02 | Security: walang access ang anon/authenticated sa lahat ng table, sequence at function (sql/100); service_role lang (edge functions) | Ang app ay dumadaan lang sa edge functions; kahit may maling RLS sa hinaharap, sarado pa rin ang direct access gamit ang publishable key |
| 2026-11-02 | Delete account: sa app (Settings) at sa web (legal/delete-account.html), password + "DELETE"; binubura ang users row (cascade) at ang media sa storage; ang messages sa chat ng iba ay blangko na lang | Kailangan ng Google Play (in-app at web URL). Ang nasa phone (Pictures/Documents) ay hindi nabubura — sa user iyon |
| 2026-11-02 | Google Play: AAB gawa ng manual na workflow `play.yml` (TMN_PLAY=1: walang app-update.js, walang REQUEST_INSTALL_PACKAGES), targetSdk ≥ 36; ang APK sa GitHub ay tuloy pa rin para sa Get app | Bawal sa Play ang sariling update ng app; may sariling update ang Play |
| 2026-11-02 | Permissions bawat app: main = lahat; chat = walang music/media playback; tigo = VIBRATE lang (`PERMS` sa patch-android.py) | Play: dapat kailangan talaga ang bawat permission ng app |
| 2026-11-02 | School & work schedule = reminders table (kind class/work, repeat "days", `sched` jsonb na may tz) sa halip na bagong table | Iisang cron at push (daily-fast); ang oras ay kinukwenta sa timezone ng user (Intl) kaya tama kahit may DST |
| 2026-11-02 | Widget see-through: iisang setting (0–100%) para sa Music at Messages widget, naka-save sa phone (`tmn_widget` "bg"), ImageView sa likod + setImageAlpha | Hindi kaya ng RemoteViews na palitan ang alpha ng background; ImageView.setImageAlpha ay pwede |
| 2026-11-02 | Beta monitor gamit ang sariling logs (`crash-fast` + app_logs/app_testers), hindi Firebase Crashlytics o Sentry | Libre, walang bagong SDK o account; pareho para sa web at sa 3 APK. Iisang row bawat parehong problema (fp) para hindi lumaki ang database |
| 2026-11-10 | Lights Out: sariling multo ("the Hush"), hindi si Sadako | Character ng ibang may-ari (The Ring); bawal kopyahin, kahit iba ang kulay o pose |
| 2026-11-10 | Duo online gamit ang Supabase Realtime broadcast (walang bagong server); host ang may hawak ng multo at susi | Libre; isang source of truth para walang away sa estado. Ang code ng room ay 5 titik; walang laman na personal maliban sa username at kulay |
| 2026-11-10 | Ranking: panalo lang, pinakamabilis bawat tao/pares; 25 s–5 min lang ang tinatanggap | Simpleng bantay laban sa pandaraya (walang server simulation) |
| 2026-11-10 | Kapag isinara ng phone ang app sa background: reload sa pagbalik, hindi agad | Ang agad na reload ay pinapatay lang ulit at kumakain ng baterya; hindi kayang pigilan ng app ang pagsara ng phone |
| 2026-11-10 | Iisang room lobby (hanggang 4) para sa lahat ng bagong laro; host ang may hawak ng estado kapag kailangan (Siege), at bawat isa ang may hawak ng sarili (Dash, Sudoku) | Libre (Realtime broadcast), walang game server; iisang code para sa lahat ng laro |
| 2026-11-10 | Sky Dash si Tigo at sariling track (hindi Sonic); Gloom Siege cartoon na Gloomies (hindi madugong zombie) | Karapatan ng Sega; at 13+ sa Play Store |
| 2026-11-10 | Hindi na bumababa nang kusa ang mga bar ni Tigo, at hindi na napapagod sa laro | Hiling ni Bench ("life span nya hindi na nababawasan"); ang pag-aalaga ay dagdag-saya na lang, hindi obligasyon |
| 2026-11-10 | Exchange rate: diretso ang browser sa libreng API (open.er-api.com, reserba jsDelivr currency-api), walang key at hindi dumadaan sa server | Libre, walang sikreto, isang update bawat araw ay sapat; "gabay lang" ang nakasulat dahil iba ang palitan sa bangko/remittance |
| 2026-11-10 | Folder ng kanta: kinokopya sa Music/TigoMeNote (hanggang 300), hindi nagbabasa nang direkta sa folder | Iisang playlist ng TigoMeNote at Chat, at walang dagdag na permission sa buong storage |
| 2026-11-11 | Avatar na Kid: sariling blocky na disenyo, libre, at iisang `createTigo()` na may `setAvatar()` | Hindi puwedeng kopyahin ang Roblox; iisang API kaya walang babaguhin sa mga laro at bahay |
| 2026-11-11 | "Friends playing": ang nakakakita ay ang mga FOLLOWER mo lang, 90 s lang ang bisa, at code lang ng bukas na room ang ibinibigay | Privacy: walang lokasyon, walang kasaysayan; kusang nawawala; walang bagong permission |
| 2026-11-11 | Gloom Siege: third-person na hinihila ang view; kusang baril pa rin (walang manual na aim) | Madaling laruin sa phone gamit ang isang hinlalaki sa stick at isa sa pag-ikot |
| 2026-11-11 | Taniman, bunga at isda: oras at coins ay binibilang sa server (pet-fast), hindi sa phone | Hindi madadaya sa pagpalit ng orasan; iisang pinagmumulan ng coins |
| 2026-11-11 | "3D emoticon" = Tigo 3D stickers na SVG + CSS (may lalim at galaw) at boses na synth, hindi tunay na WebGL sa bawat mensahe | Magaan sa chat kahit maraming sticker; walang file na ida-download; gumagana rin sa Chat app |
| 2026-11-11 | Bumababa ulit ang gutom, saya at linis (mabagal); ang energy ay hindi, at walang pagod sa laro | Binago ni Bench ang naunang hiling: gusto niyang may saysay pa rin ang pagpapakain, paligo at laro |
| 2026-11-11 | Lights Out: ang malalaking mapa ay ginagawa ng code (`genMap`), hindi iginuguhit nang mano-mano | Laging may daan (walang nakakulong na kwarto) at madaling dagdagan ng antas |
| 2026-11-11 | Text post = ordinaryong post na walang media (walang bagong table); kulay ng card ay galing sa id ng post | Walang schema change; parehong pila, moderation at privacy ng photo post |
| 2026-11-11 | Long-press (0.55 s) sa gamit ang shortcut sa Decorate; tap at drag ay para pa rin sa lakad at ikot ng view | Hindi nasasagasaan ang dati nang kontrol sa loob ng bahay |
| 2026-11-11 | Friends sa Tigo = mga fina-follow mo (walang hiwalay na friend request) | Iisang sistema lang; gumagana na ang private account at request |
| 2026-11-11 | World chat: text lang, walang link, filter sa server (pati "flag" ay hinaharang), 1 kada 3 s, 300 kada araw, Mute + Report, nabubura pagkalipas ng 7 araw | Pampublikong chat sa app na 13+; mas ligtas kaysa habulin pagkatapos |
| 2026-11-11 | Pasyal: galaw lang ang dumadaan sa realtime (channel na may lihim na `isle_key`); ang usapan ay sa DM na may filter | Walang chat na lumulusot sa moderation; hindi mahuhulaan ang channel |
| 2026-11-11 | Ang 3v3 MOBA ay hiwalay na release pagkatapos nito | Malaki (4 na hero, tore, bots, online); mas madaling subukan nang hiwalay |
| 2026-11-11 | Tigo HUD: iilang mabilis na button sa kaliwa; lahat ng iba ay nasa ＋ Game menu | Mas malinis ang screen; hindi natatakpan ang laro |
| 2026-11-11 | Bloom Clash: host ang may hawak ng laban (buhay, Sprouties, bots); ang iba ay nagpapadala lang ng lakad at hiling ng skill | Iisang pinagmumulan ng totoo; walang server ng laro na kailangan (free plan) |
| 2026-11-11 | Bloom Clash: kusang atake + isang Skill lang bawat hero | Kayang laruin ng isang hinlalaki sa phone; bagay sa 13+ |
| 2026-11-11 | Bloom Clash: sariling modelong mandirigma ang hero (hindi si Tigo) | Mas mukhang larong labanan; walang kinopyang karakter |
| 2026-11-11 | Chat sa Tigo = sariling tables (tigo_threads/tigo_msgs), hiwalay sa Messenger; pribado/grupo para sa magka-follow lang | Hiling na "on game lang"; mas ligtas para sa 13+ |
| 2026-11-11 | 🏝️ Here = `tigo_world.place` ("isle:<uid>"): may-ari at mga follower lang | Chat kung nasaan ka naglalaro, gamit ang parehong filter/Mute/Report |
| 2026-11-12 | Bahay: lumalaki mula sa pinto (hindi gumagalaw ang pinto, daan at parol); kwarto 6×5 → 7×5.6 → 8×6.2 → 9.2×7; 40/50/60/70 na gamit | Walang nasisirang ayos ng isla; mas maraming lugar sa loob |
| 2026-11-12 | Dilig: 2x bilis nang 2 oras, walang namamatay; ang server ang nagbibilang (`plot.w`) | Gantimpala sa pagbalik nang hindi nagpaparusa |
| 2026-11-12 | Sasakyan: nasa `owned` (walang bagong table); ang pagsakay ay sa phone lang | Simple; walang dayaan sa coins dahil sa server ang bili |
| 2026-11-13 | 💎 Gem Duel: turn-based sa iisang board; parehong seed sa dalawang phone, galaw lang ang ipinapadala (mv/bo/pass na may bilang) | Walang server na kailangan habang naglalaro; pareho ang resulta |
| 2026-11-13 | Trophies: magkasundo ang dalawang report = ilalapat; "talo ako" = agad; "panalo ako" lang = pagkalipas ng 60 s; bot = +20/−12, 20 ranked bawat araw | Mahirap dayain; may ranking kahit kaunti pa ang naglalaro |
| 2026-11-13 | 2nd floor = hiwalay na kwarto (room.up) na may balkonahe; hagdan para sa Villa at Mansion lang | Simple ang banggaan at Decorate; sakto sa itsura ng bahay |
| 2026-11-13 | Habang may 2D na laro (Gem Duel, Sudoku): hindi nagre-render ang 3D | Mas mabilis at mas tipid sa baterya |
| 2026-11-13 | Isang sasakyan lang sa labas (room.ride); ang iba ay "nakatago" | Hindi magulo ang isla; ikaw ang pumipili |
| 2026-11-13 | Disenyo ng labas = kulay lang (pareho ang hugis ng bahay) | Magaan; gumagana sa lahat ng antas ng bahay |
| 2026-11-13 | Banyo at kusina = gamit sa loob ng bahay (hindi hiwalay na kwarto) | Puwedeng ilagay kahit saan sa 1F/2F; walang bagong table |
| 2026-11-13 | Upgrade (stove-1→2→3, shower→bathtub→jacuzzi): kailangan muna ang nauna; ang Bath/Cook ay ayon sa pinakamataas na pag-aari (server) | Walang dayaan sa epekto; simple sa phone |
| 2026-11-13 | 🧱 Block avatar = sariling disenyo (kahon), pareho ang API at sukat ng Kid | Tugma agad sa upuan, kama, sasakyan at mga laro |
| 2026-11-27 | Desktop Explore: isang malapad na feed, walang side panel (hanap at suggestions sa 🔍) | Hiling ni Bench: hindi pang-phone ang itsura; mas malaki ang post |
| 2026-11-27 | 📞 Tawag: WebRTC diretso sa dalawang phone; ang server ay para sa pahintulot, ring at lihim na signal channel lang | Walang audio/video sa server; libre at mabilis |
| 2026-11-27 | Tawag: magkaibigan lang (mutual follow o Family/Friends), 1-on-1 muna; ring = Realtime + push (walang full-screen na tawag sa APK) | Ligtas para sa 13+; simple ang unang bersyon |
| 2026-11-27 | In-app update: native na download + SHA-256 + installer (hindi sa Play build); reserba ang Chrome | Sagot sa "problem while parsing the package" noon: hindi na umaabot sa installer ang putol o maling file |
| 2026-11-27 | Dalawang app na lang: TigoMeNote (kasama ang Tigo) at TigoMeNote Chat; ang lumang Tigo app ay itinuturo sa TigoMeNote | Mas madaling i-update at mas kaunti ang build |
| 2026-11-27 | Group call = mesh (walang media server), hanggang 8; sinumang aktibong miyembro ng group ang puwedeng tumawag | Libre; sapat para sa barkada; mas mabigat sa data kapag marami |
| 2026-11-27 | Fun faces: MediaPipe Face Landmarker (kinukuha lang kapag pinili) + sariling disenyo sa canvas | Libre at walang server; gumagana sa web at APK |
| 2026-11-27 | Update ng APK: sa loob lang ng app; Chrome ay reserba lang kapag 2 beses pumalya | Hiling ni Bench: hindi lilipat sa ibang app |
| 2026-11-27 | Live = Cloudflare Realtime SFU (isang upload, Cloudflare ang nagpapadala); 720p/24fps ~1.2 Mbps camera, 1080p/15fps ~1.8 Mbps screen | Magaan sa phone ng nagla-live; malinaw; walang sariling media server |
| 2026-11-27 | Live: 18+ lang ang nagla-live; nakikita ng followers; chat dumadaan sa moderation | Kaligtasan (may teen users) |
| 2026-11-27 | Minimize ng tawag: maliit na window sa loob ng app + Android Picture-in-Picture | Hiling ni Bench (parang Messenger bubbles) |
| 2026-11-27 | Live: ang video ay sa YouTube / TikTok / Facebook / Twitch (link); sa atin ang player, chat at ❤️; sariling Live sa Cloudflare naka-hold | Libre at walang limit; ayaw ni Bench ng posibleng bill |
| 2026-11-27 | Tinanggal ang sariling camera live (Cloudflare) sa app at server; link na lang ang Live | Hiling ni Bench: walang posibleng bayad |
| 2026-12-09 | Settings → Our apps: diretsong GitHub Releases link (hindi tigomenote.com/dl) | Hiling ni Bench: "download site direct" sa GitHub |
| 2026-12-09 | Iba pang app ni Bench sa Our apps: link na "releases/latest/download" (laging pinakabago) + GitHub API para sa version | Walang kailangang i-update sa TigoMeNote tuwing may bagong release ang ibang app |
| 2026-12-15 | Our apps = lahat ng sariling app ni Bench sa GitHub (hindi kasama ang fork na ppsspp); app na may phone at PC → dalawang button | Hiling ni Bench: kumpleto gaya ng Top repositories |

## Bukas pa (hinihintay si Bench)
- **Approval:** auto-active ang bagong users, o kailangan i-approve? (`REQUIRE_APPROVAL`)
- **Contact email** para sa policies (copyright, privacy requests).
- **Image detection:** nsfwjs (libre, nudity lang) o bayad na serbisyo (violence + weapons)?
- **Google Play (naka-hold, 2026-11-02):** wala pang 12 beta testers para sa 14-araw na closed test. Kapag handa na: GitHub → Actions → "Build for Google Play" → Run (AAB) → $25 developer account → closed test, 12 testers, 14 araw → test account ng reviewer sa Play Console → App access (hindi sa listing file). Hindi pa nasusubukan sa totoong phone: widget see-through, push ng class/work reminder, at ang AAB build mismo.

Tingnan din: [[Build - Foundation]]
