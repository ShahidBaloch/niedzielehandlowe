/**
 * Rules engine for Polish trading Sundays (niedziele handlowe).
 *
 * Legal basis: ustawa z dnia 10 stycznia 2018 r. o ograniczeniu handlu w niedziele
 * i święta oraz w niektóre inne dni (with later amendments; from 2025 Wigilia is a
 * public holiday and there are three trading Sundays before Christmas).
 *
 * Trading Sundays (art. 6 ust. 1):
 *  - last Sunday of January, April, June and August,
 *  - the Sunday before Easter (Niedziela Palmowa),
 *  - the Sundays before Christmas: 3 consecutive from 2025, 2 in 2020–2024.
 * If the last Sunday of a month is a public holiday (e.g. Easter Sunday), trade is
 * allowed on the previous Sunday instead (art. 6 ust. 2).
 *
 * All dates are handled as ISO strings "YYYY-MM-DD" using UTC arithmetic so the result
 * never depends on the machine's time zone.
 */

export type ISODate = string;

export interface TradingSunday {
  date: ISODate;
  reason: string;
}

export interface Holiday {
  date: ISODate;
  name: string;
}

export const MONTHS = [
  { slug: 'styczen', name: 'styczeń', gen: 'stycznia', loc: 'styczniu', cap: 'Styczeń' },
  { slug: 'luty', name: 'luty', gen: 'lutego', loc: 'lutym', cap: 'Luty' },
  { slug: 'marzec', name: 'marzec', gen: 'marca', loc: 'marcu', cap: 'Marzec' },
  { slug: 'kwiecien', name: 'kwiecień', gen: 'kwietnia', loc: 'kwietniu', cap: 'Kwiecień' },
  { slug: 'maj', name: 'maj', gen: 'maja', loc: 'maju', cap: 'Maj' },
  { slug: 'czerwiec', name: 'czerwiec', gen: 'czerwca', loc: 'czerwcu', cap: 'Czerwiec' },
  { slug: 'lipiec', name: 'lipiec', gen: 'lipca', loc: 'lipcu', cap: 'Lipiec' },
  { slug: 'sierpien', name: 'sierpień', gen: 'sierpnia', loc: 'sierpniu', cap: 'Sierpień' },
  { slug: 'wrzesien', name: 'wrzesień', gen: 'września', loc: 'wrześniu', cap: 'Wrzesień' },
  { slug: 'pazdziernik', name: 'październik', gen: 'października', loc: 'październiku', cap: 'Październik' },
  { slug: 'listopad', name: 'listopad', gen: 'listopada', loc: 'listopadzie', cap: 'Listopad' },
  { slug: 'grudzien', name: 'grudzień', gen: 'grudnia', loc: 'grudniu', cap: 'Grudzień' },
] as const;

/** "w styczniu" / "we wrześniu" – Polish preposition + locative month. */
export const inMonthPL = (m: number, cap = false) => {
  const loc = MONTHS[m - 1].loc;
  const prep = /^w[^aeiouyąęó]/.test(loc) ? 'we' : 'w';
  return `${cap ? prep[0].toUpperCase() + prep.slice(1) : prep} ${loc}`;
};

export const WEEKDAYS = ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'];

/**
 * Years that get their own pages. Fixed on purpose; add the next year by hand (the owner decides when).
 */
export const YEARS: readonly number[] = [2025, 2026, 2027];
export const LAST_YEAR = YEARS[YEARS.length - 1];
export const hasYear = (y: number) => YEARS.includes(y);

// ---------- date helpers ----------
const pad = (n: number) => String(n).padStart(2, '0');
export const iso = (y: number, m: number, d: number): ISODate => `${y}-${pad(m)}-${pad(d)}`;
const toUTC = (s: ISODate) => {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const fromUTC = (dt: Date): ISODate => iso(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate());
export const addDays = (s: ISODate, n: number): ISODate => {
  const dt = toUTC(s);
  dt.setUTCDate(dt.getUTCDate() + n);
  return fromUTC(dt);
};
export const weekday = (s: ISODate) => toUTC(s).getUTCDay();
export const daysBetween = (a: ISODate, b: ISODate) => Math.round((toUTC(b).getTime() - toUTC(a).getTime()) / 86400000);
const daysInMonth = (y: number, m: number) => new Date(Date.UTC(y, m, 0)).getUTCDate();

/** "6 grudnia 2026" */
export function formatPL(s: ISODate, withYear = true): string {
  const [y, m, d] = s.split('-').map(Number);
  return `${d} ${MONTHS[m - 1].gen}${withYear ? ` ${y}` : ''}`;
}
/** "niedziela, 6 grudnia 2026" */
export function formatLongPL(s: ISODate): string {
  return `${WEEKDAYS[weekday(s)]}, ${formatPL(s)}`;
}

// Creating an Intl.DateTimeFormat is expensive on slow phones, so build it once and reuse it.
let warsawFmt: Intl.DateTimeFormat | undefined;

/**
 * The server build looks 15 minutes ahead: the nightly rebuild starts at 23:58 Polish time, so the HTML it bakes
 * must already carry the new day (built in the 23:45–23:59 window = tomorrow; any other time = today).
 * In the browser this is 0 – visitors always get the real clock (import.meta.env.SSR is false in the client bundle,
 * and undefined in plain Node scripts such as make-images.mjs).
 */
const BUILD_LEAD_MS = import.meta.env?.SSR ? 15 * 60 * 1000 : 0;

/** Today's date in Poland (Europe/Warsaw), independent of the device time zone. */
export function todayInPoland(now: Date = new Date(Date.now() + BUILD_LEAD_MS)): ISODate {
  // formatToParts does not depend on any locale's date layout.
  warsawFmt ??= new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Warsaw', year: 'numeric', month: '2-digit', day: '2-digit',
  });
  const parts = warsawFmt.formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)!.value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

