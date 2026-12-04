# niedzielehandlowe.com.pl — Project plan (by role)

Source data: Ahrefs keyword export, Poland, 2 Dec 2026 — 511 keywords, ~2.2M monthly searches, mapped to 37 URLs.
Stack: Astro (static) + Preact islands → Cloudflare (free, Workers static assets). Domain registered at Dynadot.

---

## 1. Analyst — what the user actually wants

**Searcher intent (from the keyword data):**

| Intent | Example queries | Monthly SV | Page |
|---|---|---|---|
| "Is it a trading Sunday **today**?" | czy dzisiaj jest niedziela handlowa | ~430k | `/` |
| "List for the **year**" | niedziele handlowe 2026 / 2025 / 2027 | ~1.2M | `/niedziele-handlowe-{year}` |
| "When is the **next** one?" | najbliższa / kiedy jest niedziela handlowa | ~99k | `/najblizsza-niedziela-handlowa` |
| "**Tomorrow**?" | czy jutro jest niedziela handlowa | ~56k | `/czy-jutro-jest-niedziela-handlowa` |
| "**Month** / specific date" | niedziela handlowa sierpień 2026, czy 28 grudnia… | ~330k | `/{year}/{month}` |
| "Which **shops** are open?" | sklepy otwarte w niedzielę, biedronka niedziela handlowa | ~66k | `/sklepy-otwarte-w-niedziele`, `/sklepy/{store}` |
| "What is the **law**?" | zakaz handlu w niedziele i święta | ~30k | `/zakaz-handlu-w-niedziele` |
| Calendar | niedziela handlowa kalendarz | ~4k | `/kalendarz` |

**Key insights**
- 95% of searches are a yes/no or a date question. The user wants the answer in under 2 seconds, mostly on a phone, often on Saturday evening or Sunday morning.
- KD is 0–8 for almost everything: this is a niche you can win with a fast site, correct data and good internal linking.
- Date-specific queries ("czy 28 grudnia…") are huge in total. Every month page must state the answer for **every Sunday** of that month, not only the trading ones.
- Data must be computed from the law, not typed by hand, so 2027+ is never wrong and nobody forgets to update it.

## 2. UX designer

- **Answer first.** On every page the first screen shows the answer: a large TAK/NIE card plus the date. Explanations come after.
- Homepage hero: "Czy dziś jest niedziela handlowa?" → a big green **TAK** or red **NIE**, then "Najbliższa niedziela handlowa: 6 grudnia 2026 (za 4 dni)".
- Under the hero: this year's list as chips, then quick links (tomorrow, next, month, shops), then a FAQ.
- Month page: every Sunday of the month in a list with ✅/❌ and the reason ("ostatnia niedziela stycznia", "Niedziela Palmowa", "święto").
- Store pages: "Is it open on a trading Sunday? / on a non-trading Sunday?", answered in two cards.
- Navigation: a sticky slim header with 4 links, breadcrumbs on deep pages, footer links to all years and months.
- No popups, no cookie wall (no cookies used), no layout shift.
- Accessible: colour is never the only signal (text TAK/NIE plus an icon), 4.5:1 contrast, focus rings, `lang="pl"`.

## 3. Solution architect

```
src/
  lib/trading.ts      ← single source of truth: Easter, public holidays, trading Sundays (rules engine)
  lib/stores.ts       ← store data (Biedronka, Lidl, Żabka …)
  lib/seo.ts          ← site constants, JSON-LD helpers
  components/         ← .astro (static) + LiveStatus.tsx (Preact island)
  layouts/Base.astro  ← <head>, header, footer
  pages/
    index.astro
    niedziele-handlowe-[year].astro   (2025, 2026, 2027)
    [year]/[month].astro              (36 month pages)
    sklepy/[store].astro              (14 stores)
    najblizsza-…, czy-jutro-…, sklepy-otwarte-…, zakaz-handlu-…, kalendarz, o-serwisie, 404
public/_headers, robots.txt, favicon.svg
wrangler.jsonc        ← Cloudflare Workers static-assets deploy
```

- **Fully static (SSG).** No server and no database, so the free tier is enough. "Today/tomorrow" is computed in the browser by a ~3 KB Preact island in `Europe/Warsaw` time. The server-rendered HTML holds a correct build-time answer as a fallback for crawlers and no-JS users.
- **Rules engine** encodes the law (*ustawa z 10 stycznia 2018 r.*, amended from 2025): last Sunday of Jan/Apr/Jun/Aug, the Sunday before Easter, and the 3 Sundays before Christmas (2 before 2025). If the date falls on a holiday it moves to the Sunday before.
- URLs without a trailing slash (`build.format: "file"`), exactly matching the keyword map.
- **Deploy:** GitHub → Cloudflare Workers Builds (auto-deploy on push) or `npm run deploy`.

