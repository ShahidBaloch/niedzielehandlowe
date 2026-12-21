# SEO checklist (every page, any site)

Use this before you publish a new page or after you edit an old one. It works for any site, language and country:
fill in the project settings once, then follow the rules below.
For the step-by-step work on one page, use [page-checkpoints.md](page-checkpoints.md).

Rules marked *(code)* should be checked by the project's check script. Rules marked *(manual)* need a person or an outside tool.

## Project settings (fill in per project)

| Setting | This site (niedzielehandlowe.com.pl) |
|---|---|
| Language and spelling | Polish (pl-PL) |
| Punctuation | En dash "–" is normal Polish punctuation; no em dashes "—" |
| Search form vs correct spelling | Same form; people also type without diacritics ("niedziela handlowa sklepy otwarte"), which needs no special handling |
| Target countries | Poland (google.pl) top 20 |
| Keyword tool and database | Ahrefs, Poland database; Search Console for real queries |
| Build and check commands | `npm run build`; `npm run audit` (seo-audit.mjs), `python -I scripts/seo-structure.py`, `python -I scripts/link-audit.py`, `python -I scripts/a11y-audit.py`, `npx html-validate "dist/**/*.html"`, `npx astro check` |
| Keyword map (one URL = one keyword) | `scripts/seo-structure.py` and `scripts/seo-audit.mjs` |
| Research files | `docs/<page>-serp-research.md`, [SEO-PLAN.md](SEO-PLAN.md), [COMPETITORS.md](COMPETITORS.md) |
| Trusted external sources | ISAP (law text), gov.pl, PIP, the chains' own websites |
| Trailing slash style | `/page` (no trailing slash, `trailingSlash: 'never'`) |
| Length limits | 400–1200 words for pages, 700–2000 for blog posts |
| Hosting, redirects | Cloudflare Workers static assets (see [DEPLOY.md](DEPLOY.md)) |
| Lighthouse mobile performance target | 90+ |
| Site-specific rules | Dates come only from `src/lib/trading.ts`. Store opening hours only from the chain's own store finder or announcement, never guessed. Anything that depends on today's date is also rendered live in `src/scripts/live.ts`. Past-year month pages are noindex on purpose. No Event schema for trading Sundays (they are not events). |

## 1. Keywords

1. **Pick keywords by difficulty (manual).**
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
4. **Full topic coverage.** Answer every question a visitor might have, including "People also ask", with an FAQ section.
5. **Semantic optimisation.** Use related terms, entities and synonyms, not the same keyword over and over.
6. **Language quality.**
   - Native language and one spelling style for the whole site (see project settings).
   - If people search a different form than the correct spelling, use the search form in titles and headings and the correct form in body text (see project settings).
   - No spelling or grammar mistakes. *(manual)*
   - Active voice in about 90% of sentences. *(manual)*
   - Short sentences: under 20 words on average. *(code)*
7. **Length.** Within the project's limits, and close to what the top results need. Never pad. *(code)*
8. **Human tone (manual).** No AI-sounding copy. Use real examples, real numbers and honest information.
9. **Facts and trust (manual).** Every fact is checked against an official or primary source. The site has an about page (who runs it, how facts are checked) and a contact page.
10. **Freshness.** Update `dateModified` only when the content really changed, not for a typo or layout tweak. Never fake a date.

## 3. On-page SEO

1. **Title tag.** Contains the main keyword, near the start. About 50–60 characters (Google cuts by pixel width, so characters are a guide; never over 65). *(code)*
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
   - Images marked up as ImageObject: `contentUrl`, `creator`, `creditText`, `copyrightNotice`, plus `license` and `acquireLicensePage` for images people can license. *(code)*
