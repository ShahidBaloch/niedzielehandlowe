// SEO content audit for the built site (dist/).
// Usage: npm run build && node scripts/seo-audit.mjs
//
// Keyword density = (exact-phrase occurrences of the page's primary keyword) / (total words in <body>) × 100.
// Visible body text only (scripts, JSON-LD and tags stripped). Target: 0.40 % – 0.95 %.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../dist/', import.meta.url));
const POSTS = JSON.parse(readFileSync(new URL('../src/data/blog.json', import.meta.url), 'utf8'));
const MIN = 0.4, MAX = 0.95;

const MONTHS = { styczen: 'styczeń', luty: 'luty', marzec: 'marzec', kwiecien: 'kwiecień', maj: 'maj', czerwiec: 'czerwiec',
  lipiec: 'lipiec', sierpien: 'sierpień', wrzesien: 'wrzesień', pazdziernik: 'październik', listopad: 'listopad', grudzien: 'grudzień' };
const STORE_NAMES = { zabka: 'żabka', ikea: 'ikea' };
// Current year = the year in the homepage title (the homepage owns "niedziele handlowe {current year}", 2026-12 Ahrefs plan);
// that year's page targets the question form "kiedy są niedziele handlowe".
const CUR = readFileSync(join(DIST, 'index.html'), 'utf8').match(/<title>[^<]*?(\d{4})/)?.[1];

/** Primary keyword per URL (from the Ahrefs keyword map; natural-language form). */
function primaryKeyword(url) {
  const fixed = {
    '/': 'niedziela handlowa',
    '/najblizsza-niedziela-handlowa': 'kiedy jest niedziela handlowa',
    '/sklepy/zabka': 'czy żabka jest otwarta w niedzielę',
    '/sklepy/ikea': 'czy ikea jest otwarta w niedzielę',
    '/sklepy/lotto': 'czy kolektury lotto są czynne w niedzielę',
    '/czy-jutro-jest-niedziela-handlowa': 'czy jutro jest niedziela handlowa',
    '/sklepy-otwarte-w-niedziele': 'sklepy otwarte w niedzielę',
    '/zakaz-handlu-w-niedziele': 'zakaz handlu w niedziele',
    '/kalendarz': 'kalendarz niedziel handlowych',
    '/jakie-sklepy-sa-otwarte-dzisiaj': 'jakie sklepy są otwarte dzisiaj',
  };
  if (fixed[url]) return fixed[url];
  const post = POSTS.find((p) => url === `/blog/${p.slug}`);
  if (post) return post.keyword;
  let m;
  if ((m = url.match(/^\/niedziele-handlowe-(\d{4})$/))) return m[1] === CUR ? 'kiedy są niedziele handlowe' : `niedziele handlowe ${m[1]}`;
  if ((m = url.match(/^\/(\d{4})\/(\w+)$/))) return `niedziela handlowa ${MONTHS[m[2]]} ${m[1]}`;
  if ((m = url.match(/^\/sklepy\/(\w+)$/))) return `${STORE_NAMES[m[1]] ?? m[1]} niedziela handlowa`;
  return null; // 404, o-serwisie
}

const walk = (d) => readdirSync(d).flatMap((f) => {
  const p = join(d, f);
  return statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') ? [p] : [];
});

const decode = (s) => s.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
const textOf = (html) => decode(html.replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' '))
  .toLowerCase().replace(/[„”"“()\[\]:;!?…·›→←–—,]/g, ' ').replace(/\.(\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
const count = (text, kw) => {
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\p{L}\\p{N}])`, 'gu');
  return (text.match(re) || []).length;
};

const rows = [];
const titles = new Map(), descs = new Map();
for (const file of walk(DIST)) {
  const rel = '/' + relative(DIST, file).replace(/\\/g, '/').replace(/\.html$/, '');
  const url = rel === '/index' ? '/' : rel;
  if (url === '/404') continue;
  const html = readFileSync(file, 'utf8');
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '');
  const desc = decode(html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '');
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const body = textOf(html.match(/<body[^>]*>([\s\S]*)<\/body>/)?.[1] ?? '');
  const words = body.split(' ').filter(Boolean).length;
  const mainWords = textOf(html.match(/<main[^>]*>([\s\S]*)<\/main>/)?.[1] ?? '').split(' ').filter(Boolean).length;
  const kw = primaryKeyword(url);
  const n = kw ? count(body, kw) : 0;
  const density = kw ? (n / words) * 100 : null;
  const issues = [];
  if (kw && (density < MIN || density > MAX)) issues.push(`density ${density.toFixed(2)}%`);
  if (kw && !title.toLowerCase().includes(kw)) issues.push('kw not in title');
  const h1 = textOf(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? '').toLowerCase();
  // H1 may use the other grammatical number on purpose: year pages (singular), months with 2+ trading Sundays (plural).
  const yr = url.match(/^\/niedziele-handlowe-(\d{4})$/)?.[1], mo = url.match(/^\/(\d{4})\/\w+$/)?.[1];
  const h1ok = kw && (h1.includes(kw) || (yr && h1.includes(`niedziela handlowa ${yr}`)) || (mo && new RegExp(`niedziele handlowe w\\S* \\S+ ${mo}`).test(h1)));
  if (kw && !h1ok) issues.push('kw not in H1');
  const generic = (count(body, 'niedziela handlowa') / words) * 100;
  if (generic > 2.5) issues.push(`stuffing: 'niedziela handlowa' ${generic.toFixed(2)}%`);
  if (title.length > 65) issues.push(`title ${title.length}ch`);
  if (desc.length < 110 || desc.length > 165) issues.push(`desc ${desc.length}ch`);
  if (h1s !== 1) issues.push(`${h1s} H1`);
  if (mainWords < 450) issues.push(`thin: ${mainWords} words in <main>`);
  titles.set(title, [...(titles.get(title) ?? []), url]);
  descs.set(desc, [...(descs.get(desc) ?? []), url]);
  rows.push({ url, kw, n, words, mainWords, density, issues });
}

rows.sort((a, b) => a.url.localeCompare(b.url));
const pad = (s, n) => String(s).padEnd(n);
console.log(pad('URL', 36), pad('Primary keyword', 40), pad('n', 4), pad('words', 6), pad('main', 6), 'density  issues');
for (const r of rows) {
  console.log(pad(r.url, 36), pad(r.kw ?? '—', 40), pad(r.n, 4), pad(r.words, 6), pad(r.mainWords, 6),
    pad(r.density == null ? '—' : r.density.toFixed(2) + '%', 8), r.issues.join('; ') || 'OK');
}
for (const [t, u] of titles) if (u.length > 1) console.log('DUPLICATE TITLE:', t, u.join(', '));
for (const [d, u] of descs) if (u.length > 1) console.log('DUPLICATE DESC:', d.slice(0, 60), u.join(', '));
const bad = rows.filter((r) => r.issues.length);
console.log(`\n${rows.length} pages, ${rows.length - bad.length} OK, ${bad.length} with issues. Density target ${MIN}–${MAX}%.`);
process.exitCode = bad.length ? 1 : 0;
