/**
 * Editorial content blocks. Text is assembled from the rules engine, so every
 * month / store page gets factual, page-specific copy (no thin or duplicated pages).
 */
import {
  MONTHS, easter, addDays, formatPL, formatLongPL, holidays, sundaysOfMonth, tradingSundays, iso, weekday,
} from './trading';
import type { Store } from './stores';

/** Polish plural: 1 niedziela, 2–4 niedziele, 5+ niedziel. */
const sundaysPL = (n: number) => `${n} ${n === 1 ? 'niedziela' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'niedziele' : 'niedziel'}`;

const inMonth = (s: string, y: number, m: number) => s.startsWith(`${y}-${String(m).padStart(2, '0')}`);

/** Seasonal, month-specific paragraphs (HTML). */
export function monthContext(y: number, m: number): string[] {
  const M = MONTHS[m - 1];
  const e = easter(y);
  const palm = addDays(e, -7);
  const hol = holidays(y).filter((h) => inMonth(h.date, y, m));
  const sundays = sundaysOfMonth(y, m);
  const t = sundays.filter((s) => s.trading);
  const p: string[] = [];

  p.push(
    `W ${M.loc} ${y} ${sundays.length === 4 ? 'są' : 'jest'} <strong>${sundaysPL(sundays.length)}</strong>, z czego ${t.length === 0 ? '<strong>żadna</strong> nie jest handlowa' : t.length === 1 ? '<strong>jedna</strong> jest handlowa' : `<strong>${t.length}</strong> są handlowe`}. ` +
    (hol.length
      ? `Dni ustawowo wolne od pracy w tym miesiącu: ${hol.map((h) => `${formatPL(h.date, false)} (${h.name})`).join(', ')} – wtedy sklepy są zamknięte niezależnie od dnia tygodnia.`
      : `W tym miesiącu nie ma świąt ustawowo wolnych od pracy, więc od poniedziałku do soboty sklepy działają normalnie.`),
  );

  switch (m) {
    case 1:
      p.push('Styczeń to czas poświątecznych wyprzedaży, zwrotów prezentów i noworocznych postanowień. Ostatnia niedziela stycznia jest jedną z ustawowych niedziel handlowych, dlatego wiele osób wykorzystuje ją na zakupy w obniżonych cenach – zwłaszcza odzieży zimowej i elektroniki.');
      p.push('Pamiętaj, że 1 stycznia (Nowy Rok) i 6 stycznia (Święto Trzech Króli) sklepy są zamknięte. Jeżeli planujesz większe zakupy na początku miesiąca, zrób je jeszcze w ostatnich dniach grudnia.');
      break;
    case 2:
      p.push('W lutym nigdy nie ma niedzieli handlowej – ustawa nie przewiduje w tym miesiącu żadnej daty, a Wielkanoc wypada najwcześniej 22 marca. Wszystkie lutowe niedziele są więc niehandlowe.');
      p.push('Na Walentynki (14 lutego) warto pamiętać, że kwiaciarnie i cukiernie są objęte wyjątkiem od zakazu handlu, więc kwiaty czy tort kupisz także w niedzielę.');
      break;
    case 3:
      p.push(inMonth(palm, y, 3)
        ? `Wielkanoc ${y} przypada ${formatPL(e)}, dlatego niedziela handlowa przed świętami wypada już w marcu – <strong>${formatLongPL(palm)}</strong> (Niedziela Palmowa). To dobry moment na przedświąteczne zakupy spożywcze i dekoracje.`
        : `Wielkanoc ${y} przypada ${formatPL(e)}, więc przedświąteczna niedziela handlowa wypada dopiero w kwietniu (${formatPL(palm)}). W marcu wszystkie niedziele są niehandlowe.`);
      p.push('8 marca (Dzień Kobiet) przypada w różne dni tygodnia – jeśli to niedziela, kwiaty kupisz w kwiaciarni, bo kwiaciarnie mogą być otwarte mimo zakazu handlu.');
      break;
    case 4:
      p.push(`Ostatnia niedziela kwietnia jest zawsze niedzielą handlową.${inMonth(palm, y, 4) ? ` W ${y} r. w kwietniu wypada też niedziela przed Wielkanocą (${formatPL(palm)}), więc kwiecień ma dwie niedziele handlowe.` : ''}`);
      if (!inMonth(e, y, 4)) {
        p.push(`W ${y} r. Wielkanoc wypada już w marcu (${formatPL(e)}), więc kwiecień jest spokojniejszy – nie ma w nim świąt ani dni ze skróconym handlem. Jedyną niedzielą z otwartymi sklepami jest ostatnia niedziela miesiąca, często wykorzystywana na zakupy przed majówką.`);
      }
      if (inMonth(e, y, 4)) {
        p.push(`Wielkanoc ${y} przypada ${formatPL(e)}. W Wielką Sobotę (${formatPL(addDays(e, -1))}) sklepy są czynne tylko do 14:00, a w Niedzielę Wielkanocną i Poniedziałek Wielkanocny (${formatPL(addDays(e, 1))}) obowiązuje zakaz handlu. Najlepiej zaplanować zakupy świąteczne na dni od czwartku do soboty rano.`);
      }
      break;
    case 5:
      p.push('Maj nie ma żadnej niedzieli handlowej. Do tego dochodzi majówka: 1 maja (Święto Pracy) i 3 maja (Święto Konstytucji) sklepy są zamknięte. Jeśli wyjeżdżasz na długi weekend, zrób zakupy wcześniej – w sobotę przed świętami sklepy bywają bardzo zatłoczone.');
      p.push('W maju odbywa się też wiele komunii i uroczystości rodzinnych. Większe zamówienia (tort, kwiaty, catering) warto złożyć z wyprzedzeniem, bo w niedziele niehandlowe dostępne są tylko placówki objęte wyjątkami.');
      break;
    case 6:
      p.push('Ostatnia niedziela czerwca to niedziela handlowa na początek wakacji. Sklepy są wtedy otwarte, a wiele osób kupuje sprzęt turystyczny, stroje kąpielowe i prowiant na wyjazd.');
      if (hol.some((h) => h.name === 'Boże Ciało')) p.push('W czerwcu wypada także Boże Ciało – w czwartek sklepy są zamknięte, a wiele osób bierze wolne w piątek i wyjeżdża na długi weekend.');
      else p.push(`W ${y} r. Boże Ciało wypada jeszcze w maju (${formatPL(addDays(e, 60))}), dlatego w czerwcu sklepy działają normalnie przez cały tydzień. Pozostałe czerwcowe niedziele są niehandlowe – zakupy na wakacyjny wyjazd najlepiej zaplanować na sobotę albo na ostatnią niedzielę miesiąca.`);
      break;
    case 7:
      p.push('Lipiec nie ma niedzieli handlowej. Zakaz obowiązuje także w miejscowościach wypoczynkowych – w niedzielę otwarte są tam głównie sklepy prowadzone osobiście przez właściciela, stacje paliw, piekarnie i lodziarnie.');
      p.push('Jeżeli spędzasz urlop nad morzem lub w górach, zrób większe zakupy w sobotę. Sklepy internetowe działają bez ograniczeń, ale dostawa nastąpi zwykle dopiero w poniedziałek.');
      break;
    case 8:
      p.push('Ostatnia niedziela sierpnia to ostatnia niedziela handlowa wakacji. To popularny termin zakupów szkolnych – plecaków, zeszytów i ubrań na nowy rok szkolny – dlatego w sklepach papierniczych i marketach bywa tłoczno.');
      p.push('15 sierpnia (Wniebowzięcie Najświętszej Maryi Panny) jest świętem państwowym i sklepy są wtedy zamknięte, niezależnie od dnia tygodnia.');
      break;
    case 9:
      p.push('We wrześniu nie ma niedzieli handlowej. Po wakacyjnych zakupach szkolnych to spokojny miesiąc – wszystkie niedziele są niehandlowe, a najbliższa okazja do niedzielnych zakupów to dopiero grudzień.');
      p.push('Jeżeli brakuje Ci czegoś w niedzielę, sprawdź sklep osiedlowy prowadzony przez właściciela, stację paliw albo zamów zakupy przez internet z dostawą w poniedziałek.');
      break;
    case 10:
      p.push('Październik nie ma niedzieli handlowej. Pod koniec miesiąca warto pamiętać o zakupach przed Wszystkimi Świętymi (1 listopada) – znicze i kwiaty kupisz także w niedzielę na stoiskach przy cmentarzach i w kwiaciarniach.');
      p.push('W październiku zaczyna się też sezon przedświątecznych promocji, ale niedzielne zakupy w dużych sieciach będą możliwe dopiero w grudniu.');
      break;
    case 11:
      p.push('Listopad nie ma niedzieli handlowej, a dwa dni są ustawowo wolne od pracy: 1 listopada (Wszystkich Świętych) i 11 listopada (Narodowe Święto Niepodległości). W te dni sklepy są zamknięte.');
      p.push('Pod koniec listopada trwa Black Friday i Cyber Monday. Zakaz handlu nie dotyczy sklepów internetowych, więc promocje online możesz wykorzystać także w niedzielę.');
      break;
    case 12: {
      const dec = tradingSundays(y).filter((s) => inMonth(s.date, y, 12));
      p.push(`Grudzień to miesiąc z największą liczbą niedziel handlowych. W ${y} r. sklepy są otwarte w niedziele: <strong>${dec.map((s) => formatPL(s.date, false)).join(', ')}</strong>${y >= 2025 ? ' – od 2025 r. są to trzy niedziele przed Bożym Narodzeniem (wcześniej były dwie)' : ''}.`);
      p.push(y >= 2025
        ? `Od 2025 r. Wigilia (24 grudnia) jest dniem wolnym od pracy, więc sklepy są wtedy zamknięte. Zamknięte są też w pierwszy i drugi dzień świąt (25 i 26 grudnia). Ostatnie przedświąteczne zakupy zrobisz więc najpóźniej 23 grudnia (${['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'][weekday(iso(y, 12, 23))]}).`
        : 'W Wigilię sklepy są czynne do 14:00, a 25 i 26 grudnia są zamknięte.');
      p.push('W przedświąteczne niedziele w sklepach jest bardzo tłoczno. Najspokojniej bywa tuż po otwarciu i w ostatniej godzinie przed zamknięciem.');
      break;
    }
  }
  return p;
}

