# Reusable prompt: research and write a page (any site)

Copy this, fill in the values, and paste it into a new session.

```
Page: <URL, or "new page">
Main keyword: <keyword>
Language: <e.g. Brazilian Portuguese (pt-BR) / American English>
Regions: <main country top 20, plus other countries top 10>
Keyword tool: <e.g. Ahrefs (own account), Ahrefs Webmaster Tools, Google Keyword Planner; plus Search Console for real queries>
Project settings: <the settings table at the top of docs/seo-checklist.md, filled in for this site>

Follow docs/page-checkpoints.md step by step, and the rules in docs/seo-checklist.md.

1. Research
   - Pull KD, volume per country, global volume, parent topic, matching terms
     and questions from the keyword tool. Never invent a volume.
   - Search Google in each region. Collect the top results, People also ask,
     People also search for and the AI Overview points.
     On any CAPTCHA or 403, stop and tell me.
   - Read every competitor page: headings, word count, FAQs, unique points, page format.
   - Build the topical keyword and entity list, then a gap check against our page.
   - Thin-content check: does this page add its own value, or would it be a
     template copy or a duplicate of another page on our site? If so, stop and tell me.
   - Check that no other page on our site targets this keyword.
   - Save everything in docs/<page>-serp-research.md.

2. Write
   - Optimal content: cover every gap, no padding, within the project's length limits.
   - Native language, human tone, active voice, sentences under 20 words,
     no AI-sounding words, no keyword-stuffed headings,
     punctuation as in the project settings (e.g. no em dashes in English).
   - Every fact checked against an official source; nothing guessed.
   - Main keyword density 0.4–0.95%, secondary keywords under 0.95%.
   - Title about 50–60 characters, meta description 140–160, one H1,
     keyword in the first 100 words and in an H2, 3–10 internal links,
     1–3 external links that cite sources, FAQ schema matching the page,
     `updated` changed only if the content really changed.
   - Proper HTML: balanced tags, heading order, no duplicate IDs.

3. Check
   - Build and run the project's check commands (0 errors),
     the density check and an HTML/SEO audit.
   - Review the diff yourself and fix every finding.
   - Show me the content and the numbers. Do not commit until I say so.
```
