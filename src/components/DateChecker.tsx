import { useEffect, useState } from 'preact/hooks';
import { dayStatus, formatLongPL, nextTradingSunday, todayInPoland, type ISODate } from '../lib/trading';

/** followToday: the initial date is "today" at build time – replace it with the real current day in the browser. */
interface Props { initial: ISODate; min?: string; max?: string; followToday?: boolean }

/** "Check any date" – answers the long tail of "czy [data] jest niedziela handlowa?" searches. */
export default function DateChecker({ initial, min = '2025-01-01', max = '2027-12-31', followToday = false }: Props) {
  const [d, setD] = useState<ISODate>(initial);
  // The page may be older than today: start from the real current date in Poland (pages that start at "today" only).
  useEffect(() => { if (followToday) setD(todayInPoland()); }, []);
  const input = (
    <>
      <label for="dc-date"><strong>Sprawdź dowolny dzień:</strong></label>
      <input id="dc-date" type="date" value={d} min={min} max={max}
        onInput={(e) => { const v = (e.target as HTMLInputElement).value; if (v) setD(v); }} />
    </>
  );
  // Typed dates are not limited by min/max; older years followed different rules.
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d < min || d > max) {
    return (
      <div class="checker">
        {input}
        <div class="checker-out info" aria-live="polite">
          <p class="checker-verdict">Poza zakresem</p>
          <p>Sprawdzamy daty od {formatLongPL(min)} do {formatLongPL(max)}. Wybierz dzień z tego zakresu.</p>
        </div>
      </div>
    );
  }
  const st = dayStatus(d);
  const label = formatLongPL(d);
  let tone: 'yes' | 'no' | 'info' = 'info';
  let verdict = '';
  let text = '';
  if (st.kind === 'trading-sunday') { tone = 'yes'; verdict = 'TAK – niedziela handlowa'; text = `Sklepy są otwarte (${st.reason}).`; }
  else if (st.kind === 'non-trading-sunday') { tone = 'no'; verdict = 'NIE – niedziela niehandlowa'; text = 'Obowiązuje zakaz handlu – większość sklepów jest zamknięta.'; }
  else if (st.kind === 'holiday') { tone = 'no'; verdict = `Święto – sklepy zamknięte`; text = `${st.name[0].toUpperCase()}${st.name.slice(1)}: dzień ustawowo wolny od pracy, obowiązuje zakaz handlu.`; }
  else if (st.kind === 'short-day') { tone = 'info'; verdict = 'Skrócony handel'; text = `${st.name}.`; }
  else { tone = 'info'; verdict = 'Dzień roboczy – sklepy otwarte'; text = 'To nie niedziela ani święto, sklepy działają normalnie.'; }
  const nxt = nextTradingSunday(d);
  return (
    <div class="checker">
      {input}
      <div class={`checker-out ${tone}`} aria-live="polite">
        <p class="checker-day">{label}</p>
        <p class="checker-verdict">{verdict}</p>
        <p>{text}{st.kind !== 'trading-sunday' && <> Najbliższa niedziela handlowa: <strong>{formatLongPL(nxt.date)}</strong>.</>}</p>
      </div>
    </div>
  );
}