/** The year whose pages count as "current": today's year, but never past the last year with pages. */
export const siteYear = (today: ISODate = todayInPoland()) => Math.min(Number(today.slice(0, 4)), LAST_YEAR);

// ---------- Easter & holidays ----------
/** Easter Sunday (Gregorian, anonymous algorithm). */
export function easter(y: number): ISODate {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return iso(y, month, day);
}

/** Public holidays in Poland – shops are closed on all of them. */
export function holidays(y: number): Holiday[] {
  const e = easter(y);
  const list: Holiday[] = [
    { date: iso(y, 1, 1), name: 'Nowy Rok' },
    { date: iso(y, 1, 6), name: 'Święto Trzech Króli' },
    { date: e, name: 'Wielkanoc' },
    { date: addDays(e, 1), name: 'Poniedziałek Wielkanocny' },
    { date: iso(y, 5, 1), name: 'Święto Pracy' },
    { date: iso(y, 5, 3), name: 'Święto Konstytucji 3 Maja' },
    { date: addDays(e, 49), name: 'Zielone Świątki' },
    { date: addDays(e, 60), name: 'Boże Ciało' },
    { date: iso(y, 8, 15), name: 'Wniebowzięcie Najświętszej Maryi Panny' },
    { date: iso(y, 11, 1), name: 'Wszystkich Świętych' },
    { date: iso(y, 11, 11), name: 'Narodowe Święto Niepodległości' },
    { date: iso(y, 12, 25), name: 'pierwszy dzień Bożego Narodzenia' },
    { date: iso(y, 12, 26), name: 'drugi dzień Bożego Narodzenia' },
  ];
  if (y >= 2025) list.push({ date: iso(y, 12, 24), name: 'Wigilia Bożego Narodzenia' });
  return list.sort((a, b) => a.date.localeCompare(b.date));
}

export function holidayOn(s: ISODate): Holiday | undefined {
  return holidays(Number(s.slice(0, 4))).find((h) => h.date === s);
}

/** Days with shortened trading (shops open until 14:00). */
export function shortDays(y: number): Holiday[] {
  const list: Holiday[] = [{ date: addDays(easter(y), -1), name: 'Wielka Sobota – sklepy do 14:00' }];
  if (y < 2025) list.push({ date: iso(y, 12, 24), name: 'Wigilia – sklepy do 14:00' });
  return list;
}

// ---------- trading Sundays ----------
function lastSundayOf(y: number, m: number): ISODate {
  let s = iso(y, m, daysInMonth(y, m));
  while (weekday(s) !== 0) s = addDays(s, -1);
  return s;
}

const cache = new Map<number, TradingSunday[]>();

