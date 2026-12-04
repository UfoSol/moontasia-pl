// Moontasia — matryca przeznaczenia, matryca partnerska i ascendent (wspólne dla /matryca/ i /ascendent/)
/*CALC_START*/
"use strict";
// ================= REDUKCJA NUMEROLOGICZNA (metoda Ladini: 1-22) =================
function red22(n){
  while(n>22){ n = String(n).split("").reduce((s,d)=>s+ +d,0); }
  return n;
}
function digitSum(n){ return String(n).split("").reduce((s,d)=>s+ +d,0); }

// ================= MATRYCA Z DATY =================
// d,m,y — dzień, miesiąc, rok urodzenia
function computeMatrixFromABC(A,B,C){
  const M = {};
  M.A = A; M.B = B; M.C = C;
  M.D = red22(A+B+C);                 // karma wcieleń
  M.E = red22(M.A+M.B+M.C+M.D);       // centrum — strefa komfortu
  // kwadrat rodowy (przekątne)
  M.F = red22(M.A+M.B);               // lewy górny  (linia męska)
  M.G = red22(M.B+M.C);               // prawy górny (linia żeńska)
  M.H = red22(M.C+M.D);               // prawy dolny (linia męska) — baza miłości/pieniędzy
  M.I = red22(M.A+M.D);               // lewy dolny  (linia żeńska) — początek ogona karmicznego
  // punkty wewnętrzne na osiach (X1 przy centrum, X2 bliżej krawędzi)
  for(const k of ["A","B","C","D"]){
    M[k+"1"] = red22(M[k]+M.E);
    M[k+"2"] = red22(M[k]+M[k+"1"]);
  }
  // ogon karmiczny: I — (I+D) — D
  M.KT2 = red22(M.I + M.D);
  // linia miłości i pieniędzy (strefa między D i C, baza = H)
  M.LOVE  = red22(M.D1 + M.H);   // serce ♥ : czego dusza szuka w relacjach
  M.MONEY = red22(M.C1 + M.H);   // $ : kanał dostatku
  // przeznaczenia
  M.SKY   = red22(M.B + M.D);            // Niebo — zadanie duchowe
  M.EARTH = red22(M.A + M.C);            // Ziemia — zadanie materialne
  M.P_PERSONAL = red22(M.SKY + M.EARTH); // przeznaczenie osobiste (do ~40 r.ż.)
  M.MLINE = red22(M.F + M.H);            // energia linii męskiej rodu
  M.FLINE = red22(M.G + M.I);            // energia linii żeńskiej rodu
  M.P_SOCIAL = red22(M.MLINE + M.FLINE); // przeznaczenie społeczne (40-60)
  M.P_SPIRIT = red22(M.P_PERSONAL + M.P_SOCIAL); // duchowe / ogólne (60+)
  M.P_PLANET = red22(M.P_SOCIAL + M.P_SPIRIT);   // planetarne
  // mapa zdrowia — czakry (fizyka: oś A->E->C, energia: oś B->E->D)
  const ch = [
    ["Sahasrara","korona — misja, duchowość", M.A,  M.B ],
    ["Adżna","trzecie oko — intuicja, jasność", M.A2, M.B2],
    ["Wiszudha","gardło — komunikacja, prawda", M.A1, M.B1],
    ["Anahata","serce — miłość, wdzięczność",  M.E,  M.E ],
    ["Manipura","splot słoneczny — status, siła woli", M.C1, M.D1],
    ["Swadhistana","sakralna — przyjemność, twórczość", M.C2, M.D2],
    ["Muladhara","korzeń — ciało, bezpieczeństwo", M.C,  M.D ]
  ];
  M.health = ch.map(r=>({chakra:r[0], desc:r[1], f:r[2], e:r[3], emo:red22(r[2]+r[3])}));
  M.healthTotal = {
    f:   red22(M.health.reduce((s,r)=>s+r.f,0)),
    e:   red22(M.health.reduce((s,r)=>s+r.e,0)),
    emo: red22(M.health.reduce((s,r)=>s+r.emo,0))
  };
  // cykle życia: obwód zgodnie z ruchem wskazówek od A(0 lat)
  const ring = ["A","F","B","G","C","H","D","I"]; // 0,10,20,...,70
  M.cycles = [];
  for(let i=0;i<8;i++){
    const P = M[ring[i]], Q = M[ring[(i+1)%8]];
    const mid = red22(P+Q);
    M.cycles.push({age:i*10, arc:P, sub:[ {age:i*10+2.5, arc:red22(P+mid)},
                                          {age:i*10+5,   arc:mid},
                                          {age:i*10+7.5, arc:red22(mid+Q)} ]});
  }
  return M;
}
function computeMatrix(d,m,y){
  const A = red22(d), B = red22(m), C = red22(digitSum(y));
  return computeMatrixFromABC(A,B,C);
}
// matryca partnerska — z połączonych energii bazowych dwóch osób
function computePartnerMatrix(M1,M2){
  return computeMatrixFromABC(red22(M1.A+M2.A), red22(M1.B+M2.B), red22(M1.C+M2.C));
}
// wspólne arkany dwóch matryc (na kluczowych pozycjach)
const KEYPOINTS = ["A","B","C","D","E","F","G","H","I","A1","A2","B1","B2","C1","C2","D1","D2","LOVE","MONEY","SKY","EARTH","P_PERSONAL","P_SOCIAL","P_SPIRIT","P_PLANET"];
function sharedArcana(M1,M2){
  const s1 = new Set(KEYPOINTS.map(k=>M1[k])), out=[];
  const seen = new Set();
  for(const k of KEYPOINTS){ const v=M2[k]; if(s1.has(v)&&!seen.has(v)){seen.add(v);out.push(v);} }
  return out.sort((a,b)=>a-b);
}

// ================= ASTRONOMIA: ASCENDENT =================
const D2R = Math.PI/180, R2D = 180/Math.PI;
function norm360(x){ x%=360; return x<0?x+360:x; }
// Dzień juliański z czasu UT
function julianDay(y,mo,d,hUT){
  if(mo<=2){ y-=1; mo+=12; }
  const A = Math.floor(y/100), B = 2 - A + Math.floor(A/4);
  return Math.floor(365.25*(y+4716)) + Math.floor(30.6001*(mo+1)) + d + B - 1524.5 + hUT/24;
}
// Czas gwiazdowy Greenwich (stopnie) — IAU 1982 (Meeus 12.4)
function gmstDeg(jd){
  const T = (jd-2451545.0)/36525;
  return norm360(280.46061837 + 360.98564736629*(jd-2451545.0) + 0.000387933*T*T - T*T*T/38710000);
}
// nachylenie ekliptyki
function obliquityDeg(jd){
  const T=(jd-2451545.0)/36525;
  return 23.4392911111 - 0.0130041667*T - 1.638889e-7*T*T + 5.036111e-7*T*T*T;
}
// Ascendent: dług. ekliptyczna (0-360). ramc/lat w stopniach.
function ascendantDeg(ramc, lat, eps){
  const RA=ramc*D2R, E=eps*D2R, PHI=lat*D2R;
  const y = Math.cos(RA);
  const x = -(Math.sin(RA)*Math.cos(E) + Math.tan(PHI)*Math.sin(E));
  return norm360(Math.atan2(y,x)*R2D);
}
// Medium Coeli
function mcDeg(ramc, eps){
  const RA=ramc*D2R, E=eps*D2R;
  return norm360(Math.atan2(Math.sin(RA), Math.cos(RA)*Math.cos(E))*R2D);
}
// przybliżona długość ekliptyczna Słońca (dokładność ~0.01°)
function sunLongitudeDeg(jd){
  const n = jd-2451545.0;
  const L = norm360(280.460 + 0.9856474*n);
  const g = norm360(357.528 + 0.9856003*n)*D2R;
  return norm360(L + 1.915*Math.sin(g) + 0.020*Math.sin(2*g));
}
// pełne obliczenie: lokalna data/czas + strefa (h) + współrzędne
function computeAscendant(y,mo,d,hh,mm,utcOffset,lat,lon){
  const hUT = hh + mm/60 - utcOffset;
  const jd = julianDay(y,mo,d,hUT);
  const lst = norm360(gmstDeg(jd) + lon);   // czas gwiazdowy lokalny = RAMC
  const eps = obliquityDeg(jd);
  const asc = ascendantDeg(lst, lat, eps);
  const mc  = mcDeg(lst, eps);
  const sun = sunLongitudeDeg(jd);
  return {jd, lst, eps, asc, mc, sun};
}
const ZODIAC = ["Baran","Byk","Bliźnięta","Rak","Lew","Panna","Waga","Skorpion","Strzelec","Koziorożec","Wodnik","Ryby"];
const ZODIAC_SYM = ["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"];
function zodiacOf(lon){
  const i = Math.floor(norm360(lon)/30);
  const deg = norm360(lon) - i*30;
  return {index:i, name:ZODIAC[i], sym:ZODIAC_SYM[i]+"︎", deg:deg};
}
/*CALC_END*/

