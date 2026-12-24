# Deploy: Cloudflare (free) + Dynadot domain

The site is fully static (`dist/`) and is served by **Cloudflare Workers static assets** on the free plan.
That gives unlimited static requests, a global CDN, free SSL, and costs nothing.

Deploys run from **GitHub Actions** (`.github/workflows/deploy.yml`):
- on every push to `main`,
- **every day at ~00:05 Polish time**, so titles, meta descriptions and "najbliższa niedziela handlowa" stay current,
- manually, from the Actions tab ("Run workflow").

---

## Step 1: Add the domain to Cloudflare

1. Log in at https://dash.cloudflare.com and turn on **2FA** (Profile → Authentication).
2. **Add a domain** → `niedzielehandlowe.com.pl` → **Free** plan.
3. Cloudflare scans the existing DNS records. You can delete any old A/CNAME records for `@` and `www`, because the Worker adds its own.
4. Cloudflare shows **two nameservers**, for example `xxx.ns.cloudflare.com` and `yyy.ns.cloudflare.com`. Copy them.

## Step 2: Point Dynadot to Cloudflare

1. Dynadot → **My Domains → Manage Domains** → click `niedzielehandlowe.com.pl`.
2. If **DNSSEC** is turned on at Dynadot, **turn it off first**. Otherwise the domain will break during the switch.
3. **Name Servers** → choose *Name Servers* (not "Dynadot DNS") → paste the 2 Cloudflare nameservers → **Save**.
4. Turn on **Registrar Lock** and **2FA** on your Dynadot account.
5. Wait. `.com.pl` changes go through NASK and usually take 1–24 h. Cloudflare emails you when the domain is **Active**.

## Step 3: Create the Cloudflare API token and add GitHub secrets

1. Cloudflare → **My Profile → API Tokens → Create Token** → template **"Edit Cloudflare Workers"** → Account: yours, Zone: `niedzielehandlowe.com.pl` → Create. Copy the token.
2. Cloudflare dashboard → right sidebar → copy your **Account ID**.
3. GitHub → repo `niedzielehandlowe` → **Settings → Secrets and variables → Actions → New repository secret**:
   - `CLOUDFLARE_API_TOKEN` = the token
   - `CLOUDFLARE_ACCOUNT_ID` = the account ID

## Step 4: First deploy

Push the code to `main`. The workflow builds the site and runs `wrangler deploy`.
The site first appears at `https://niedzielehandlowe.<your-subdomain>.workers.dev`.

(To deploy from your own PC instead, run `npx wrangler login` once, then `npm run deploy`.)

## Step 5: Connect the domain

1. Cloudflare → **Workers & Pages → niedzielehandlowe → Settings → Domains & Routes → Add → Custom domain**
   - `niedzielehandlowe.com.pl`
   - `www.niedzielehandlowe.com.pl`
2. **www → apex redirect:** domain → **Rules → Redirect Rules → Create from template → "Redirect from WWW to root"** (301, keep the query string).
3. **SSL/TLS → Edge Certificates:** turn on *Always Use HTTPS*, set *Minimum TLS* to 1.2 and turn on *Automatic HTTPS Rewrites*. Turn on HSTS only once everything works (the `_headers` file already sends it).
4. **DNS → Settings → DNSSEC → Enable**, then copy the DS record into Dynadot (Domain → DNSSEC). Skip this if Dynadot does not offer DNSSEC for `.com.pl`.
5. Optional: **Speed → Optimization**. Brotli and HTTP/3 are already on by default, and the site needs nothing else.

## Step 6: After launch (SEO)

1. **Google Search Console** → Add property → *Domain* → `niedzielehandlowe.com.pl` → add the TXT record in Cloudflare DNS → Verify.
2. Submit the sitemap: `https://niedzielehandlowe.com.pl/sitemap-index.xml`.
3. Do the same in **Bing Webmaster Tools** (it can import from GSC).
4. Use URL Inspection → *Request indexing* for the top pages: `/`, `/niedziele-handlowe-2026`, `/niedziele-handlowe-2027`, `/najblizsza-niedziela-handlowa`, `/2026/grudzien`.

