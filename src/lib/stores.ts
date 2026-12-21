export interface Store {
  slug: string;
  name: string;
  type: string;
  /** Open on a NON-trading Sunday? */
  openNonTrading: 'tak' | 'nie' | 'częściowo';
  nonTradingNote: string;
  tradingNote: string;
  extra?: string;
  /** Official site where the chain's store finder is (plain domain, shown as text). */
  site?: string;
  /** Plural noun used in sentences instead of "sklepy {name}" (e.g. "kolektury Lotto"). */
  plural?: string;
  /** Genitive of plural (default "sklepów {name}"). */
  pluralGen?: string;
  /** Replaces the generic tips from storeTips() when they do not fit (e.g. Lotto is not a shop). */
  tips?: string[];
  /**
   * Typical trading-Sunday hours, ONLY from the chain's own store finder / official announcement (never guessed).
   * short: fits the meta description (e.g. 'w godz. 10:00–20:00'); detail: shown on the page; checked: ISO date.
   * Unset = the page keeps the generic "check the store finder" text.
   */
  sundayHours?: { short: string; detail: string; checked: string };
  /** Extra page-specific Q&A (real facts only). */
  faqExtra?: { q: string; a: string }[];
}

const STD_CLOSED =
  'W niedziele niehandlowe sklepy tej sieci są zamknięte – obowiązuje ustawowy zakaz handlu. Wyjątkiem mogą być pojedyncze placówki działające w miejscach objętych wyjątkami ustawowymi (np. na dworcach), ale to rzadkość.';

const STD_TRADING =
  'W niedziele z dozwolonym handlem sklepy są otwarte, zwykle w skróconych godzinach względem dni roboczych (najczęściej od rana do wczesnego wieczora). Godziny różnią się w zależności od lokalizacji – przed wyjściem sprawdź konkretny sklep w oficjalnej wyszukiwarce sieci.';