// ================= DANE: 22 ARKANY (opisy PL) =================
const ARKANA = {
 1:{name:"Mag",kw:"inicjatywa · wola · tworzenie",
   opis:"Energia pioniera i twórcy. Umiejętność zaczynania od zera, przekuwania pomysłu w czyn, komunikatywność i spryt.",
   plus:"pewność siebie, liderowanie, łatwość nauki i komunikacji, pomysłowość",
   minus:"rozpoczynanie bez kończenia, manipulacja, egocentryzm, chaos",
   love:"W relacji potrzebuje inicjatywy i świeżości; nudę traktuje jak zagrożenie.",
   money:"Zarabia na własnych pomysłach, komunikacji, sprzedaży, nowych projektach.",
   health:"Napięcia głowy i układu nerwowego przy rozproszeniu energii."},
 2:{name:"Kapłanka",kw:"intuicja · tajemnica · wiedza",
   opis:"Głęboka intuicja i dostęp do wiedzy „między wierszami”. Energia mentora, powiernika, badacza tajemnic.",
   plus:"empatia, mądrość, spokój, zdolności analityczne i ezoteryczne",
   minus:"zamknięcie w sobie, nieufność, tłumienie emocji, pasywność",
   love:"Potrzebuje głębi i zaufania; ucieka od powierzchownych relacji.",
   money:"Dostatek przez wiedzę: nauczanie, doradztwo, analiza, praca z informacją.",
   health:"Wrażliwy układ hormonalny i nerwowy; ważny kontakt z wodą i odpoczynek."},
 3:{name:"Cesarzowa",kw:"obfitość · twórczość · opieka",
   opis:"Energia płodności w każdym sensie: tworzenia, piękna, dbania o innych. Naturalna gospodyni życia.",
   plus:"ciepło, kreatywność, estetyka, hojność, umiejętność „pomnażania”",
   minus:"nadopiekuńczość, rozrzutność, lenistwo, uzależnianie innych od siebie",
   love:"Kocha przez troskę; musi uważać, by nie „matkować” partnerowi.",
   money:"Pieniądze z twórczości, urody, designu, gastronomii, opieki.",
   health:"Strefa gardła i tarczycy oraz kobieca sfera ciała wymagają uwagi."},
 4:{name:"Cesarz",kw:"struktura · władza · odpowiedzialność",
   opis:"Energia budowniczego systemów: porządek, zasady, strategia, ochrona bliskich. Urodzony menedżer.",
   plus:"odpowiedzialność, konsekwencja, zdolności organizacyjne, stabilność",
   minus:"despotyzm, sztywność, kontrola, pracoholizm",
   love:"Daje bezpieczeństwo, lecz musi oddać część kontroli partnerowi.",
   money:"Dostatek przez struktury: zarządzanie, własna firma, nieruchomości.",
   health:"Napięcia kręgosłupa, serca i ciśnienia przy nadmiernej kontroli."},
 5:{name:"Kapłan",kw:"tradycja · nauczanie · autorytet",
   opis:"Most między wiedzą a ludźmi. Energia nauczyciela, mentora, strażnika wartości i tradycji rodu.",
   plus:"mądrość, etyka, zdolności pedagogiczne, szacunek otoczenia",
   minus:"dogmatyzm, moralizowanie, konserwatyzm blokujący rozwój",
   love:"Ceni rytuały i wierność; związek traktuje jak świętość.",
   money:"Edukacja, doradztwo, prawo, praca z instytucjami.",
   health:"Strefa uszu, gardła i barków; potrzebna elastyczność ciała i poglądów."},
 6:{name:"Kochankowie",kw:"wybór · miłość · wartości",
   opis:"Energia relacji i wyboru serca. Zadanie: nauczyć się wybierać w zgodzie ze sobą i kochać bez uzależnienia.",
   plus:"urok, ciepło, umiejętność łączenia ludzi, dyplomacja",
   minus:"niezdecydowanie, uzależnienie od relacji, życie cudzym życiem",
   love:"Relacje są głównym polem nauki; ważna równowaga „daję–biorę”.",
   money:"Praca z ludźmi i dla ludzi: partnerstwa, HR, sztuka, piękno.",
   health:"Płuca, ramiona, układ nerwowy; szkodzi życie w rozdarciu."},
 7:{name:"Rydwan",kw:"determinacja · ruch · zwycięstwo",
   opis:"Energia zdobywcy: cel, kierunek, dynamika. Życie nagradza ruch, karze stagnację.",
   plus:"siła woli, odwaga, skuteczność, szybkie decyzje",
   minus:"agresja, pośpiech, „jazda po ludziach”, wypalenie",
   love:"Potrzebuje wspólnych celów i przygód; rutyna gasi uczucie.",
   money:"Sport, transport, sprzedaż, projekty wymagające tempa i odwagi.",
   health:"Urazy, mięśnie, głowa; konieczne mądre dawkowanie adrenaliny."},
 8:{name:"Sprawiedliwość",kw:"równowaga · prawo · karma",
   opis:"Energia wagi karmicznej: co dajesz, to wraca. Zadanie: uczciwość wobec siebie i świata, porządek w sprawach.",
   plus:"uczciwość, obiektywizm, precyzja, zmysł prawny",
   minus:"osądzanie, perfekcjonizm, chłód emocjonalny, rozliczanie innych",
   love:"Związek musi być fair; długo pamięta niesprawiedliwość.",
   money:"Prawo, finanse, audyt, administracja; dostatek przez rzetelność.",
   health:"Nerki i równowaga płynów; szkodzi tłumiony gniew."},
 9:{name:"Pustelnik",kw:"mądrość · analiza · samotność",
   opis:"Energia mędrca: potrzeba ciszy, zgłębiania, bycia ekspertem. Światło dla innych, gdy sam przejdzie swoją drogę.",
   plus:"głębia, wiedza, niezależność, umiejętność doradzania",
   minus:"izolacja, zgorzknienie, wyższościowość, lęk przed bliskością",
   love:"Potrzebuje przestrzeni; bliskość buduje powoli, ale trwale.",
   money:"Ekspert, badacz, specjalista wąskiej dziedziny, praca solo.",
   health:"Stawy, kości, wzrok; ruch i światło słoneczne są lekarstwem."},
 10:{name:"Koło Fortuny",kw:"zmiana · cykle · szczęście",
   opis:"Energia losu w ruchu: wzloty i zakręty. Zadanie: płynąć z cyklami zamiast się ich bać.",
   plus:"szczęśliwe zbiegi okoliczności, adaptacja, optymizm",
   minus:"huśtawka losu, hazardowość, bierne czekanie na szczęście",
   love:"Relacja przechodzi cykle; kryzys bywa początkiem nowego etapu.",
   money:"Dochody falują; ważna poduszka finansowa i dywersyfikacja.",
   health:"Cykliczność formy; wsparciem regularny rytm dnia."},
 11:{name:"Siła",kw:"energia · odwaga · witalność",
   opis:"Ogromny zapas siły życiowej i charyzmy. Zadanie: kierować moc na tworzenie, nie na walkę.",
   plus:"witalność, magnetyzm, opiekuńcza siła, wytrwałość",
   minus:"tłumiona złość, dominacja, nadużywanie ciała, brawura",
   love:"Namiętność i lojalność; musi uważać na siłowe rozwiązania.",
   money:"Duże projekty, sport, produkcja — tam, gdzie trzeba mocy.",
   health:"Silny organizm, ale eksploatowany; ruch to konieczność."},
 12:{name:"Wisielec",kw:"ofiarność · perspektywa · zawieszenie",
   opis:"Energia innego spojrzenia: widzi to, czego nie widzą inni. Zadanie: służyć bez poświęcania siebie.",
   plus:"empatia, twórcza wyobraźnia, duchowość, nieszablonowość",
   minus:"rola ofiary, bierność, „zawieszenie” w życiu, brak granic",
   love:"Skłonność do poświęceń; musi nauczyć się mówić „nie”.",
   money:"Pomaganie, sztuka, medycyna, wolontariat — z godziwą zapłatą!",
   health:"Limfa, stopy, sen; szkodzi rola męczennika."},
 13:{name:"Śmierć",kw:"transformacja · zakończenia · odnowa",
   opis:"Energia przemiany: umiejętność zamykania etapów i rodzenia się na nowo. Feniks matrycy.",
   plus:"siła przetrwania, głębokie zmiany, uwalnianie starego",
   minus:"lęk przed zmianą, trzymanie martwych spraw, kryzysy",
   love:"Relacje przechodzą metamorfozy; koniec bywa nowym początkiem.",
   money:"Restrukturyzacje, kryzysowe zarządzanie, transformacja biznesów.",
   health:"Regeneracja ponadprzeciętna, ale potrzebuje domknięcia stresu."},
 14:{name:"Umiarkowanie",kw:"harmonia · uzdrawianie · równowaga",
   opis:"Energia alchemika równowagi: łagodzenie konfliktów, uzdrawianie, spokój. Anioł matrycy.",
   plus:"takt, cierpliwość, zdolności uzdrawiania, dyplomacja",
   minus:"unikanie konfliktów za wszelką cenę, odkładanie życia na później",
   love:"Buduje spokojną, dojrzałą bliskość; ucieka od dramatów.",
   money:"Medycyna, terapia, mediacje, praca „łącząca” ludzi i światy.",
   health:"Naturalna równowaga; kluczowa jakość snu i rytm."},
 15:{name:"Diabeł",kw:"materia · pokusy · magnetyzm",
   opis:"Energia materii i przyciągania: pieniądze, ciało, wpływ. Zadanie: korzystać, nie dać się zniewolić.",
   plus:"magnetyzm, zaradność finansowa, poczucie humoru, seksualność",
   minus:"uzależnienia, toksyczne relacje, manipulacja, chciwość",
   love:"Silne przyciąganie fizyczne; granica między pasją a uzależnieniem.",
   money:"Duży potencjał finansowy: biznes, inwestycje, marketing.",
   health:"Podatność na używki i przeciążenia zmysłów; potrzebny umiar."},
 16:{name:"Wieża",kw:"przełom · wyzwolenie · odbudowa",
   opis:"Energia burzenia fałszywych konstrukcji: nagłe zmiany, które uwalniają. Po burzy zawsze odbudowa.",
   plus:"odwaga zmian, oczyszczanie, budowanie od nowa na prawdzie",
   minus:"życie od kryzysu do kryzysu, destrukcja, uparte podtrzymywanie ruin",
   love:"Relacje oparte na prawdzie przetrwają; fasadowe runą.",
   money:"Zyski z odbudowy: remonty, restrukturyzacja, nieruchomości.",
   health:"Nagłe przesilenia; profilaktyka i badania są kluczowe."},
 17:{name:"Gwiazda",kw:"nadzieja · inspiracja · rozpoznawalność",
   opis:"Energia gwiazdy przewodniej: talent, który ma świecić publicznie. Wiara w przyszłość i inspirowanie innych.",
   plus:"charyzma, kreatywność, popularność, optymizm",
   minus:"życie w chmurach, próżność, uzależnienie od uznania",
   love:"Potrzebuje podziwu i wspólnych marzeń.",
   money:"Scena, media, marka osobista, projekty „z widownią”.",
   health:"Układ nerwowy wrażliwy na krytykę; wsparciem twórcza ekspresja."},
 18:{name:"Księżyc",kw:"intuicja · wyobraźnia · lęki",
   opis:"Energia głębin psychiki: sny, intuicja, magnetyzm emocjonalny. Zadanie: odróżniać intuicję od lęku.",
   plus:"intuicja, empatia, wyobraźnia, zdolności psychologiczne",
   minus:"lęki, iluzje, zależność emocjonalna, manipulacje",
   love:"Głęboka więź emocjonalna; ryzyko zazdrości i domysłów.",
   money:"Psychologia, sztuka, praca nocna, morze/woda; ostrożnie z iluzjami finansowymi.",
   health:"Sen, hormony, psychosomatyka; kluczowa higiena emocji."},
 19:{name:"Słońce",kw:"radość · sukces · charyzma",
   opis:"Energia światła: naturalna radość, dziecięca szczerość i dar rozświetlania innych. Sukces przez bycie sobą.",
   plus:"optymizm, popularność, twórczość, szczęście „samo przychodzi”",
   minus:"egocentryzm, gwiazdorzenie, wypalenie od nadmiaru aktywności",
   love:"Ciepły, otwarty partner; potrzebuje uwagi jak słońca.",
   money:"Własna marka, praca z dziećmi, sztuka, wszystko „na scenie”.",
   health:"Serce i oczy; energia wraca w słońcu i zabawie."},
 20:{name:"Sąd",kw:"powołanie · ród · przebudzenie",
   opis:"Energia przebudzenia i rodu: silna więź z przodkami, dar widzenia szerokiego obrazu, misja ponadosobista.",
   plus:"mądrość rodu, intuicja duchowa, umiejętność odradzania się",
   minus:"obciążenia rodowe, życie przeszłością, osądzanie",
   love:"Rodzina to świętość; ważne oddzielenie swojej drogi od wzorców rodu.",
   money:"Biznes rodzinny, historia, praca z przeszłością i dziedzictwem.",
   health:"Skłonności dziedziczne — warto znać historię zdrowia rodziny."},
 21:{name:"Świat",kw:"spełnienie · podróże · szeroka skala",
   opis:"Energia sukcesu na wielką skalę: świat jest domem. Dar łączenia kultur, ludzi i projektów.",
   plus:"otwartość, języki i podróże, dyplomacja, projekty międzynarodowe",
   minus:"rozproszenie po świecie, brak zakorzenienia, wieczne „jeszcze nie teraz”",
   love:"Partner-towarzysz podróży; związek nie może być klatką.",
   money:"Handel zagraniczny, turystyka, projekty globalne.",
   health:"Dobra kondycja; wyzwaniem regularność przy zmianach stref i rytmów."},
 22:{name:"Głupiec",kw:"wolność · spontaniczność · nowy start",
   opis:"Energia wiecznego początku: lekkość, humor, gotowość na skok w nieznane. Duchowa wolność.",
   plus:"spontaniczność, radość życia, brak lęku, świeże spojrzenie",
   minus:"nieodpowiedzialność, ryzykanctwo, niedojrzałość, chaos",
   love:"Lekkość i zabawa; dojrzałość przychodzi z czasem.",
   money:"Nietypowe źródła dochodu, startupy, praca bez sztywnych ram.",
   health:"Dużo energii, mało rozwagi — uwaga na urazy i używki."}
};

