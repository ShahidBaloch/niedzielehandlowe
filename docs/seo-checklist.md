# SEO checklist (every page, any site)

Use this before you publish a new page or after you edit an old one. It works for any site, language and country:
fill in the project settings once, then follow the rules below.
For the step-by-step work on one page, use [page-checkpoints.md](page-checkpoints.md).

Rules marked *(code)* should be checked by the project's check scripts; the settings row "What the checks cover" says which rules this project's scripts really check. Rules marked *(manual)* need a person or an outside tool.

## Project settings (one table, fill in per project)

This is the only settings table. [page-checkpoints.md](page-checkpoints.md) and [page-content-prompt.md](page-content-prompt.md) use it too.
For a new project, copy the three files and replace the last column.

| Setting | What to fill in (examples) | This project (niedzielehandlowe.com.pl) |
|---|---|---|
| Language and spelling | American English / Brazilian Portuguese (pt-BR) / Polish | Polish (pl-PL) |
| Search form vs correct spelling | Only if people search a form that differs from the correct spelling | Same form. People also type without diacritics ("niedziela handlowa sklepy otwarte"); always write correct Polish with diacritics |
| Punctuation | e.g. no em dashes in English; Polish uses the en dash "–" | En dash "–" is normal Polish punctuation; no em dashes "—" |
| Target countries | Main country top 20, other countries top 10 | Poland (google.pl) top 20 |
| Keyword tool and database | Ahrefs, Semrush, Moz or Keywords Everywhere in the target country's database; Search Console for real queries | Ahrefs, Poland database; Search Console for real queries |
| Build and check commands | e.g. `npm run build`, SEO check script, link checker, HTML validator | `npm run build`; `npm run audit` (build + `scripts/seo-audit.mjs`), `python -I scripts/seo-structure.py`, `python -I scripts/link-audit.py`, `python -I scripts/a11y-audit.py`, `npx html-validate "dist/**/*.html"`, `npx astro check` |
| What the checks cover | Which rules the scripts check, and which stay manual | seo-structure: head order, title 25–65 and description 110–160 characters (aim 50–60 and 140–160 by hand), keyword in title/H1/first 100 words/description, canonical, Open Graph, JSON-LD parses. seo-audit: density, title/H1 keyword, under 450 words in `<main>`. link-audit: broken links, orphans, click depth, sitemap gaps, generic anchors. a11y-audit and html-validate: lang, one H1, heading order, alt, labels, duplicate IDs, table scope, valid HTML. Not checked by scripts: keyword in an H2, average sentence length, external link count and status, robots.txt |
| Keyword map (one URL = one keyword) | A file the check script reads | `primaryKeyword()` in `scripts/seo-audit.mjs` and `keyword()` in `scripts/seo-structure.py` (blog posts: `keyword` in `src/data/blog.json`); a new page needs an entry in both |
| Research files | Keyword research, per-page SERP notes | `docs/<page>-serp-research.md`, [SEO-PLAN.md](SEO-PLAN.md), [COMPETITORS.md](COMPETITORS.md) |
| Trusted external sources | Government sites, laws, official brand pages, Wikipedia | ISAP (law text), gov.pl, PIP, the chains' own websites |
| Trailing slash style | `/page/` or `/page`, one style everywhere | `/page` (`trailingSlash: 'never'`) |
| Length limits | e.g. 400–1200 words for pages, 700–2000 for blog posts | 400–1200 words for pages, 700–2000 for blog posts |
| Hosting, redirects | Host and where redirects live | Cloudflare Workers static assets, nightly rebuild by cron (see [DEPLOY.md](DEPLOY.md)) |
| Lighthouse targets (mobile, lab) | e.g. performance 90+, accessibility 100 | Performance 90+ |
| Site-specific rules | Where facts come from, what is never guessed, pages that are noindex on purpose | Dates come only from `src/lib/trading.ts`. Store opening hours only from the chain's own store finder or announcement, never guessed. Anything that depends on today's date is also rendered live in `src/scripts/live.ts`, and date posts follow the calendar year. Past-year month pages are noindex on purpose. No Event schema for trading Sundays (they are not events). Sitemap `lastmod`: today only for daily pages, the real edit date for blog posts |

## 1. Keywords

