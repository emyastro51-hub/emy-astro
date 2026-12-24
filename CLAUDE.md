# Emy Astro (المحللة ايمي)

Static Arabic site (HTML/CSS/JS, no server). Hosting moved from Netlify to Cloudflare on 2026-12-21:
a Worker with static assets only (free, unmetered) named `emy-astro` (emy-astro.emyastro51.workers.dev,
Cloudflare account emyastro51@gmail.com, Free plan). Deploys: build the zip from the working tree without
.git, .gitignore, CLAUDE.md, i18n/, tools/ (it must include the git-ignored readings and signs); the owner
uploads it in Workers & Pages → emy-astro → New deployment (the button shows only when the phone is turned
sideways; on a phone use Safari, not the Google app). Last deploy: emyastro-site-v12.zip, 2026-12-22 (uploaded by the owner).
DNS for emyastro.com is on Cloudflare (nameservers braelyn/brett, changed at Hostinger, the registrar).
Custom domains emyastro.com and www.emyastro.com are attached to the Worker (2026-12-22); the old Netlify A and
www CNAME records were deleted. Keep the TXT records (google-site-verification, SPF, DMARC). Keep the Netlify
site a few days while DNS changes spread, then it can be deleted. Owner: the site owner (never write her name anywhere in the repo or on the site).
Whole repo is public under AGPL-3.0 so it can use Swiss Ephemeris for free.

## Working rules
- The owner directs; Claude writes the code.
- Never put the owner's real name on the site, in files, or in commit messages (her rule, 2026-12-21).
  Test data uses a made-up name. Before a push, check the unpushed commit messages too.
- Show the owner what changed and get her OK before every push to `main`.
- Keep the site fast and mobile-first (most visitors come from TikTok on phones).
- Never commit secrets, keys or customer data.

## Birth chart calculator (agreed 2026-12-20)
Model: astrotheme.com. Copy its layout and behaviour closely. The wheel should
look similar to astrotheme's, not identical.

- Page: new `chart.html`, linked from the site menu.
- Language: the page language (`<html lang>`); Arabic RTL is the original, /en/chart.html is English.
- Chart section texts are formal Arabic (فصحى); the rest of the Arabic site stays in the owner’s own wording.
- Arabic that Claude writes must be simple Arabic understood in every Arab country: no Iraqi-only
  words (باچر، شلون، هواي، ويا…), and Google, not كوكل (owner, 2026-12-21). The owner’s own texts
  and her book stay word for word.
- Engine: Swiss Ephemeris compiled to WebAssembly, running in the visitor's
  browser. Tropical zodiac. Lazy-load the engine and ephemeris files.
- Bodies (exactly astrotheme's set): Sun to Pluto, Chiron, Ceres, Pallas, Juno,
  Vesta, Black Moon Lilith, North Node, Part of Fortune, Vertex, East Point,
  plus ASC and MC.
- Wheel: Emy's own formal style on white (navy and gold, tinted element band),
  deliberately not a copy of astrotheme's look. Aspect lines inside (harmonious
  blue, tense crimson, minor gold dashed; conjunctions as small green rings on the
  aspect circle between the two planets, like astrotheme).
  Planets outside the wheel, big and clear; retrograde shown as a small R at the
  glyph's lower right, like astrotheme.
- Clicking a planet shows only its position, e.g. "Mercury 27°17′ Scorpio,
  House IX", in a bar above the wheel.
- Tables under the wheel, in this order: signs on the house cusps, planets in
  signs, planets in houses, then all aspects (aspect grid with orbs).
- Houses: Placidus by default; visitor can choose Koch, Whole Sign, Equal,
  Porphyry, Regiomontanus or Campanus.
- Theme: light, like astrotheme.
- City search: autocomplete while typing, Arabic and English names, every
  country, shows region and country (GeoNames data in small shards, grouped
  into ~150 pack files so the site uploads quickly from a phone).
  A province or state name (بابل, Dhi Qar, California) finds its biggest city.
  Time zone and historical DST worked out automatically (IANA tz), with a
  manual override and manual coordinates.