10. **Internal links.** 3–10 relevant internal links in the body text, with descriptive anchor text (navigation and long lists don't count; hubs can have more). Every page gets at least one link from a strong page, not only the footer (no orphan pages). *(code)*
11. **External links.** 1–3 links to trusted sources (see project settings) where a claim needs proof. Each returns status 200. *(code)*
12. **Multiple languages or countries.** `hreflang` on every version, pointing at each other, plus `x-default`. *(code, if the site has versions)*

## 4. Technical SEO

1. **Speed.**
   - Lighthouse mobile performance at or above the project target (lab check). *(manual)*
   - Core Web Vitals are judged on field data (Search Console → Core Web Vitals, PageSpeed Insights): LCP under 2.5 s, INP under 200 ms, CLS under 0.1. Lighthouse cannot measure INP; TBT is its lab stand-in. *(manual)*
2. **HTTPS.** Whole site on HTTPS, no mixed content.
3. **Mobile friendly (manual).** Works on every screen size, readable text, buttons easy to tap. Google indexes the mobile version.
4. **robots.txt.** Important pages and their CSS/JS aren't blocked, and it links to the sitemap. *(code)*
5. **XML sitemap.**
   - Lists only indexable, canonical pages. `lastmod`, if used, is the real last change, not the build time. *(code)*
   - Submitted once in Search Console. *(manual)*
6. **No broken links.** No 404s and no broken internal links. *(code)*
7. **Redirects.** Keep them to a minimum: no chains (A→B→C), no loops. Use 301 for permanent moves.
8. **Indexing (manual).** Watch the Search Console page indexing report. Use noindex only on purpose. "Crawled – currently not indexed" is usually a content problem (thin or overlapping page), not a technical one.
9. **Clean HTML.** `<!doctype html>`, the correct `lang`, no duplicate IDs, no hidden or spammy text. *(code)*
10. **Accessibility.** Lighthouse accessibility 100, good color contrast, labels on buttons and fields. *(manual)*

## 5. Before and after publishing

1. Open the page in a real browser on mobile and desktop, as a visitor would. Every button and tool works.
2. Run the project's build and check commands. Both pass with 0 errors.
3. Check Search Console every week: indexing, Core Web Vitals, enhancements, manual actions.
4. You don't need to resubmit the sitemap after a change: Google re-reads it. Request indexing with URL Inspection only for new or heavily changed important pages (small daily quota).
5. Check rankings and traffic every month (keyword tool / Search Console). Improve pages at positions 11–20 first, since they reach page one fastest. Rewrite the title and description of page-one results with a very low CTR.

## 6. Thin and low-value content (every page, and the whole site every quarter)

A page is thin when it gives a visitor nothing that another page (ours or a competitor's) does not already give.
Google judges the site as a whole: many thin pages can pull down the good ones.

1. **Own purpose.** Every indexable page answers one real question that people search (Search Console or keyword tool shows demand). No pages made only to catch a keyword variant (doorway pages).
2. **Own value.** The page has something of its own: an answer, a tool, data, a table, examples or a comparison. Swapping the keyword in a template is not value.
3. **Template share.** On templated pages (cities, brands, dates, themes…) at least about half of the main text is specific to that page. Measure it: compare the page with two sibling pages that are indexable (leave out `noindex` pages, e.g. past years); if most sentences are the same apart from numbers and names, it is thin. *(code if the project can measure it)*
4. **Enough content for the question.** Not a word count target: a short page is fine if it fully answers a simple question. But under about 300 words of main text, check it by hand.
5. **No near duplicates.** Two pages that answer the same question get merged (301 the weaker one to the stronger one). *(code: duplicate titles, descriptions, H1)*
6. **Out-of-date pages.** Past events, old years and expired offers: update them, merge them into an archive page, or `noindex` them if nobody needs them. Never leave stale facts on an indexable page.
7. **No empty or placeholder pages.** No "coming soon", empty tag/category pages, search result pages or filter combinations in the index.
8. **Evidence from Search Console.** Pages "Crawled – currently not indexed" or with 0 impressions after 8 weeks are thin candidates: improve, merge or `noindex`. Record the decision.
9. **Fix in this order:** improve the page (add the missing answer or value) → merge with a sibling (301) → `noindex` → delete (410) only if it has no links and no traffic.