1. **Pick keywords by difficulty (manual).** These are house bands; each tool uses its own scale (Ahrefs calls 0–10 "easy", 11–30 "medium", 31–70 "hard"), so judge KD together with the top 10 results.
   - Easy (KD 0–20): target first with new pages, for quick wins.
   - Medium (KD 21–40): target once the site has some authority.
   - High (KD 41+): main pages only, backed by strong internal links.
   - Take volume and KD from the project's keyword tool and country database. Never invent a volume; write "no data".
2. **One page = one main keyword.** Two pages never target the same keyword (cannibalization). *(code: keyword map, duplicate titles and descriptions)*
   Also check Search Console → Performance → the query → Pages: two of our URLs on one query means cannibalization. *(manual)*
3. **Topical map.** Plan every subtopic of a main topic (hub → spoke pages). Every spoke links back to its hub.
4. **Search intent (manual).** Look at Google's top 10 in the target country first. Build the page in the format Google already ranks (tool, list, guide, printable, video, local results).
5. **Secondary keywords.** Use 5–10 related keywords and synonyms naturally in headings and text.

## 2. Content

1. **Unique content (manual).** A plagiarism check finds no copied passages (short quotes with a source are fine; 0% is not realistic). No duplicate content between pages of the site either.
2. **Canonical tag.** Every page points to its own URL (`rel="canonical"`). *(code)*
3. **User first.** Answer the visitor's question in the first 2–3 lines, then go into detail.
4. **Full topic coverage.** Answer the questions a visitor really has, including "People also ask". Add an FAQ section only where it helps the visitor, not as filler.
5. **Semantic optimisation.** Use related terms, entities and synonyms, not the same keyword over and over.
6. **Language quality.**
   - Native language and one spelling style for the whole site (see project settings).
   - If people search a different form than the correct spelling, use the search form in titles and headings and the correct form in body text (see project settings).
   - No spelling or grammar mistakes. *(manual)*
   - Active voice in about 90% of sentences. *(manual)*
   - Short sentences: under 20 words on average. *(code)*
7. **Length.** Within the project's limits, and close to what the top results need. Never pad. *(code)*
8. **Human tone (manual).** No AI-sounding copy. Use real examples, real numbers and honest information.
9. **Facts and trust (manual).** Every fact is checked against an official or primary source. Google's helpful-content questions "Who, How, Why" have clear answers: who made the page (about page, byline where readers expect one), how it was made (how facts are checked, how a tool works), and why (for visitors, not to rank). The site has an about page and a contact page.
10. **Freshness.** Update `dateModified` only when the content really changed, not for a typo or layout tweak. Never fake a date.

## 3. On-page SEO

1. **Title tag.** Contains the main keyword, near the start. About 50–60 characters (Google cuts by pixel width, so characters are a guide; never over 65). Google rewrites titles that are too long, stuffed or different from the H1, so keep title and H1 close. *(code)*
2. **H1.** Only one per page. It contains the keyword and stays close to the title. *(code)*
3. **Meta description.** 140–160 characters, with the keyword, a clear benefit and a call to action. It only promises what the page has. Google often rewrites it, so the first paragraph must work as a snippet too. *(code)*
4. **First paragraph.** The main keyword appears in the first 100 words. *(code)*
5. **Headings.** At least one H2 contains the main keyword (in its search form). No skipped heading levels. *(code)*
6. **Keyword density.** 0.4%–0.95% as a house guard against stuffing. Density is not a Google ranking factor, so never force the phrase in. *(code)*
7. **Image alt text.** Every content image has descriptive alt text (decorative images get `alt=""`). Use the keyword in an alt only where it truly describes the image. *(code)*
8. **URL slug.** Short, lowercase, no accents, words joined by hyphens, contains the keyword. Never rename a URL that already ranks; if you must, add a 301. *(code)*
9. **Schema / structured data.**
   - JSON-LD parses without errors. *(code)* Zero errors in Google's Rich Results Test. *(manual)*
   - Use the type that fits the page: WebApplication, WebPage, Article / BlogPosting, Product, FAQPage, BreadcrumbList. Mark up only what is visible on the page.
   - HowTo still parses, but Google no longer shows it as a rich result. FAQ rich results appear only for well-known government and health sites, so FAQ markup is for clarity, not for a SERP feature.
   - Images marked up as ImageObject: `contentUrl` is required. For the "Licensable" badge in Google Images, `license` is required and `acquireLicensePage`, `creator`, `creditText` and `copyrightNotice` are recommended. *(code)*