- Extras: save charts in the browser, share link, download the wheel as an
  image, and an "I don't know the birth time" option (no houses or ASC).

- The page opens on the sky right now over the visitor's city, guessed from the
  device time zone (chart/data/cities/tz-city.json, built by tools/build-tzcity.py),
  New York when unknown; that city is also put in the birth-place box. No reading
  for the sky chart. Aspects are a written list only (no grid); the Arabic orb
  column is called الدرجة (agreed 2026-12-21).

- Wheel switched off (owner, 2026-12-23, "keep a copy"): `SHOW_WHEEL = false` in chart/js/app.js. The page
  shows the form only until submitted, then tables and readings; tapping a table line opens its reading
  (rowReading in readings.js). No opening sky chart and no image download while off. Set true to restore.

## Compatibility calculator (agreed 2026-12-21)
- Page `compat.html`, in the menu. Two people's birth data only (time optional,
  place optional without a time); no synastry chart is drawn.
- Result: overall percentage plus four parts (emotional bond, love and attraction,
  understanding and communication, stability and the future) with a free written
  analysis. Scoring in chart/js/synastry.js (calibrated with tools/compat-cal.js).
- Texts in chart/data/compat/<lang>.json are written by Claude (not from the owner’s
  book), formal Arabic, gender-neutral (dual forms, names only after prepositions),
  so they can live in the public repo.
- Tone (owner, 2026-12-21): decisive astrology, no hedging (no قد/may) and no
  "just a guide" disclaimer, in the compatibility analysis and the today page.

## Today's sky (agreed 2026-12-21)
- Page `today.html`, in the menu: Moon sign and phase, next Moon sign change,
  retrogrades with turning dates, retrogrades starting within six weeks, planet
  positions, exact aspects (orb 1°, Moon left out), sign changes that day, next
  New and Full Moon, the wheel; previous/next day buttons. Computed in the browser
  in the visitor's device time. Texts in chart/data/today/<lang>.json.

## Search pages for US visitors (agreed 2026-12-22)
- Goal: more visitors from the US. New search pages are English (later other languages) only;
  never change the owner's Arabic content and add no Arabic versions (owner, 2026-12-22).
- tools/build-seo.py (run by build-i18n.py) writes them with their own hreflang (only the languages
  that have the page) and sitemap rows; texts in tools/seo_text_<lang>.py (written by Claude, public).
  Sky events come from tools/calc-year.mjs (Swiss Ephemeris in node). Times are Eastern Time in the
  HTML and the page script rewrites them in the visitor's zone.
- Built: en/mercury-retrograde-2027, en/moon-calendar-2027 (linked from en/today.html);
  en/rising-sign-calculator, moon-sign-, venus-sign-, big-three-calculator (chart/js/calc.js, the reading
  from the book loaded at run time; linked from en/chart.html).
  en/<sign>-horoscope-today (12, chart/js/sign-daily.js with the daily texts; linked from en/daily.html
  and the sign pages); en/<a>-and-<b>-compatibility (78 pairs, texts in tools/seo_pairs_en.py, scores per pair)
  and en/<sign>-compatibility (12 hubs ranked by score), linked from en/compat.html and the sign pages.
  The later pairs (Virgo onwards) have shorter texts: expand them when there is time.
  Pages built from the owner's book meanings only if she says so.
- These pages put data-langs="en" on their lang.js tag: lang.js then never redirects away from them,
  and its language menu follows the link (nearest page in that language). lang.js also highlights
  tabs for clean addresses (/daily) and for the new pages (calculator → chart, calendars → today).

## Free reading under the chart (agreed 2026-12-20)
- Source: the owner’s book (الدليل الشامل لتحليل جميع المواقع الفلكية). Arabic text
  is used word for word (her dialect); only PDF-extraction damage is repaired
  (tools/clean-readings.py). Other languages: clear formal translation, same length.
- Shows only: Ascendant, signs on the house cusps, house rulers (modern rulers),
  planets and asteroids in signs and houses. No aspects, no special indications,
  no booking or course mentions in the chart section.
