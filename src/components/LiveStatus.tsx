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

function Card(p: { tone: 'yes' | 'no' | 'info'; q: string; verdict: string; detail: string; next?: string; nextHref?: string }) {
  return (
    <section class={`answer ${p.tone}`} aria-live="polite">
      <p class="q">{p.q}</p>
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
    </section>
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
  const nxtLine = `Najbliższa niedziela handlowa: ${formatLongPL(nxt.date)} (${inDays(daysBetween(today, nxt.date))})`;

  if (mode === 'next') {
    const n = daysBetween(today, nxt.date);
    return (
      <Card
        tone="yes"
        q="Najbliższa niedziela handlowa to:"
        verdict={formatPL(nxt.date)}
        detail={`${WEEKDAYS[0][0].toUpperCase() + WEEKDAYS[0].slice(1)} ${inDays(n)} – ${nxt.reason}. Sklepy będą otwarte.`}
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

  // weekday / short day: answer the real question – "is the coming Sunday a trading one?"
  const sun = upcomingSunday(target);
  const t = isTradingSunday(sun);
  const dayNote = st.kind === 'short-day'
    ? `${label === 'dziś' ? 'Dziś' : 'Jutro'} (${formatLongPL(target)}): ${st.name}.`
    : `${label === 'dziś' ? 'Dziś' : 'Jutro'} jest ${WEEKDAYS[weekday(target)]} (${formatPL(target)}) – sklepy działają normalnie.`;
  return (
    <Card tone={t ? 'yes' : 'no'}
      q={`Czy najbliższa niedziela (${formatPL(sun, false)}) jest handlowa?`}
      verdict={t ? 'TAK' : 'NIE'}
      detail={`${dayNote} ${t ? `Niedziela ${formatPL(sun)} jest handlowa – ${t.reason}.` : `Niedziela ${formatPL(sun)} jest niehandlowa.`}`}
      next={t ? undefined : nxtLine} nextHref="/najblizsza-niedziela-handlowa" />
  );
}
