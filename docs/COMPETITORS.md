# Competitor analysis – 2 December 2026

Google.pl answered automated searches with a CAPTCHA, so the SERPs were taken from Bing (pl-PL), which returns
almost the same Polish sites. Re-check in Google Search Console once the site has impressions.

## Who ranks

| Query | Top results |
|---|---|
| niedziela handlowa | tvp.pl, kalbi.pl, dobrykalkulator.pl, czynnewniedziele.pl, gofin.pl, infor.pl, kalendarzswiat.pl + news (dziennik, gazetaprawna, fakt) |
| niedziele handlowe 2027 | kalbi.pl, kalendarzswiat.pl, tvn24.pl, czynnewniedziele.pl, kalendaro.pl, niedzielahandlowa.com, niedzielahandlowa.eu |
| najbliższa niedziela handlowa | kalbi.pl, tvp.pl, dobrykalkulator.pl, czynnewniedziele.pl, niedzielahandlowa.com, forsal.pl, iledni.pl |
| czy sklepy są otwarte w wigilię | promptowy.com, ua-warsaw.pl, czynnewniedziele.pl, znajdzpromocje.pl, czysklepyczynne.pl, czynny.pl |
| dni wolne od handlu 2027 | kalendarzswiat.pl, kalbi.pl, natemat.pl, kalendarzdniwolnych.pl, praca.pl |

Our 2026 and 2027 dates match every competitor (2026: 25.01, 29.03, 26.04, 28.06, 30.08, 6/13/20.12;
2027: 31.01, 21.03, 25.04, 27.06, 29.08, 5/12/19.12).

## The specialist sites

| Site | Words | What they do well | Weak spots |
|---|---|---|---|
| kalbi.pl | ~1350 | "8 dat" in title, 14 tables, **.ics "Pobierz do kalendarza"**, visible "Zaktualizowano", 11 FAQs | Event schema for non-events, off-topic "zmiana czasu" section |
| niedzielahandlowa.com | ~1800 | Live TAK/NIE answer, author + "Ostatnia weryfikacja prawna", official sources, data on the ban's effects | H1 is just "TAK" (no keyword), very long homepage |
| czynnewniedziele.pl | ~770 | Big blog (one post per store type: drogerie, kioski, kina, delikatesy, Spar…), city pages, 2028 page | Thin pages, no images |
| dobrykalkulator.pl | ~230 | Date-checker widget with an embed code for other sites | Almost no text |
| kalendarzswiat.pl | ~150 | Strong old domain | Just a list |

## What we did after the analysis

- **"Add to calendar" (.ics)** for each year (`/niedziele-handlowe-{year}.ics`, a reminder the evening before), linked under the year table.
- **"8 dat" in year titles** – every top competitor shows the count; it answers "ile jest niedziel handlowych" in the SERP.
- **Visible "Daty sprawdzone {date}"** on year pages (`DATES_VERIFIED` in `src/lib/seo.ts`, changed by hand only after a real re-check).
- **WebP infographics** (lossless, ~19 KB instead of ~60 KB PNG); PNG kept only as og:image for social apps.
- **Robots meta** `index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1` (from the Rank Math export) and
  **image sitemap entries** for the year infographics.

Where we are already ahead: one URL per month and per store (they have one long page), a live answer for today and tomorrow,
a date checker, a working 2025–2027 archive, honest structured data (no fake Events), and a fast static site.

## Gaps to fill next (blog ideas without cannibalization)

1. Czy kina, restauracje i siłownie są otwarte w niedzielę niehandlową? (services vs. trade)
2. Czy drogerie są otwarte w niedzielę? (Rossmann/Hebe – link to `/sklepy/rossmann`)
3. Czy kioski i poczta są otwarte w niedzielę? (press, tickets, post-office exception)
4. Sklepy w Boże Ciało, 1 i 3 maja, 15 sierpnia, 1 i 11 listopada (one "święta" post or a series)
5. Praca w niedzielę w handlu – prawa pracownika (separate intent from the ban itself)

Not copied on purpose: city pages (thin, the same answer for every city), the 2028 page (dates not confirmed –
the 24.12.2028 Sunday case), opening hours of specific shops (change often, we would publish wrong data).