## Optional: Cloudflare Web Analytics (cookieless)

Turn it on in Cloudflare → Analytics & Logs → Web Analytics → *Automatic setup* for the domain.
It injects `static.cloudflareinsights.com/beacon.min.js`, so add that host to the CSP in `astro.config.mjs`.
`script-src` cannot be set there directly, so put it in `scriptDirective.resources: ["'self'", "https://static.cloudflareinsights.com"]`.
Also add `connect-src 'self' https://cloudflareinsights.com` to `directives`.

## Keep the daily rebuild alive

Titles, meta descriptions and "najbliższa niedziela handlowa" in the static HTML are only refreshed by the daily rebuild.
(The live answer on the page updates itself in the browser, but search engines and social previews see the HTML.)

- **GitHub turns off scheduled workflows in a public repository after 60 days without any commit.** If that happens, you get an email.
  Re-enable it in **Actions → Build & deploy to Cloudflare → Enable workflow**, or push any small commit at least once every two months.
- The `npm audit` step only reports problems (`continue-on-error`), so a new upstream advisory will not stop the deploy. Check the warnings in the run log from time to time.

## Yearly maintenance

- **Rules are checked against the consolidated act** (Dz.U. 2025 poz. 301, fetched from the Sejm ELI API
  `https://api.sejm.gov.pl/eli/acts/DU/2025/301/text.pdf`). Art. 7: three Sundays *before Wigilia* (so in 2028, when 24 Dec is a Sunday,
  they are 3, 10 and 17 Dec), and a last Sunday of Jan/Apr/Jun/Aug that falls on a holiday is simply not a trading Sunday (no replacement).

- Every autumn, check gov.pl / isap.sejm.gov.pl for any change to the trading-Sunday law. If the rules change, edit `src/lib/trading.ts`, which is the only place they live.
- Year pages are fixed to 2025–2027 (`YEARS` in `src/lib/trading.ts`). Add 2028 there by hand when you decide to.
- After re-checking dates against the act and published lists, update `DATES_VERIFIED` in `src/lib/seo.ts` (shown on year pages).

## Contact e-mail (Cloudflare Email Routing)

The Contact page, privacy policy, terms and Organization schema show `kontakt@niedzielehandlowe.com.pl`
(`SITE.email` in `src/lib/seo.ts`). It only receives mail after you turn on forwarding:

1. Cloudflare dashboard → the domain → **Email** → **Email Routing** → **Get started**.
2. Let Cloudflare add the MX and SPF (TXT) records it proposes.
3. **Routing rules** → **Create address**: custom address `kontakt`, action *Send to an email*, destination = your own inbox.
4. Confirm the verification e-mail Cloudflare sends to that inbox.
5. Send a test message to kontakt@niedzielehandlowe.com.pl.

To publish a different address instead, change `SITE.email` (one place) and rebuild. The site operator name is `SITE.operator`;
the date on the legal pages is `LEGAL_UPDATED` – change it whenever you edit regulamin, polityka prywatności or zastrzeżenia.

## Google AdSense

Publisher ID: `ca-pub-1493183147218727` (`SITE.adsenseClient` in `src/lib/seo.ts`).

After each deploy, these URLs must work:

- `https://niedzielehandlowe.com.pl/ads.txt` → `200`, `text/plain`, line `google.com, pub-1493183147218727, DIRECT, f08c47fec0942fa0`
- any HTML page → `<meta name="google-adsense-account" content="ca-pub-1493183147218727">` and the `adsbygoogle.js` script

In the AdSense account, before ads serve to visitors in Poland:

1. **Privacy & messaging** → create and publish a **European regulations** message (Google's certified CMP, IAB TCF).
2. In that message's settings, turn on **Consent mode for advertising purposes** and **Consent mode for analytics purposes**.
3. Request a site review if AdSense still shows the site as unverified.

`public/ga.js` sets Consent Mode v2 defaults to denied and waits 500 ms for the CMP. The footer link **Ustawienia cookies** reopens the consent message.

## Live setup (done on 2 December 2026)

- **Worker:** `niedzielehandlowe` in the Cloudflare account (deployed with `npx wrangler deploy`).
- **Custom domains:** `niedzielehandlowe.com.pl` and `www.niedzielehandlowe.com.pl` (`routes` in `wrangler.jsonc`;
  Cloudflare creates the DNS records and certificates). The `workers.dev` URL is disabled on purpose (no duplicate site).
- **Zone:** `niedzielehandlowe.com.pl` on the Free plan. Dynadot parking records (A 185.53.179.149) were removed.
- **Nameservers to set at Dynadot:** `aria.ns.cloudflare.com` and `johnathan.ns.cloudflare.com`.
  Turn DNSSEC off at Dynadot before switching (it can be re-enabled in Cloudflare later).
- **Redirect Rule:** "Redirect from WWW to root" – `http*://www.*` → `https://${2}`, 301, query string kept.
  Matches http and https, so `http://www.…` reaches the apex in a single hop (no http→https→apex chain).
- **Email Routing:** `kontakt@niedzielehandlowe.com.pl` → the Cloudflare account e-mail (verified destination); MX, SPF and DKIM records added by Cloudflare. Catch-all stays disabled.
- **Redirect Rule 2:** "Remove trailing slash (301)" – `https://niedzielehandlowe.com.pl/*/` → `https://niedzielehandlowe.com.pl/${1}`, 301
  (Workers assets would otherwise answer 307). `/sitemap.xml` → `/sitemap-index.xml` is a 301 in `public/_redirects`.
- **Web Analytics (RUM):** disabled completely (Speed → Real user monitoring). Cloudflare had auto-injected a beacon script that our
  CSP blocks and the privacy policy rules out. Re-enable only together with a CSP change and a privacy-policy update.
- **Google Search Console:** Domain property `niedzielehandlowe.com.pl`, verified by a TXT record
  (`google-site-verification=…` on the root) in Cloudflare DNS – **do not delete that record**. Sitemaps submitted:
  `/sitemap-index.xml` and `/sitemap-0.xml` (70 pages discovered). Indexing requested for `/`, `/najblizsza-niedziela-handlowa`
  and `/niedziele-handlowe-2026`.
- **SSL/TLS:** Always Use HTTPS on, minimum TLS 1.2. HSTS is sent by `public/_headers`, so the dashboard HSTS stays off.
- **Daily rebuild (GitHub Actions):** needs repository secrets `CLOUDFLARE_API_TOKEN` (token from the
  "Edit Cloudflare Workers" template) and `CLOUDFLARE_ACCOUNT_ID`. Create the token yourself in Cloudflare → My Profile → API Tokens.

## Day-dependent content without a daily rebuild

Everything that depends on "today" is recomputed in the browser by `src/scripts/live.ts` (loaded on every page from
`src/layouts/Base.astro`), using the current date in Poland (Europe/Warsaw):

- next trading Sunday (text, countdown, following dates), "Dane aktualne na dzień …", today's marker in calendars,
- "upcoming Sundays" tables, status tags in year tables, date chips, closed-days lists,
- store "this Sunday" cards, month and year page notes, current-year links in the menu and footer, © year,
- year blocks (current year shown, next year from October, past year hidden),
- the title and meta description of pages that name the next date (`liveTitle` / `liveDesc` props on `Base`).

The static HTML is still correct on the day it was built and readable without JavaScript, but it never names a
"next" date in titles, descriptions or FAQ JSON-LD (FAQ items marked `live: true` are left out of the JSON-LD).
So the site stays correct without the daily GitHub Action. The Action is still useful (fresh sitemap `lastmod`,
next year's blog copy), but it is no longer required. Rebuild at least once a year and whenever the law changes.

Testing: set `window.__NH_TODAY__ = 'YYYY-MM-DD'` before `live.ts` runs (e.g. with Puppeteer's
`evaluateOnNewDocument`) to see any page as it will look on that day.