export function tradingSundays(y: number): TradingSunday[] {
  const hit = cache.get(y);
  if (hit) return hit;
  const out: TradingSunday[] = [];
  out.push({ date: lastSundayOf(y, 1), reason: 'ostatnia niedziela stycznia' });
  out.push({ date: addDays(easter(y), -7), reason: 'niedziela przed Wielkanocą (Niedziela Palmowa)' });
  out.push({ date: lastSundayOf(y, 4), reason: 'ostatnia niedziela kwietnia' });
  out.push({ date: lastSundayOf(y, 6), reason: 'ostatnia niedziela czerwca' });
  out.push({ date: lastSundayOf(y, 8), reason: 'ostatnia niedziela sierpnia' });

  // Art. 7 ust. 1 pkt 1 (from 2025): "kolejne trzy niedziele poprzedzające Wigilię Bożego Narodzenia" – the Sundays
  // before 24 Dec. Until 2024: two Sundays before the first day of Christmas (25 Dec).
  let s = addDays(iso(y, 12, y >= 2025 ? 24 : 25), -1);
  while (weekday(s) !== 0) s = addDays(s, -1);
  const count = y >= 2025 ? 3 : 2;
  const dec: TradingSunday[] = [];
  for (let i = 0; i < count; i++) {
    dec.unshift({ date: s, reason: 'niedziela przed Bożym Narodzeniem' });
    s = addDays(s, -7);
  }
  out.push(...dec);

  // Art. 7 ust. 2: if the last Sunday of Jan/Apr/Jun/Aug falls on a holiday, the ban applies (art. 5) –
  // it is NOT moved to another Sunday. Checked against the consolidated text, Dz.U. 2025 poz. 301.
  const allowed = out.filter((t) => !holidayOn(t.date));

  // de-duplicate (Palm Sunday can coincide with the last Sunday of April) and sort
  const uniq = new Map<string, TradingSunday>();
  for (const t of allowed) {
    const prev = uniq.get(t.date);
    uniq.set(t.date, prev ? { date: t.date, reason: `${prev.reason} oraz ${t.reason}` } : t);
  }
  const res = [...uniq.values()].sort((a, b) => a.date.localeCompare(b.date));
  cache.set(y, res);
  return res;
}

export function isTradingSunday(s: ISODate): TradingSunday | undefined {
  return tradingSundays(Number(s.slice(0, 4))).find((t) => t.date === s);
}

/** First trading Sunday on or after the given date. */
export function nextTradingSunday(from: ISODate): TradingSunday {
  const y = Number(from.slice(0, 4));
  for (const yr of [y, y + 1]) {
    const t = tradingSundays(yr).find((x) => x.date >= from);
    if (t) return t;
  }
  throw new Error('unreachable');
}

export interface SundayInfo {
  date: ISODate;
  trading: boolean;
  reason: string;
}

/** Every Sunday of a month with a yes/no answer and the reason. */
export function sundaysOfMonth(y: number, m: number): SundayInfo[] {
  const res: SundayInfo[] = [];
  for (let d = 1; d <= daysInMonth(y, m); d++) {
    const s = iso(y, m, d);
    if (weekday(s) !== 0) continue;
    const t = isTradingSunday(s);
    const h = holidayOn(s);
    res.push({
      date: s,
      trading: !!t,
      reason: t ? t.reason : h ? `${h.name} – święto, zakaz handlu` : 'niedziela niehandlowa – obowiązuje zakaz handlu',
    });
  }
  return res;
}

/** Status of any day: what can a shopper expect? */
export type DayStatus =
  | { kind: 'trading-sunday'; reason: string }
  | { kind: 'non-trading-sunday' }
  | { kind: 'holiday'; name: string }
  | { kind: 'short-day'; name: string }
  | { kind: 'weekday' };

export function dayStatus(s: ISODate): DayStatus {
  const h = holidayOn(s);
  if (h) return { kind: 'holiday', name: h.name };
  if (weekday(s) === 0) {
    const t = isTradingSunday(s);
    return t ? { kind: 'trading-sunday', reason: t.reason } : { kind: 'non-trading-sunday' };
  }
  const sd = shortDays(Number(s.slice(0, 4))).find((x) => x.date === s);
  if (sd) return { kind: 'short-day', name: sd.name };
  return { kind: 'weekday' };
}

export const monthBySlug = (slug: string) => MONTHS.findIndex((m) => m.slug === slug) + 1;
export const monthUrl = (y: number, m: number) => `/${y}/${MONTHS[m - 1].slug}`;
export const yearUrl = (y: number) => `/niedziele-handlowe-${y}`;
/** Keyword plan (2026-12, Ahrefs): the homepage owns "niedziele handlowe {current year}" (Google treats it as one topic with
 *  "niedziela handlowa"), so links whose anchor is that phrase point to "/". Past and future years keep their own page. */
export const yearOwnerUrl = (y: number, cur: number = siteYear()) => (y === cur ? '/' : yearUrl(y));
/** Anchor / breadcrumb text for a link to a year page: the current year's page targets "kiedy są niedziele handlowe …". */
export const yearPageLabel = (y: number, cur: number = siteYear()) => (y === cur ? `Kiedy są niedziele handlowe w ${y} roku` : `Niedziele handlowe ${y}`);
/** Short breadcrumb name for a year page (one line on a 360 px phone). */
export const yearCrumb = (y: number, cur: number = siteYear()) => (y === cur ? `Terminy ${y}` : `Niedziele handlowe ${y}`);

/** ["a","b","c"] → "a, b i c" */
export const joinPL = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} i ${xs.at(-1)}`);