// ================= OPISY POZYCJI MATRYCY =================
const POS = {
 A:{t:"A — Portret / Charakter (dzień urodzenia)",d:"Kim jesteś na pierwszy rzut oka: charakter, sposób działania, energia, z którą przyszedłeś. Punkt startu życia (0 lat). To także Twój główny talent osobisty."},
 B:{t:"B — Talenty duchowe (miesiąc urodzenia)",d:"Dary „od nieba”: emocjonalność, talenty wrodzone, portret duchowy. Energia aktywna szczególnie ok. 20. roku życia. Pokazuje, co masz rozwijać mimo przeszkód."},
 C:{t:"C — Zadanie życiowe (rok urodzenia)",d:"Kim chcesz się stać i czego nauczyć w tym wcieleniu. Energia widoczna ok. 40. roku życia. Wskazuje obszar samorealizacji i cel, do którego prowadzi droga."},
 D:{t:"D — Karma przeszłych wcieleń",d:"Suma A+B+C. Bagaż i mądrość poprzednich wcieleń, zadania niedokończone. Energia dochodzi do głosu ok. 60. roku życia. Dolny punkt ogona karmicznego."},
 E:{t:"E — Centrum: strefa komfortu / esencja",d:"Najważniejszy punkt matrycy — suma wszystkich energii bazowych. Twój „tryb domyślny”, główna lekcja życia i energia, którą emanujesz na co dzień."},
 F:{t:"F — Ród: talent linii męskiej (duchowy)",d:"Lewy górny róg kwadratu rodowego (A+B). Talenty i zadania przekazane po linii ojca — sfera ducha, wiedzy i charakteru. Aktywny ok. 10. roku życia."},
 G:{t:"G — Ród: talent linii żeńskiej (duchowy)",d:"Prawy górny róg (B+C). Dary i wzorce po linii matki — relacje, emocje, intuicja. Energia wieku ok. 30 lat."},
 H:{t:"H — Ród: zadanie linii męskiej (materialne)",d:"Prawy dolny róg (C+D). Materialne wzorce rodu: praca, pieniądze, status. Baza linii miłości i pieniędzy. Energia wieku ok. 50 lat."},
 I:{t:"I — Ród: zadanie linii żeńskiej / początek ogona karmicznego",d:"Lewy dolny róg (A+D). Karmiczne obciążenia i dary rodu, które najsilniej wpływają na podświadomość. Pierwszy punkt ogona karmicznego. Wiek ok. 70 lat."},
 A1:{t:"A1 — Wewnętrzny punkt linii charakteru",d:"Fizyka czakry gardła (Wiszudha): jak wyrażasz siebie w działaniu. Ukryta warstwa Twojego portretu — to, co ujawnia się w bliskim kontakcie."},
 A2:{t:"A2 — Punkt komunikacji ze światem",d:"Fizyka trzeciego oka (Adżna): sposób postrzegania rzeczywistości i podejmowania decyzji na poziomie działania."},
 B1:{t:"B1 — Wewnętrzny punkt talentów",d:"Energia czakry gardła: jak komunikujesz swoje emocje i talenty. Warstwa emocjonalna bliskich relacji."},
 B2:{t:"B2 — Punkt intuicji",d:"Energia trzeciego oka: jakość intuicji i wyobraźni; to, jak „czytasz” świat sercem."},
 C1:{t:"C1 — Wewnętrzny punkt zadania (fizyka Manipury)",d:"Siła woli, status i sprawczość w drodze do celu życiowego. Jak realnie działasz, by stać się tym, kim chcesz być."},
 C2:{t:"C2 — Punkt przyjemności (fizyka Swadhistany)",d:"Radość ciała i tworzenia na drodze do celu: co daje Ci paliwo i przyjemność w działaniu."},
 D1:{t:"D1 — Wewnętrzny punkt karmy (energia Manipury)",d:"Emocjonalne wzorce władzy i statusu wyniesione z przeszłości. Współtworzy linię miłości."},
 D2:{t:"D2 — Punkt emocji z przeszłości (energia Swadhistany)",d:"Podświadome wzorce przyjemności i relacji. Pokazuje, jak karma przejawia się w emocjach."},
 KT2:{t:"Ogon karmiczny — punkt środkowy (I+D)",d:"Łącznik ogona karmicznego: jak karmiczna lekcja rodu (I) przejawia się w codziennych schematach, zanim domknie się w karmie osobistej (D)."},
 LOVE:{t:"♥ Linia miłości",d:"Czego Twoja dusza naprawdę szuka w relacjach, jaki wzorzec partnerstwa powtarzasz i co uzdrawia Twoje życie uczuciowe. Czytaj razem z punktami D1 i H."},
 MONEY:{t:"$ Linia pieniędzy",d:"Twój kanał dostatku: skąd naturalnie płyną pieniądze, co je blokuje (cień arkanu) i co otwiera przepływ (jego jasna strona). Czytaj razem z punktami C1 i H."},
 SKY:{t:"Niebo — zadanie duchowe",d:"Pionowa oś matrycy (B+D): wewnętrzna przemiana, której masz dokonać. Część przeznaczenia osobistego."},
 EARTH:{t:"Ziemia — zadanie materialne",d:"Pozioma oś matrycy (A+C): wkład w świat materialny, praktyczna misja. Część przeznaczenia osobistego."},
 P_PERSONAL:{t:"Przeznaczenie osobiste (do ~40 r.ż.)",d:"Niebo + Ziemia. Główna lekcja pierwszej połowy życia: budowanie siebie, gromadzenie doświadczeń i narzędzi."},
 P_SOCIAL:{t:"Przeznaczenie społeczne (40–60 lat)",d:"Suma energii rodowych. Misja wobec ludzi i społeczeństwa: czym masz służyć innym po czterdziestce."},
 P_SPIRIT:{t:"Przeznaczenie duchowe (60+)",d:"Osobiste + społeczne. Dziedzictwo, które zostawiasz; duchowy sens całej drogi."},
 P_PLANET:{t:"Przeznaczenie planetarne",d:"Najszersza skala wpływu Twojego życia — wkład w świat wykraczający poza własne otoczenie."},
 MLINE:{t:"Linia męska rodu (F+H)",d:"Zbiorcza energia przekazów po linii ojca: charakter, praca, odpowiedzialność."},
 FLINE:{t:"Linia żeńska rodu (G+I)",d:"Zbiorcza energia przekazów po linii matki: emocje, relacje, intuicja."}
};

