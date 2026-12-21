# Page checkpoints (every new or rewritten page) – niedzielehandlowe.com.pl

General checklist (same as ca-apalavras/docs/page-checkpoints.md), with this site's settings filled in:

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

## 1. Research

- [ ] Pull the main keyword's data from the keyword tool: KD, volume in each target country, global volume, parent topic, matching terms and questions.
- [ ] Never invent a volume. Write "no data" when the tool has none.
- [ ] Collect "People also ask", "People also search for" and the AI Overview points from Google in each target country.
- [ ] Read the top 10–20 results in the main country, and the top 10 in the other target countries (logged out or in a private window). Note the SERP features too: map pack, PAA, AI Overview, videos, images. A map pack means part of the intent is local.
- [ ] Note each competitor's H1/H2/H3, word count, FAQs and unique points.
- [ ] Look at the format Google ranks (tool, list, guide, printable, video) and build the page in that format.
- [ ] List the topical keywords and entities that appear on most top pages.
- [ ] Gap check: which topics competitors cover that we don't.
- [ ] Check that no other page on our site targets the same keyword (cannibalization): the project's keyword map, plus Search Console → Performance → the query → Pages tab (two of our URLs on one query = cannibalization).
- [ ] Save the research in `docs/<page>-serp-research.md`.

## 2. On-page SEO