export const STORES: Store[] = [
  { slug: 'biedronka', name: 'Biedronka', type: 'dyskont spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING,
    extra: 'Biedronka to największa sieć dyskontów w Polsce, dlatego w handlowe niedziele – szczególnie te grudniowe – w sklepach bywa bardzo tłoczno. Najspokojniej jest zwykle tuż po otwarciu. W wyszukiwarce sklepów na biedronka.pl można zaznaczyć filtry „Sklepy czynne w niedzielę”, „Sklep 24h” i „Sklep franczyzowy”. Sieć zaznacza, że godziny podane na stronie są orientacyjne, a aktualne godziny podaje każdy sklep (stan z 21 grudnia 2026 r.).', site: 'biedronka.pl',
    faqExtra: [{ q: 'Od kiedy Biedronka jest zamknięta w niedziele?', a: 'Od 1 marca 2018 r., kiedy weszła w życie ustawa o ograniczeniu handlu w niedziele. Najpierw sklepy były otwarte w dwie niedziele miesięcznie, w 2019 r. w jedną, a od 2020 r. tylko w kilka niedziel w roku wskazanych w ustawie. Te zasady dotyczą wszystkich sieci, nie tylko Biedronki. Kolejne etapy opisuje <a href="/blog/historia-zakazu-handlu">historia zakazu handlu w Polsce</a>.' }] },
  { slug: 'lidl', site: 'lidl.pl', name: 'Lidl', type: 'dyskont spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Lidl to jedna z największych sieci dyskontów w Polsce. W handlowe niedziele sklepy często przygotowują dodatkowe promocje, dlatego największy ruch jest przed południem.' },
  { slug: 'dino', site: 'marketdino.pl', name: 'Dino', type: 'supermarket spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING,
    extra: 'Sklepy Dino działają głównie w mniejszych miejscowościach. W niedziele niehandlowe najbliższą alternatywą jest zwykle sklep prowadzony osobiście przez właściciela lub stacja paliw.' },
  { slug: 'zabka', site: 'zabka.pl', name: 'Żabka', type: 'sklep typu convenience', openNonTrading: 'tak',
    nonTradingNote: 'Większość sklepów Żabka jest otwarta także w niedziele niehandlowe. Ustawa pozwala na handel w niedzielę, gdy za ladą stoi osobiście przedsiębiorca (franczyzobiorca) lub członek jego rodziny. Godziny niedzielne bywają krótsze niż w tygodniu i zależą od konkretnego sklepu.',
    tradingNote: 'W niedziele z dozwolonym handlem Żabki działają jak w zwykły dzień – mogą wtedy pracować także zatrudnieni pracownicy.',
    extra: 'Część sklepów Żabka (np. w niektórych galeriach handlowych) może mieć inne godziny niż sklepy osiedlowe – zależy to od zasad obowiązujących w danym obiekcie.' },
  { slug: 'kaufland', site: 'kaufland.pl', name: 'Kaufland', type: 'hipermarket', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Kaufland to sieć hipermarketów z szerokim asortymentem spożywczym i przemysłowym. W handlowe niedziele parkingi przy sklepach zapełniają się szybko – warto przyjechać wcześniej.' },
  { slug: 'auchan', site: 'auchan.pl', name: 'Auchan', type: 'hipermarket', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Hipermarkety Auchan często działają w galeriach i centrach handlowych. W handlowe niedziele otwarta jest zwykle cała galeria, więc ruch jest większy niż w zwykły weekend.' },
  { slug: 'aldi', site: 'aldi.pl', name: 'Aldi', type: 'dyskont spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Aldi to sieć dyskontów spożywczych z ograniczonym, ale stałym asortymentem. W handlowe niedziele obowiązują te same zasady co w innych dyskontach – sklepy są otwarte, zwykle krócej niż w tygodniu.' },
  { slug: 'stokrotka', site: 'stokrotka.pl', name: 'Stokrotka', type: 'supermarket spożywczy', openNonTrading: 'częściowo',
    nonTradingNote: 'Supermarkety Stokrotka są w niedziele niehandlowe zamknięte. Część mniejszych sklepów w formacie convenience/franczyzowym może działać, jeśli obsługuje je osobiście właściciel – sprawdź konkretną placówkę.',
    tradingNote: STD_TRADING ,
    extra: 'Stokrotka to sieć supermarketów i mniejszych sklepów spożywczych. W handlowe niedziele działają wszystkie jej formaty, a w niehandlowe – tylko placówki objęte wyjątkami.' },
  { slug: 'rossmann', site: 'rossmann.pl', name: 'Rossmann', type: 'drogeria', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Rossmann to największa sieć drogerii w Polsce. Duża część sklepów znajduje się w galeriach handlowych, dlatego w niedziele niehandlowe – mimo otwartej galerii – drogeria jest zamknięta.' },
  { slug: 'pepco', site: 'pepco.pl', name: 'Pepco', type: 'sklep z odzieżą i artykułami domowymi', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Pepco to popularna sieć sklepów z tanią odzieżą i artykułami domowymi, obecna także w mniejszych miejscowościach. W handlowe niedziele sklepy są otwarte, a w niehandlowe – zamknięte.' },
  { slug: 'sinsay', site: 'sinsay.com', name: 'Sinsay', type: 'sklep odzieżowy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Sinsay to marka odzieżowa, której sklepy działają głównie w galeriach i parkach handlowych. W niedziele niehandlowe pozostają zamknięte, ale zakupy można zrobić w sklepie internetowym marki.' },
  { slug: 'action', site: 'action.com', name: 'Action', type: 'sklep z artykułami różnymi', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Action to sieć sklepów z artykułami różnymi (dom, ogród, kosmetyki, zabawki). W handlowe niedziele – zwłaszcza w grudniu – w sklepach bywa bardzo tłoczno.' },
  { slug: 'castorama', site: 'castorama.pl', name: 'Castorama', type: 'market budowlany', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING ,
    extra: 'Castorama to sieć marketów budowlanych. Na większe zakupy (materiały budowlane, ogród) warto wybrać handlową niedzielę albo zamówić towar przez internet z odbiorem w dzień roboczy.' },
  { slug: 'ikea', site: 'ikea.com', name: 'IKEA', type: 'sklep meblowy', openNonTrading: 'nie',
    nonTradingNote: 'W niedziele niehandlowe sklepy IKEA są zamknięte dla klientów. Zamówienia możesz w tym czasie złożyć przez internet – sklepy internetowe nie są objęte zakazem handlu.',
    tradingNote: STD_TRADING ,
    extra: 'Sklepy IKEA to duże salony meblowe, zwykle położone poza centrum miasta. Handlowa niedziela to popularny termin rodzinnych zakupów, dlatego warto przyjechać krótko po otwarciu.' },
  { slug: 'obi', name: 'OBI', type: 'market budowlany', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING, site: 'obi.pl',
    extra: 'OBI to sieć marketów budowlanych i ogrodniczych. W sezonie wiosennym handlowa niedziela przed Wielkanocą bywa jednym z najbardziej ruchliwych dni w działach ogrodowych.' },
  { slug: 'bricomarche', name: 'Bricomarche', type: 'market budowlany', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING, site: 'bricomarche.pl',
    extra: 'Bricomarche to sieć marketów budowlanych z Grupy Muszkieterów, działająca głównie w średnich i mniejszych miastach. Kilka lat temu część sklepów tej grupy otwierała się w niedziele dzięki punktom pocztowym, ale od 1 lutego 2022 r. ten wyjątek obejmuje tylko placówki, w których usługi pocztowe dają co najmniej 40% przychodu – dlatego dziś markety są w niedziele niehandlowe zamknięte.' },
  { slug: 'intermarche', name: 'Intermarche', type: 'supermarket spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING, site: 'intermarche.pl',
    extra: 'Dlaczego Intermarche było kiedyś otwarte w niedzielę? Przed 2022 r. część supermarketów korzystała z wyjątku dla placówek pocztowych. Nowelizacja obowiązująca od 1 lutego 2022 r. zamknęła tę furtkę: wyjątek dotyczy tylko sklepów, w których usługi pocztowe dają co najmniej 40% przychodu. Dziś supermarkety Intermarche są otwarte tylko w niedziele handlowe.' },
  { slug: 'jysk', name: 'JYSK', type: 'sklep meblowy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING, site: 'jysk.pl',
    extra: 'JYSK to sieć sklepów z meblami, tekstyliami i artykułami do domu i ogrodu, obecna w parkach handlowych także w mniejszych miastach. W niedziele niehandlowe zamówienie złożysz w sklepie internetowym.' },
  { slug: 'lotto', name: 'Lotto', type: 'kolektura Totalizatora Sportowego', openNonTrading: 'częściowo',
    nonTradingNote: 'Kolektura Lotto nie ma własnego wyjątku w ustawie – o tym, czy jest czynna, decyduje miejsce, w którym działa. Punkty w kioskach z prasą i papierosami, na stacjach paliw, na dworcach i w sklepach prowadzonych osobiście przez właściciela (np. w Żabce) mogą działać w niedziele niehandlowe. Kolektura wewnątrz zamkniętego supermarketu w taki dzień nie działa.',
    tradingNote: 'W niedziele z dozwolonym handlem czynne są kolektury we wszystkich lokalizacjach, w godzinach pracy obiektu, w którym się znajdują.', site: 'lotto.pl', plural: 'kolektury Lotto', pluralGen: 'kolektur Lotto',
    tips: ['Najprościej sprawdzić, gdzie działa najbliższa kolektura: punkty w kioskach, na stacjach paliw i w Żabkach są zwykle czynne także w niedziele niehandlowe, a te w supermarketach – tylko w niedziele handlowe.',
      'Jeśli chcesz zagrać w dniu losowania, a w okolicy nic nie działa, zakład zawrzesz przez internet. Pamiętaj, że sprzedaż zakładów kończy się krótko przed losowaniem – dokładną godzinę podaje Totalizator Sportowy.'],
    extra: 'W Lotto możesz też zagrać przez internet na oficjalnej stronie Totalizatora Sportowego – sprzedaż online działa przez całą dobę, także w niedziele niehandlowe i święta. Losowania odbywają się według stałego harmonogramu niezależnie od zakazu handlu.' },
];

export const storeBySlug = (slug: string) => STORES.find((s) => s.slug === slug);
