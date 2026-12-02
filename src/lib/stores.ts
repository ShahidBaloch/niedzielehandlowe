export interface Store {
  slug: string;
  name: string;
  type: string;
  /** Open on a NON-trading Sunday? */
  openNonTrading: 'tak' | 'nie' | 'częściowo';
  nonTradingNote: string;
  tradingNote: string;
  extra?: string;
}

const STD_CLOSED =
  'W niedziele niehandlowe sklepy tej sieci są zamknięte – obowiązuje ustawowy zakaz handlu. Wyjątkiem mogą być pojedyncze placówki działające w miejscach objętych wyjątkami ustawowymi (np. na dworcach), ale to rzadkość.';

const STD_TRADING =
  'W niedzielę handlową sklepy są otwarte, zwykle w skróconych godzinach względem dni roboczych (najczęściej od rana do wczesnego wieczora). Godziny różnią się w zależności od lokalizacji – przed wyjściem sprawdź konkretny sklep w oficjalnej wyszukiwarce sieci.';

export const STORES: Store[] = [
  { slug: 'biedronka', name: 'Biedronka', type: 'dyskont spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING,
    extra: 'Biedronka to największa sieć dyskontów w Polsce, dlatego w niedziele handlowe – szczególnie te grudniowe – w sklepach bywa bardzo tłoczno. Najspokojniej jest zwykle tuż po otwarciu.' },
  { slug: 'lidl', name: 'Lidl', type: 'dyskont spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'dino', name: 'Dino', type: 'supermarket spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING,
    extra: 'Sklepy Dino działają głównie w mniejszych miejscowościach. W niedziele niehandlowe najbliższą alternatywą jest zwykle sklep prowadzony osobiście przez właściciela lub stacja paliw.' },
  { slug: 'zabka', name: 'Żabka', type: 'sklep convenience', openNonTrading: 'tak',
    nonTradingNote: 'Większość sklepów Żabka jest otwarta także w niedziele niehandlowe. Ustawa pozwala na handel w niedzielę, gdy za ladą stoi osobiście przedsiębiorca (franczyzobiorca) lub członek jego rodziny. Godziny niedzielne bywają krótsze niż w tygodniu i zależą od konkretnego sklepu.',
    tradingNote: 'W niedzielę handlową Żabki działają jak w zwykły dzień – mogą wtedy pracować także zatrudnieni pracownicy.',
    extra: 'Część sklepów Żabka (np. w niektórych galeriach handlowych) może mieć inne godziny niż sklepy osiedlowe – zależy to od zasad obowiązujących w danym obiekcie.' },
  { slug: 'kaufland', name: 'Kaufland', type: 'hipermarket', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'auchan', name: 'Auchan', type: 'hipermarket', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'aldi', name: 'Aldi', type: 'dyskont spożywczy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'stokrotka', name: 'Stokrotka', type: 'supermarket spożywczy', openNonTrading: 'częściowo',
    nonTradingNote: 'Supermarkety Stokrotka są w niedziele niehandlowe zamknięte. Część mniejszych sklepów w formacie convenience/franczyzowym może działać, jeśli obsługuje je osobiście właściciel – sprawdź konkretną placówkę.',
    tradingNote: STD_TRADING },
  { slug: 'rossmann', name: 'Rossmann', type: 'drogeria', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'pepco', name: 'Pepco', type: 'sklep z odzieżą i artykułami domowymi', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'sinsay', name: 'Sinsay', type: 'sklep odzieżowy', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'action', name: 'Action', type: 'sklep z artykułami różnymi', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'castorama', name: 'Castorama', type: 'market budowlany', openNonTrading: 'nie', nonTradingNote: STD_CLOSED, tradingNote: STD_TRADING },
  { slug: 'ikea', name: 'IKEA', type: 'sklep meblowy', openNonTrading: 'nie',
    nonTradingNote: 'W niedziele niehandlowe sklepy IKEA są zamknięte dla klientów. Zamówienia możesz w tym czasie złożyć przez internet – sklepy internetowe nie są objęte zakazem handlu.',
    tradingNote: STD_TRADING },
];

export const storeBySlug = (slug: string) => STORES.find((s) => s.slug === slug);
