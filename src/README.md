# Upanishad Gyanamrit — Perchance build

Study platform for the thirteen principal Upanishads (see `scratch/CURRENT_TASK.md` for audit + roadmap).

## Layout
- `main.pjs` — `$meta` only (title, description, tags).
- `index.html` — SPA shell: header/nav (Home Library Basics Concepts Pathways **14 Days** Shri Maharajji Glossary About)/search, `#ugApp`, footer.
- `src/app.js` — hash router, verse renderer, search, glossary filter, reading tools. **Shri Maharajji tab (`#/kripalu`, `#/kripalu/<article>`, `#/kripalu/verse/<upa>/<vid>`) holds ALL Shri Maharajji/Devi-Ji–specific material; `#/purpose` and `#/bhakti` redirect there. Study pages (verses, concepts) link out to it — zero inline devotional layers.** Verse pages use a sticky side panel (desktop) / slide-in drawer (mobile) grouped by chapter — Khanda/Valli/Adhyaya/Prapathaka/Praśna with verse counts, first group open, rest expandable — with click-highlight and scroll-spy (IO + scroll fallback) that auto-opens the active group (buttons, not href="#" — the engine hijacks bare-hash anchor clicks; smooth-scroll with auto fallback).
- `src/styles.css` — theme.
- `src/app.js` — hash router (`#/...`), verse renderer, search, glossary filter, reading tools. Imports content files as side-effect modules.
- `src/data/*.json` — preserved Sanskrit + IAST for all 13 texts (~1,500 verses), extracted verbatim from the audited site repo.
- `src/content-trans1/2/3.js` — retained verse data records (en/expl/trad/bhakti fields kept invisibly for possible future use; nothing rendered since Dec 2026): Isha 18, Mandukya 12, Kena 35, Mundaka sel 16, key verses for Katha/Taittiriya/Aitareya/Chandogya/Brihad/Shvetashvatara; chapter summaries for every text live in the summaries mirror.
- `src/content-concepts.js` — 16 concept hubs + glossary extras.
- `src/content-guides.js` — 9 basics, 7 purpose, 7 bhakti, 8 pathways, 4 Mahavakyas, about/teacher/method.
- `src/content-days.js` — 14 Days at Janjgir: DAYS (day/date/yt/title/theme/points/saar), DIAGRAMS (per-day SVG), DAY_PHOTOS/ALT (V1 reader photo maps). Ported verbatim from the 14-days-upanishads generator.
- `src/transcripts-14days.js` — full Hindi transcripts (~150k words, 2 MB), lazy-loaded by script injection for the day pages' embedded "Full text" V1 reading version with photos (the standalone `#/days/transcripts/*` reader was removed 2026-12-06 as redundant).
- `src/images/days/thumb-N.jpg` — local day thumbnails (fetched from YouTube hqdefault); `src/images/day1..4/` — 39 discourse illustrations for the V1 reader.
- Days routes: `#/days`, `#/days/day-N` (`#/days/transcripts/N` redirects to the day page since 2026-12-06; hash inside Perchance; clean History-API paths `/days/...` when standalone — hostname detection, hash fallback, `.htaccess` rewrite to `standalone.html` with `<base href="/">`). Upanishad pages (`#/upanishad/:id`) carry a cross-text switcher (prev/next in canon order, "Other Upanishads" pills, jump dropdown) and per-verse script controls: SHRUTI/IAST toggle pills (one script always stays visible), copy-visible-text, share (native sheet where allowed, share dialog with deep link `?v=mantra-X` + a "Share on WhatsApp" button that opens WhatsApp Web with the verse prefilled otherwise), plus a Both/Shruti-only/IAST-only master button and joint Devanagari+IAST text sizing. NOTE: do NOT use `loading="lazy"` on images — lazy never fires inside the Perchance preview iframe (verified); use eager.
- 14-days content is discourse material by Raseshwari Devi Ji: kept as its own clearly-attributed section (AI-distillation disclaimer preserved on `#/days`); study pages carry no translations or explanations and stay free of devotional layers per editorial rules.

## Editorial rules (enforced in UI)
Verses show shruti only — Sanskrit (Devanagari) + IAST, no translations and no explanations (removed Dec 2026 as unverifiable modern renderings; data fields retained invisibly). Chapter summaries, concepts, pathways and the glossary do the teaching work. Shri Maharajji material is paraphrase with verification notices — never quotation, kept in its own tab/section, never merged into study pages.

## Test
After edits: `page_refresh`, then exercise `#/`, `#/upanishad/isha`, `#/concept/atman`, `#/purpose`, `#/days`, `#/days/day-1` (embedded V1 full text, no separate reader), search "bliss", phone + desktop viewports.
Responsive (2026-12-05): sticky offsets (`--ug-headH`, set from JS) track the wrapped mobile header; tablet 821–1100px gets 2-col grids + verse-rail drawer; phones get 16px inputs (no iOS zoom), left-aligned tx text, 44px-ish coarse-pointer targets, `overflow-x:clip` + word-wrapping guards. Verified zero horizontal overflow on phone/tablet/desktop across 8 routes.
