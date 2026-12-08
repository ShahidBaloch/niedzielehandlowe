import { useEffect, useState } from 'preact/hooks';
import {
  addDays, dayStatus, daysBetween, formatLongPL, formatPL, isTradingSunday, nextTradingSunday,
  todayInPoland, weekday, WEEKDAYS, type ISODate,
} from '../lib/trading';

type Mode = 'today' | 'tomorrow' | 'next';
interface Props { mode: Mode; buildDate: ISODate }

const inDays = (n: number) => (n === 0 ? 'to dziś' : n === 1 ? 'jutro' : `za ${n} dni`);

function upcomingSunday(d: ISODate): ISODate {
  let s = d;
  while (weekday(s) !== 0) s = addDays(s, 1);
  return s;
}

function Card(p: { tone: 'yes' | 'no' | 'info'; q: string; verdict: string; detail: string; next?: string; nextHref?: string; day?: [string, string] }) {
  return (
    <div class={`answer ${p.tone}`} aria-live="polite">
      {p.day && <p class="daynote"><strong>{p.day[0]}</strong> {p.day[1]}</p>}
      <p class={p.day ? 'q q-next' : 'q'}>{p.q}</p>
      <div class="verdict">
        <span aria-hidden="true">{p.tone === 'yes' ? '✓' : p.tone === 'no' ? '✕' : 'ℹ'}</span>
        {p.verdict}
      </div>
      <p class="detail">{p.detail}</p>
      {p.next && (
        <p class="next">
          {p.nextHref ? <a href={p.nextHref}>{p.next}</a> : p.next}
        </p>
      )}
    </div>
  );
}

export default function LiveStatus({ mode, buildDate }: Props) {
  const [today, setToday] = useState<ISODate>(buildDate);
  useEffect(() => {
    const tick = () => setToday(todayInPoland());
    tick();
    const id = setInterval(tick, 60_000); // roll over at midnight without reload
    return () => clearInterval(id);
  }, []);

  const nxt = nextTradingSunday(today);
  const nxtLine = `Najbliższe niedzielne zakupy: ${formatLongPL(nxt.date)} (${inDays(daysBetween(today, nxt.date))})`;

  if (mode === 'next') {
    const n = daysBetween(today, nxt.date);
    return (
      <Card
        tone="yes"
        q="Najbliższa niedziela z otwartymi sklepami:"
        verdict={formatPL(nxt.date)}
        detail={`${n === 0 ? 'To dziś' : n === 1 ? 'Już jutro' : `Za ${n} dni`} – ${nxt.reason}. Sklepy będą otwarte.`}
      />
    );
  }

  const target = mode === 'today' ? today : addDays(today, 1);
  const label = mode === 'today' ? 'dziś' : 'jutro';
  const st = dayStatus(target);

  if (st.kind === 'trading-sunday') {
    return <Card tone="yes" q={`Czy ${label} jest niedziela handlowa?`} verdict="TAK"
      detail={`${label === 'dziś' ? 'Dziś' : 'Jutro'} (${formatLongPL(target)}) jest niedziela handlowa – ${st.reason}. Sklepy są otwarte.`}
      next={target === nxt.date ? undefined : nxtLine} />;
  }
  if (st.kind === 'non-trading-sunday') {
    return <Card tone="no" q={`Czy ${label} jest niedziela handlowa?`} verdict="NIE"
      detail={`${formatLongPL(target)} to niedziela niehandlowa. Większość sklepów jest zamknięta – otwarte są m.in. sklepy prowadzone osobiście przez właściciela (np. wiele Żabek), stacje paliw i apteki.`}
      next={nxtLine} nextHref="/najblizsza-niedziela-handlowa" />;
  }
  if (st.kind === 'holiday') {
    return <Card tone="no" q={`Czy ${label} sklepy są otwarte?`} verdict="NIE"
      detail={`${formatLongPL(target)}: ${st.name} – dzień ustawowo wolny od pracy, obowiązuje zakaz handlu.`}
      next={nxtLine} nextHref="/najblizsza-niedziela-handlowa" />;
  }

  // Not a Sunday: the person wants to know if shops are open today or tomorrow (Friday and weekdays).
  // The coming Sunday stays on the card, because that is the other half of the same question.
  const sun = upcomingSunday(target);
  const t = isTradingSunday(sun);
  const Day = label === 'dziś' ? 'Dziś' : 'Jutro';
  const sunLine = `Najbliższa niedziela handlowa: ${formatPL(sun, false)} – ${t ? `tak, ${t.reason}, sklepy będą otwarte` : 'nie, większość sklepów będzie zamknięta'} (${inDays(daysBetween(today, sun))}).`;
  if (st.kind === 'short-day') {
    return (
      <Card tone="info" q={`Czy ${label} sklepy są otwarte?`} verdict="DO 14:00"
        detail={`${Day} (${formatLongPL(target)}) to ${st.name}. Po 14:00 handel jest zakazany.`}
        next={sunLine} nextHref="/najblizsza-niedziela-handlowa" />
    );
  }
  return (
    <Card tone="yes" q={`Czy ${label} sklepy są otwarte?`} verdict="TAK"
      detail={`${Day}, ${formatPL(target)}, to ${WEEKDAYS[weekday(target)]}. Nie jest to niedziela handlowa, więc sklepy działają normalnie.`}
      next={sunLine} nextHref="/najblizsza-niedziela-handlowa" />
  );
}