- [ ] Title about 50–60 characters (Google cuts by pixel width, roughly 580 px, so characters are a guide; never over 65), with the keyword near the start.
- [ ] Meta description 140–160 characters, with the keyword, a clear benefit and a call to action. It only promises what the page really has. Google often rewrites it, so the first paragraph must also work as a snippet.
- [ ] One H1 that contains the keyword and stays close to the title.
- [ ] Keyword in the first 100 words.
- [ ] Keyword in at least one H2.
- [ ] Main keyword density 0.4–0.95% as a house guard against stuffing (density is not a Google ranking factor, so never force it). Secondary keywords also under 0.95%.
- [ ] Short, lowercase URL slug with the keyword, no accents, words joined by hyphens. Keep a short word when the phrase reads wrong without it. Never change the slug of a page that already ranks; if you must, add a 301.
- [ ] Canonical URL pointing to the page itself, in the site's trailing slash style. The page returns 200, has no `noindex` and is not blocked in robots.txt.
- [ ] `hreflang` tags if the site has more than one language or country version.
- [ ] 3–10 internal links in the body text with descriptive anchor text (navigation and long lists don't count; hub pages can have more). At least one link to this page from a strong page (home or a hub), not only from the footer or sitemap.
- [ ] 1–3 external links that cite trusted sources for the facts on the page, each returning status 200. Link where a claim needs proof; links are not a ranking trick.
- [ ] Every content image has alt text that describes it (decorative images get `alt=""`). Use the keyword in an alt only where it truly describes the image.
- [ ] The page's own share image (Open Graph) with width and height set.
- [ ] Change `updated` / `dateModified` only when the content really changed (not for a typo or layout tweak), with no duplicate date keys. Never fake a date.

## 3. HTML structure

- [ ] All tags balanced, no stray or broken markup.
- [ ] `<!doctype html>` and the correct `lang` attribute.
- [ ] Headings in order (H1 → H2 → H3), no skipped levels.
- [ ] No duplicate IDs. Every `aria-labelledby` and `for` points to a real ID.
- [ ] Tables have `<thead>` and `scope` on header cells.
- [ ] Lists use `<ul>`/`<ol>`, not line breaks.
- [ ] Buttons and form fields have labels. Icon-only buttons have an accessible name.
- [ ] Interactive scripts load only where the page needs them (no unneeded JavaScript).

## 4. Schema

- [ ] The right type for the page: WebApplication, WebPage, Article / BlogPosting, Product, etc. Mark up only what is visible on the page. HowTo still parses, but Google no longer shows it as a rich result.
- [ ] BreadcrumbList on every page except the home page.
- [ ] FAQPage questions and answers exactly match the FAQs shown on the page. Since 2023 Google shows FAQ rich results only for well-known government and health sites, so the markup is for clarity, not for a SERP feature.
- [ ] Images marked up as ImageObject carry `contentUrl`, plus `creator`, `creditText` and `copyrightNotice`; add `license` and `acquireLicensePage` when the image can be licensed (needed for the "Licensable" badge in Google Images).
- [ ] `dateModified` matches the page's `updated` date.
- [ ] Zero errors in Google's Rich Results Test.

## 5. Content quality

- [ ] Answers the search intent on the first screen.
- [ ] Covers every topic from the gap check, without padding.
- [ ] Length close to the top results, and only as long as the content needs (within the project's limits).
- [ ] Native language quality, with one spelling style for the whole site.
- [ ] Human tone: short sentences (under 20 words on average), active voice (about 90%), plain words.
- [ ] No AI-sounding words, no keyword stuffing in headings, punctuation as set in the project settings (e.g. no em dashes in English).
- [ ] Every fact is checked, and nothing contradicts the rest of the page or the site.
- [ ] Examples and names are original. No famous or trademarked names unless the page is about them. Don't copy competitors' lists or wording.
- [ ] Not a near copy of another page on the site (no doorway pages). If two pages share a block, keep it in full on one page and summarise + link from the other.
- [ ] Trust signals: an about page that says who runs the site, sources for facts, a contact page.

## 5b. Thin and low-value content

- [ ] The page answers one real, searched question and has its own value (answer, tool, data, table, comparison), not only a keyword swapped into a template.
- [ ] On templated pages, at least about half of the main text is specific to this page (compare with two indexable sibling pages; leave out `noindex` ones).
- [ ] Main text under about 300 words: check by hand that the question is fully answered.
- [ ] No other page on the site answers the same question; if one does, merge (301) instead of publishing both.
- [ ] Past or expired content is updated, merged into an archive, or `noindex`.
- [ ] After 8 weeks: if the page is "Crawled – currently not indexed" or has 0 impressions, improve it, merge it or `noindex` it, and note the decision.

## 6. Build and checks

- [ ] The build passes.
- [ ] The project's check commands pass with 0 errors.
- [ ] Keyword density checked for the main and secondary keywords.
- [ ] HTML/SEO audit: 0 failures.
- [ ] No broken internal or external links.
- [ ] Lighthouse mobile 90+ (performance, accessibility, best practices, SEO) as a lab check. Core Web Vitals are judged on field data (Search Console → Core Web Vitals, PageSpeed Insights field data): LCP under 2.5 s, INP under 200 ms, CLS under 0.1. Lighthouse cannot measure INP.
- [ ] The page is in the sitemap (only indexable, canonical URLs). `lastmod`, if used, is the real last content change, not the build time; Google ignores a lastmod that is always "now".

## 7. Review and publish

- [ ] Review the diff and fix every finding.
- [ ] Visitor check: open the page on mobile and desktop and read it top to bottom. Every button and tool works.
- [ ] Commit with a clear message and push (only after approval).
- [ ] After deploy, check the live URL: status 200, title, canonical, schema and share image.
- [ ] Request indexing in Search Console (URL Inspection) for new pages and big rewrites only; the daily quota is small, so do the most important URLs first.

## 8. After publishing (Search Console)

- [ ] Watch the Page indexing report: "Discovered" / "Crawled – currently not indexed". For "Crawled – not indexed" the fix is usually the content (more unique value, less overlap) and stronger internal links, not re-submitting.
- [ ] Check the Enhancements reports the site has (breadcrumbs, image metadata, etc.) for new errors or warnings.
- [ ] Use "Validate fix" after fixing any reported issue.
- [ ] Check Crawl Stats for 404s and redirect chains.
- [ ] After 4–8 weeks, check the page's queries in Performance. Improve it if it sits at positions 11–20, and rewrite the title/description if it is on page 1 with a very low CTR.