- Files: chart/data/readings/<lang>.json (en falls back for missing languages). Built: ar, en, fr, tr, es, pt
  (fr, tr, es, pt 2026-12-22; translations are made in /home/claude/work/readings, never in the repo).
  These are the owner’s copyrighted book text: they are git-ignored and must never
  be pushed to the public repo (decided 2026-12-21). They reach hosting only inside the deploy zip.

## Languages (agreed 2026-12-20)
- Arabic pages in the repo root are the originals. Translations are generated:
  edit i18n/<lang>/*.txt, then run `python3 tools/build-i18n.py` (it fails if any
  Arabic text has no translation). Never edit files in en/ by hand.
- lang.js picks the language. Both the phone's language and the site's own language menu work, and
  the latest change wins: a choice made on the site is kept until the phone's language is changed
  (lang.js remembers it in `emy-phone`), then the site follows the phone, also while a page is open
  (owner, 2026-12-21). Without a choice: Arabic if any phone language is Arabic, else the first phone
  language the site has; a phone in English (or a language the site lacks) in an Arab-world time zone
  gets Arabic; otherwise English.
- Languages built: ar, en, es, fr, pt (Brazilian, "você"), de ("du"), tr ("sen"), ko (해요체, added 2026-12-24) (pt/de/tr added
  2026-12-21); it ("tu"), id ("kamu"), ru ("вы"), zh (Simplified, "你"), ja (です/ます, no pronoun),
  hi ("आप", Western digits) added 2026-12-22; pl, vi added 2026-12-24. Next when the owner asks: Persian.
  City search knows English and Arabic names only, so ru/zh/ja/hi texts ask for the city in English
  letters. Russian sign names in running text use RU_IN / RU_GEN from chart/js/i18n.js; Russian
  compatibility texts put names in brackets ("Венера (Lina)") to avoid case endings.
  A new language needs: i18n/<lang>/*.txt, seo.json, build-i18n LANGS/MENU_LABEL, lang.js LANGS, the
  `(en|es|fr|pt|de|tr|it|id|ru|zh|ja|hi)` folder regex in account.js and search.js, chart/js/i18n.js T
  and NAMES, compat.js L, today.js L/LOCALES, daily.js LOCALES, tables.js GROUPS, account.js and
  search.js TEXTS, build-search TEXT/SIGN_WORDS/SIGN_PARTS, build-signs QUOTES, and
  chart/data/{today,compat,daily} and signs/data JSON. Share image og/<lang>.jpg falls back to og/en.jpg.
- Language button (owner, 2026-12-22): one button that says "تغيير اللغة" (CHANGE_LABEL in build-i18n.py,
  also used by build-seo.py) opens the list; on phones it is on the account page (lang.js builds a
  details box .acct-pick showing the current language), on computers in the header.
- Translated sales pages say: readings in English or Arabic, the book in Arabic
  and English, the course in Arabic only (confirmed by the owner 2026-12-21).

## Daily horoscope and visitor memory (agreed 2026-12-21)
- Page `daily.html` ("برجك اليوم"), second in the menu, plus a banner at the top of the
  homepage ("توقعات برجك تنتظرك الان" once the visitor is known).
- No list of signs to pick from: the first time, the visitor enters their birth data once;
  it is saved on the device (chart/js/me.js, localStorage `emy-me`). The compatibility page
  (person 1 = "you") and the first chart drawn from the chart form also save it.
- Reading (~300-400 words, decisive): today's (or tomorrow's) sky through the visitor's
  houses, whole signs from the Ascendant (Sun sign without a birth time). Moon = mood,
  Venus = love, Mars + Mercury = work and money, Sun = theme of the month, Jupiter = luck,
  plus retrograde notes, tip of the day and today's Moon sign. No aspects.
  Texts in chart/data/daily/<lang>.json; Arabic in simple Arabic that every Arab country understands.
- The page learns interests (`emy-likes`: sections read for 5 s, links clicked) and puts
  the favourite topic first. "Saved on this device only" note with edit and delete.
- Ends with a blue link "للقراءات المفصلة تواصل عبر تلغرام @iplan4".
- Planned: Facebook sign-in later, daily morning notification "توقعات برجك تنتظرك الان".
  Welcome email postponed (owner, 2026-12-21). No Telegram channel.

## The owner’s texts (2026-12-21)
- Chart page: her "Big Three" intro above the form, "type only your city" tip under the
  city box, the Ascendant/Sun/Moon explanation under the form, and after the visitor's own
  chart (not the sky chart) a small side box "يوفر موقع Emy Astro قراءات شاملة..." with
  "اضغط هنا للاشتراك" linking to Telegram @iplan4 (this replaces the earlier
  no-booking rule for the chart section). Texts live in chart/js/i18n.js (data-t keys).
- Homepage ends with "لماذا تحتاج إلى قراءة خريطتك الفلكية؟": her text merged with the
  chart-benefits text from charts.html; "تطبيق/app" is always written "موقع/site".

## Zodiac signs (agreed 2026-12-21)
- `signs.html`: the 12 signs as round glyph images; each opens `sign-<id>.html` with personality,
  motto and traits, love, work and careers, element/mode/ruler, looks, health, hobbies, food.
  Menu link "الأبراج" (near the end); the daily page's sign chips link to the sign page.
- Texts in signs/data/<lang>.json, rewritten from the owner’s pasted analyses (Arabic in simple
  Arabic for all Arab countries, other languages fresh wording). The circles show glyph and name
  only, no dates (owner, 2026-12-21). Built by tools/build-signs.py, which
  build-i18n.py runs. signs/ and the generated sign pages are git-ignored (zip only).

## Phone tab bar (built 2026-12-21, tabs are pages)
- Phones (≤800px) get a fixed bottom bar with five tabs, each opening a page; pages of a section show
  section tabs at the top (`<!--sub-->` block after the header). The header keeps the logo (home),
  the search button and the Telegram booking button. Desktop keeps the header menu row, globe and
  account button (the section tabs and the bar are hidden there).
  1. الأسعار → homepage; section tabs: prices and packages, course, book, booking guide, chart benefits, reviews
  2. الخريطة → chart.html; section tabs: استخراج الخريطة (chart.html), تحليل الأبراج (signs.html, sign pages)
  3. التوافق → compat.html
  4. التوقعات → daily.html; section tabs: برجك اليوم, خريطة اليوم, التاروت, رقم الحياة
  5. حسابي → account.html: sign in / account, language, privacy policy, Telegram, support email
- lang.js marks the current tab and section tab and copies the languages onto the account page;
  account.js fills `.acct-box`.
- AdSense anchor ads must be set to "Top only" in AdSense so they never cover the bar.
- The basket bar (order.css) sits just above the tab bar on phones (style.css, 2026-12-22 fix:
  it was hidden under the bar).

## Site search (built 2026-12-21)
- Magnifier in the header on every page (also "/" on computers) opens chart/js/search.js: results on
  every keystroke from chart/data/search/<lang>.json (tools/build-search.py, run by build-i18n.py):
  pages, catalog services and prices, FAQ questions, signs and each part of a sign page.
- Forgiving matching: Arabic letter variants (أ/ا، ة/ه، ى/ي، ق/ك/گ), "ال" and برجي/برجك endings,
  half words, Damerau-Levenshtein typos, wrong keyboard layout, synonyms per entry, and "my sign"
  from the saved birth date (برجي بالحب → the visitor's own sign, love part).

## Google sign-in (built 2026-12-21)
- Firebase project `emy-astro` (owner account emyastro51@gmail.com, free Spark plan, never Blaze).
  Web config in chart/js/firebase-config.js (public by design). Authorized domains: emyastro.com,
  www.emyastro.com (add the new domain there if hosting moves). Firestore Standard, eur3, rules:
  users/{uid} readable and writable only by that signed-in user.
- chart/js/account.js on every page: header button .acct-btn (panel: sign in / account / sign out /
  delete account). Formal wording, and no sign-in invitations anywhere else: visitors who want an
  account open it from the header themselves (owner, 2026-12-21). Firebase app+auth come from gstatic
  only when needed; Firestore through its REST API. Birth data (emy-me) syncs both ways, newest wins.
- Google blocks sign-in inside TikTok/Instagram in-app browsers: the panel tells visitors to open the
  site in Safari or Chrome instead.
- privacy.html (all languages, footer link): device storage, Google sign-in, Firestore, AdSense cookies.

## Tarot, life path number and TikTok images (owner chose these 2026-12-22)
- All 13 site languages for tarot and life path (owner: "كل لغات الموقع"; this overrides the
  English-only rule for new pages). Both sit in the التوقعات tab group and in the header menu and footer.
- `numerology.html`: life path number from the birth date (chart/js/numerology.js; day, month and year
  reduced separately, 11/22/33 kept), steps shown, all 12 numbers listed, deep link #n7, prefilled from
  emy-me. Texts written by Claude in chart/data/numerology/<lang>.json (public).
- `tarot.html`: the real Rider-Waite-Smith cards (owner, 2026-12-22: "real cards like the readers use"):
  1909 Pam-A scans from Wikimedia Commons (public domain), the 1909 roses-and-lilies back, as WebP in
  chart/img/tarot/{m,s}/<id>.webp made by /home/claude/work/tarot/make-images.py (source: a sparse clone
  of github.com/mixvlad/tarotcards, tarot/rider-waite/full). Never use the US Games recoloured deck
  (still copyrighted). Small cards carry the name in the page language. Modes: card
  of the day (same all day on a device, emy-tarot-seed + date), yes/no, three cards (past, present,
  future); upright only; all-cards list; share link #c-<id>. Texts written by Claude, decisive tone,
  in chart/data/tarot/<lang>.json, drafted in /home/claude/work/tarot/<lang>/p1-3.json and joined by
  merge.py there. Card names: `pattern`, optional `suitsOf` (Russian genitive, Turkish singular) and
  `patternVowel` (French d’Épées). Indonesian and Hindi use the English card names.
- Tarot topics (owner, 2026-12-22): chips under the mode tabs — general, love, the person's feelings
  ("مشاعر الشخص"), work, money, health, studies — for all three modes; the chosen topic's text shows first,
  then the general meaning and advice. Love/work reuse the card texts; feelings/money/health/study are in
  `more` (drafted in work/tarot/<lang>/t1-t3.json with `topicsUi`; all 13 languages done 2026-12-22).
  A language without `more` shows no chips.
  Health texts speak of energy and rest and send heavy cards to a doctor's check-up; never a diagnosis.
  Paid TikTok ads for horoscopes are banned when targeting Iraq and the Gulf (TikTok ad policy, Oct 2026).
- `studio.html` (owner only, noindex, not linked, no ads): today's or tomorrow's 13 images for TikTok,
  1080×1920, formal Arabic, cover with all signs plus one image per sign (whole-sign houses from each
  sign). "حفظ كل الصور" shares or downloads them. Open emyastro.com/studio in Safari.
- Pinterest: next, together with the owner (she has a personal account; suggest a business profile
  named Emy Astro so her real name is not linked to the site).

## Destiny Matrix (owner asked 2026-12-23)
- `matrix.html` (chart tab group, header menu and footer, link under the visitor's own chart): birth date only.
  chart/js/matrix.js draws the full classic diagram (33 numbers, father/mother lines, love-money line, ring of
  years 0-80; every number checked against the owner's sample picture for 8, 11, 9). Tapping any number or age
  shows a detailed reading: what is written, energy for/against you, advice; "you are now in energy" from today's age.
- Texts written by Claude, in all 13 languages (chart/data/matrix/<lang>.json). Arabic readings are in Iraqi
  dialect like her book (owner, 2026-12-23): sources /home/claude/work/matrix/ar_iq*.txt + ar_iq.py, applied
  after build2.py (rerunning build2.py alone brings back the formal Arabic). Other languages: tr_build.py.
  Never copy or reword third-party matrix books onto the site (copyright).
- Tone (owner): fatalistic and decisive ("this will happen"). No death or illness predictions.