// ================= MIASTA (lat, lon, strefa IANA) =================
const CITIES = [
 ["Warszawa",52.2297,21.0122,"Europe/Warsaw"],["Kraków",50.0647,19.9450,"Europe/Warsaw"],
 ["Łódź",51.7592,19.4560,"Europe/Warsaw"],["Wrocław",51.1079,17.0385,"Europe/Warsaw"],
 ["Poznań",52.4064,16.9252,"Europe/Warsaw"],["Gdańsk",54.3520,18.6466,"Europe/Warsaw"],
 ["Szczecin",53.4285,14.5528,"Europe/Warsaw"],["Bydgoszcz",53.1235,18.0084,"Europe/Warsaw"],
 ["Lublin",51.2465,22.5684,"Europe/Warsaw"],["Białystok",53.1325,23.1688,"Europe/Warsaw"],
 ["Katowice",50.2649,19.0238,"Europe/Warsaw"],["Rzeszów",50.0412,21.9991,"Europe/Warsaw"],
 ["Kielce",50.8661,20.6286,"Europe/Warsaw"],["Olsztyn",53.7784,20.4801,"Europe/Warsaw"],
 ["Toruń",53.0138,18.5984,"Europe/Warsaw"],["Opole",50.6751,17.9213,"Europe/Warsaw"],
 ["Zielona Góra",51.9356,15.5062,"Europe/Warsaw"],["Gorzów Wlkp.",52.7368,15.2288,"Europe/Warsaw"],
 ["Berlin",52.52,13.405,"Europe/Berlin"],["Londyn",51.5074,-0.1278,"Europe/London"],
 ["Paryż",48.8566,2.3522,"Europe/Paris"],["Madryt",40.4168,-3.7038,"Europe/Madrid"],
 ["Rzym",41.9028,12.4964,"Europe/Rome"],["Amsterdam",52.3676,4.9041,"Europe/Amsterdam"],
 ["Wiedeń",48.2082,16.3738,"Europe/Vienna"],["Praga",50.0755,14.4378,"Europe/Prague"],
 ["Budapeszt",47.4979,19.0402,"Europe/Budapest"],["Kijów",50.4501,30.5234,"Europe/Kyiv"],
 ["Wilno",54.6872,25.2797,"Europe/Vilnius"],["Sztokholm",59.3293,18.0686,"Europe/Stockholm"],
 ["Oslo",59.9139,10.7522,"Europe/Oslo"],["Dublin",53.3498,-6.2603,"Europe/Dublin"],
 ["Lizbona",38.7223,-9.1393,"Europe/Lisbon"],["Nowy Jork",40.7128,-74.0060,"America/New_York"],
 ["Chicago",41.8781,-87.6298,"America/Chicago"],["Los Angeles",34.0522,-118.2437,"America/Los_Angeles"],
 ["Toronto",43.6532,-79.3832,"America/Toronto"],["Dubaj",25.2048,55.2708,"Asia/Dubai"],
 ["Tokio",35.6762,139.6503,"Asia/Tokyo"],["Sydney",-33.8688,151.2093,"Australia/Sydney"]
];

