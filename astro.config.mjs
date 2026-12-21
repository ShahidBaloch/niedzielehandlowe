// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';
import sitemap from '@astrojs/sitemap';
import posts from './src/data/blog.json' with { type: 'json' };
import updated from './src/data/updated.json' with { type: 'json' };

// Every URL gets an honest lastmod: today for pages whose answer changes daily, the article's edit date for blog
// posts, and the hand-maintained content date from src/data/updated.json for everything else
// (Google stops trusting lastmod if every URL changes on every rebuild without a content change).
/** @param {string} path */
const contentDate = (path) => {
  if (/** @type {Record<string, string>} */ (updated.pages)[path]) return /** @type {Record<string, string>} */ (updated.pages)[path];
  if (['/regulamin', '/polityka-prywatnosci', '/zastrzezenia'].includes(path)) return updated.legal;
  if (/^\/niedziele-handlowe-\d{4}$/.test(path)) return updated.templates.year;
  if (/^\/\d{4}\/[a-z]+$/.test(path)) return updated.templates.month;
  if (/^\/sklepy\/[a-z-]+$/.test(path)) return updated.templates.store;
  return undefined;
};
const DAILY = ['/', '/najblizsza-niedziela-handlowa', '/czy-jutro-jest-niedziela-handlowa', '/jakie-sklepy-sa-otwarte-dzisiaj'];
const todayPL = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(Date.now() + 15 * 60 * 1000)); // same 15-min lead as todayInPoland() at build time

export default defineConfig({
  site: 'https://niedzielehandlowe.com.pl',
  trailingSlash: 'never',
  build: { format: 'file', inlineStylesheets: 'always' },
  integrations: [preact(), sitemap({
    // Month pages of past years are noindex (thin, superseded by the year page), so they stay out of the sitemap too.
    filter: (p) => {
      const monthYear = /\/(\d{4})\/[a-z-]+$/.exec(p.replace(/\/$/, ''))?.[1];
      return !p.includes('/404') && !(monthYear && monthYear < todayPL.slice(0, 4));
    },
    serialize(item) {
      const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
      const fixed = contentDate(path);
      if (fixed) item.lastmod = fixed;
      if (DAILY.includes(path)) item.lastmod = todayPL;
      const post = posts.find((p) => path === `/blog/${p.slug}`);
      if (post) item.lastmod = post.modified; // real edit date of the article
      // Year pages carry an infographic: list it as an image sitemap entry (supported by the underlying sitemap library).
      const year = path.match(/^\/niedziele-handlowe-(\d{4})$/)?.[1];
      if (year) /** @type {any} */ (item).img = [{ url: `https://niedzielehandlowe.com.pl/images/niedziele-handlowe-${year}.webp` }];
      return item;
    },
  })],
  security: {
    csp: {
      algorithm: 'SHA-256',
      // Google Analytics 4 hosts are exactly Google's "Google Analytics (without Ads features)" set:
      // https://developers.google.com/tag-platform/security/guides/csp
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://www.googletagmanager.com https://*.google-analytics.com",
        "connect-src 'self' https://www.googletagmanager.com https://*.google-analytics.com https://*.google.com",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        'upgrade-insecure-requests',
      ],
      scriptDirective: { resources: ["'self'", 'https://www.googletagmanager.com'] },
    },
  },
});