## 4. UI expert

- System font stack: zero web fonts and zero font-loading delay.
- Palette: green `#15803d` = TAK, red `#b91c1c` = NIE, navy `#0f172a` text, accent `#2563eb`. Automatic dark mode via `prefers-color-scheme`.
- Components: AnswerCard, DateChip, MonthGrid (calendar), SundayList, FAQ (native `<details>`), Breadcrumbs.
- Mobile-first, 1 column; 2–3 column grids from 720px up. Tap targets of at least 44px.

## 5. Security expert

- Static site: no forms, no login, no database, which keeps the attack surface tiny.
- `public/_headers`: strict **CSP** (`default-src 'self'`, no third-party scripts), **HSTS** (preload-ready), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/mic/geo off), `frame-ancestors 'none'`, COOP.
- Cloudflare: "Always Use HTTPS", minimum TLS 1.2, **DNSSEC** on (add the DS record at Dynadot), redirect www → apex.
- Dynadot: turn on 2FA and Registrar/Transfer Lock. Cloudflare: 2FA.
- Supply chain: only 4 runtime dependencies; `npm audit` in CI; committed lockfile; no secrets in the repo (the Wrangler token lives only in Cloudflare/GitHub secrets).

## 6. SEO expert

- One page per intent cluster (see the table in §1). The primary keyword goes in `<title>`, H1, the first paragraph and the URL.
- Title pattern: `Niedziele handlowe 2026 – pełna lista dat | NiedzieleHandlowe.com.pl`, ≤ 60 characters where possible.
- JSON-LD: `WebSite`, `BreadcrumbList`, `FAQPage` (FAQs that are actually visible on the page), `Event` list for the trading Sundays.
- `@astrojs/sitemap`, `robots.txt`, canonical on every page (except 404), `og:` tags, `lang="pl"` (no hreflang: single-language site).
- **Internal linking:** homepage → year → month → specific Sunday; every month page links to the previous/next month and to the year; store pages link to the next-Sunday page.
- After launch: verify in Google Search Console (DNS TXT via Cloudflare) and Bing Webmaster, and submit the sitemap.

## 7. Google content expert (Helpful Content / E-E-A-T)

- Every answer is **sourced**: it cites the law by name and explains each rule ("why 29 March? because it's the Sunday before Easter").
- A visible "Daty sprawdzone z treścią ustawy" date and an "O serwisie / metodologia" page explain how the dates are computed.
- No thin pages: each month page explains every Sunday and the holidays in that month, and links to the relevant store info.
- Store pages are independent and informational, with no logos and with the disclaimer "serwis niezależny, niepowiązany z sieciami handlowymi". Store hours are presented as typical and the reader is told to check the store locator, so nothing is invented.
- Natural Polish, with no keyword stuffing. Query variants (dziś/dzisiaj, handlowa niedziela) appear in FAQ questions where they read naturally.

## 8. Speed optimisation

- Target: Lighthouse 100/100/100/100, LCP < 1 s, CLS 0, total JS < 5 KB.
- Pure HTML+CSS. Only the live-status island hydrates (`client:load`, Preact ≈ 3 KB gzipped).
- CSS is inlined in the page (`inlineStylesheets: "always"`): no render-blocking requests.
- No images apart from an inline SVG favicon. No web fonts, no analytics script (use Cloudflare Web Analytics, which is cookieless and can be added later).
- `_headers`: `/_astro/*` cached for 1 year as immutable; HTML gets `max-age=0, must-revalidate` so date changes are seen immediately.
- Cloudflare edge CDN, HTTP/3 and Brotli come automatically.

## 9. Project manager

| Phase | Deliverable | Status |
|---|---|---|
| 1 | Keyword analysis and URL map | ✅ |
| 2 | Plan (this document) | ✅ |
| 3 | Rules engine and data | build |
| 4 | Templates for all 37+ pages, SEO and security headers | build |
| 5 | Local build and verification (dates checked against the law) | build |
| 6 | Push to GitHub → connect to Cloudflare → set nameservers at Dynadot | **owner action** |
| 7 | Search Console, sitemap submission, Web Analytics | **owner action** |
| 8 | Monthly: check for law changes and new keyword gaps (e.g. 2028 pages, more stores) | ongoing |

**Risks:** a change in the law (check gov.pl each autumn), and store opening hours changing, which is why hours are worded as typical and readers are pointed to the official locator.
