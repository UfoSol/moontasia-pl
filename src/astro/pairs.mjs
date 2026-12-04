// ============================================================
//  Strony zgodności par znaków zodiaku: /zgodnosc-znakow/<znak>-i-<znak>/
//  Tekst składa się z: aspektu (odległość na kole), pary żywiołów i pary jakości (krzyży).
// ============================================================

export const SIGNS = [
  { n: "Baran", gen: "Barana", ins: "Baranem", s: "baran", sym: "♈", el: "ogień", q: "kardynalny", ruler: "Mars", dates: "21.03–19.04", love: "wnosi do związku zapał, spontaniczność i odwagę, ale potrzebuje wolności i szybko się nudzi" },
  { n: "Byk", gen: "Byka", ins: "Bykiem", s: "byk", sym: "♉", el: "ziemia", q: "stały", ruler: "Wenus", dates: "20.04–20.05", love: "daje stabilność, czułość i lojalność, ale bywa uparty i zazdrosny" },
  { n: "Bliźnięta", gen: "Bliźniąt", ins: "Bliźniętami", s: "bliznieta", sym: "♊", el: "powietrze", q: "zmienny", ruler: "Merkury", dates: "21.05–20.06", love: "wnoszą lekkość, humor i rozmowy do rana, ale potrzebują różnorodności" },
  { n: "Rak", gen: "Raka", ins: "Rakiem", s: "rak", sym: "♋", el: "woda", q: "kardynalny", ruler: "Księżyc", dates: "21.06–22.07", love: "kocha opiekuńczo i głęboko, ale potrzebuje poczucia bezpieczeństwa" },
  { n: "Lew", gen: "Lwa", ins: "Lwem", s: "lew", sym: "♌", el: "ogień", q: "stały", ruler: "Słońce", dates: "23.07–22.08", love: "jest hojny, romantyczny i ciepły, ale potrzebuje podziwu" },
  { n: "Panna", gen: "Panny", ins: "Panną", s: "panna", sym: "♍", el: "ziemia", q: "zmienny", ruler: "Merkury", dates: "23.08–22.09", love: "okazuje miłość troską i konkretem, ale bywa krytyczna" },
  { n: "Waga", gen: "Wagi", ins: "Wagą", s: "waga", sym: "♎", el: "powietrze", q: "kardynalny", ruler: "Wenus", dates: "23.09–22.10", love: "wnosi romantyzm, harmonię i partnerstwo, ale unika konfliktów" },
  { n: "Skorpion", gen: "Skorpiona", ins: "Skorpionem", s: "skorpion", sym: "♏", el: "woda", q: "stały", ruler: "Pluton i Mars", dates: "23.10–21.11", love: "kocha intensywnie i namiętnie, ale potrzebuje pełnego zaufania" },
  { n: "Strzelec", gen: "Strzelca", ins: "Strzelcem", s: "strzelec", sym: "♐", el: "ogień", q: "zmienny", ruler: "Jowisz", dates: "22.11–21.12", love: "wnosi przygodę, optymizm i szczerość, ale ceni wolność ponad wszystko" },
  { n: "Koziorożec", gen: "Koziorożca", ins: "Koziorożcem", s: "koziorozec", sym: "♑", el: "ziemia", q: "kardynalny", ruler: "Saturn", dates: "22.12–19.01", love: "buduje związek na lata, odpowiedzialnie, choć emocje okazuje powściągliwie" },
  { n: "Wodnik", gen: "Wodnika", ins: "Wodnikiem", s: "wodnik", sym: "♒", el: "powietrze", q: "stały", ruler: "Uran i Saturn", dates: "20.01–18.02", love: "jest przyjacielem i partnerem, oryginalnym i niezależnym, ale potrzebuje przestrzeni" },
  { n: "Ryby", gen: "Ryb", ins: "Rybami", s: "ryby", sym: "♓", el: "woda", q: "zmienny", ruler: "Neptun i Jowisz", dates: "19.02–20.03", love: "kochają marzycielsko, czule i z ogromną empatią, ale łatwo je zranić" },
];

