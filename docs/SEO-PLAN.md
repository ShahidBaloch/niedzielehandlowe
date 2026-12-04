# SEO plan: what happens off the site, and how to keep the site healthy

On-site SEO is done and is checked automatically by `npm run audit`, `npm run structure`, `npm run a11y` and `npm run links`.
This plan covers what can't be automated: links, Search Console and monitoring.

## 1. One keyword, one page (avoid cannibalization)

Each page owns exactly one search intent. No other page may use that keyword in its `<title>` or `<h1>`
(`scripts/seo-structure.py` fails the build check if one does).

| Intent | Owner page | Must NOT appear in title/H1 of |
|---|---|---|
| czy dziś / niedziela handlowa (no year) | `/` | year, month, store pages |
| niedziele handlowe {year} | `/niedziele-handlowe-{year}` | homepage, calendar, other pages |
| niedziela handlowa {month} {year} | `/{year}/{month}` | year page, other months |
| najbliższa niedziela handlowa | `/najblizsza-niedziela-handlowa` | homepage |
| czy jutro jest niedziela handlowa | `/czy-jutro-jest-niedziela-handlowa` | homepage |
| kalendarz niedziel handlowych | `/kalendarz` | year pages (they use "… w kalendarzu") |
| {sklep} niedziela handlowa | `/sklepy/{sklep}` | shops overview |
| sklepy otwarte w niedzielę | `/sklepy-otwarte-w-niedziele` | store pages |
| sklepy w wigilię | `/blog/sklepy-w-wigilie` | zakaz page (it only links to the post) |
| sklepy w wielką sobotę | `/blog/sklepy-w-wielka-sobote` | zakaz page |
| dni wolne od handlu | `/blog/dni-wolne-od-handlu` | zakaz page |
| sklepy w sylwestra | `/blog/sklepy-w-sylwestra-i-nowy-rok` | — |
| historia zakazu handlu | `/blog/historia-zakazu-handlu` | zakaz page |

Supporting sections on other pages may mention a topic, but must link to its owner page with descriptive anchor text.
Canonical tags always point to the page itself; never canonicalise a month page to its year page.

**Monitoring (monthly, Search Console → Performance):** filter by a main query (e.g. "niedziele handlowe 2026") and open *Pages*.
If two URLs get impressions for it and swap positions, that is cannibalization. Fix it in this order:
1. sharpen the weaker page's title/H1 and intent,
2. adjust internal anchors so they point to the owner page,
3. merge + 301 only if the two pages really say the same thing.

## 2. Search Console: the first 30 days after launch

1. **Day 0:** add a *Domain* property and verify it with a DNS TXT record in Cloudflare (see `DEPLOY.md`). Do the same in Bing Webmaster Tools.
2. **Day 0:** submit `https://niedzielehandlowe.com.pl/sitemap-index.xml`.
3. **Day 0–3:** use URL Inspection → *Request indexing* for `/`, the three year pages, `/najblizsza-niedziela-handlowa` and the current month.
4. **Week 1–2:** under *Pages* (indexing), check that pages move to "Indexed". Investigate any "Crawled – currently not indexed" pages.
5. **Week 2–4:** in *Performance*, look for queries at positions 8–20. These are candidates for content or link improvements.
6. **Week 4:** check *Core Web Vitals* and *HTTPS*. Expected: all green (static site, about 10 KB of JS, no images above the fold).
7. **Ongoing:** if `/robots.txt` or the sitemap ever changes, re-test them in Search Console.

## 3. Links: the first 3 months (safe methods only)

**Month 1 (foundation):**
- Brand profiles: Facebook page, X/Twitter, LinkedIn page, Pinterest (pin the year infographics from `/images/`).
- 5–10 relevant Polish directories and citation sites with real editorial review. No mass directory blasts.

**Month 2 (helpful presence):**
- Answer real questions on forums and Q&A sites (e.g. Wykop, Reddit r/Polska, local Facebook groups) **only** where a date or answer link genuinely helps.
- Offer the year infographic to bloggers and local portals as a free, embeddable resource with attribution.

**Month 3 (outreach):**
- Manual guest posts on relevant Polish sites (consumer, family, shopping, local news). Add a second guest post only when a keyword
  stalls around positions 8–15 (see iBrain Q&A notes).
- Pitch local news sites before the December trading Sundays and before Easter, when this topic is newsworthy.

**Never:** bought link packages, PBNs, sites with a high spam score, exact-match anchors on every link, or automated comment links.
Keep anchors natural: mostly the brand name or URL, sometimes a topic phrase.

## 4. Trust (E-E-A-T): open items

- [x] About and methodology page, legal source with a link to ISAP, disclaimer, privacy statement.
- [x] Organization and WebSite structured data with a logo.
- [ ] **Contact page:** needs a real contact e-mail (or a contact form service). Add it once you have chosen the address.
- [ ] Optional: a named editor in "O serwisie" (a real person with a short bio) to strengthen trust.

## 5. Freshness

- Only `/`, `/najblizsza-niedziela-handlowa` and `/czy-jutro-jest-niedziela-handlowa` change daily. They carry a visible
  "Dane aktualne na dzień …", a `WebPage.dateModified`, and a sitemap `lastmod`.
- Every other page gets an honest `lastmod` from `src/data/updated.json` (per template: year, month, store; per page; legal) and blog
  posts from `modified` in `blog.json`. Bump those dates **by hand** only when the content really changes – never on a plain rebuild,
  otherwise Google stops trusting the dates.
- The footer shows "Daty sprawdzone z treścią ustawy: …" from `DATES_VERIFIED` in `src/lib/seo.ts` (not the build date).

## 6. Images

- `npm run images` regenerates the year infographics and the logo from the rules engine, so the images always match the site's dates.
  Re-run it after adding a new year, then commit the PNGs.
- Every blog post has its own 1200×630 share image (`public/images/blog/{slug}.png`, used as og:image and `BlogPosting.image`).
  After adding or retitling a post run `node scripts/make-images.mjs --blog` and commit the PNG.

## 7. Blog (topical authority)

Pillar = `/zakaz-handlu-w-niedziele` (plus the date pages). Blog posts are the cluster: each targets **one long-tail informational
question** that no main page targets, links up to the pillar with descriptive anchor text, and the pillar links back down.

Adding a post:
1. Pick a question that is not already the primary keyword of another page (see the table in section 1).
2. Add it to `src/data/blog.json` (slug, title ≤ 60 chars, h1, description 110–160 chars, keyword, dates, excerpt) and create
   `src/pages/blog/<slug>.astro` with the `BlogPost` layout.
3. Writing rules (from the iBrain Q&A, checked against Google's guidance): short answer in the first paragraph, 800+ words only when
   the topic needs it, H2/H3 structure, keyword in title, H1, first 100 words and summary, density 0.4–0.95 % (aim 0.5–0.8 %),
   use natural variations instead of repeating the exact phrase, dates taken from `src/lib/trading.ts`, never typed by hand.
4. When you change a post, update `modified` in `blog.json`: it feeds the visible date, `BlogPosting.dateModified` and the sitemap `lastmod`.
5. Run `npm run build && npm run audit && npm run structure && npm run links`.

Next post ideas (no overlap with existing pages): sklepy w Boże Ciało, majówka a zakupy, sklepy 1 i 11 listopada, praca w handlu w niedzielę (prawa pracownika).
