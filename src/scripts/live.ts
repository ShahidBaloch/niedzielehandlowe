// Live updater: everything on the static pages that depends on "today" is recomputed in the browser from the
// current date in Poland (Europe/Warsaw). The HTML is still rendered at build time (correct on that day and readable
// without JavaScript); this script corrects it on every visit, so the site never goes stale without a rebuild.
//
// Templates opt in with data-live="…" attributes (see the renderers below).
// Tests can pin the date with window.__NH_TODAY__ = 'YYYY-MM-DD' before this script runs.
import {
  todayInPoland, nextTradingSunday, formatPL, formatLongPL, daysBetween, siteYear, yearUrl, monthUrl, hasYear,
  isTradingSunday, holidayOn, holidays, shortDays, addDays, weekday, tradingSundays, inMonthPL, iso, type ISODate,
} from '../lib/trading';
import { shopsOn, shopsCardHtml } from '../lib/today';

declare global { interface Window { __NH_TODAY__?: string } }

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const inDays = (n: number) => (n === 0 ? 'dziś' : n === 1 ? 'jutro' : `za ${n} dni`);
const nextSunday = (d: ISODate) => { let s = d; while (weekday(s) !== 0) s = addDays(s, 1); return s; };
const all = <T extends Element = HTMLElement>(sel: string) => Array.from(document.querySelectorAll<T>(sel) as NodeListOf<T>);

/** Short reason for table cells (same wording as the build-time components). */
const shortReason = (d: ISODate) => {
  const t = isTradingSunday(d);
  const h = holidayOn(d);
  return t ? t.reason.replace(/^niedziela /, '') : h ? `święto: ${h.name}` : 'zakaz handlu';
};