// ================= OPISY ASCENDENTÓW, SŁOŃCA I MC =================
// el: żywioł, ruler: władca, mask: jak jawisz się na zewnątrz (do zdania łączącego ze Słońcem)
const ASC_DESC = {
 "Baran":{el:"Ogień",ruler:"Mars",mask:"ktoś odważny, bezpośredni i gotowy do działania",
   first:"Wchodzisz do pokoju szybkim krokiem i od razu widać, że masz energię. Ludzie odbierają Cię jako osobę pewną siebie, sportową, czasem zadziorną. Często masz wyrazistą twarz i żywą mimikę.",
   act:"Na nowe sytuacje reagujesz natychmiast: najpierw działasz, potem analizujesz. Lubisz być pierwszy, nudzi Cię czekanie i długie przygotowania.",
   strong:"odwaga, inicjatywa, szczerość, umiejętność rozkręcania spraw",
   chall:"niecierpliwość, wybuchowość, porzucanie spraw, gdy minie pierwszy zapał",
   tip:"Daj sobie chwilę między impulsem a reakcją. Twoja siła działa najlepiej, gdy wiesz, po co biegniesz."},
 "Byk":{el:"Ziemia",ruler:"Wenus",mask:"ktoś spokojny, solidny i godny zaufania",
   first:"Emanujesz spokojem i ciepłem. Ludzie czują się przy Tobie bezpiecznie. Często masz przyjemny głos, dbasz o wygodę i jakość ubrań, a Twoje ruchy są niespieszne.",
   act:"Do nowych sytuacji podchodzisz ostrożnie: najpierw obserwujesz, potem decydujesz, ale gdy już zdecydujesz, trudno Cię zatrzymać.",
   strong:"cierpliwość, wytrwałość, zmysł estetyczny, praktyczność",
   chall:"upór, opór przed zmianami, przywiązanie do komfortu i rzeczy",
   tip:"Zmiana nie musi zagrażać stabilności. Wprowadzaj nowe rzeczy małymi krokami, w swoim tempie."},
 "Bliźnięta":{el:"Powietrze",ruler:"Merkury",mask:"ktoś ciekawy świata, rozmowny i lekki w kontakcie",
   first:"Wyglądasz młodo i żywo, dużo gestykulujesz, szybko mówisz. Ludzie widzą w Tobie dowcipnego rozmówcę, który zawsze ma coś ciekawego do powiedzenia.",
   act:"Nowe sytuacje to dla Ciebie okazja do zadawania pytań. Szybko się uczysz i adaptujesz, łatwo nawiązujesz kontakty.",
   strong:"komunikatywność, elastyczność, inteligencja, poczucie humoru",
   chall:"rozproszenie, powierzchowność, nerwowość, trudność z dokończeniem rzeczy",
   tip:"Wybierz kilka tematów, które naprawdę Cię pasjonują, i pozwól sobie w nie wejść głębiej."},
 "Rak":{el:"Woda",ruler:"Księżyc",mask:"ktoś ciepły, opiekuńczy i wrażliwy",
   first:"Masz łagodną, często okrągłą twarz i wyczucie nastroju w pomieszczeniu. Ludzie szybko się przed Tobą otwierają, choć Ty sam(a) długo pozostajesz ostrożny(a).",
   act:"W nowych miejscach najpierw sprawdzasz, czy jest bezpiecznie. Gdy poczujesz się pewnie, tworzysz wokół siebie domową atmosferę.",
   strong:"empatia, troskliwość, pamięć, intuicja, lojalność",
   chall:"nadwrażliwość, zmienność nastrojów, wycofywanie się „do skorupy”",
   tip:"Twoja wrażliwość to siła, nie słabość. Ucz się mówić wprost, czego potrzebujesz."},
 "Lew":{el:"Ogień",ruler:"Słońce",mask:"ktoś promienny, pewny siebie i hojny",
   first:"Trudno Cię nie zauważyć: masz wyraźną postawę, często charakterystyczne włosy i ciepły uśmiech. Ludzie widzą w Tobie naturalnego lidera albo gwiazdę towarzystwa.",
   act:"W nowych sytuacjach chętnie bierzesz sprawy w swoje ręce i dodajesz innym odwagi. Zależy Ci, żeby zrobić dobre wrażenie.",
   strong:"charyzma, ciepło, kreatywność, wielkoduszność",
   chall:"potrzeba podziwu, duma, trudność z przyjmowaniem krytyki",
   tip:"Świecisz najjaśniej, gdy dzielisz się światłem z innymi, a nie tylko szukasz widowni."},
 "Panna":{el:"Ziemia",ruler:"Merkury",mask:"ktoś rzeczowy, uważny i pomocny",
   first:"Wyglądasz schludnie i skromnie, zwracasz uwagę na szczegóły. Ludzie odbierają Cię jako osobę kompetentną, rozsądną, czasem nieco zdystansowaną.",
   act:"Zanim zaczniesz, analizujesz i porządkujesz. W grupie szybko widzisz, co nie działa i jak to naprawić.",
   strong:"precyzja, rzetelność, praktyczna inteligencja, chęć pomocy",
   chall:"krytycyzm wobec siebie i innych, zamartwianie się, perfekcjonizm",
   tip:"„Wystarczająco dobrze” często naprawdę wystarcza. Bądź dla siebie tak życzliwy(a), jak dla innych."},
 "Waga":{el:"Powietrze",ruler:"Wenus",mask:"ktoś uprzejmy, elegancki i dyplomatyczny",
   first:"Masz w sobie urok i wdzięk, dbasz o wygląd i harmonię. Ludzie odbierają Cię jako osobę miłą, kulturalną, z którą łatwo się rozmawia.",
   act:"W nowych sytuacjach szukasz porozumienia i wyczuwasz, czego oczekują inni. Unikasz konfliktów i łagodzisz napięcia.",
   strong:"takt, poczucie sprawiedliwości, zmysł estetyczny, umiejętność współpracy",
   chall:"niezdecydowanie, zależność od opinii innych, ukrywanie własnego zdania",
   tip:"Twoje zdanie też jest częścią równowagi. Ćwicz podejmowanie decyzji bez pytania wszystkich o radę."},
 "Skorpion":{el:"Woda",ruler:"Pluton i Mars",mask:"ktoś intensywny, tajemniczy i przenikliwy",
   first:"Masz magnetyczne, uważne spojrzenie. Ludzie czują, że widzisz więcej, niż mówisz. Pierwsze wrażenie bywa zdystansowane, ale trudno o Tobie zapomnieć.",
   act:"Do nowych sytuacji podchodzisz z rezerwą i najpierw sprawdzasz, komu możesz zaufać. Gdy się zaangażujesz, robisz to w stu procentach.",
   strong:"głębia, odporność psychiczna, intuicja, lojalność",
   chall:"nieufność, kontrola, zazdrość, trudność z przebaczaniem",
   tip:"Nie każdy jest zagrożeniem. Pozwól, by bliskie osoby zobaczyły Cię bez pancerza."},
 "Strzelec":{el:"Ogień",ruler:"Jowisz",mask:"ktoś optymistyczny, otwarty i pełen entuzjazmu",
   first:"Jesteś bezpośredni(a), często wysoki(a) lub o swobodnych ruchach, z szerokim uśmiechem. Ludzie widzą w Tobie podróżnika i filozofa, który zaraża dobrym humorem.",
   act:"Nowe sytuacje to dla Ciebie przygoda. Szybko łapiesz szerszy obraz i chętnie dzielisz się opinią.",
   strong:"optymizm, szczerość, ciekawość świata, poczucie humoru",
   chall:"brak taktu, obiecywanie zbyt wiele, niecierpliwość wobec szczegółów",
   tip:"Twoja wiara w przyszłość jest darem. Wspieraj ją konkretnym planem i dotrzymywaniem słowa."},
 "Koziorożec":{el:"Ziemia",ruler:"Saturn",mask:"ktoś poważny, odpowiedzialny i ambitny",
   first:"Sprawiasz wrażenie dojrzałego ponad wiek, opanowanego i rzeczowego. Ludzie od razu wierzą, że dasz sobie radę. Z wiekiem często wyglądasz coraz młodziej.",
   act:"W nowych sytuacjach jesteś ostrożny(a) i strategiczny(a). Budujesz pozycję krok po kroku i nie lubisz improwizacji.",
   strong:"dyscyplina, wytrwałość, odpowiedzialność, zmysł organizacyjny",
   chall:"surowość wobec siebie, pesymizm, trudność z okazywaniem uczuć",
   tip:"Nie musisz na wszystko zasłużyć ciężką pracą. Pozwól sobie na odpoczynek i radość po drodze."},
 "Wodnik":{el:"Powietrze",ruler:"Uran i Saturn",mask:"ktoś oryginalny, niezależny i przyjacielski",
   first:"Masz w sobie coś nietypowego: styl, poglądy albo sposób bycia. Ludzie odbierają Cię jako życzliwą, ale lekko zdystansowaną osobę, która myśli inaczej niż wszyscy.",
   act:"Do nowych sytuacji podchodzisz z ciekawością i chęcią zmiany zasad. Łatwo nawiązujesz koleżeńskie relacje, wolniej te bardzo bliskie.",
   strong:"innowacyjność, niezależność, otwartość, poczucie wspólnoty",
   chall:"chłód emocjonalny, przekora, niechęć do kompromisu",
   tip:"Bycie innym nie wymaga dystansu. Pozwól ludziom zobaczyć także Twoje uczucia."},
 "Ryby":{el:"Woda",ruler:"Neptun i Jowisz",mask:"ktoś delikatny, empatyczny i marzycielski",
   first:"Masz łagodne, często „rozmarzone” spojrzenie i miękki sposób bycia. Ludzie czują, że możesz ich zrozumieć bez słów.",
   act:"W nowych sytuacjach dostosowujesz się do otoczenia i chłoniesz jego nastrój. Kierujesz się intuicją bardziej niż planem.",
   strong:"wrażliwość, wyobraźnia, współczucie, artystyczne zdolności",
   chall:"brak granic, ucieczka od rzeczywistości, uleganie innym",
   tip:"Chroń swoją wrażliwość jasnymi granicami. Nie musisz nieść cudzych emocji jak własnych."}
};
// Słońce: rdzeń osobowości
const SUN_DESC = {
 "Baran":{core:"pełen(na) zapału pionier(ka)",d:"Potrzebujesz wyzwań i niezależności; energii dodaje Ci działanie."},
 "Byk":{core:"spokojny(a) budowniczy(a) stabilności",d:"Cenisz bezpieczeństwo, przyjemności zmysłowe i trwałe wartości."},
 "Bliźnięta":{core:"ciekawy(a) świata rozmówca",d:"Potrzebujesz różnorodności, wymiany myśli i ciągłej nauki."},
 "Rak":{core:"wrażliwy(a) opiekun(ka)",d:"Najważniejsze są dla Ciebie dom, bliscy i poczucie przynależności."},
 "Lew":{core:"twórczy(a) i ciepły(a) przywódca",d:"Chcesz tworzyć, wyrażać siebie i być docenianym(ą)."},
 "Panna":{core:"uważny(a) i pomocny(a) praktyk",d:"Spełniasz się, gdy coś ulepszasz, porządkujesz i jesteś pożyteczny(a)."},
 "Waga":{core:"poszukiwacz(ka) harmonii",d:"Potrzebujesz piękna, partnerstwa i sprawiedliwych relacji."},
 "Skorpion":{core:"intensywny(a) poszukiwacz(ka) prawdy",d:"Pociąga Cię głębia, przemiana i to, co ukryte."},
 "Strzelec":{core:"wolny duch i odkrywca",d:"Szukasz sensu, przygody i szerokich horyzontów."},
 "Koziorożec":{core:"ambitny(a) strateg",d:"Dążysz do osiągnięć, struktury i trwałego dorobku."},
 "Wodnik":{core:"niezależny(a) wizjoner(ka)",d:"Cenisz wolność, przyjaźń i idee, które zmieniają świat."},
 "Ryby":{core:"wrażliwy(a) marzyciel(ka)",d:"Żyjesz intuicją, wyobraźnią i współodczuwaniem."}
};
// MC: powołanie i kariera
const MC_DESC = {
 "Baran":"Spełnienie daje praca, w której możesz być pierwszy(a), działać samodzielnie i szybko: własna firma, sport, ratownictwo.",
 "Byk":"Kariera, która przynosi stabilność i namacalne efekty: finanse, nieruchomości, rzemiosło, design, kulinaria.",
 "Bliźnięta":"Powołanie związane ze słowem i informacją: media, handel, edukacja, marketing, praca z wieloma ludźmi.",
 "Rak":"Praca dająca poczucie misji opiekuńczej: zdrowie, pedagogika, gastronomia, firma rodzinna, dom.",
 "Lew":"Chcesz być widoczny(a): scena, zarządzanie, marka osobista, sztuka, praca z dziećmi.",
 "Panna":"Spełnienie przez fachowość i służbę: medycyna, analiza, redakcja, administracja, dietetyka.",
 "Waga":"Kariera w obszarze relacji i piękna: prawo, mediacje, moda, sztuka, HR, dyplomacja.",
 "Skorpion":"Praca z tym, co ukryte i przełomowe: psychologia, badania, finanse, medycyna, zarządzanie kryzysowe.",
 "Strzelec":"Powołanie związane z wiedzą i światem: nauka, podróże, wydawnictwa, nauczanie, praca międzynarodowa.",
 "Koziorożec":"Ambicja zbudowania pozycji i autorytetu: zarządzanie, polityka, inżynieria, długofalowe projekty.",
 "Wodnik":"Praca, która zmienia świat na lepsze: technologia, innowacje, organizacje społeczne, nauka.",
 "Ryby":"Spełnienie w pracy z wyobraźnią i wrażliwością: sztuka, muzyka, terapia, duchowość, pomoc innym."
};

