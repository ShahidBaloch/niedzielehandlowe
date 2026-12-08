/**
 * Editorial content blocks. Text is assembled from the rules engine, so every
 * month / store page gets factual, page-specific copy (no thin or duplicated pages).
 */
import {
  MONTHS, easter, addDays, formatPL, formatLongPL, holidays, sundaysOfMonth, tradingSundays, iso, weekday, inMonthPL, joinPL,
} from './trading';
import type { Store } from './stores';

/** Polish plural: 1 niedziela, 2–4 niedziele, 5+ niedziel. */
const sundaysPL = (n: number) => `${n} ${n === 1 ? 'niedziela' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'niedziele' : 'niedziel'}`;

const inMonth = (s: string, y: number, m: number) => s.startsWith(`${y}-${String(m).padStart(2, '0')}`);

const easterTip = (y: number, intro = true) => {
  const e = easter(y);
  return `${intro ? `Wielkanoc ${y} przypada ${formatPL(e)}. ` : ''}W Wielką Sobotę (${formatPL(addDays(e, -1))}) sklepy są czynne tylko do 14:00, a w Niedzielę Wielkanocną i Poniedziałek Wielkanocny (${formatPL(addDays(e, 1))}) obowiązuje zakaz handlu. Najlepiej zaplanować zakupy świąteczne na dni od czwartku do soboty rano.`;
};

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
    `${inMonthPL(m, true)} ${y} ${sundays.length === 4 ? 'są' : 'jest'} <strong>${sundaysPL(sundays.length)}</strong>, z czego ${t.length === 0 ? '<strong>żadna</strong> nie jest handlowa' : t.length === 1 ? '<strong>jedna</strong> jest handlowa' : `<strong>${['', '', 'dwie', 'trzy', 'cztery'][t.length] ?? t.length}</strong> są handlowe`}. ` +
    (hol.length
      ? `Dni ustawowo wolne od pracy w tym miesiącu: ${hol.map((h) => `${formatPL(h.date, false)} – ${h.name}`).join('; ')} – wtedy sklepy są zamknięte niezależnie od dnia tygodnia.`
      : `W tym miesiącu nie ma świąt ustawowo wolnych od pracy, więc od poniedziałku do soboty sklepy działają normalnie.`),
  );

  switch (m) {
    case 1:
      p.push('Styczeń to czas poświątecznych wyprzedaży, zwrotów prezentów i noworocznych postanowień. Ostatnia niedziela stycznia jest jednym z ustawowych terminów z otwartymi sklepami, dlatego wiele osób wykorzystuje ją na zakupy w obniżonych cenach – zwłaszcza odzieży zimowej i elektroniki.');
      p.push('Po świętach pierwsza okazja do niedzielnych zakupów w dużych sklepach pojawia się dopiero pod koniec miesiąca. W święto Trzech Króli sklepy są zamknięte: <a href="/blog/czy-6-stycznia-sklepy-sa-otwarte">czy 6 stycznia sklepy są otwarte</a>. Jeśli na początku stycznia czegoś zabraknie, w niedzielę pomogą sklepy prowadzone przez właściciela, stacje paliw i piekarnie.');
      break;
    case 2:
      p.push('W lutym sklepy nigdy nie są otwarte w niedzielę – ustawa nie przewiduje w tym miesiącu żadnej daty, a Wielkanoc wypada najwcześniej 22 marca. Wszystkie lutowe niedziele są więc niehandlowe.');
      p.push('Walentynki (14 lutego) nie są problemem nawet w niedzielę: kwiaciarnie i cukiernie są objęte wyjątkiem od zakazu handlu, więc kwiaty czy tort kupisz bez kłopotu.');
      break;
    case 3:
      p.push(inMonth(palm, y, 3)
        ? `Wielkanoc ${y} przypada ${formatPL(e)}, dlatego przedświąteczne zakupy w niedzielę zrobisz już w marcu – <strong>${formatLongPL(palm)}</strong> (Niedziela Palmowa). To dobry moment na przedświąteczne zakupy spożywcze i dekoracje.`
        : `Wielkanoc ${y} przypada ${formatPL(e)}, więc przedświąteczne niedzielne zakupy wypadają dopiero w kwietniu (${formatPL(palm)}). W marcu wszystkie niedziele są niehandlowe.`);
      if (inMonth(e, y, 3)) p.push(easterTip(y, false));
      p.push(weekday(iso(y, 3, 8)) === 0
        ? `W ${y} r. Dzień Kobiet (8 marca) wypada w niedzielę niehandlową – kwiaty kupisz w kwiaciarni, bo kwiaciarnie mogą być otwarte mimo zakazu handlu.`
        : `Dzień Kobiet (8 marca) wypada w ${y} r. w ${['niedzielę', 'poniedziałek', 'wtorek', 'środę', 'czwartek', 'piątek', 'sobotę'][weekday(iso(y, 3, 8))]}, więc kwiaty i prezenty kupisz bez przeszkód w zwykłych godzinach otwarcia sklepów.`);
      break;
    case 4:
      p.push(`W ostatnią niedzielę kwietnia sklepy są otwarte – w ${y} r. to ${formatPL(t.filter((x) => x.reason.includes('kwietnia')).map((x) => x.date)[0] ?? t[t.length - 1].date, false)}.${inMonth(palm, y, 4) ? ` W ${y} r. w kwietniu wypada też niedziela przed Wielkanocą (${formatPL(palm)}), więc w kwietniu sklepy są otwarte w dwie niedziele.` : ''}`);
      if (!inMonth(e, y, 4)) {
        p.push(`W ${y} r. Wielkanoc wypada już w marcu (${formatPL(e)}), więc kwiecień jest spokojniejszy – nie ma w nim świąt ani dni ze skróconym handlem. Jedyną niedzielą z otwartymi sklepami jest ostatnia niedziela miesiąca, często wykorzystywana na zakupy przed majówką.`);
      }
      if (inMonth(e, y, 4)) p.push(easterTip(y));
      break;
    case 5:
      p.push('W maju nie ma żadnej niedzieli z otwartymi sklepami, a w czasie majówki oba święta oznaczają zamknięte sklepy. Jeśli wyjeżdżasz na długi weekend, zrób zakupy wcześniej – w ostatni dzień roboczy przed majówką sklepy bywają bardzo zatłoczone.');
      if (hol.some((h) => h.name === 'Boże Ciało')) p.push(`W ${y} r. także Boże Ciało wypada w maju (${formatPL(addDays(e, 60), false)}, czwartek) – sklepy są wtedy zamknięte, a wiele osób wydłuża weekend do czterech dni.`);
      p.push('W maju odbywa się też wiele komunii i uroczystości rodzinnych. Tort, kwiaty czy catering zamów z kilkudniowym wyprzedzeniem, bo w niedzielę niehandlową otwarte są tylko placówki objęte wyjątkami.');
      break;
    case 6:
      p.push('Ostatnia niedziela czerwca to dzień zakupów na początek wakacji – sklepy są wtedy otwarte, a wiele osób kupuje sprzęt turystyczny, stroje kąpielowe i prowiant na wyjazd.');
      if (hol.some((h) => h.name === 'Boże Ciało')) p.push('W czerwcu wypada także Boże Ciało – w czwartek sklepy są zamknięte, a wiele osób bierze wolne w piątek i wyjeżdża na długi weekend.');
      else p.push(`W ${y} r. Boże Ciało wypada jeszcze w maju (${formatPL(addDays(e, 60))}), dlatego w czerwcu sklepy działają normalnie przez cały tydzień. Pozostałe czerwcowe niedziele są niehandlowe – zakupy na wakacyjny wyjazd najlepiej zaplanować na sobotę albo na ostatnią niedzielę miesiąca.`);
      break;
    case 7:
      p.push('W lipcu wszystkie niedziele są wolne od handlu. Zakaz obowiązuje także w miejscowościach wypoczynkowych – w niedzielę otwarte są tam głównie sklepy prowadzone osobiście przez właściciela, stacje paliw, piekarnie i lodziarnie.');
      p.push('Jeżeli spędzasz urlop nad morzem lub w górach, zrób większe zakupy w sobotę. Sklepy internetowe działają bez ograniczeń, ale dostawa nastąpi zwykle dopiero w poniedziałek.');
      break;
    case 8:
      p.push('Ostatnia niedziela sierpnia to ostatnia w wakacje niedziela z otwartymi sklepami. To popularny termin zakupów szkolnych – plecaków, zeszytów i ubrań na nowy rok szkolny – dlatego w sklepach papierniczych i marketach bywa tłoczno.');
      p.push('Sierpień to także miesiąc urlopów – w miejscowościach turystycznych w niedziele niehandlowe otwarte są głównie sklepy prowadzone przez właścicieli, stacje paliw, piekarnie i lodziarnie.');
      break;
    case 9:
      p.push('We wrześniu sklepy w niedziele są zamknięte. Po wakacyjnych zakupach szkolnych to spokojny miesiąc – wszystkie niedziele są niehandlowe, a najbliższa okazja do niedzielnych zakupów to dopiero grudzień.');
      p.push('Jeżeli brakuje Ci czegoś w niedzielę, sprawdź sklep osiedlowy prowadzony przez właściciela, stację paliw albo zamów zakupy przez internet z dostawą w poniedziałek.');
      break;
    case 10:
      p.push('W październiku wszystkie niedziele są niehandlowe. Pod koniec miesiąca zbliżają się Wszystkich Świętych (1 listopada). Znicze i kwiaty kupisz także w niedzielę, na stoiskach przy cmentarzach i w kwiaciarniach.');
      p.push('W październiku zaczyna się też sezon przedświątecznych promocji, ale niedzielne zakupy w dużych sieciach będą możliwe dopiero w grudniu.');
      break;
    case 11:
      p.push('W listopadzie duże sklepy w niedziele są zamknięte. W oba listopadowe święta sklepy są zamknięte, więc zakupy zrób dzień wcześniej, zwłaszcza gdy szykuje się długi weekend.');
      p.push('Pod koniec listopada trwa Black Friday i Cyber Monday. Zakaz handlu nie dotyczy sklepów internetowych, więc promocje online możesz wykorzystać także w niedzielę.');
      break;
    case 12: {
      const dec = tradingSundays(y).filter((s) => inMonth(s.date, y, 12));
      p.push(`Grudzień to miesiąc z największą liczbą niedziel z otwartymi sklepami. W ${y} r. sklepy są otwarte w niedziele <strong>${joinPL(dec.map((s) => String(Number(s.date.slice(8)))))} grudnia</strong>${y >= 2025 && dec.length === 3 ? ' – od 2025 r. są to trzy niedziele przed Bożym Narodzeniem (wcześniej były dwie)' : ''}.`
        + (y >= 2025 && weekday(iso(y, 12, 24)) === 0
          ? ` W ${y} r. 24 grudnia wypada w niedzielę, ale jako Wigilia jest dniem wolnym od pracy – sklepy są wtedy zamknięte, dlatego tego dnia nie ma na liście.`
          : ''));
      p.push(y >= 2025
        ? `Od 2025 r. Wigilia (24 grudnia) jest dniem wolnym od pracy, więc sklepy są wtedy zamknięte. Zamknięte są też w pierwszy i drugi dzień świąt (25 i 26 grudnia). Ostatnie przedświąteczne zakupy zrobisz więc najpóźniej 23 grudnia (${['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'][weekday(iso(y, 12, 23))]}).`
        : 'W Wigilię sklepy są czynne do 14:00, a 25 i 26 grudnia są zamknięte.');
      // Closed days in a row from Wigilia (holidays + the non-trading Sunday right after Christmas), e.g. 24–27.12.2026.
      if (y >= 2025) {
        const holDates = holidays(y).map((h) => h.date);
        let end = iso(y, 12, 24);
        while (holDates.includes(addDays(end, 1)) || (weekday(addDays(end, 1)) === 0 && !dec.some((s) => s.date === addDays(end, 1)))) end = addDays(end, 1);
        const run = Number(end.slice(8)) - 23;
        if (run >= 4) {
          p.push(`W ${y} r. sklepy będą zamknięte <strong>${run} dni z rzędu – od 24 do ${Number(end.slice(8))} grudnia</strong>. Po świętach wypada niedziela ${formatPL(end, false)}, która nie jest handlowa.`);
        }
      }
      // Mikołajki (6 December) on a trading Sunday.
      if (dec.some((s) => s.date === iso(y, 12, 6))) {
        p.push(`W Mikołajki (6 grudnia) sklepy są otwarte – to pierwsza przedświąteczna niedziela z zakupami.`);
      }
      p.push('W przedświąteczne niedziele w sklepach jest bardzo tłoczno. Najspokojniej bywa tuż po otwarciu i w ostatniej godzinie przed zamknięciem.');
      p.push('Świąteczne zakupy łatwiej rozłożyć na kilka razy: produkty trwałe, napoje i prezenty kup w pierwszą grudniową niedzielę z otwartymi sklepami, a pieczywo, ryby i inne świeże produkty – w ostatnich dniach przed Wigilią. Zamówienia internetowe złóż z zapasem, bo w grudniu przesyłek jest najwięcej w całym roku.');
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
    p.push(`W niedzielę z dozwolonym handlem sklepy ${s.name} odwiedza wyjątkowo dużo klientów robiących zakupy spożywcze na cały tydzień. Jeśli chcesz uniknąć kolejek, przyjdź tuż po otwarciu albo w ostatniej godzinie przed zamknięciem.`);
    p.push('Przed świętami wiele sklepów spożywczych wydłuża godziny pracy, ale w zwykłą sobotę przed niedzielą niehandlową godziny zwykle się nie zmieniają. Najprościej zrobić listę zakupów w sobotę. Gdy czegoś zabraknie w niedzielę niehandlową, pieczywo kupisz w piekarni, a podstawowe produkty na stacji paliw lub w sklepie prowadzonym przez właściciela.');
  } else if (/drogeria/.test(t)) {
    p.push(`${s.name} to ${t}. W niedziele niehandlowe kosmetyki i środki higieniczne kupisz w aptece (wybrane produkty) lub w sklepie internetowym – zamówienie złożysz w każdej chwili.`);
    p.push('Jeśli planujesz weekendowe zakupy w drogerii, a najbliższa niedziela jest niehandlowa, zrób je w sobotę – w niedzielę sklep będzie zamknięty, także w galerii handlowej.');
  } else if (/odzież|artykuł/.test(t)) {
    p.push(`${s.name} to ${t}. Część sklepów tej sieci działa w galeriach i parkach handlowych – w niedziele niehandlowe galerie bywają otwarte, ale sklepy w środku pozostają zamknięte (działają gastronomia, kina i punkty usługowe).`);
    p.push('Jeżeli zależy Ci na konkretnym produkcie, a sieć prowadzi sprzedaż internetową, zamówienie złożysz także w niedzielę – zakupy online nie są objęte zakazem handlu.');
  } else if (/budowlany|meblowy/.test(t)) {
    p.push(`${s.name} to ${t}. Niedziela z otwartymi sklepami to popularny termin większych zakupów do domu i ogrodu, dlatego parkingi przy marketach bywają pełne już przed południem.`);
    p.push('W niedziele niehandlowe zamówienie złożysz przez internet, a odbiór lub dostawę zaplanujesz na dzień roboczy.');
  } else {
    p.push(`${s.name} to ${t}. Sklepy tego typu często działają na zasadzie franczyzy, dlatego godziny otwarcia mogą się różnić w zależności od lokalizacji.`);
    p.push(`W niedziele niehandlowe ${s.name} bywa jedynym otwartym sklepem w okolicy, dlatego w godzinach popołudniowych i wieczornych mogą tworzyć się kolejki. Asortyment jest mniejszy niż w supermarkecie – na większe zakupy lepiej wybrać sobotę albo niedzielę z otwartymi sklepami.`);
    p.push('Jeśli Twój sklep jest w danej chwili zamknięty, sprawdź kolejną placówkę w okolicy – godziny pracy ustala każdy franczyzobiorca osobno, więc dwa sąsiednie sklepy mogą działać w różnych godzinach.');
  }
  return p;
}