export function render(today: ISODate) {
  const realYear = Number(today.slice(0, 4));
  const month = Number(today.slice(5, 7));
  const year = siteYear(today);
  const nxt = nextTradingSunday(today);
  const n = daysBetween(today, nxt.date);
  const nxtY = Number(nxt.date.slice(0, 4));
  const nxtM = Number(nxt.date.slice(5, 7));

  // ---- single values -------------------------------------------------------------------------------------------
  const nextText: Record<string, string> = {
    long: formatLongPL(nxt.date), date: formatPL(nxt.date), md: formatPL(nxt.date, false), reason: nxt.reason, in: inDays(n),
  };
  all('[data-live="next"]').forEach((el) => { el.textContent = nextText[el.dataset.f || 'date'] ?? nextText.date; });
  all('[data-live="today"]').forEach((el) => {
    el.textContent = formatPL(today);
    if (el.tagName === 'TIME') el.setAttribute('datetime', today);
  });
  all('[data-live="year"]').forEach((el) => { el.textContent = String(year); });
  all('[data-live="real-year"]').forEach((el) => { el.textContent = String(realYear); });
  all<HTMLAnchorElement>('a[data-live="year-link"]').forEach((a) => {
    a.href = yearUrl(year);
    if (a.dataset.text) a.textContent = a.dataset.text.replace('{year}', String(year));
  });
  all<HTMLAnchorElement>('a[data-live="month-link"]').forEach((a) => {
    a.hidden = !hasYear(realYear);
    if (hasYear(realYear)) a.href = monthUrl(realYear, month);
  });
  all<HTMLAnchorElement>('a[data-live="next-month-link"]').forEach((a) => {
    (a.closest<HTMLElement>('[data-live-wrap]') ?? a).hidden = !hasYear(nxtY);
    if (hasYear(nxtY)) { a.href = monthUrl(nxtY, nxtM); a.textContent = `wszystkie niedziele ${inMonthPL(nxtM)} ${nxtY}`; }
  });
  all('[data-live="months"]').forEach((ul) => {
    ul.querySelectorAll('a').forEach((a, i) => { (a as HTMLAnchorElement).href = monthUrl(year, i + 1); });
  });

  // ---- lists and tables ----------------------------------------------------------------------------------------
  all<HTMLAnchorElement>('a.chip[data-date]').forEach((a) => {
    const d = a.dataset.date!;
    a.classList.toggle('past', d < today);
    a.classList.toggle('soon', d === nxt.date);
  });
  all('tr[data-date]').forEach((tr) => {
    const d = tr.dataset.date!;
    const past = d < today;
    tr.classList.toggle('past', past);
    const tag = tr.querySelector('.tag');
    if (tag) {
      tag.className = `tag ${past ? 'muted-tag' : d === nxt.date ? 'yes' : 'part'}`;
      tag.textContent = past ? 'minęła' : d === nxt.date ? 'najbliższa' : 'nadchodzi';
    }
  });
  all('tbody[data-live="upcoming"]').forEach((tb) => {
    const count = Number(tb.dataset.count) || 6;
    let s = nextSunday(today);
    const rows: string[] = [];
    for (let i = 0; i < count; i++, s = addDays(s, 7)) {
      const y = Number(s.slice(0, 4));
      const t = isTradingSunday(s);
      const date = hasYear(y) ? `<a href="${monthUrl(y, Number(s.slice(5, 7)))}">${formatPL(s)}</a>` : formatPL(s);
      rows.push(`<tr><th scope="row">${date}</th><td><span class="tag ${t ? 'yes' : 'no'}">${t ? 'TAK' : 'NIE'}</span></td><td>${esc(shortReason(s))}</td></tr>`);
    }
    tb.innerHTML = rows.join('');
  });
  const closedDays = [...holidays(realYear), ...holidays(realYear + 1), ...shortDays(realYear), ...shortDays(realYear + 1)]
    .filter((h) => h.date > today).sort((a, b) => a.date.localeCompare(b.date));
  all('ul[data-live="closed-days"]').forEach((ul) => {
    ul.innerHTML = closedDays.slice(0, Number(ul.dataset.count) || 6)
      .map((h) => `<li><strong>${formatLongPL(h.date)}</strong> – ${esc(h.name)}</li>`).join('');
  });
  all('[data-live="closed-inline"]').forEach((el) => {
    el.textContent = closedDays.filter((h) => !h.name.includes('do 14:00')).slice(0, 5).map((h) => `${formatPL(h.date)} – ${h.name}`).join('; ');
  });
  const following = [...tradingSundays(realYear), ...tradingSundays(realYear + 1)].filter((t) => t.date > nxt.date);
  all('ul[data-live="following"]').forEach((ul) => {
    ul.innerHTML = following.slice(0, Number(ul.dataset.count) || 4)
      .map((t) => `<li><strong>${formatLongPL(t.date)}</strong> – ${esc(t.reason)}</li>`).join('');
  });
  all('[data-live="following-inline"]').forEach((el) => {
    el.textContent = following.slice(0, Number(el.dataset.count) || 4).map((t) => formatPL(t.date)).join(', ');
  });

  // ---- "today" in month calendars --------------------------------------------------------------------------------
  all('.cal td.today').forEach((td) => {
    td.classList.remove('today');
    td.querySelectorAll('.sr-today').forEach((e) => e.remove());
    const a = td.querySelector('a[aria-label]');
    if (a) a.setAttribute('aria-label', a.getAttribute('aria-label')!.replace(/, dziś$/, ''));
  });
  all(`.month[data-ym="${today.slice(0, 7)}"] td`).forEach((td) => {
    if (td.textContent?.trim().match(/^\d+/)?.[0] === String(Number(today.slice(8)))) {
      td.classList.add('today');
      const a = td.querySelector('a[aria-label]');
      if (a) a.setAttribute('aria-label', `${a.getAttribute('aria-label')}, dziś`);
      else (td.querySelector('span') ?? td).insertAdjacentHTML('beforeend', '<span class="sr sr-today">, dziś</span>');
    }
  });

  // ---- year blocks (home, najbliższa, zakaz): show the current year, the next one from October ------------------
  all('[data-year-block]').forEach((el) => {
    const by = Number(el.dataset.yearBlock);
    const fromMonth = Number(el.dataset.showNextFrom || 0);
    el.hidden = !(by === year || (fromMonth > 0 && by === year + 1 && month >= fromMonth && realYear === year));
  });

  // ---- month page notes ----------------------------------------------------------------------------------------
  all('[data-live="month-notes"]').forEach((box) => {
    const ym = box.dataset.ym!;
    const trading = (box.dataset.trading || '').split(',').filter(Boolean);
    const nextAfter = box.dataset.nextAfter || '';
    const [y, m] = ym.split('-').map(Number);
    const monthEnd = m === 12 ? iso(y + 1, 1, 1) : iso(y, m + 1, 1);
    const isPast = monthEnd <= today;
    const isCurrent = today.startsWith(ym);
    const upHere = isCurrent ? trading.find((d) => d >= today) : undefined;
    const link = `<a href="/najblizsza-niedziela-handlowa">${formatLongPL(nxt.date)}</a>`;
    let html = '';
    if (isPast) {
      html = trading.length === 0 && nextAfter === nxt.date
        ? '<p class="next">Ten miesiąc już minął, ale ten termin zakupów jest jeszcze przed nami – <a href="/najblizsza-niedziela-handlowa">zobacz odliczanie</a>.</p>'
        : `<p class="next">Ten miesiąc już minął. Aktualnie najbliższe niedzielne zakupy: ${link}.</p>`;
    }
    if (upHere) html += `<p class="next">Najbliższa w tym miesiącu: ${formatLongPL(upHere)} (${inDays(daysBetween(today, upHere))}).</p>`;
    if (isCurrent && trading.length > 0 && !upHere) html += `<p class="next">Niedziele z otwartymi sklepami w tym miesiącu już minęły. Najbliższa: ${link}.</p>`;
    box.innerHTML = html;
  });

  // ---- year page notes -----------------------------------------------------------------------------------------
  all('[data-live="year-next"]').forEach((el) => { el.hidden = Number(el.dataset.year) !== nxtY; });
  all('[data-live="year-notes"]').forEach((box) => {
    const y = Number(box.dataset.year);
    const link = `<a href="/najblizsza-niedziela-handlowa"><strong>${formatLongPL(nxt.date)}</strong></a>`;
    box.innerHTML = y < realYear
      ? `<p class="note">Ten rok już się zakończył. Aktualne daty: <a href="/"><strong>niedziele handlowe ${year}</strong></a> <span aria-hidden="true">·</span> najbliższa: ${link}.</p>`
      : nxtY > y
        ? `<p class="note">Wszystkie niedziele handlowe ${y} już minęły. Najbliższa: ${link} (${esc(nxt.reason)}).</p>`
        : nxtY < y
          ? `<p class="note">Najbliższa niedziela handlowa wypada jeszcze wcześniej: ${link} (${esc(nxt.reason)}).</p>`
          : '';
  });

  // ---- store page: "this Sunday" card --------------------------------------------------------------------------
  all('[data-live="store-card"]').forEach((card) => {
    const name = card.dataset.name!;
    const pl = card.dataset.pl ?? `sklepy ${name}`;
    const Pl = pl[0].toUpperCase() + pl.slice(1);
    const open = card.dataset.open as 'tak' | 'nie' | 'częściowo';
    const sun = nextSunday(today);
    const t = isTradingSunday(sun);
    const h = holidayOn(sun);
    // On a public-holiday Sunday even owner-run chains are mostly closed, so never claim "mostly open" then.
    const state = t ? 'yes' : open === 'nie' ? 'no' : open === 'tak' && !h ? 'mostly' : 'partly';
    card.className = `answer ${state === 'yes' || state === 'mostly' ? 'yes' : state === 'partly' ? 'info' : 'no'}`;
    const detail = t
      ? `Niedziela ${formatPL(sun)} jest handlowa (${t.reason}) – ${pl} będą otwarte.`
      : `Niedziela ${formatPL(sun)} jest niehandlowa${h ? ` (${h.name})` : ''}. ${open === 'nie' ? `${Pl} będą zamknięte.` : open === 'tak' && !h ? `Większość sklepów ${name} mimo to działa – patrz niżej.` : `Część placówek ${name} może działać – sprawdź konkretny sklep.`}`;
    // Żabka/IKEA pages use the "Czy … jest otwarta w niedzielę" question (same as the server-rendered card).
    const q = card.dataset.question
      ? `${esc(card.dataset.question)} ${formatPL(sun, false)}?`
      : `Czy ${esc(pl)} będą otwarte w najbliższą niedzielę (${formatPL(sun, false)})?`;
    card.innerHTML = `<p class="q">${q}</p>`
      + `<div class="verdict"><span aria-hidden="true">${state === 'no' ? '✕' : '✓'}</span>${state === 'yes' ? 'TAK' : state === 'mostly' ? 'TAK (większość)' : state === 'partly' ? 'CZĘŚCIOWO' : 'NIE'}</div>`
      + `<p class="detail">${esc(detail)}</p>`
      + (t ? '' : `<p class="next">Najbliższe niedzielne zakupy: <a href="/najblizsza-niedziela-handlowa">${formatLongPL(nxt.date)}</a></p>`);
  });

  // ---- /sklepy-otwarte-w-niedziele: "are shops open this Sunday" card (same wording as the build-time card) -------
  all('[data-live="hub-card"]').forEach((card) => {
    const sun = nextSunday(today);
    const t = isTradingSunday(sun);
    const h = holidayOn(sun);
    const when = sun === today ? 'dziś' : `w niedzielę ${formatPL(sun, false)}`;
    card.className = `answer ${t ? 'yes' : 'no'}`;
    const detail = t
      ? `Niedziela ${formatPL(sun)} jest handlowa (${t.reason}). Otwarte są wszystkie sieci, m.in. Biedronka, Lidl, Kaufland, Rossmann i Pepco. Zwykle pracują krócej niż w tygodniu.`
      : `Niedziela ${formatPL(sun)} jest niehandlowa${h ? ` (${h.name})` : ''}. Duże sieci są zamknięte. ${h ? 'W święto wiele mniejszych sklepów też nie pracuje. Najpewniej zakupy zrobisz na stacji paliw, a leki kupisz w aptece dyżurnej.' : 'Otwarte są głównie Żabki, sklepy prowadzone przez właściciela, stacje paliw i apteki.'}`;
    card.innerHTML = `<p class="q">Czy ${esc(when)} sklepy są otwarte?</p>`
      + `<div class="verdict"><span aria-hidden="true">${t ? '✓' : '✕'}</span>${t ? 'TAK' : 'NIE'}</div>`
      + `<p class="detail">${esc(detail)}</p>`
      + (t ? '' : `<p class="next">Najbliższe niedzielne zakupy: <a href="/najblizsza-niedziela-handlowa">${formatLongPL(nxt.date)}</a></p>`);
  });

  // ---- /jakie-sklepy-sa-otwarte-dzisiaj: today's card (same builder as the build) ------------------------------------
  all('[data-live="today-shops"]').forEach((card) => {
    card.className = `answer ${shopsOn(today).cls}`;
    card.innerHTML = shopsCardHtml(today);
  });

  // ---- title / meta description templates (pages whose snippet names the next date) -----------------------------
  const fill = (tpl: string) => tpl.replace(/\{next-long\}/g, nextText.long).replace(/\{next\}/g, nextText.date)
    .replace(/\{year\}/g, String(year)).replace(/\{next-year\}/g, String(year + 1));
  const root = document.documentElement;
  if (root.dataset.liveTitle) document.title = fill(root.dataset.liveTitle);
  if (root.dataset.liveDesc) document.querySelector('meta[name="description"]')?.setAttribute('content', fill(root.dataset.liveDesc));
}

const currentDay = () => window.__NH_TODAY__ || todayInPoland();
let shown = currentDay();
render(shown);
// Pages left open past midnight (Polish time) update themselves.
setInterval(() => {
  const d = currentDay();
  if (d !== shown) { shown = d; render(d); }
}, 60_000);