// ================= RENDEROWANIE MATRYCY (SVG) =================
function ptXY(cx,cy,angleDeg,r){
  const a = angleDeg*Math.PI/180;
  return [cx + r*Math.cos(a), cy - r*Math.sin(a)];
}
const ANG = {A:180,B:90,C:0,D:270,F:135,G:45,H:315,I:225};

function renderMatrix(containerId, M, size){
  size = size || 660;
  // na wąskich ekranach mniejszy obszar rysowania = większe punkty i napisy
  size = Math.min(size, Math.max(380, window.innerWidth - 32));
  const cx=size/2, cy=size/2, R=size*0.32;
  const u=Math.min(Math.max(size/660,0.8),1.15);
  const P = {};
  for(const k in ANG) P[k]=ptXY(cx,cy,ANG[k],R);
  for(const k of ["A","B","C","D"]){
    P[k+"1"]=ptXY(cx,cy,ANG[k],R*0.36);
    P[k+"2"]=ptXY(cx,cy,ANG[k],R*0.66);
  }
  P.E=[cx,cy];
  P.KT2=[(P.I[0]+P.D[0])/2,(P.I[1]+P.D[1])/2];
  P.LOVE=[(P.D1[0]+P.H[0])/2,(P.D1[1]+P.H[1])/2];
  P.MONEY=[(P.C1[0]+P.H[0])/2,(P.C1[1]+P.H[1])/2];

  let s = `<svg class="matrix" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">`;
  const line=(p,q,col,w,dash)=>`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${col}" stroke-width="${w}"${dash?` stroke-dasharray="${dash}"`:""}/>`;
  // kwadraty
  s+=line(P.A,P.B,"#7a6479",1.6)+line(P.B,P.C,"#7a6479",1.6)+line(P.C,P.D,"#7a6479",1.6)+line(P.D,P.A,"#7a6479",1.6);
  s+=line(P.F,P.G,"#5d5f94",1.6)+line(P.G,P.H,"#5d5f94",1.6)+line(P.H,P.I,"#5d5f94",1.6)+line(P.I,P.F,"#5d5f94",1.6);
  // osie
  s+=line(P.A,P.C,"#50434F",1.2)+line(P.B,P.D,"#50434F",1.2);
  s+=line(P.F,P.H,"#5d5f94",1,"4,4")+line(P.G,P.I,"#5d5f94",1,"4,4");
  // ogon karmiczny — podświetlenie
  s+=line(P.I,P.D,"#d98a8a",2.4,"6,4");
  // linie miłości/pieniędzy
  s+=line(P.D1,P.H,"#e59ac4",1.6,"3,3")+line(P.C1,P.H,"#7fbf7f",1.6,"3,3");

  // pierścień wieku
  for(let i=0;i<8;i++){
    const c = M.cycles[i];
    const a0 = 180 - i*45;
    const [mx,my]=ptXY(cx,cy,a0,R+22*u+20);
    s+=`<text x="${mx}" y="${my}" class="agemaj" text-anchor="middle" dominant-baseline="middle">${c.age} lat</text>`;
    c.sub.forEach((sb,j)=>{
      const a = a0 - 11.25*(j+1);
      const [sx,sy]=ptXY(cx,cy,a,R+size*0.045);
      s+=`<text x="${sx}" y="${sy}" class="agetxt" text-anchor="middle" dominant-baseline="middle">${sb.arc}</text>`;
    });
  }

  // punkty
  const circle=(key,val,r,fill,txtcol,stroke,label)=>{
    const [x,y]=P[key];
    let ex="";
    if(label) ex=`<text x="${x}" y="${y-r-6}" text-anchor="middle" font-size="${r*0.9}" fill="${fill}">${label}</text>`;
    return `<g class="pt" data-k="${key}" data-v="${val}">
      <circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke||"#1d171d"}" stroke-width="1.5"/>
      <text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${r*0.95}" fill="${txtcol}">${val}</text>${ex}</g>`;
  };
  // wewnętrzne najpierw (pod spodem nic nie zasłaniają)
  for(const k of ["A","B","C","D"]){
    s+=circle(k+"2",M[k+"2"],15*u,"#5e3f60","#f5eff5");
    s+=circle(k+"1",M[k+"1"],15*u,"#74497a","#f5eff5");
  }
  s+=circle("KT2",M.KT2,13*u,"#6b3a45","#fbe3e3","#d98a8a");
  s+=circle("LOVE",M.LOVE,15*u,"#6e3a5c","#ffe3f1","#e59ac4","♥");
  s+=circle("MONEY",M.MONEY,15*u,"#2f5a3a","#e3f7e3","#7fbf7f","$");
  for(const k of ["F","G","H","I"]){
    s+=circle(k,M[k],20*u,"#a3a6e6","#1d171d", k==="I"?"#d98a8a":null);
  }
  for(const k of ["A","B","C","D"]){
    s+=circle(k,M[k],22*u,"#944695","#ffffff", k==="D"?"#d98a8a":null);
  }
  s+=circle("E",M.E,26*u,"#d9b8da","#3b2a3b","#ffffff");
  s+="</svg>";
  document.getElementById(containerId).innerHTML = s;
}

// ================= TOOLTIP =================
const tip = document.getElementById("tooltip");
function tipHTML(key,val){
  const p = POS[key], a = ARKANA[val];
  return `<div class="tt-pos">${p.t}</div>
    <div class="tt-desc">${p.d}</div>
    <div class="tt-ark">Arkan ${val} — ${a.name} <span>(${a.kw})</span></div>
    <div class="tt-desc">${a.opis}</div>
    <div class="tt-pm"><b class="p">+</b> ${a.plus}<br><b class="m">−</b> ${a.minus}</div>`;
}
function positionTip(ev){
  const pad=16, w=tip.offsetWidth, h=tip.offsetHeight;
  let x=ev.clientX+pad, y=ev.clientY+pad;
  if(x+w>window.innerWidth-8) x=ev.clientX-w-pad;
  if(y+h>window.innerHeight-8) y=ev.clientY-h-pad;
  tip.style.left=Math.max(4,x)+"px"; tip.style.top=Math.max(4,y)+"px";
}
document.addEventListener("pointerover",ev=>{
  const g = ev.target.closest(".pt");
  if(g){ tip.innerHTML = tipHTML(g.dataset.k,+g.dataset.v); tip.style.display="block"; positionTip(ev); }
});
document.addEventListener("pointermove",ev=>{
  if(tip.style.display==="block" && ev.target.closest(".pt")) positionTip(ev);
});
document.addEventListener("pointerout",ev=>{
  if(ev.target.closest(".pt") && !(ev.relatedTarget&&ev.relatedTarget.closest(".pt"))) tip.style.display="none";
});
document.addEventListener("click",ev=>{ // mobile: tap
  const g = ev.target.closest(".pt");
  if(g){ tip.innerHTML = tipHTML(g.dataset.k,+g.dataset.v); tip.style.display="block"; positionTip(ev); ev.stopPropagation(); }
  else tip.style.display="none";
});