/** Store-type specific advice. */
export function storeTips(s: Store): string[] {
  const t = s.type;
  const p: string[] = [];
  if (/dyskont|supermarket|hipermarket/.test(t)) {
    p.push(`${s.name} to ${t}, więc w niedzielę handlową sklepy odwiedza wyjątkowo dużo klientów robiących zakupy spożywcze na cały tydzień. Jeśli chcesz uniknąć kolejek, przyjdź tuż po otwarciu albo w ostatniej godzinie przed zamknięciem.`);
    p.push('Przed świętami wiele sklepów spożywczych wydłuża godziny pracy, ale w zwykłą sobotę przed niedzielą niehandlową godziny zwykle się nie zmieniają. Warto zrobić listę zakupów wcześniej – w niedzielę niehandlową pieczywo kupisz w piekarni, a podstawowe produkty na stacji paliw lub w sklepie prowadzonym przez właściciela.');
  } else if (/drogeria/.test(t)) {
    p.push(`${s.name} to ${t}. W niedziele niehandlowe kosmetyki i środki higieniczne kupisz w aptece (wybrane produkty) lub w sklepie internetowym – zamówienie złożysz w każdej chwili.`);
    p.push('Promocje drogeryjne często trwają od czwartku do niedzieli – jeśli niedziela jest niehandlowa, zaplanuj zakupy na sobotę.');
  } else if (/odzież|artykuł/.test(t)) {
    p.push(`${s.name} to ${t}. Sklepy tej sieci często znajdują się w galeriach handlowych i parkach handlowych – w niedziele niehandlowe galerie bywają otwarte, ale sklepy w środku pozostają zamknięte (działają gastronomia, kina i punkty usługowe).`);
    p.push('Jeżeli zależy Ci na konkretnym produkcie, sprawdź sklep internetowy sieci – zakupy online nie są objęte zakazem handlu.');
  } else if (/budowlany|meblowy/.test(t)) {
    p.push(`${s.name} to ${t}. Niedziela handlowa to popularny termin większych zakupów do domu i ogrodu, dlatego parkingi przy marketach bywają pełne już przed południem.`);
    p.push('W niedziele niehandlowe zamówienie złożysz przez internet, a odbiór lub dostawę zaplanujesz na dzień roboczy.');
  } else {
    p.push(`${s.name} to ${t}. Sklepy tego typu często działają na zasadzie franczyzy, dlatego godziny otwarcia mogą się różnić w zależności od lokalizacji.`);
  }
  return p;
}
