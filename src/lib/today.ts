// "Which shops are open today": one answer per day type, shared by the build (jakie-sklepy-sa-otwarte-dzisiaj.astro)
// and the browser (live.ts), so both always say the same thing. Plain text only; callers escape it.
import { dayStatus, formatPL, type ISODate } from './trading';

export type ShopState = 'open' | 'closed' | 'partly' | 'short';
export interface ShopRow { name: string; state: ShopState; note: string }
export interface ShopsToday {
  cls: 'yes' | 'no' | 'info';
  verdict: string;
  /** What kind of day it is, e.g. "niedziela niehandlowa". */
  kind: string;
  detail: string;
  rows: ShopRow[];
}

export const STATE_LABEL: Record<ShopState, string> = { open: 'otwarte', closed: 'zamknięte', partly: 'część otwarta', short: 'krócej' };
export const STATE_TAG: Record<ShopState, string> = { open: 'yes', closed: 'no', partly: 'part', short: 'part' };

export function shopsOn(d: ISODate): ShopsToday {
  const st = dayStatus(d);
  const date = formatPL(d);
  if (st.kind === 'weekday' || st.kind === 'trading-sunday') {
    const sunday = st.kind === 'trading-sunday';
    const note = sunday ? 'zwykle krócej niż w tygodniu' : 'zwykłe godziny sieci';
    return {
      cls: 'yes', verdict: 'TAK',
      kind: sunday ? `niedziela handlowa (${st.reason})` : 'zwykły dzień roboczy',
      detail: sunday
        ? `${date} to niedziela handlowa. Otwarte są wszystkie sklepy, także duże sieci i galerie. Zwykle pracują krócej niż w tygodniu.`
        : `${date} to zwykły dzień. Otwarte są wszystkie sklepy w swoich zwykłych godzinach.`,
      rows: [
        { name: 'Biedronka, Lidl, Kaufland i inne sieci spożywcze', state: 'open', note },
        { name: 'Drogerie, sklepy z odzieżą, markety budowlane', state: 'open', note },
        { name: 'Galerie handlowe', state: 'open', note },
        { name: 'Żabka i sklepy osiedlowe', state: 'open', note: 'zależnie od sklepu' },
        { name: 'Stacje paliw', state: 'open', note: 'często całą dobę' },
        { name: 'Apteki', state: 'open', note: 'w nocy apteki dyżurne' },
      ],
    };
  }
  if (st.kind === 'short-day') {
    return {
      cls: 'info', verdict: 'TAK, do 14:00',
      kind: st.name.replace(/ – .*/, ''),
      detail: `${date} to ${st.name.replace(/ – .*/, '')}. Sklepy są otwarte, ale duże sieci muszą zamknąć się najpóźniej o 14:00.`,
      rows: [
        { name: 'Biedronka, Lidl, Kaufland i inne sieci spożywcze', state: 'short', note: 'najpóźniej do 14:00' },
        { name: 'Drogerie, sklepy z odzieżą, markety budowlane', state: 'short', note: 'najpóźniej do 14:00' },
        { name: 'Galerie handlowe', state: 'short', note: 'sklepy najpóźniej do 14:00' },
        { name: 'Żabka i sklepy osiedlowe', state: 'open', note: 'po 14:00 tylko sklepy prowadzone przez właściciela' },
        { name: 'Stacje paliw', state: 'open', note: 'bez ograniczeń' },
        { name: 'Apteki', state: 'open', note: 'bez ograniczeń' },
      ],
    };
  }
  const holiday = st.kind === 'holiday';
  return {
    cls: 'no', verdict: 'NIE',
    kind: holiday ? `święto: ${st.name}` : 'niedziela niehandlowa',
    detail: holiday
      ? `${date} to święto (${st.name}) i obowiązuje zakaz handlu. Duże sklepy są zamknięte. Wiele małych sklepów też nie pracuje. Najpewniej zakupy zrobisz na stacji paliw, a leki kupisz w aptece dyżurnej.`
      : `${date} to niedziela niehandlowa. Duże sieci są zamknięte. Otwarte są głównie Żabki, sklepy prowadzone przez właściciela, stacje paliw i apteki.`,
    rows: [
      { name: 'Biedronka, Lidl, Kaufland i inne sieci spożywcze', state: 'closed', note: 'zakaz handlu' },
      { name: 'Drogerie, sklepy z odzieżą, markety budowlane', state: 'closed', note: 'zakaz handlu' },
      { name: 'Galerie handlowe', state: 'closed', note: 'sklepy zamknięte, restauracje i kina mogą działać' },
      { name: 'Żabka i sklepy osiedlowe', state: 'partly', note: holiday ? 'tylko część, sprawdź swój sklep' : 'większość Żabek otwarta, gdy sprzedaje właściciel' },
      { name: 'Stacje paliw', state: 'open', note: 'wyjątek w ustawie' },
      { name: 'Apteki', state: 'open', note: holiday ? 'głównie apteki dyżurne' : 'część aptek, zawsze apteki dyżurne' },
    ],
  };
}

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

/** Inner HTML of the "today" card: the same markup at build time (set:html) and in the browser (live.ts). */
export function shopsCardHtml(d: ISODate): string {
  const t = shopsOn(d);
  return `<p class="q">Jakie sklepy są otwarte dziś, ${esc(formatPL(d))}?</p>`
    + `<div class="verdict"><span aria-hidden="true">${t.cls === 'no' ? '✕' : '✓'}</span>${esc(t.verdict)}</div>`
    + `<p class="detail">${esc(t.detail)}</p>`
    + '<div class="tbl-scroll"><table class="tbl"><caption class="sr">Rodzaje sklepów i ich status dzisiaj</caption>'
    + '<thead><tr><th scope="col">Sklepy</th><th scope="col">Dziś</th><th scope="col">Uwagi</th></tr></thead><tbody>'
    + t.rows.map((r) => `<tr><th scope="row">${esc(r.name)}</th><td><span class="tag ${STATE_TAG[r.state]}">${STATE_LABEL[r.state]}</span></td><td>${esc(r.note)}</td></tr>`).join('')
    + '</tbody></table></div>';
}