// odległość na kole zodiaku (0–6)
export const ASPECTS = [
  { n: "ten sam znak", s: 78, d: "Rozumiecie się bez słów, bo macie ten sam temperament i podobne potrzeby. To jak patrzenie w lustro: łatwo o bliskość, ale też o wzmacnianie nawzajem swoich słabości." },
  { n: "znaki sąsiednie", s: 58, d: "Sąsiednie znaki różnią się żywiołem i rytmem bardziej, niż się wydaje. Taki związek uczy ciekawości i cierpliwości, bo każde z Was ma inne odruchy i potrzeby." },
  { n: "sekstyl", s: 84, d: "Sekstyl to aspekt przyjaźni i łatwej współpracy. Wasze żywioły się wspierają, dlatego razem łatwo planować, rozmawiać i działać." },
  { n: "kwadratura", s: 52, d: "Kwadratura oznacza silne przyciąganie i silne tarcia. Macie inne priorytety i inny sposób działania, co iskrzy w dobrym i złym sensie. Taki związek uczy kompromisu i mocno rozwija oboje." },
  { n: "trygon", s: 93, d: "Trygon to najharmonijniejszy aspekt w astrologii. Macie ten sam żywioł, więc podobnie czujecie, myślicie i reagujecie. Łatwo Wam się porozumieć i razem odpocząć." },
  { n: "kwinkunks", s: 48, d: "Kwinkunks łączy znaki, które nadają na innych falach. Często się nie rozumiecie, choć coś Was do siebie ciągnie. Ten związek wymaga świadomego dopasowania i dużo rozmów." },
  { n: "opozycja", s: 74, d: "Opozycja to przyciąganie przeciwieństw. Każde z Was ma to, czego brakuje drugiemu. Gdy znajdziecie równowagę, uzupełniacie się idealnie, a gdy nie, przeciągacie linę." },
];

// para żywiołów (klucz: posortowane nazwy)
export const ELEMENTS = {
  "ogień+ogień": { love: "Dużo pasji, spontaniczności i wspólnych przygód. Nie ma nudy, ale bywa też gorąco w kłótniach.", friend: "Najlepsi kompani do wyjazdów, sportu i szalonych pomysłów.", work: "Razem zapalacie się do projektów, ale ktoś musi pilnować szczegółów i terminów.", chall: "rywalizacja i walka o to, kto prowadzi", tip: "Dawajcie sobie nawzajem scenę i wybierajcie, o co naprawdę warto się kłócić.", f: 82, w: 70 },
  "ziemia+ziemia": { love: "Spokój, lojalność i wspólne budowanie: dom, oszczędności, plany na lata. Uczucie rośnie powoli, ale jest trwałe.", friend: "Przyjaźń, na której można polegać w każdej sytuacji.", work: "Świetny duet: rzetelny, zorganizowany i skuteczny.", chall: "rutyna i brak spontaniczności", tip: "Co jakiś czas zróbcie coś zupełnie nieplanowanego.", f: 84, w: 92 },
  "powietrze+powietrze": { love: "Rozmowy do rana, wspólne pasje, lekkość i dużo śmiechu. Łączy Was przede wszystkim umysł i ciekawość świata.", friend: "Przyjaźń pełna rozmów, pomysłów i wspólnych znajomych.", work: "Mnóstwo idei i świetna komunikacja, gorzej z doprowadzaniem spraw do końca.", chall: "ucieczka od emocji w analizowanie i brak głębi", tip: "Mówcie nie tylko o tym, co myślicie, ale też o tym, co czujecie.", f: 90, w: 72 },
  "woda+woda": { love: "Głęboka więź emocjonalna, intuicja i czułość. Rozumiecie się bez słów i czujecie nawzajem swoje nastroje.", friend: "Przyjaźń, w której można płakać i śmiać się bez wstydu.", work: "Dobre wyczucie ludzi i atmosfera, ale trudniej o twarde decyzje.", chall: "huśtawki nastrojów i zamykanie się w sobie", tip: "Gdy emocje rosną, nazwijcie je na głos, zanim zamienią się w milczenie.", f: 86, w: 68 },
  "ogień+powietrze": { love: "Powietrze podsyca ogień: dużo inspiracji, flirtu i wspólnej energii. To para, która nie przestaje się sobą ciekawić.", friend: "Przyjaźń pełna pomysłów i spontanicznych planów.", work: "Wizja i komunikacja w jednym. Dobrze sprawdzicie się w projektach kreatywnych.", chall: "brak stabilności i odkładanie poważnych spraw", tip: "Dodajcie do związku trochę planu i wspólnych zobowiązań.", f: 88, w: 78 },
  "ogień+ziemia": { love: "Ogień daje zapał, ziemia stabilność. Możecie się świetnie uzupełniać, choć macie zupełnie inne tempo.", friend: "Przyjaźń z różnicami: jedno ciągnie do przygody, drugie do konkretu.", work: "Pomysł plus wykonanie, jeśli tylko uszanujecie swoje tempo.", chall: "konflikt tempa: pośpiech kontra ostrożność", tip: "Ustalcie, w czym prowadzi ogień, a w czym ziemia.", f: 60, w: 74 },
  "ogień+woda": { love: "Silne emocje i namiętność, ale też ryzyko, że ogień wyparuje wodę albo woda zgasi ogień. Związek intensywny i pełen kontrastów.", friend: "Przyjaźń, która wymaga delikatności i wyczucia.", work: "Energia i intuicja mogą się uzupełniać, ale łatwo o urażone uczucia.", chall: "bezpośredniość ognia rani wrażliwość wody", tip: "Ogień: mów łagodniej. Woda: mów wprost, czego potrzebujesz.", f: 58, w: 60 },
  "powietrze+ziemia": { love: "Głowa w chmurach spotyka nogi na ziemi. Możecie się wiele nauczyć, ale potrzebujecie cierpliwości do swoich różnic.", friend: "Przyjaźń, w której jedno wnosi pomysły, a drugie zdrowy rozsądek.", work: "Idee i ich realizacja: dobry duet, jeśli szanujecie swoje role.", chall: "zmienność powietrza kontra potrzeba stabilności ziemi", tip: "Znajdźcie stałe rytuały, a w nich miejsce na nowości.", f: 62, w: 76 },
  "powietrze+woda": { love: "Rozum spotyka uczucia. Fascynujecie się sobą nawzajem, ale często mówicie innymi językami.", friend: "Przyjaźń pełna głębokich rozmów, choć bywa nierówna.", work: "Kreatywność i empatia, ale trudniej o konkret.", chall: "chłodna logika rani wrażliwość, a emocje męczą rozum", tip: "Słuchajcie, by zrozumieć, a nie by od razu odpowiedzieć.", f: 64, w: 62 },
  "woda+ziemia": { love: "Woda daje czułość, ziemia bezpieczeństwo. To jedna z najbardziej opiekuńczych par: razem tworzycie ciepły, spokojny dom.", friend: "Przyjaźń pełna troski i wsparcia.", work: "Intuicja i praktyczność: dobrze się uzupełniacie.", chall: "zastój i zbyt duże przywiązanie do tego, co znane", tip: "Wspierajcie się nawzajem w zmianach, a nie tylko w stabilizacji.", f: 86, w: 84 },
};

