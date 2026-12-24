# niedzielehandlowe.com.pl

A Polish trading-Sunday site built with Astro and a Preact island. It is fully static and deployed on Cloudflare (free plan).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # → dist/
npx wrangler dev   # test dist/ on Cloudflare's runtime (headers, redirects, 404)
npm run deploy     # build + deploy (needs `npx wrangler login` once)
```

- `src/lib/trading.ts`: the rules engine (Easter, holidays, trading Sundays). It is the single source of truth.
- `src/lib/stores.ts`: store data for `/sklepy/*`.
- `src/components/LiveStatus.tsx`: the live "today / tomorrow / next" answer, computed in Polish time.
- `public/_headers`: security and cache headers.
- `docs/PLAN.md`: the plan, broken down by role (analyst, UX, architect, UI, security, SEO, content, PM, speed).
- `docs/DEPLOY.md`: step-by-step setup for Cloudflare, Dynadot and Search Console.
- `public/ga.js` (included from `src/layouts/Base.astro`): Consent Mode v2 defaults, then Google Analytics 4 (`G-TQX4XGHH2C`), only on the production domain.
- AdSense publisher `ca-pub-1493183147218727`: verification meta + ad script in `Base.astro`, `public/ads.txt` at the site root. CSP hosts live in `astro.config.mjs`.