// ================= KARTY OPISOWE =================
function card(posKey,val,extraField){
  const p=POS[posKey], a=ARKANA[val];
  let extra = extraField ? `<p class="extra">${a[extraField]}</p>` : "";
  return `<div class="infocard"><h3>${p.t}</h3>
    <div class="big">${val} · ${a.name}</div>
    <div class="kw">${a.kw}</div>
    <p style="margin-top:4px">${p.d}</p>
    <p style="margin-top:6px">${a.opis}</p>
    <p class="pm" style="margin-top:6px;font-size:.84rem"><b class="p">+</b> ${a.plus}<br><b class="m">−</b> ${a.minus}</p>${extra}</div>`;
}
function arkCell(v){ return `${v}<span class="arkname">${ARKANA[v].name}</span>`; }

// ================= TABS =================
document.querySelectorAll(".tabbtn").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".tabbtn").forEach(x=>x.classList.remove("active"));
  document.querySelectorAll(".tab").forEach(x=>x.classList.remove("active"));
  b.classList.add("active");
  document.getElementById(b.dataset.tab).classList.add("active");
}));
// link /matryca/#partnerska otwiera od razu porównanie
function openTabFromHash(){
  if(location.hash==="#partnerska"){ const b=document.querySelector('.tabbtn[data-tab="t-compare"]'); if(b) b.click(); }
}
openTabFromHash();
window.addEventListener("hashchange",openTabFromHash);

// ================= TAB 1: INDYWIDUALNA =================
function parseDate(inputId){
  const v = document.getElementById(inputId).value;
  if(!v) return null;
  const [y,m,d] = v.split("-").map(Number);
  if(!y||!m||!d) return null;
  return {y,m,d};
}
document.getElementById("s-go")?.addEventListener("click",()=>{
  const err=document.getElementById("s-err"); err.textContent="";
  const dt = parseDate("s-date");
  if(!dt){ err.textContent="Podaj poprawną datę urodzenia."; return; }
  const M = computeMatrix(dt.d,dt.m,dt.y);
  renderMatrix("s-chart",M,660);
  // kluczowe energie
  document.getElementById("s-keycards").innerHTML =
    card("E",M.E)+card("A",M.A)+card("B",M.B)+card("C",M.C)+card("D",M.D);
  // przeznaczenia
  const pc = (k,v)=>`<div class="infocard"><h3>${POS[k].t}</h3><div class="big">${v} · ${ARKANA[v].name}</div><div class="kw">${ARKANA[v].kw}</div><p style="margin-top:4px">${POS[k].d}</p><p style="margin-top:6px">${ARKANA[v].opis}</p></div>`;
  document.getElementById("s-purpose").innerHTML =
    pc("SKY",M.SKY)+pc("EARTH",M.EARTH)+pc("P_PERSONAL",M.P_PERSONAL)+
    pc("MLINE",M.MLINE)+pc("FLINE",M.FLINE)+pc("P_SOCIAL",M.P_SOCIAL)+
    pc("P_SPIRIT",M.P_SPIRIT)+pc("P_PLANET",M.P_PLANET);
  // ogon karmiczny
  document.getElementById("s-karmic").innerHTML =
    card("I",M.I)+card("KT2",M.KT2)+card("D",M.D)+
    `<div class="infocard"><h3>Jak czytać ogon karmiczny (${M.I}–${M.KT2}–${M.D})</h3>
     <p>Ogon karmiczny to trzy energie, z którymi przychodzisz z przeszłości (rodu i wcieleń).
     Czytaj go jak historię: <b>${M.I} (${ARKANA[M.I].name})</b> — źródło wzorca,
     <b>${M.KT2} (${ARKANA[M.KT2].name})</b> — jak przejawia się na co dzień,
     <b>${M.D} (${ARKANA[M.D].name})</b> — lekcja do domknięcia w tym życiu.
     Cień tych arkanów opisuje powtarzające się trudności; ich jasna strona — kierunek transformacji.</p></div>`;
  // miłość / pieniądze
  document.getElementById("s-lovemoney").innerHTML =
    card("LOVE",M.LOVE,"love")+card("MONEY",M.MONEY,"money")+
    `<div class="infocard"><h3>Kontekst linii (baza rodowa H = ${M.H} · ${ARKANA[M.H].name})</h3>
     <p>Linia miłości: <b>${M.D1} → ${M.LOVE} → ${M.H}</b> — przeszłość uczuć (D1), potrzeba serca (♥), wzorzec rodowy (H).</p>
     <p style="margin-top:6px">Linia pieniędzy: <b>${M.C1} → ${M.MONEY} → ${M.H}</b> — Twoja sprawczość (C1), kanał dostatku ($), materialny wzorzec rodu (H).</p>
     <p style="margin-top:6px;color:var(--text-dim)">Zasada odczytu: najpierw uzdrowienie relacji (♥), potem otwiera się przepływ pieniędzy ($) — obie linie wychodzą z tej samej bazy rodowej.</p></div>`;
  // mapa zdrowia
  let ht = `<tr><th>Czakra</th><th>Obszar</th><th>Fizyka</th><th>Energia</th><th>Emocje</th></tr>`;
  for(const r of M.health){
    ht+=`<tr><td class="rowname">${r.chakra}</td><td style="text-align:left;font-size:.8rem;color:var(--text-dim)">${r.desc}</td>
      <td>${arkCell(r.f)}</td><td>${arkCell(r.e)}</td><td>${arkCell(r.emo)}</td></tr>`;
  }
  ht+=`<tr><td class="rowname" colspan="2"><b>Wynik ogólny</b></td><td>${arkCell(M.healthTotal.f)}</td><td>${arkCell(M.healthTotal.e)}</td><td>${arkCell(M.healthTotal.emo)}</td></tr>`;
  document.getElementById("s-health").innerHTML = ht;
  // cykle
  let ct = `<tr><th>Wiek</th><th>Arkan dekady</th><th>~2,5 r.</th><th>~5 lat</th><th>~7,5 r.</th></tr>`;
  const ageIn = document.getElementById("s-age").value;
  const curAge = ageIn!=="" ? +ageIn : Math.floor((Date.now()-new Date(dt.y,dt.m-1,dt.d))/31557600000);
  for(const c of M.cycles){
    const hl = (curAge>=c.age && curAge<c.age+10) ? ` class="now"` : "";
    ct+=`<tr${hl}><td><b>${c.age}–${c.age+10} lat</b>${hl?" ← teraz":""}</td><td>${arkCell(c.arc)}</td>`+
        c.sub.map(sb=>`<td>${arkCell(sb.arc)}</td>`).join("")+`</tr>`;
  }
  document.getElementById("s-cycles").innerHTML = ct;
  document.getElementById("s-result").style.display="block";
  document.getElementById("s-result").scrollIntoView({behavior:"smooth"});
});

// ================= TAB 2: PORÓWNANIE =================
document.getElementById("c-go")?.addEventListener("click",()=>{
  const err=document.getElementById("c-err"); err.textContent="";
  const d1=parseDate("c-date1"), d2=parseDate("c-date2");
  if(!d1||!d2){ err.textContent="Podaj obie daty urodzenia."; return; }
  const M1=computeMatrix(d1.d,d1.m,d1.y), M2=computeMatrix(d2.d,d2.m,d2.y);
  const n1=document.getElementById("c-name1").value||"Osoba 1";
  const n2=document.getElementById("c-name2").value||"Osoba 2";
  document.getElementById("c-h1").textContent=`${n1} (${String(d1.d).padStart(2,"0")}.${String(d1.m).padStart(2,"0")}.${d1.y})`;
  document.getElementById("c-h2").textContent=`${n2} (${String(d2.d).padStart(2,"0")}.${String(d2.m).padStart(2,"0")}.${d2.y})`;
  renderMatrix("c-chart1",M1,470);
  renderMatrix("c-chart2",M2,470);
  const sh = sharedArcana(M1,M2);
  document.getElementById("c-shared").innerHTML =
    `<h3>Wspólne energie (arkany obecne w obu matrycach)</h3>
     <p >Wspólne arkany to płaszczyzny natychmiastowego zrozumienia — obszary,
     w których macie podobne lekcje i podobny język. Im więcej wspólnych energii, tym silniejsze poczucie „znamy się od zawsze”
     (ale też wspólne cienie do przepracowania).</p>`+
    (sh.length? sh.map(v=>`<span class="chip">${v} · ${ARKANA[v].name}</span>`).join("") : "<i>Brak wspólnych arkanów na kluczowych pozycjach — relacja oparta na różnicach, które mogą się uzupełniać.</i>")+
    `<p style="font-size:.85rem;color:var(--text-dim);margin-top:10px">Porównaj też punkty ♥ i $ oraz centra (E): centrum jednej osoby obecne w matrycy drugiej to klasyczny znak relacji karmicznej.</p>`;
  const MP = computePartnerMatrix(M1,M2);
  renderMatrix("c-chartp",MP,560);
  document.getElementById("c-pkeys").innerHTML =
    card("E",MP.E)+card("P_PERSONAL",MP.P_PERSONAL)+card("LOVE",MP.LOVE,"love")+card("MONEY",MP.MONEY,"money");
  document.getElementById("c-result").style.display="block";
  document.getElementById("c-result").scrollIntoView({behavior:"smooth"});
});