10. **Internal links.** 3–10 relevant internal links in the body text, with descriptive anchor text (navigation and long lists don't count; hubs can have more). Every page gets at least one link from a strong page, not only the footer (no orphan pages). *(code)*
11. **External links.** 1–3 links to trusted sources (see project settings) where a claim needs proof. Each returns status 200. *(code)*
12. **Multiple languages or countries.** `hreflang` on every version, each pointing at all versions and at itself; add `x-default` for the fallback page. *(code, if the site has versions)*

## 4. Technical SEO

1. **Speed.**
   - Lighthouse mobile performance at or above the project target (lab check). *(manual)*
   - Core Web Vitals are judged on field data (Search Console → Core Web Vitals, PageSpeed Insights): LCP under 2.5 s, INP under 200 ms, CLS under 0.1. Lighthouse cannot measure INP; TBT is its lab stand-in. *(manual)*
2. **HTTPS.** Whole site on HTTPS, no mixed content.
3. **Mobile friendly (manual).** Works on every screen size, readable text, buttons easy to tap. Google indexes the mobile version.
4. **robots.txt.** Important pages and their CSS/JS aren't blocked, and it links to the sitemap. robots.txt controls crawling, not indexing: to keep a page out of Google use `noindex`, and never block that page in robots.txt, or Google cannot see the `noindex`. *(code)*
5. **XML sitemap.**
   - Lists only indexable, canonical pages. `lastmod`, if used, is the real last change, not the build time. *(code)*
   - Submitted once in Search Console. *(manual)*
6. **No broken links.** No 404s and no broken internal links. *(code)*
7. **Redirects.** Keep them to a minimum: no chains (A→B→C), no loops. Use 301 for permanent moves.
8. **Indexing (manual).** Watch the Search Console page indexing report. Use noindex only on purpose. "Crawled – currently not indexed" is usually a quality or overlap problem (thin page, near duplicate, weak internal links), not a technical one; requesting indexing again does not fix it.
9. **Clean HTML.** `<!doctype html>`, the correct `lang`, no duplicate IDs, no hidden or spammy text. *(code)*
10. **Accessibility.** Lighthouse accessibility at the project target, good color contrast, labels on buttons and fields. *(manual)*

## 5. Before and after publishing

1. Open the page in a real browser on mobile and desktop, as a visitor would. Every button and tool works.
2. Run the project's build and check commands. Both pass with 0 errors.
3. Check Search Console every week: indexing, Core Web Vitals, enhancements, manual actions.
4. You don't need to resubmit the sitemap after a change: Google re-reads it. Request indexing with URL Inspection only for new or heavily changed important pages (small daily quota).
5. Check rankings and traffic every month (keyword tool / Search Console). Improve pages at positions 11–20 first, since they reach page one fastest. Rewrite the title and description of page-one results with a very low CTR.

## 6. Thin and low-value content (every page, and the whole site every quarter)

A page is thin when it gives a visitor nothing that another page (ours or a competitor's) does not already give.
Google judges the site as a whole: many thin pages can pull down the good ones.

1. **Own purpose.** Every indexable page answers one real question that people search (Search Console or keyword tool shows demand). No pages made only to catch a keyword variant (doorway pages). Many pages made from one template with little value of their own count as "scaled content abuse" under Google's spam policies, whether a person or AI wrote them.
2. **Own value.** The page has something of its own: an answer, a tool, data, a table, examples or a comparison. Swapping the keyword in a template is not value.
3. **Template share.** On templated pages (cities, brands, dates, themes…) at least about half of the main text is specific to that page. Measure it: compare the page with two sibling pages that are indexable (leave out `noindex` pages, e.g. past years); if most sentences are the same apart from numbers and names, it is thin. *(code if the project can measure it)*
4. **Enough content for the question.** Not a word count target: a short page is fine if it fully answers a simple question. But under about 300 words of main text, check it by hand.
5. **No near duplicates.** Two pages that answer the same question get merged (301 the weaker one to the stronger one). *(code: duplicate titles, descriptions, H1)*
6. **Out-of-date pages.** Past events, old years and expired offers: update them, merge them into an archive page, or `noindex` them if nobody needs them. Never leave stale facts on an indexable page.
7. **No empty or placeholder pages.** No "coming soon", empty tag/category pages, search result pages or filter combinations in the index.
8. **Evidence from Search Console.** Pages "Crawled – currently not indexed" or with 0 impressions after 8 weeks are thin candidates: improve, merge or `noindex`. Record the decision.
9. **Fix in this order:** improve the page (add the missing answer or value) → merge with a sibling (301) → `noindex` → delete (410) only if it has no links and no traffic.
