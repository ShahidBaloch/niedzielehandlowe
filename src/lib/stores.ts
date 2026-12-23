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
  /** Chain-specific practical tips (replaces generic category boilerplate). */
  tips?: string[];
  /**
   * Typical trading-Sunday hours, ONLY from the chain's own store finder / official announcement (never guessed).
   */
  sundayHours?: { short: string; detail: string; checked: string };
  /** Extra page-specific Q&A (real facts only). */
  faqExtra?: { q: string; a: string }[];
}

export const STORES: Store[] = [
  {
    slug: 'biedronka',
    name: 'Biedronka',
    type: 'dyskont spożywczy',
    openNonTrading: 'nie',
    site: 'biedronka.pl',
    nonTradingNote:
      'W niedziele niehandlowe dyskonty Biedronka są zamknięte na podstawie ustawy o ograniczeniu handlu. Pojedyncze wyjątki mogą dotyczyć głównie wybranych placówek usytuowanych na dworcach kolejowych (obsługa podróżnych) lub pojedynczych sklepów franczyzowych, jeśli w danym dniu za ladą stoi sam właściciel.',
    tradingNote:
      'W każdą niedzielę handlową Biedronka otwiera swoje sklepy w całej Polsce – zarówno placówki wolnostojące, jak i zlokalizowane w parkach handlowych. Godziny otwarcia bywają krótsze niż w piątki i soboty, a dokładny harmonogram konkretnego sklepu najwygodniej sprawdzić w aplikacji Moja Biedronka lub na biedronka.pl.',
    extra:
      'Biedronka to największa sieć dyskontów spożywczych w Polsce (ponad trzy tysiące placówek w miastach i mniejszych miejscowościach), dlatego w niedziele handlowe – szczególnie w grudniu i przed Wielkanocą – w sklepach bywa bardzo tłoczno. Najspokojniej jest zwykle tuż po otwarciu. W wyszukiwarce sklepów na biedronka.pl można zaznaczyć filtry „Sklepy czynne w niedzielę”, „Sklep 24h” oraz „Sklep franczyzowy”. Sieć zaznacza, że godziny podane na stronie mają charakter orientacyjny, a wiążące informacje wiszą przy wejściu do danej placówki.',
    tips: [
      'Jeśli planujesz większe zakupy przed niedzielą niehandlową, pamiętaj, że wiele sklepów Biedronka w piątki i soboty wydłuża godziny pracy późnym wieczorem. W sobotę po godzinie 20:00 kolejki przy kasach samoobsługowych są zwykle wyraźnie krótsze niż w godzinach 15:00–19:00.',
      'W większych miastach część asortymentu Biedronki dostępna jest także przez usługę dostawy ekspresowej Biek (w aplikacji Glovo), która działa jako sprzedaż internetowa z osobnych magazynów. Dostępność zależy od strefy dostaw dla Twojego adresu.',
      'Hasło „Biedronka niedziela handlowa” wraca pod koniec każdego miesiąca. Przed wyjazdem sprawdź w aplikacji Moja Biedronka gazetkę weekendową – część ofert z limitem na kartę lub aplikację obowiązuje również w niedzielę, ale najpopularniejsze artykuły promocyjne szybko znikają z półek już przed południem.'
    ],
    faqExtra: [
      {
        q: 'Od kiedy Biedronka jest zamknięta w niedziele?',
        a: 'Od 1 marca 2018 r., kiedy weszła w życie ustawa o ograniczeniu handlu w niedziele. Najpierw sklepy były otwarte w dwie niedziele miesięcznie, w 2019 r. w jedną, a od 2020 r. tylko w kilka niedziel w roku wskazanych w ustawie. Te zasady dotyczą wszystkich sieci, nie tylko Biedronki. Kolejne etapy opisuje <a href="/blog/historia-zakazu-handlu">historia zakazu handlu w Polsce</a>.'
      }
    ]
  },
  {
    slug: 'lidl',
    name: 'Lidl',
    type: 'dyskont spożywczy',
    openNonTrading: 'nie',
    site: 'lidl.pl',
    nonTradingNote:
      'Sklepy Lidl w niedziele niehandlowe nie prowadzą sprzedaży stacjonarnej. Jako sieć dyskontów własnych Lidl nie działa w modelu franczyzowym, więc jego placówki nie korzystają z wyjątku osobistej pracy właściciela i pozostają zamknięte przez całą niedzielę objętą zakazem.',
    tradingNote:
      'W niedziele handlowe wszystkie markety Lidl w Polsce są otwarte dla klientów, oferując pełny asortyment spożywczy, pieczywo z własnego wypieku oraz strefę artykułów przemysłowych. Harmonogram niedzielny bywa krótszy niż w dni robocze – sprawdź konkretną placówkę na lidl.pl lub w aplikacji Lidl Plus.',
    extra:
      'Lidl wyróżnia się rotacyjną ofertą tygodniową (odzież, narzędzia Parkside, artykuły kuchenne i sezonowe) oraz własnym sklepem internetowym lidl.pl. Chociaż stacjonarne dyskonty w niedziele niehandlowe są zamknięte, sklep internetowy Lidla działa 24 godziny na dobę i pozwala zamawiać artykuły przemysłowe z dostawą kurierską lub do automatu paczkowego. W niedziele handlowe największy ruch w sklepach przypada między 10:30 a 14:30.',
    tips: [
      'Nowe oferty promocyjne i kupony w aplikacji Lidl Plus startują zazwyczaj w poniedziałki, czwartki i soboty, dlatego w niedzielę handlową warto sprawdzić aktywne kupony jeszcze przed wejściem na salę sprzedaży – skanowanie aplikacji przy kasie samoobsługowej przyspiesza płatność.',
      'Jeśli w niedzielę niehandlową szukasz konkretnego narzędzia, sprzętu AGD lub tekstyliów z gazetki Lidla, sprawdź dostępność na lidl.pl – zakupy online nie podlegają zakazowi handlu, a część produktów jest dostępna wyłącznie w sprzedaży wysyłkowej.',
      'Przed weekendem z niedzielą niehandlową najlepiej odwiedzić Lidl w sobotę wcześnie rano (zaraz po otwarciu), kiedy na regałach jest pełny wybór świeżego pieczywa, owoców i warzyw z porannej dostawy.'
    ],
    faqExtra: [
      {
        q: 'Czy sklep internetowy Lidl działa w niedziele niehandlowe?',
        a: 'Tak. Sklep internetowy na lidl.pl jest wyłączony spod zakazu handlu (art. 6 ust. 1 pkt 20 ustawy), więc zamówienia na artykuły przemysłowe, odzież czy sprzęt do domu można składać w każdą niedzielę. Wysyłka realizowana jest w dni robocze.'
      }
    ]
  },
  {
    slug: 'dino',
    name: 'Dino',
    type: 'supermarket spożywczy',
    openNonTrading: 'nie',
    site: 'marketdino.pl',
    nonTradingNote:
      'Markety Dino są zamknięte w każdą niedzielę niehandlową oraz w święta ustawowo wolne od pracy. Wszystkie sklepy sieci są placówkami własnymi o jednolitym, niewielkim formacie osiedlowym, dlatego zakaz handlu obejmuje je bez wyjątków.',
    tradingNote:
      'W niedziele handlowe sieć Dino otwiera swoje supermarkety w całej Polsce, zazwyczaj w ujednoliconym, nieco krótszym przedziale godzinowym niż od poniedziałku do soboty. Aktualne godziny dla swojej miejscowości sprawdzisz w wyszukiwarce marketów na marketdino.pl.',
    extra:
      'Dino to polska sieć średniej wielkości supermarketów spożywczych (z charakterystycznym stoiskiem mięsnym z obsługą tradycyjną), obecna przede wszystkim w mniejszych miastach, wsiach i na obrzeżach aglomeracji. Dla wielu mieszkańców mniejszych miejscowości Dino jest głównym sklepem codziennych zakupów, więc w niedziele handlowe ruch utrzymuje się równomiernie przez większość dnia, ze szczytem przed południem.',
    tips: [
      'W mniejszych miejscowościach, gdzie Dino jest jedynym większym supermarketem w promieniu kilku kilometrów, w niedziele niehandlowe najbliższą alternatywą pozostaje lokalny sklep osiedlowy obsługiwany przez właściciela albo stacja paliw przy głównej drodze.',
      'Ponieważ Dino słynie ze świeżego mięsa i wędlin ze stoiska tradycyjnego (dostarczanych z własnego zakładu Agro-Rydzyna), przed niedzielą niehandlową lub świętem najlepiej zrobić zakupy przy ladzie mięsnej w piątek albo w sobotę przed południem.',
      'W niedziele handlowe parkingi przed marketami Dino są zwykle bardziej oblegane po zakończeniu porannych mszy (między 10:00 a 13:00). Jeśli zależy Ci na szybkich zakupach bez kolejki do kasy, wybierz godzinę otwarcia albo późniejsze popołudnie.'
    ,
      'Aktualną gazetkę promocyjną Dino znajdziesz na marketdino.pl jeszcze przed weekendem – promocje na mięso, wędliny, nabiał i artykuły chemii domowej obowiązują również w niedziele handlowe, a w mniejszych miejscowościach najpopularniejsze pozycje z gazetki rozchodzą się najszybciej w sobotę.'
    ],
    faqExtra: [
      {
        q: 'Czy Dino jest otwarte w niedzielę niehandlową jako sklep wiejski?',
        a: 'Nie. Ustawa o ograniczeniu handlu nie przewiduje wyjątku ze względu na wielkość miejscowości – markety Dino na wsiach i w małych miastach podlegają takim samym zasadom jak hipermarkety w dużych aglomeracjach.'
      }
    ]
  },
  {
    slug: 'zabka',
    name: 'Żabka',
    type: 'sklep osiedlowy',
    openNonTrading: 'tak',
    site: 'zabka.pl',
    nonTradingNote:
      'Większość sklepów Żabka jest otwarta także w niedziele niehandlowe. Ustawa dopuszcza handel w niedzielę, gdy za ladą stoi osobiście przedsiębiorca (franczyzobiorca) lub nieodpłatnie pomagający mu członkowie najbliższej rodziny. Godziny niedzielne ustala każdy właściciel osobno – często są krótsze niż w dni powszednie (np. 10:00–20:00 lub 11:00–21:00).',
    tradingNote:
      'W niedziele handlowe sklepy Żabka mogą pracować z udziałem zatrudnionych pracowników w pełnym, standardowym wymiarze godzin – zwykle od wczesnego rana (często 6:00) do późnego wieczora (23:00).',
    extra:
      'Żabka to największa w Polsce sieć małych sklepów osiedlowych działająca w modelu franczyzowym (kilkanaście tysięcy lokalizacji), uzupełniona o bezobsługowe sklepy autonomiczne Żabka Nano. Punkty autonomiczne działające bez personelu sprzedażowego również funkcjonują w niedziele niehandlowe. Pamiętaj jednak, że część Żabek ulokowanych w biurowcach lub zamkniętych pasażach może mieć w niedzielę inne zasady niż sklepy przyuliczne.',
    tips: [
      'Zanim wyjdziesz po zakupy w niedzielę niehandlową albo w święto (np. 1 maja, 1 listopada czy 25 grudnia), sprawdź status konkretnej placówki w aplikacji Żappka lub na mapie na zabka.pl – decyzję o otwarciu i godzinach podejmuje każdy franczyzobiorca indywidualnie.',
      'W niedziele niehandlowe Żabka bywa jedynym otwartym sklepem spożywczym na osiedlu, dlatego największe kolejki tworzą się zwykle między 10:00 a 13:00 (po pieczywo) oraz po 18:00. Jeśli pobliska placówka jest zamknięta, często wystarczy przejść kilkaset metrów do kolejnej.',
      'W większych miastach możesz skorzystać także z bezobsługowych sklepów Żabka Nano (wejście kartą płatniczą lub przez aplikację) albo z szybkich zakupów z dowozem przez aplikację Żabka Jush, jeśli Twój adres znajduje się w strefie dostaw.'
    ],
    faqExtra: [
      {
        q: 'Dlaczego Żabka może być otwarta w niedzielę niehandlową, skoro inne sieci są zamknięte?',
        a: 'Poszczególne sklepy Żabka prowadzą niezależni przedsiębiorcy na zasadzie franczyzy. Zgodnie z art. 6 ust. 1 pkt 27 ustawy przedsiębiorca prowadzący handel osobiście, we własnym imieniu i na własny rachunek (z ewentualną nieodpłatną pomocą najbliższej rodziny) może otworzyć sklep w niedzielę niehandlową.'
      }
    ]
  },
  {
    slug: 'kaufland',
    name: 'Kaufland',
    type: 'hipermarket',
    openNonTrading: 'nie',
    site: 'kaufland.pl',
    nonTradingNote:
      'Hipermarkety Kaufland są zamknięte we wszystkie niedziele niehandlowe oraz w dni ustawowo wolne od pracy. Zakaz obejmuje zarówno samą halę sprzedażową hipermarketu, jak i sklepy w pasażu handlowym przy wejściu (z wyjątkiem ewentualnych aptek dyżurnych czy punktów gastronomicznych).',
    tradingNote:
      'W niedziele handlowe markety Kaufland są otwarte dla klientów z pełną ofertą spożywczą, mięsną, piekarniczą i przemysłową. Zazwyczaj pracują nieco krócej niż w tygodniu – przed wyjazdem sprawdź konkretny adres w wyszukiwarce na kaufland.pl.',
    extra:
      'Kaufland to sieć wielkopowierzchniowych hipermarketów z rozbudowanymi ladami obsługowymi (wędliny, sery, ryby, pieczywo) oraz szerokim działem artykułów gospodarstwa domowego i sezonowych. Sieć rozwija również platformę sprzedażową Kaufland.pl (marketplace online), gdzie zamówienia internetowe można składać w każdą niedzielę niehandlową bez ograniczeń ustawowych.',
    tips: [
      'W niedziele handlowe parkingi przed hipermarketami Kaufland zapełniają się bardzo szybko, zwłaszcza przed Wielkanocą i w grudniu. Najwygodniej przyjechać w pierwszą godzinę po otwarciu albo późnym popołudniem.',
      'Jeśli korzystasz z programu lojalnościowego Kaufland Card i systemu K-Scan (skanowanie produktów podczas zakupów), zaoszczędzisz sporo czasu przy kasach w zatłoczone soboty poprzedzające niedzielę niehandlową.',
      'Pamiętaj, że na platformie internetowej Kaufland.pl możesz w niedziele niehandlowe zamawiać elektronikę, sprzęt domowy i artykuły przemysłowe od sprzedawców zewnętrznych – zakaz handlu dotyczy wyłącznie sklepów stacjonarnych.'
    ,
      'Przed niedzielą niehandlową warto sprawdzić gazetkę Kauflandu, ponieważ część ofert krótkoterminowych obowiązuje od czwartku do środy, a część wyłącznie w piątki i soboty. W niedziele handlowe działają wszystkie stoiska – w tym lada z serami, mięsem i rybami oraz strefa piekarnicza.'
    ],
    faqExtra: [
      {
        q: 'Czy pasaż handlowy w Kauflandzie działa w niedzielę niehandlową?',
        a: 'Sklepy detaliczne w pasażu (np. odzieżowe, zoologiczne czy drogerie) są w niedziele niehandlowe zamknięte. Otwarte mogą być wyłącznie punkty objęte ustawowymi wyjątkami, takie jak apteka pełniąca dyżur, piekarnia/cukiernia czy punkt gastronomiczny, jeśli ma osobne wejście lub otwarty dostęp.'
      }
    ]
  },
  {
    slug: 'auchan',
    name: 'Auchan',
    type: 'hipermarket',
    openNonTrading: 'nie',
    site: 'auchan.pl',
    nonTradingNote:
      'Hipermarkety i supermarkety Auchan w niedziele niehandlowe są zamknięte dla klientów stacjonarnych. Wyjątkiem w grupie bywają pojedyncze małe sklepy franczyzowe Easy Auchan (np. przy stacjach paliw BP), które podlegają odrębnym zasadom dla stacji paliw lub pracy własnej właściciela.',
    tradingNote:
      'W niedziele handlowe hipermarkety Auchan oraz towarzyszące im centra handlowe pracują normalnie, umożliwiając duże zakupy rodzinne i tygodniowe zapasy. Godziny otwarcia różnią się między miastami – sprawdzisz je na auchan.pl.',
    extra:
      'Hipermarkety Auchan wyróżniają się bardzo dużą powierzchnią i jednym z najszerszych wyborów produktów w Polsce (od żywności świeżej po elektronikę, tekstylia i artykuły szkolne). Duża część placówek działa wewnątrz galerii handlowych (m.in. centra Auchan). Dodatkową przewagą sieci jest rozbudowany sklep internetowy Zakupy Online (zakupy.auchan.pl), w którym w wybranych aglomeracjach można zamawiać zakupy spożywcze z dostawą pod drzwi lub odbiorem w usłudze Auchan Drive.',
    tips: [
      'W niedziele niehandlowe bez przeszkód złożysz zamówienie w serwisie Auchan Zakupy Online – to wygodny sposób na zaplanowanie dostawy spożywczej na poniedziałek lub wtorek bez stania w sobotnich kolejkach.',
      'Ponieważ wokół hipermarketów Auchan działają zwykle duże galerie handlowe, w niedziele handlowe ruch na drogach dojazdowych i parkingach osiąga szczyt między 12:00 a 16:00. Wygodniej wybrać wczesny poranek lub wieczór.',
      'Przed wyjazdem na zakupy w sobotę poprzedzającą niedzielę niehandlową warto przygotować listę według działów – przy wielkopowierzchniowej sali sprzedaży oszczędza to kilkadziesiąt minut.'
    ,
      'Jeśli w sobotę przed niedzielą niehandlową robisz większe zakupy rodzinne w Auchan, zwróć uwagę na godziny pracy kas z obsługą tradycyjną i strefy samoobsługowej – w największych hipermarketach w weekendy czynne są też kasy pierwszeństwa dla rodzin z dziećmi oraz osób z niepełnosprawnościami.'
    ],
    faqExtra: [
      {
        q: 'Czy zakupy online w Auchan można zamówić w niedzielę niehandlową?',
        a: 'Tak. Serwis zakupy.auchan.pl działa przez całą dobę również w niedziele niehandlowe, ponieważ sklepy internetowe są wyłączone z zakazu handlu. Najbliższe dostępne okno dostawy lub odbioru zależy od miasta i bieżącego obłożenia.'
      }
    ]
  },
  {
    slug: 'aldi',
    name: 'Aldi',
    type: 'dyskont spożywczy',
    openNonTrading: 'nie',
    site: 'aldi.pl',
    nonTradingNote:
      'Wszystkie dyskonty Aldi w Polsce są w niedziele niehandlowe zamknięte. Sieć nie prowadzi modelu franczyzowego i nie korzysta z wyjątków ustawowych dla małych sklepów, więc w dni z zakazem handlu zakupy w Aldi nie są możliwe.',
    tradingNote:
      'W każdą niedzielę handlową sklepy Aldi są otwarte, zwykle w nieco krótszych godzinach niż w dni powszednie. Dokładny czas otwarcia wybranej placówki sprawdzisz w wyszukiwarce na aldi.pl.',
    extra:
      'Aldi to sieć dyskontów spożywczych o uporządkowanym układzie alejek, znana z marek własnych, strefy piekarniczej oraz rotacyjnych ofert przemysłowych pojawiających się w środy i soboty. Ze względu na szybką obsługę kasową i mniejsze kolejki niż w największych hipermarketach, Aldi bywa chętnie wybierane na sprawne zakupy w niedziele handlowe oraz w sobotnie popołudnia.',
    tips: [
      'Nowe oferty promocyjne na artykuły spożywcze i przemysłowe w Aldi startują zazwyczaj w środy i soboty – jeśli niedziela jest handlowa, część sobotnich promocji jest nadal dostępna, ale najlepiej pojawić się w sklepie przed południem.',
      'Warto pamiętać, że Aldi prowadzi w wybranych dniach tzw. ciche godziny dla osób wrażliwych na bodźce, a w piątki i soboty przed niedzielą niehandlową utrzymuje pełne godziny otwarcia aż do późnego wieczora.',
      'Ponieważ Aldi nie prowadzi w Polsce własnego sklepu internetowego z dostawą spożywczą, wszystkie zakupy z tej sieci przed niedzielą niehandlową trzeba zaplanować najpóźniej na sobotę.'
    ,
      'W niedziele handlowe w sklepach Aldi działa pełny wybór pieczywa wypiekanego na miejscu, dział warzywno-owocowy oraz alejka z akcesoriami do domu. Jeśli zależy Ci na konkretnym produkcie z sobotniej gazetki przemysłowej, najlepiej pojawić się w dyskoncie w pierwszej godzinie po otwarciu.'
    ],
    faqExtra: [
      {
        q: 'Czy Aldi wprowadza dłuższe godziny otwarcia przed niedzielą niehandlową?',
        a: 'W większości lokalizacji Aldi pracuje od poniedziałku do soboty w stałych, długich godzinach (często do 22:00), a przed dużymi świętami sieć dodatkowo informuje o ewentualnym wydłużeniu pracy wybranych sklepów na aldi.pl.'
      }
    ]
  },
  {
    slug: 'stokrotka',
    name: 'Stokrotka',
    type: 'supermarket spożywczy',
    openNonTrading: 'częściowo',
    site: 'stokrotka.pl',
    nonTradingNote:
      'Własne supermarkety i markety Stokrotka są w niedziele niehandlowe zamknięte. Otwarta może być natomiast część mniejszych sklepów działających w formule franczyzowej (m.in. Stokrotka Express), pod warunkiem że sprzedaż prowadzi osobiście właściciel placówki lub nieodpłatnie pomagająca mu rodzina.',
    tradingNote:
      'W niedziele handlowe otwarte są wszystkie formaty sieci – zarówno duże supermarkety i markety Stokrotka, jak i mniejsze punkty osiedlowe. Godziny pracy sprawdzisz w wyszukiwarce na stokrotka.pl.',
    extra:
      'Stokrotka działa w kilku formatach dopasowanych do otoczenia: od większych supermarketów w galeriach i na dużych osiedlach, przez markety sąsiedzkie, aż po kompaktowe sklepy Stokrotka Express. Z tego względu odpowiedź na pytanie o otwarcie w niedzielę niehandlową zależy od konkretnego adresu – największe placówki są nieczynne, a wybrane sklepy franczyzowe mogą pracować w skróconych godzinach.',
    tips: [
      'Jeśli w Twojej okolicy działa mniejsza Stokrotka Express, sprawdź tabliczkę z godzinami na drzwiach lub wpis w wyszukiwarce na stokrotka.pl – część franczyzobiorców otwiera sklep w wybrane niedziele niehandlowe na kilka godzin.',
      'W niedziele handlowe zakupy w supermarketach Stokrotka dobrze połączyć z programem lojalnościowym Nasza Stokrotka w aplikacji mobilnej, gdzie pojawiają się kupony weekendowe na wybrane produkty świeże.',
      'Na większe zakupy przed niedzielą niehandlową (mięso, wędliny, pieczywo z lokalnych piekarni) najlepiej wybrać piątek po południu albo sobotę przed południem, kiedy dział świeży ma pełne zatowarowanie.'
    ,
      'Warto też pamiętać, że program lojalnościowy Nasza Stokrotka oraz gazetki promocyjne różnią się czasem między dużymi supermarketami a mniejszymi sklepami Stokrotka Express – przed wizytą w niedzielę handlową sprawdź w aplikacji, która oferta dotyczy Twojej lokalnej placówki, oraz w jakich godzinach dany punkt obsługuje klientów w weekendy i dni przedświąteczne.'
    ],
    faqExtra: [
      {
        q: 'Które sklepy Stokrotka mogą być otwarte w niedzielę niehandlową?',
        a: 'Wyłącznie pojedyncze placówki prowadzone na zasadzie franczyzy (najczęściej mniejsze sklepy formatu Express), w których w niedzielę za ladą stoi sam franczyzobiorca lub członkowie jego najbliższej rodziny. Duże supermarkety własne są zamknięte.'
      }
    ]
  },
  {
    slug: 'rossmann',
    name: 'Rossmann',
    type: 'drogeria',
    openNonTrading: 'nie',
    site: 'rossmann.pl',
    nonTradingNote:
      'Drogerie Rossmann nie są objęte żadnym wyjątkiem ustawowym, dlatego w niedziele niehandlowe pozostają zamknięte – dotyczy to zarówno sklepów przyulicznych i w parkach handlowych, jak i punktów w galeriach (nawet jeśli sama galeria jest otwarta ze względu na kino czy restauracje).',
    tradingNote:
      'W niedziele handlowe drogerie Rossmann otwierają się zgodnie z harmonogramem galerii handlowej lub indywidualnymi godzinami niedzielnymi dla sklepów wolnostojących. Najprościej sprawdzić je w aplikacji Rossmann PL lub na rossmann.pl.',
    extra:
      'Rossmann to największa sieć drogerii w Polsce, oferująca kosmetyki, środki higieniczne, chemię gospodarczą, produkty dla dzieci oraz zdrową żywność. Ogromnym udogodnieniem jest rozbudowana drogeria internetowa rossmann.pl i usługa Click & Collect (zamów online i odbierz w wybranej drogerii). W niedziele niehandlowe możesz bez problemu złożyć zamówienie przez internet, a paczkę odebrać w poniedziałek lub wybrać dostawę do automatu paczkowego.',
    tips: [
      'Jeśli w niedzielę niehandlową pilnie potrzebujesz podstawowych artykułów higienicznych, pieluch lub dermokosmetyków, sprawdzoną alternatywą bywa apteka dyżurna (dla produktów pielęgnacyjnych i dziecięcych) albo większa stacja paliw.',
      'Zamówienie złożone w aplikacji Rossmann PL w niedzielę niehandlową z opcją odbioru w drogerii nie zostanie wydane tego samego dnia, ale często będzie gotowe do odbioru już w poniedziałek – co pozwala ominąć chodzenie między półkami.',
      'W niedziele handlowe w drogeriach Rossmann zlokalizowanych w galeriach największy tłok panuje w godzinach popołudniowych; kasy samoobsługowe i funkcja Rossmann GO w aplikacji pozwalają skrócić czas płacenia do minimum.'
    ,
      'W aplikacji Rossmann PL przed każdą niedzielą handlową warto przejrzeć promocje cenowe i kupony klubowe – w stacjonarnych drogeriach w galeriach handlowych w weekendy najpopularniejsze kosmetyki z gazetek potrafią zniknąć z półek jeszcze przed popołudniem.'
    ],
    faqExtra: [
      {
        q: 'Czy w niedzielę niehandlową odbiorę zamówienie z Rossmanna w drogerii?',
        a: 'Nie, ponieważ drogerie stacjonarne są w niedziele niehandlowe zamknięte. Możesz jednak w niedzielę złożyć zamówienie na rossmann.pl z dostawą kurierem, do automatu paczkowego albo z odbiorem w drogerii od poniedziałku.'
      }
    ]
  },
  {
    slug: 'pepco',
    name: 'Pepco',
    type: 'sklep z odzieżą i artykułami domowymi',
    openNonTrading: 'nie',
    site: 'pepco.pl',
    nonTradingNote:
      'Sklepy Pepco są w niedziele niehandlowe oraz w święta zamknięte w całej Polsce. Dotyczy to wszystkich lokalizacji – w centrach handlowych, parkach handlowych oraz w lokalach przyulicznych.',
    tradingNote:
      'W niedziele handlowe placówki Pepco są otwarte i zazwyczaj dostosowują godziny do pozostałych sklepów w danym parku lub galerii handlowej. Godziny konkretnego punktu sprawdzisz na pepco.pl.',
    extra:
      'Pepco to jedna z najpopularniejszych sieci dyskontów niespożywczych z odzieżą (zwłaszcza dziecięcą), tekstyliami, dekoracjami do domu, zabawkami i drobnymi artykułami sezonowymi. Warto pamiętać o jednej istotnej różnicy względem wielu innych marek odzieżowych: Pepco nie prowadzi w Polsce sprzedaży wysyłkowej w sklepie internetowym (strona pepco.pl pełni rolę katalogu oferty), dlatego zakupy możliwe są wyłącznie stacjonarnie.',
    tips: [
      'Ponieważ Pepco nie oferuje zakupów online z dostawą do domu, przed niedzielą niehandlową warto sprawdzić aktualną kolekcję na stronie pepco.pl i zaplanować wizytę najpóźniej w sobotę – najlepiej przed południem, zanim rozkupią się najpopularniejsze rozmiary dziecięce.',
      'W niedziele handlowe – zwłaszcza w sierpniu (wyprawka szkolna) oraz w grudniu (dekoracje i prezenty) – w sklepach Pepco tworzą się długie kolejki do kas. Najspokojniej jest w pierwszą godzinę po otwarciu.',
      'Jeśli chcesz zwrócić lub wymienić produkt kupiony w Pepco, pamiętaj o 30-dniowym terminie zwrotu (zgodnie z aktualnym regulaminem sieci i z paragonem) – w niedzielę niehandlową zwrotu nie zrealizujesz, więc nie zostawiaj go na ostatni dzień terminu.'
    ,
      'W wielu mniejszych miastach sklepy Pepco działają w parkach handlowych wspólnie z dyskontami spożywczymi i drogeriami – w niedzielę handlową można więc załatwić wszystkie zakupy w jednym miejscu, pamiętając jedynie, że część mniejszych lokali Pepco kończy pracę o 19:00 lub 20:00.'
    ],
    faqExtra: [
      {
        q: 'Czy w niedzielę niehandlową można zrobić zakupy w Pepco przez internet?',
        a: 'Nie. Pepco nie prowadzi w Polsce sklepu internetowego – na pepco.pl można jedynie przejrzeć aktualną ofertę i gazetkę, a same zakupy trzeba zrobić stacjonarnie w dzień handlowy lub w niedzielę handlową.'
      }
    ]
  },
  {
    slug: 'sinsay',
    name: 'Sinsay',
    type: 'sklep odzieżowy',
    openNonTrading: 'nie',
    site: 'sinsay.com',
    nonTradingNote:
      'Salony stacjonarne Sinsay (należące do grupy LPP) w niedziele niehandlowe są zamknięte. Choć wiele sklepów marki mieści się w galeriach handlowych, w których działają kina i restauracje, same lokale odzieżowe objęte są ustawowym zakazem handlu.',
    tradingNote:
      'W niedziele handlowe salony Sinsay otwarte są zgodnie z godzinami pracy galerii lub parku handlowego, w którym się znajdują. Dokładne godziny sprawdzisz w wyszukiwarce salonów na sinsay.com.',
    extra:
      'Sinsay oferuje odzież damską, męską i dziecięcą, akcesoria oraz coraz bardziej rozbudowaną linię wyposażenia wnętrz Sinsay Home. W przeciwieństwie do części dyskontów niespożywczych marka ma bardzo dobrze rozwinięty sklep internetowy oraz aplikację mobilną – zakupy online są dostępne przez 7 dni w tygodniu, także w każdą niedzielę niehandlową i w święta.',
    tips: [
      'W niedziele niehandlowe pełny asortyment – w tym produkty z linii Sinsay Home dostępne często wyłącznie w sieci – zamówisz przez stronę lub aplikację Sinsay z dostawą kurierem, do automatu paczkowego lub bezpłatnym odbiorem w salonie w dni handlowe.',
      'Przed wizytą w salonie w niedzielę handlową sprawdź w aplikacji dostępność konkretnego rozmiaru w wybranym sklepie stacjonarnym – oszczędzisz czas na szukaniu, bo w weekendy handlowe w przymierzalniach i przy kasach bywają duże kolejki.',
      'Pamiętaj, że zwrot towaru kupionego online możesz nadać w automacie paczkowym również w niedzielę niehandlową, natomiast zwrot osobisty w salonie stacjonarnym zrealizujesz wyłącznie w dzień otwarty.'
    ,
      'W przypadku zakupów w Sinsay w niedziele handlowe warto pamiętać, że w największych galeriach handlowych kolejki do przymierzalni po godzinie 13:00 bywają długie – wygodną alternatywą jest sprawdzenie tabeli rozmiarów w aplikacji albo zamówienie kilku wariantów online z możliwością zwrotu.'
    ],
    faqExtra: [
      {
        q: 'Czy w niedzielę niehandlową można odebrać zamówienie internetowe w salonie Sinsay?',
        a: 'Nie, ponieważ salony stacjonarne są zamknięte. Jeśli zależy Ci na odbiorze w niedzielę, wybierz podczas zamawiania dostawę do całodobowego automatu paczkowego stojącego poza galerią handlową.'
      }
    ]
  },
  {
    slug: 'action',
    name: 'Action',
    type: 'sklep z artykułami różnymi',
    openNonTrading: 'nie',
    site: 'action.com',
    nonTradingNote:
      'Sklepy Action w niedziele niehandlowe i święta ustawowe są zamknięte. Sieć działa głównie w parkach handlowych i galeriach, ale nie podlega żadnemu wyjątkowi z art. 6 ustawy o ograniczeniu handlu.',
    tradingNote:
      'W niedziele handlowe sklepy Action w Polsce są otwarte, zazwyczaj w godzinach zbliżonych do pracy pobliskiego parku handlowego (najczęściej od 9:00 lub 10:00 do 19:00–20:00). Sprawdź konkretny punkt na action.com.',
    extra:
      'Action to holenderska sieć dyskontów niespożywczych z kilkunastoma kategoriami produktów: dekoracjami, chemią, artykułami papierniczymi, majsterkowaniem, zabawkami, akcesoriami dla zwierząt i przekąskami. Ponieważ asortyment bardzo szybko rotuje (co tydzień pojawia się ponad sto nowości), a sieć nie prowadzi w Polsce sklepu internetowego z dostawą, zakupy można zrobić wyłącznie osobiście w sklepie stacjonarnym.',
    tips: [
      'Nowe tygodniowe promocje w Action ruszają zazwyczaj w środy – jeśli niedziela jest handlowa, część hitów tygodnia potrafi być już wyprzedana, ale nadal znajdziesz szeroki wybór artykułów sezonowych i domowych.',
      'W niedziele handlowe (zwłaszcza przed Wielkanocą, rozpoczęciem roku szkolnego i w grudniu) sklepy Action należą do najbardziej zatłoczonych punktów w parkach handlowych. Najwygodniej zaplanować wizytę tuż po otwarciu sklepu.',
      'Jeśli w niedzielę niehandlową zauważysz w katalogu na action.com produkt, na którym Ci zależy, zapisz go na liście i wybierz się do sklepu w poniedziałek – strona internetowa służy wyłącznie do przeglądania oferty, bez możliwości rezerwacji online.'
    ,
      'Warto też pamiętać o zasadach zwrotów w Action: produkty nieużywane w oryginalnym opakowaniu można zwrócić w sklepie w terminie przewidzianym regulaminem sieci (z paragonem), ale w niedzielę niehandlową punkt jest zamknięty – jeśli termin mija w weekend, załatw zwrot najpóźniej w sobotę.'
    ],
    faqExtra: [
      {
        q: 'Czy Action ma sklep internetowy czynny w niedziele niehandlowe?',
        a: 'Nie. W Polsce Action prowadzi wyłącznie sprzedaż stacjonarną – na stronie action.com można przejrzeć bieżący katalog produktów i promocje tygodnia, ale nie da się złożyć zamówienia z dostawą.'
      }
    ]
  },
  {
    slug: 'castorama',
    name: 'Castorama',
    type: 'market budowlany',
    openNonTrading: 'nie',
    site: 'castorama.pl',
    nonTradingNote:
      'Markety budowlane Castorama w niedziele niehandlowe są zamknięte – nie działają ani hale sprzedażowe, ani działy ogrodowe, ani punkty odbioru zamówień stacjonarnych. Zakaz handlu obejmuje markety typu DIY w pełnym zakresie.',
    tradingNote:
      'W niedziele handlowe sklepy Castorama są otwarte dla klientów indywidualnych i wykonawców, zwykle w krótszych godzinach niż od poniedziałku do soboty. Szczegółowy harmonogram dla wybranego miasta sprawdzisz na castorama.pl.',
    extra:
      'Castorama to jedna z największych w Polsce sieci marketów budowlanych, remontowych i ogrodniczych (w tym mniejsze formaty Castorama Smart). Jeśli w niedzielę niehandlową planujesz remont lub dobierasz materiały, pełną ofertę wraz ze stanami magazynowymi konkretnych sklepów sprawdzisz na castorama.pl – możesz tam również od razu opłacić zamówienie z dostawą kurierską albo z odbiorem w sklepie w poniedziałek (usługa Zamów i Odbierz).',
    tips: [
      'Planujesz weekendowy remont w sobotę i niedzielę niehandlową? Zrób zakupy materiałów (farb, wkrętów, silikonów, narzędzi) z lekkim zapasem najpóźniej w sobotę – w niedzielę niehandlową markety budowlane są zamknięte, a na stacji paliw nie dokupisz materiałów remontowych.',
      'W niedziele niehandlowe skorzystaj z kalkulatorów i stanów magazynowych na castorama.pl: możesz zamówić towar online i ustawić odbiór osobisty w punkcie lub w Castomacie (jeśli dana lokalizacja oferuje całodobowy odbiór w skrytkach zewnętrznych – sprawdź dostępność przy składaniu zamówienia).',
      'W niedziele handlowe wiosną (marzec–czerwiec) największy ruch panuje na dziale ogrodowym oraz przy punkcie cięcia płyt i mieszalniku farb – przyjazd wcześnie rano pozwala uniknąć długiego oczekiwania.'
    ],
    faqExtra: [
      {
        q: 'Czy w Castoramie można odebrać zamówienie z Castomatu w niedzielę niehandlową?',
        a: 'Jeśli konkretny market udostępnia zewnętrzny automat odbiorczy (Castomat) z dostępem 24/7 i przesyłka została już umieszczona w skrytce przed niedzielą, odbiór z automatu może być możliwy – sprawdź regulamin i lokalizację automatu dla swojego sklepu na castorama.pl. Sam sklep i punkt odbioru wewnątrz są w niedzielę niehandlową zamknięte.'
      }
    ]
  },
  {
    slug: 'ikea',
    name: 'IKEA',
    type: 'sklep meblowy',
    openNonTrading: 'nie',
    site: 'ikea.com',
    nonTradingNote:
      'W niedziele niehandlowe sklepy stacjonarne IKEA w Polsce są zamknięte – nie działa ani ekspozycja, ani magazyn samoobsługowy, ani restauracja szwedzka w środku sklepu. Bez przeszkód działa natomiast sklep internetowy IKEA.pl oraz aplikacja IKEA.',
    tradingNote:
      'W niedziele handlowe wszystkie sklepy IKEA (a także wybrane Studia planowania i zamówień w galeriach) otwierają się dla klientów. Godziny otwarcia są zwykle nieco krótsze niż w soboty – sprawdzisz je na ikea.com/pl.',
    extra:
      'Sklepy IKEA to wielkopowierzchniowe salony meblowe z rozbudowaną strefą inspiracji, magazynem samoobsługowym oraz ofertą gastronomiczną, zlokalizowane zwykle na obrzeżach dużych aglomeracji. Ponieważ wiele osób traktuje wizytę w IKEA jako kilkugodzinną wycieczkę rodzinną, niedziele handlowe należą do najbardziej obleganych dni w całym roku.',
    tips: [
      'Jeśli planujesz wizytę w IKEA w niedzielę handlową, przyjedź krótko po otwarciu – między 11:00 a 16:00 parkingi, strefa ekspozycji i restauracja są najmocniej zatłoczone, a kolejki do kas wydłużają się kilkukrotnie.',
      'W niedziele niehandlowe możesz spokojnie zaprojektować kuchnię lub szafę w internetowych planerach IKEA na ikea.com/pl, sprawdzić stany magazynowe i złożyć zamówienie z dostawą do domu albo z odbiorem w Punktach Odbioru Zamówień w wybrany dzień roboczy.',
      'Przed wyjazdem do sklepu w niedzielę handlową skorzystaj z aplikacji IKEA – przygotujesz listę zakupów z numerami alejek i regałów w magazynie samoobsługowym, co znacząco przyspieszy zakupy.'
    ,
      'Pamiętaj też o usłudze Click & Collect w IKEA: w niedziele niehandlowe nie odbierzesz zamówienia w samym sklepie ani w punkcie odbioru przy sklepie IKEA, ale możesz zaplanować odbiór w skrytkach lub w sklepie na wybrany dzień roboczy. Przed wyjazdem w niedzielę handlową sprawdź również godziny otwarcia strefy zwrotów i reklamacji.'
    ],
    faqExtra: [
      {
        q: 'Czy restauracja IKEA jest otwarta w niedzielę niehandlową?',
        a: 'Nie. Choć sama gastronomia jest wyłączona z zakazu handlu, restauracje i bistra IKEA działają wewnątrz sklepów meblowych, które w niedziele niehandlowe pozostają zamknięte dla odwiedzających.'
      }
    ]
  },
  {
    slug: 'obi',
    name: 'OBI',
    type: 'market budowlany',
    openNonTrading: 'nie',
    site: 'obi.pl',
    nonTradingNote:
      'Markety budowlano-ogrodnicze OBI są zamknięte we wszystkie niedziele niehandlowe oraz święta ustawowe. Zakaz dotyczy zarówno hali z materiałami budowlanymi i wyposażeniem wnętrz, jak i centrów ogrodniczych przy sklepach.',
    tradingNote:
      'W niedziele handlowe sklepy OBI działają w całym kraju, zazwyczaj w godzinach od rana do wczesnego wieczora. Dokładny czas pracy wybranego marketu sprawdzisz w wyszukiwarce na obi.pl.',
    extra:
      'OBI to sieć marketów budowlanych i ogrodniczych o szczególnie rozbudowanych działach z roślinami, narzędziami ogrodowymi, łazienkami i materiałami wykończeniowymi. W sezonie wiosenno-letnim (zwłaszcza w niedzielę handlową przed Wielkanocą oraz pod koniec kwietnia) centra ogrodnicze OBI przeżywają największy ruch w roku. Sklep internetowy obi.pl działa nieprzerwanie także w niedziele niehandlowe.',
    tips: [
      'W niedzielę niehandlową możesz na obi.pl sprawdzić dokładną dostępność produktów w najbliższym markecie oraz złożyć zamówienie z dostawą do domu lub rezerwacją do odbioru w dzień roboczy.',
      'Jeśli planujesz wiosenne prace w ogrodzie (sadzenie roślin, nawożenie, montaż mebli tarasowych) na weekend z niedzielą niehandlową, ziemię, sadzonki i narzędzia kup najpóźniej w sobotę – w niedzielę centrum ogrodnicze OBI będzie nieczynne.',
      'W niedziele handlowe warto pojawić się w OBI przed godziną 10:30, szczególnie jeśli korzystasz z usług dodatkowych, takich jak mieszanie farb, docinanie blatów czy konsultacja w strefie projektowania łazienek.'
    ,
      'W OBI możesz również skorzystać z wypożyczalni elektronarzędzi i sprzętu ogrodniczego w wybranych marketach – jeśli planujesz wypożyczenie na weekend z niedzielą niehandlową, zapytaj w punkcie obsługi klienta o zasady zwrotu sprzętu w poniedziałek, aby nie naliczać zbędnych opłat za dzień zamknięcia.'
    ],
    faqExtra: [
      {
        q: 'Czy dział ogrodniczy OBI jest otwarty w niedzielę niehandlową?',
        a: 'Nie. Choć w ustawie istnieje wyjątek dla kwiaciarni, dotyczy on wyłącznie placówek, w których sprzedaż kwiatów stanowi przeważającą działalność (co najmniej 40% przychodu). Markety budowlano-ogrodnicze OBI nie spełniają tego warunku i są w niedziele niehandlowe zamknięte.'
      }
    ]
  },
  {
    slug: 'bricomarche',
    name: 'Bricomarche',
    type: 'market budowlany',
    openNonTrading: 'nie',
    site: 'bricomarche.pl',
    nonTradingNote:
      'Markety budowlane Bricomarché są w niedziele niehandlowe zamknięte. Po nowelizacji ustawy obowiązującej od 1 lutego 2022 r. zamknięto furtkę „placówek pocztowych”, z której przed laty korzystała część sklepów – dziś wyjątek wymaga co najmniej 40% przychodu z usług pocztowych, czego markety budowlane nie spełniają.',
    tradingNote:
      'W niedziele handlowe markety Bricomarché otwierają się w całej Polsce, oferując artykuły budowlane, dekoracyjne, majsterkowanie i ogród. Godziny pracy ustala lokalny sklep – sprawdzisz je na bricomarche.pl.',
    extra:
      'Bricomarché należy do Grupy Muszkieterów (wraz z siecią Intermarché) i wyróżnia się obecnością głównie w mniejszych i średnich miastach, gdzie często stanowi najbliższy pełnowymiarowy market „dom i ogród”. Sieć prowadzi także sklep internetowy bricomarche.pl z możliwością dostawy kurierskiej lub odbioru w wybranym markecie w dni handlowe.',
    tips: [
      'W mniejszych miastach, gdzie Bricomarché sąsiaduje bezpośrednio z supermarketem Intermarché, w niedziele handlowe wspólny parking zapełnia się szybko już przed południem – łatwiej zaparkować zaraz po otwarciu albo po 16:00.',
      'W niedziele niehandlowe na bricomarche.pl przejrzysz aktualną gazetkę i zamówisz produkty z wysyłką kurierską albo z odbiorem w sklepie od poniedziałku.',
      'Przed weekendem z zakazem handlu pamiętaj o zakupie drobnych akcesoriów (taśm, klejów, żarówek, baterii czy podłoża do roślin) w sobotę – w niedzielę niehandlową market będzie zamknięty.'
    ,
      'Przed większym remontem zaplanowanym na weekend warto sprawdzić w lokalnym markecie Bricomarché dostępność usług dodatkowych, takich jak docinanie płyt czy mieszanie farb – w niedziele handlowe stanowiska usługowe mogą pracować w nieco krótszych godzinach niż sam market.'
    ],
    faqExtra: [
      {
        q: 'Dlaczego Bricomarché było kiedyś otwarte w niedziele, a teraz jest zamknięte?',
        a: 'Przed lutym 2022 r. część placówek korzystała z wyjątku dla placówek pocztowych. Nowelizacja ustawy wprowadziła wymóg co najmniej 40% przychodu z usług pocztowych (tzw. przeważająca działalność), co uniemożliwiło marketom budowlanym handel w niedziele niehandlowe.'
      }
    ]
  },
  {
    slug: 'intermarche',
    name: 'Intermarche',
    type: 'supermarket spożywczy',
    openNonTrading: 'nie',
    site: 'intermarche.pl',
    nonTradingNote:
      'Supermarkety Intermarché są w niedziele niehandlowe zamknięte. Podobnie jak w przypadku Bricomarché, nowelizacja ustawy z 1 lutego 2022 r. zniosła możliwość otwierania dużych sklepów spożywczych na podstawie punktu nadawania paczek – dziś handel odbywa się wyłącznie w niedziele handlowe.',
    tradingNote:
      'W niedziele handlowe supermarkety Intermarché działają normalnie, zazwyczaj w nieco krótszych godzinach niż od poniedziałku do soboty. Godziny konkretnego sklepu sprawdzisz w wyszukiwarce na intermarche.pl.',
    extra:
      'Intermarché to sieć supermarketów spożywczych Grupy Muszkieterów, prowadzona przez niezależnych przedsiębiorców głównie w średnich i mniejszych miastach. Sklepy słyną z własnych wędzarni, rozbioru mięsa na miejscu, szerokiego działu piekarniczego oraz lokalnych dostawców. W części miast przy marketach Intermarché działają również stacje paliw Intermarché – i same stacje paliw pozostają czynne także w niedziele niehandlowe (zgodnie z ustawowym wyjątkiem dla stacji paliw).',
    tips: [
      'Pamiętaj o ważnym rozróżnieniu: choć sam supermarket Intermarché jest w niedzielę niehandlową zamknięty, przymarketowa stacja paliw Intermarché (tam, gdzie istnieje) może być czynna normalnie jako stacja paliw.',
      'Ze względu na własne wędliny, mięso i tradycyjne pieczywo w piątki i soboty przed niedzielą niehandlową przy ladzie tradycyjnej tworzą się kolejki – najlepszy wybór świeżych produktów jest zazwyczaj w godzinach porannych.',
      'W wybranych miastach Intermarché oferuje usługę zakupów internetowych z odbiorem Drive – zamówienie złożone w niedzielę niehandlową odbierzesz bez wchodzenia do sklepu w wybranym oknie w poniedziałek.'
    ,
      'W niedziele handlowe w supermarketach Intermarché warto skorzystać z aplikacji i programu lojalnościowego sieci, gdzie publikowane są kupony weekendowe na świeże wędliny, pieczywo oraz produkty marek własnych. Przed świętami część sklepów wydłuża godziny pracy w piątki i soboty.'
    ],
    faqExtra: [
      {
        q: 'Czy stacja paliw Intermarché jest otwarta w niedzielę niehandlową?',
        a: 'Tak. Stacje paliw są wyłączone spod zakazu handlu na mocy art. 6 ust. 1 pkt 1 ustawy, więc stacja paliw przy markecie Intermarché może działać również wtedy, gdy sam supermarket spożywczy jest zamknięty.'
      }
    ]
  },
  {
    slug: 'jysk',
    name: 'JYSK',
    type: 'sklep meblowy',
    openNonTrading: 'nie',
    site: 'jysk.pl',
    nonTradingNote:
      'Salony JYSK są zamknięte we wszystkie niedziele niehandlowe oraz święta ustawowo wolne od pracy. Zakaz dotyczy zarówno sklepów w parkach handlowych, jak i punktów w centrach handlowych w całej Polsce.',
    tradingNote:
      'W niedziele handlowe sklepy JYSK otwierają się dla klientów, umożliwiając obejrzenie i zakup materacy, mebli, kołder, zasłon oraz mebli ogrodowych. Godziny pracy konkretnej lokalizacji sprawdzisz na jysk.pl.',
    extra:
      'JYSK to skandynawska sieć sklepów z wyposażeniem sypialni, tekstyliami domowymi, meblami i artykułami ogrodowymi, obecna w kilkuset miastach w Polsce – także w mniejszych miejscowościach, gdzie nie ma salonów IKEA. Ogromnym plusem w niedziele niehandlowe jest sklep internetowy jysk.pl z funkcją Click & Collect (rezerwacja produktu w wybranym sklepie) oraz dostawą mebli bezpośrednio do domu.',
    tips: [
      'W niedzielę niehandlową możesz na jysk.pl przejrzeć aktualną gazetkę promocyjną, sprawdzić stany magazynowe w swoim mieście i złożyć zamówienie z dostawą kurierską albo zarezerwować towar w usłudze Click & Collect z odbiorem od poniedziałku.',
      'Jeśli planujesz zakup większych gabarytów (materaca, szafy, stołu czy zestawu ogrodowego) w niedzielę handlową, sprawdź wcześniej wymiary paczek na stronie produktu, aby upewnić się, że zmieszczą się do bagażnika.',
      'W niedziele handlowe na przełomie sezonów (wiosenne meble ogrodowe oraz jesienno-zimowe kołdry i tekstylia) obsługa doradcza na dziale materacy bywa mocno zajęta – spokojniej porozmawiasz z doradcą zaraz po otwarciu sklepu.'
    ,
      'Jeśli w niedziele handlowe polujesz na obniżki w JYSK, sprawdź wcześniej gazetkę online – sieciowe kampanie rabatowe na materace, poduszki, zasłony i meble ogrodowe często kończą się właśnie w niedzielę, więc niedziela handlowa bywa ostatnim dniem promocji stacjonarnej.'
    ],
    faqExtra: [
      {
        q: 'Czy w niedzielę niehandlową można zarezerwować produkt w JYSK przez Click & Collect?',
        a: 'Tak, samą rezerwację lub zamówienie internetowe złożysz na jysk.pl w każdą niedzielę. Potwierdzenie gotowości i odbiór osobisty w sklepie stacjonarnym następują dopiero w najbliższy dzień handlowy.'
      }
    ]
  },
  {
    slug: 'lotto',
    name: 'Lotto',
    type: 'kolektura Totalizatora Sportowego',
    openNonTrading: 'częściowo',
    site: 'lotto.pl',
    plural: 'kolektury Lotto',
    pluralGen: 'kolektur Lotto',
    nonTradingNote:
      'Kolektura Lotto nie ma własnego wyjątku w ustawie o ograniczeniu handlu – o tym, czy punkt jest czynny w niedzielę niehandlową, decyduje obiekt, w którym działa. Terminale Lotto umieszczone na stacjach paliw, w otwartych kioskach z prasą, na dworcach oraz w sklepach prowadzonych osobiście przez właściciela (np. w Żabce) mogą sprzedawać zakłady również w niedziele niehandlowe. Kolektury wewnątrz zamkniętych supermarketów i galerii pozostają wtedy nieczynne.',
    tradingNote:
      'W niedziele handlowe czynne są kolektury Lotto we wszystkich lokalizacjach – zarówno samodzielne punkty w galeriach i pasażach hipermarketów, jak i terminale w sklepach oraz na stacjach paliw, w godzinach pracy danego obiektu.',
    extra:
      'W gry liczbowe Totalizatora Sportowego (Lotto, Eurojackpot, Mini Lotto, Multi Multi, Keno) można grać również przez internet na oficjalnej stronie lotto.pl oraz w aplikacji mobilnej Lotto – sprzedaż online działa całodobowo, także w niedziele niehandlowe i święta. Same losowania odbywają się według stałego harmonogramu niezależnie od zakazu handlu.',
    tips: [
      'Najprościej znaleźć czynny punkt w niedzielę niehandlową w lokalizacjach wyłączonych z zakazu: na całodobowych stacjach paliw, w otwartych sklepach franczyzowych (np. Żabka) oraz w salonikach prasowych na dworcach. Punkty w pasażach hipermarketów (Biedronka, Kaufland, Auchan) są tego dnia nieczynne.',
      'Jeśli chcesz zawrzeć zakład w dniu losowania bez szukania otwartej kolektury, skorzystaj z oficjalnego konta na lotto.pl lub aplikacji Lotto (wymagana jest pełnoletniość i jednorazowa weryfikacja tożsamości). Pamiętaj, że sprzedaż zakładów na bieżące losowanie zamyka się krótko przed losowaniem.',
      'Odbiór wygranej w niedzielę niehandlową jest możliwy w otwartym punkcie partnerskim (do limitu wypłat danej kolektury), natomiast większe wygrane wypłacane są wyłącznie w oddziałach Totalizatora Sportowego w dni robocze.'
    ],
    faqExtra: [
      {
        q: 'Czy w niedzielę niehandlową odbywają się losowania Lotto?',
        a: 'Tak. Zakaz handlu w niedziele nie dotyczy organizacji losowań ani sprzedaży zakładów online na lotto.pl. Losowania (np. Mini Lotto, Multi Multi czy Keno) odbywają się zgodnie ze stałym harmonogramem.'
      }
    ]
  },
];

export const storeBySlug = (slug: string) => STORES.find((s) => s.slug === slug);