// ================= TAB 3: ASCENDENT =================
(function initCities(){
  const sel=document.getElementById("a-city");
  if(!sel) return;
  sel.innerHTML = CITIES.map((c,i)=>`<option value="${i}"${c[0]==="Warszawa"?" selected":""}>${c[0]}</option>`).join("");
  const now=new Date();
  document.getElementById("a-date").value = now.toISOString().slice(0,10);
  document.getElementById("a-time").value = String(now.getHours()).padStart(2,"0")+":"+String(now.getMinutes()).padStart(2,"0");
})();
// przesunięcie strefy IANA dla danej chwili (ms UTC) w godzinach
function tzOffsetHours(tz, dateMs){
  const dtf = new Intl.DateTimeFormat("en-US",{timeZone:tz,year:"numeric",month:"2-digit",day:"2-digit",
    hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:false});
  const p = {};
  for(const part of dtf.formatToParts(new Date(dateMs))) p[part.type]=part.value;
  const asUTC = Date.UTC(+p.year, +p.month-1, +p.day, +p.hour%24, +p.minute, +p.second);
  return (asUTC - dateMs)/3600000;
}
document.getElementById("a-go")?.addEventListener("click",()=>{
  const err=document.getElementById("a-err"); err.textContent="";
  const dt=parseDate("a-date");
  const tv=document.getElementById("a-time").value;
  if(!dt||!tv){ err.textContent="Podaj datę i godzinę."; return; }
  const [hh,mm]=tv.split(":").map(Number);
  const latIn=document.getElementById("a-lat").value, lonIn=document.getElementById("a-lon").value,
        utcIn=document.getElementById("a-utc").value;
  let lat,lon,offset,placeName;
  if(latIn!==""&&lonIn!==""&&utcIn!==""){
    lat=+latIn; lon=+lonIn; offset=+utcIn; placeName=`φ ${lat}°, λ ${lon}°, UTC${offset>=0?"+":""}${offset}`;
  }else{
    const c=CITIES[+document.getElementById("a-city").value];
    lat=c[1]; lon=c[2]; placeName=c[0];
    // lokalny czas -> UTC (iteracyjnie, z historycznym czasem letnim)
    let naive=Date.UTC(dt.y,dt.m-1,dt.d,hh,mm);
    let off=tzOffsetHours(c[3],naive);
    let utcMs=naive-off*3600000;
    off=tzOffsetHours(c[3],utcMs);
    utcMs=naive-off*3600000;
    offset=off;
  }
  if(Math.abs(lat)>=66){ err.textContent="Dla szerokości podbiegunowych ascendent bywa nieokreślony."; return; }
  const res=computeAscendant(dt.y,dt.m,dt.d,hh,mm,offset,lat,lon);
  const zA=zodiacOf(res.asc), zM=zodiacOf(res.mc), zS=zodiacOf(res.sun);
  const A=ASC_DESC[zA.name], S=SUN_DESC[zS.name];
  const arkMoment = computeMatrix(dt.d,dt.m,dt.y).E;
  const degTxt=z=>`${Math.floor(z.deg)}° ${String(Math.floor((z.deg%1)*60)).padStart(2,"0")}′`;
  document.getElementById("a-cards").innerHTML =
    `<div class="infocard"><h3>↑ Ascendent</h3>
      <div class="zodiac-big">${zA.sym}</div><div class="big">${zA.name}</div>
      <p class="kw">${degTxt(zA)} · ${A.el} · władca: ${A.ruler}</p>
      <p class="meaning">Jak widzą Cię inni i jak reagujesz na nowe sytuacje.</p></div>
     <div class="infocard sun-card"><span class="sun-badge">Twój znak zodiaku</span><h3>☉ Słońce</h3>
      <div class="zodiac-big">${zS.sym}</div><div class="big">${zS.name}</div>
      <p class="kw">${degTxt(zS)}</p>
      <p class="meaning">Twój rdzeń: ${S.core}. ${S.d}</p></div>
     ${typeof moonLongitudeDeg==="function" ? (()=>{ const zL=zodiacOf(moonLongitudeDeg(res.jd));
       return `<div class="infocard"><h3>☽ Księżyc</h3>
      <div class="zodiac-big">${zL.sym}</div><div class="big">${zL.name}</div>
      <p class="kw">${degTxt(zL)}</p>
      <p class="meaning">Twoje emocje: potrzebujesz ${MOON_DESC[zL.name].need}. <a href="/znak-ksiezyca/">Więcej o Księżycu →</a></p></div>`; })() : ""}
     <div class="infocard"><h3>MC · Medium Coeli</h3>
      <div class="zodiac-big">${zM.sym}</div><div class="big">${zM.name}</div>
      <p class="kw">${degTxt(zM)}</p>
      <p class="meaning">Powołanie i kariera. ${MC_DESC[zM.name]}</p></div>
     <div class="infocard"><h3>Arkan dnia urodzenia</h3>
      <div class="zodiac-big">✦</div><div class="big">${arkMoment} · ${ARKANA[arkMoment].name}</div>
      <p class="kw">${ARKANA[arkMoment].kw}</p>
      <p class="meaning">Centrum (E) Twojej matrycy przeznaczenia. Ascendent pokazuje, w jakim „stroju” ta energia wychodzi do ludzi.</p></div>`;

  // ostrzeżenie przy granicy znaków
  let cusp="";
  if(zA.deg<2||zA.deg>28){
    const nb = zA.deg<2 ? ZODIAC[(zA.index+11)%12] : ZODIAC[(zA.index+1)%12];
    cusp=`<div class="warn">Ascendent leży blisko granicy znaków (${degTxt(zA)} ${zA.name}).
      Jeśli godzina urodzenia nie jest pewna co do kilku minut, przeczytaj też opis ascendentu w znaku <b>${nb}</b>.</div>`;
  }
  const same = zA.name===zS.name;
  document.getElementById("a-desc").innerHTML =
    `<h2 class="sec" style="margin-top:0">Co oznacza ascendent w znaku ${zA.name}?</h2>
     <div class="tags"><span class="chip">${zA.sym} ${zA.name}</span><span class="chip">Żywioł: ${A.el}</span><span class="chip">Władca: ${A.ruler}</span><span class="chip">${placeName}</span></div>
     <div class="asc-sections">
       <div><h4>Pierwsze wrażenie i wygląd</h4><p>${A.first}</p></div>
       <div><h4>Jak działasz i reagujesz</h4><p>${A.act}</p></div>
       <div><h4>Mocne strony</h4><p>${A.strong}</p></div>
       <div><h4>Wyzwania</h4><p>${A.chall}</p></div>
     </div>
     <h2 class="sec">Słońce w znaku ${zS.name}, ascendent w znaku ${zA.name}</h2>
     <p>${same
        ? `Słońce i ascendent są w tym samym znaku. To, kim jesteś w środku, i to, jak Cię widzą, jest bardzo spójne: ludzie od razu „czytają” Cię trafnie. Cechy znaku ${zS.name} są u Ciebie wyjątkowo wyraźne.`
        : `W głębi jesteś: <b>${S.core}</b>. Na zewnątrz, zwłaszcza przy pierwszym kontakcie, ludzie widzą jednak <b>${A.mask}</b>. Dlatego osoby, które poznają Cię bliżej, często mówią: „na początku myślałem(am), że jesteś inna/inny”. Ascendent to droga, którą Twoje Słońce wychodzi do świata.`}</p>
     <h2 class="sec">Wskazówka</h2>
     <p>${A.tip}</p>
     ${cusp}
     <details class="tech"><summary>Dane obliczeniowe</summary>
       <p>Długość ekliptyczna ascendentu: ${res.asc.toFixed(2)}°, MC: ${res.mc.toFixed(2)}°, Słońca: ${res.sun.toFixed(2)}°.
       Lokalny czas gwiazdowy (RAMC): ${res.lst.toFixed(3)}°, nachylenie ekliptyki: ${res.eps.toFixed(4)}°,
       przesunięcie UTC: ${offset>=0?"+":""}${(+offset).toFixed(2)} h.</p></details>`;
  window.MT_SHARE={title:"Moja wielka trójka",value:"↑ "+zA.name+"\n☉ "+zS.name+(typeof moonLongitudeDeg==="function"?"\n☽ "+zodiacOf(moonLongitudeDeg(res.jd)).name:""),sub:"ascendent · Słońce · Księżyc",icon:"✦",url:"moontasia.pl/ascendent"};
  document.getElementById("a-result").style.display="block";
  document.getElementById("a-result").scrollIntoView({behavior:"smooth"});
});