// jakości (krzyże)
export const QUALITIES = {
  "kardynalny+kardynalny": "Oboje jesteście znakami kardynalnymi: lubicie inicjować i prowadzić. Ustalcie, kto za co odpowiada, bo inaczej będziecie walczyć o ster.",
  "stały+stały": "Oboje jesteście znakami stałymi: wytrwałymi, ale i upartymi. Gdy się zgadzacie, jesteście nie do ruszenia. Gdy się spieracie, nikt nie chce ustąpić.",
  "zmienny+zmienny": "Oboje jesteście znakami zmiennymi: elastycznymi i otwartymi na nowe. Łatwo się dopasowujecie, ale brakuje Wam czasem kotwicy i konsekwencji.",
  "kardynalny+stały": "Znak kardynalny zaczyna, a stały wytrwale kontynuuje. To dobry podział ról, o ile kardynalny nie będzie poganiał, a stały nie będzie blokował zmian.",
  "kardynalny+zmienny": "Znak kardynalny nadaje kierunek, a zmienny potrafi się do niego elastycznie dopasować. Uważajcie tylko, by jedno nie decydowało zawsze za oboje.",
  "stały+zmienny": "Znak stały daje stabilność, a zmienny różnorodność. Jedno potrzebuje przewidywalności, drugie zmian, więc warto szukać złotego środka.",
};

export const pairKey = (a, b) => [a, b].sort().join("+");
export const pairSlug = (i, j) => { const [x, y] = i <= j ? [i, j] : [j, i]; return `${SIGNS[x].s}-i-${SIGNS[y].s}`; };
export function aspectIndex(i, j) { let k = Math.abs(i - j); return k > 6 ? 12 - k : k; }
