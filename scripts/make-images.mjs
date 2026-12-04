// Generates share/infographic images from the rules engine (same dates as the site):
//   public/images/niedziele-handlowe-{year}.webp (1200×630, shown on year pages – WebP for size)
//   public/images/niedziele-handlowe-{year}.png  (same image as og:image – social apps don't all read WebP)
//   public/logo-512.png                          (Organization logo for structured data)
//   public/images/blog/{slug}.png                (1200×630 share image per blog post – og:image and BlogPosting image)
// Usage: node scripts/make-images.mjs          (everything; needs Google Chrome installed)
//        node scripts/make-images.mjs --blog   (only the blog images, e.g. after adding a post)
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';
import { mkdirSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { YEARS, tradingSundays, formatPL, WEEKDAYS, weekday } from '../src/lib/trading.ts';
import POSTS from '../src/data/blog.json' with { type: 'json' };

const ONLY_BLOG = process.argv.includes('--blog');

const ROOT = fileURLToPath(new URL('..', import.meta.url));
// Only 480px is worth it: at 720/960px the downscaled text compresses worse than the 1200px lossless file (~20 KB).
const SRCSET_WIDTHS = [480]; // keep in sync with the <img srcset> on year pages
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/google-chrome', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome']
  .find((p) => existsSync(p));
if (!CHROME) throw new Error('Google Chrome not found');
const tmp = mkdtempSync(join(tmpdir(), 'nh-img-'));

const LOGO = '<svg viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#15803d"/><path d="M8 16.5l5 5 11-11" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

function shot(html, out, w, h) {
  const file = join(tmp, 'p.html');
  writeFileSync(file, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--window-size=${w},${h}`, `--screenshot=${out}`, pathToFileURL(file).href], { stdio: 'ignore' });
  console.log('wrote', out);
}

mkdirSync(join(ROOT, 'public', 'images'), { recursive: true });

for (const y of ONLY_BLOG ? [] : YEARS) {
  const rows = tradingSundays(y).map((t) => `<li><b>${formatPL(t.date)}</b><span>${t.reason}</span></li>`).join('');
  shot(`<!doctype html><html lang="pl"><head><meta charset="utf-8"><style>
    html,body{margin:0;width:1200px;height:630px}
    body{font-family:"Segoe UI",system-ui,Arial,sans-serif;background:#0f172a;color:#fff;padding:46px 70px;box-sizing:border-box}
    .top{display:flex;align-items:center;gap:14px;font-size:26px;font-weight:600;color:#cbd5e1}.top svg{width:40px;height:40px}.top b{color:#4ade80}
    h1{font-size:60px;margin:18px 0 22px;letter-spacing:-1px}
    ol{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:1fr 1fr;gap:12px 28px}
    li{background:#111c33;border:1px solid #1e2b47;border-left:6px solid #22c55e;border-radius:12px;padding:12px 16px}
    li b{display:block;font-size:28px}li span{font-size:19px;color:#94a3b8}
  </style></head><body>
    <div class="top">${LOGO}<span>Niedziele<b>Handlowe</b>.com.pl</span></div>
    <h1>Niedziele handlowe ${y}</h1>
    <ol>${rows}</ol>
  </body></html>`, join(ROOT, 'public', 'images', `niedziele-handlowe-${y}.png`), 1200, 630);
  const webp = join(ROOT, 'public', 'images', `niedziele-handlowe-${y}.webp`);
  // Lossless is the smallest option for flat text graphics (~20 KB vs ~60 KB PNG) and keeps the text sharp.
  const png = join(ROOT, 'public', 'images', `niedziele-handlowe-${y}.png`);
  await sharp(png).webp({ lossless: true, effort: 6 }).toFile(webp);
  console.log('wrote', webp);
  // Smaller copy for srcset on small screens (lossy q75 ≈ 10 KB).
  for (const w of SRCSET_WIDTHS) {
    const out = join(ROOT, 'public', 'images', `niedziele-handlowe-${y}-${w}.webp`);
    await sharp(png).resize({ width: w }).webp({ quality: 75, effort: 6 }).toFile(out);
    console.log('wrote', out);
  }
}

if (!ONLY_BLOG) shot(`<!doctype html><html><head><style>html,body{margin:0;width:512px;height:512px;background:transparent}svg{width:512px;height:512px;display:block}</style></head><body>${LOGO}</body></html>`,
  join(ROOT, 'public', 'logo-512.png'), 512, 512);

// One share image per blog post: its H1 and excerpt on the site's dark card (unique image for Discover / social / BlogPosting).
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');
mkdirSync(join(ROOT, 'public', 'images', 'blog'), { recursive: true });
for (const p of POSTS) {
  shot(`<!doctype html><html lang="pl"><head><meta charset="utf-8"><style>
    html,body{margin:0;width:1200px;height:630px}
    body{font-family:"Segoe UI",system-ui,Arial,sans-serif;background:#0f172a;color:#fff;padding:56px 70px;box-sizing:border-box;display:flex;flex-direction:column}
    .top{display:flex;align-items:center;gap:14px;font-size:26px;font-weight:600;color:#cbd5e1}.top svg{width:40px;height:40px}.top b{color:#4ade80}
    .tag{margin-top:auto;font-size:22px;font-weight:600;color:#4ade80;text-transform:uppercase;letter-spacing:2px}
    h1{font-size:58px;line-height:1.12;margin:14px 0 22px;letter-spacing:-1px}
    p{font-size:26px;line-height:1.4;color:#94a3b8;margin:0 0 auto;border-left:6px solid #22c55e;padding-left:20px}
  </style></head><body>
    <div class="top">${LOGO}<span>Niedziele<b>Handlowe</b>.com.pl</span></div>
    <div class="tag">Poradnik</div>
    <h1>${esc(p.h1)}</h1>
    <p>${esc(p.excerpt)}</p>
  </body></html>`, join(ROOT, 'public', 'images', 'blog', `${p.slug}.png`), 1200, 630);
}
