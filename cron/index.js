// Nightly rebuild of niedzielehandlowe.com.pl – Cloudflare Cron Trigger (on time, unlike GitHub's scheduler).
// A separate Worker with no routes and no URL: it serves nothing and never touches how the site is served.
//
// Cron "59 21,22 * * *" (UTC) = 23:59 Polish time in summer (21:59 UTC) and in winter (22:59 UTC).
// The site build looks 15 min ahead (todayInPoland in src/lib/trading.ts), so a build started at 23:59 bakes in the
// new day and is live at about midnight. Each run:
//   1. reads the date the live site shows; if it already shows the target day, it stops (the other season's run,
//      or a build that already happened);
//   2. calls the Workers Builds deploy hook (secret DEPLOY_HOOK);
//   3. waits until the new day is live, then sends the 3 daily pages to IndexNow (Bing).
// The GitHub workflow (.github/workflows/daily-rebuild.yml) is the backup from 00:13 on, if this run failed.
//
// Free plan fit: 1 Cron Trigger (of 5), 2 runs a day, ≤ 15 subrequests a run (limit 50), a few ms CPU (limit 10 ms;
// waiting on fetch or timers is not CPU). On the Free plan limits make a request fail – they never create a bill.

const SITE = 'https://niedzielehandlowe.com.pl';
const DAILY = ['/', '/najblizsza-niedziela-handlowa', '/czy-jutro-jest-niedziela-handlowa'];
const LEAD_MS = 15 * 60 * 1000; // same lead as the site build

/** Date (YYYY-MM-DD) in Poland at the given moment. */
const warsawDate = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw' }).format(new Date(ms));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Build date the live site shows (the <time data-live="today"> baked in at build time). Stops reading at the match. */
async function liveDate() {
  const res = await fetch(`${SITE}/najblizsza-niedziela-handlowa?nocache=${Date.now()}`, { headers: { 'cache-control': 'no-cache' } });
  if (!res.ok || !res.body) return null;
  const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
  let text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      text += value;
      const m = text.match(/data-live="today" datetime="(\d{4}-\d{2}-\d{2})"/);
      if (m) return m[1];
    }
  } finally {
    reader.cancel().catch(() => {});
  }
  return null;
}

async function triggerBuild(env) {
  if (!env.DEPLOY_HOOK) throw new Error('Secret DEPLOY_HOOK is not set (Worker → Settings → Variables and Secrets)');
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(env.DEPLOY_HOOK, { method: 'POST' });
    console.log(`Deploy hook attempt ${attempt}: HTTP ${res.status}`);
    if (res.ok) return;
    await sleep(10_000);
  }
  throw new Error('Deploy hook failed 3 times – the GitHub backup will retry from 00:13');
}

async function indexNow(env, date) {
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: 'niedzielehandlowe.com.pl',
      key: env.INDEXNOW_KEY,
      keyLocation: `${SITE}/${env.INDEXNOW_KEY}.txt`,
      urlList: DAILY.map((p) => SITE + p),
    }),
  });
  console.log(`IndexNow for ${date}: HTTP ${res.status}`);
}

export async function run(env, nowMs) {
  const target = warsawDate(nowMs + LEAD_MS); // the day a build started now bakes in
  // A failed read must not look like "yesterday" (that would start an unneeded build), so read twice.
  const before = (await liveDate()) ?? (await sleep(5_000), await liveDate());
  if (before === target) {
    console.log(`Live site already shows ${target} – nothing to do`);
    return 'skip';
  }
  console.log(`Live site shows ${before}, target ${target} – rebuilding`);
  await triggerBuild(env);
  // A build takes ~1 min: check after 60 s, then every 20 s, for up to ~5 min.
  await sleep(60_000);
  for (let i = 0; i < 12; i++) {
    if ((await liveDate()) === target) {
      await indexNow(env, target);
      return 'built';
    }
    await sleep(20_000);
  }
  console.log(`New build (${target}) not live after ~5 min – IndexNow skipped; the GitHub backup will check again`);
  return 'timeout';
}

export default {
  // Awaited (not waitUntil): the invocation lasts until the run is done (cron limit: 15 min wall time) and a thrown
  // error shows as a failed invocation in the Worker's logs.
  async scheduled(controller, env) {
    await run(env, controller.scheduledTime);
  },
};
