// ============================================================
//  Kalkulatory astrologii i numerologii (generowane przez tools/build.mjs).
//  Logika obliczeń: assets/astro.js (+ wspólne funkcje z assets/matryca.js).
//  Pola: path, crumb, title (Google), description, h1, aka, lead,
//        form, result (HTML), article (HTML treści pod kalkulatorem), faq
// ============================================================

const cityRow = id => `<div class="fld"><label for="${id}">Miejsce urodzenia</label><select id="${id}" style="min-width:200px"></select></div>`;

export const ASTRO_PAGES = [
  {
    path: "/numerologia-imienia/",
    crumb: "Numerologia imienia",
    menu: ["Numerologia imienia", "liczba imienia, duszy i osobowości"],
    title: "Numerologia imienia – kalkulator liczby imienia i nazwiska | Moontasia",
    description: "Darmowy kalkulator numerologii imienia: wpisz imię i nazwisko, a poznasz liczbę imienia (ekspresji), liczbę duszy i liczbę osobowości z opisem. Polskie litery uwzględnione.",
    h1: "Numerologia imienia – kalkulator",
    aka: "liczba imienia · liczba duszy · liczba osobowości · numerologia nazwiska",
    lead: "Każda litera ma w numerologii swoją wartość. Wpisz imię i nazwisko, a kalkulator policzy trzy liczby: imienia, duszy i osobowości, i wyjaśni, co mówią o Tobie.",
    form: `<div class="frm">
        <div class="fld" style="min-width:280px"><label for="n-name">Imię i nazwisko</label><input type="text" id="n-name" placeholder="np. Anna Kowalska" autocomplete="name"></div>
        <button class="go" id="n-go">Oblicz</button>
      </div>
      <p class="hint" style="text-align:center">Wpisz imię i nazwisko, którego używasz na co dzień, albo pełne imię z aktu urodzenia. Możesz porównać oba wyniki.</p>
      <div class="err" id="n-err"></div>`,
    result: `<div id="n-result" style="display:none"><div class="ascres" id="n-cards"></div><div class="panel" id="n-desc" style="margin-top:14px"></div><p class="share-row"><button class="go share-btn" type="button" data-share>Udostępnij wynik</button></p></div>`,
    article: `
    <h2>Jak liczy się numerologię imienia?</h2>
    <p>W systemie pitagorejskim każdej literze przypisuje się cyfrę od 1 do 9:</p>
    <ul>
      <li><strong>1:</strong> A, J, S · <strong>2:</strong> B, K, T · <strong>3:</strong> C, L, U</li>
      <li><strong>4:</strong> D, M, V · <strong>5:</strong> E, N, W · <strong>6:</strong> F, O, X</li>
      <li><strong>7:</strong> G, P, Y · <strong>8:</strong> H, Q, Z · <strong>9:</strong> I, R</li>
    </ul>
    <p>Polskie litery liczymy jak ich podstawowe odpowiedniki: Ą jak A, Ł jak L, Ś jak S, Ż i Ź jak Z itd. Sumę redukujemy do jednej cyfry, zostawiając liczby mistrzowskie 11, 22 i 33.</p>
    <h2>Trzy liczby imienia</h2>
    <ul>
      <li><strong>Liczba imienia (ekspresji):</strong> suma wszystkich liter. Opisuje Twoje talenty i to, jak działasz w świecie.</li>
      <li><strong>Liczba duszy:</strong> suma samogłosek (A, E, I, O, U, Y). Mówi o tym, czego pragniesz w głębi serca.</li>
      <li><strong>Liczba osobowości:</strong> suma spółgłosek. Pokazuje, jak widzą Cię inni.</li>
    </ul>
    <p><strong>Przykład:</strong> ANNA = 1 + 5 + 5 + 1 = 12 → 3. Liczba imienia to 3: twórca i komunikator.</p>
    <p>Znaczenie każdej liczby opisujemy szerzej w artykule <a href="/blog/liczba-drogi-zycia-znaczenie/">Liczba drogi życia: znaczenie liczb</a>.</p>`,
    faq: [
      ["Czy po zmianie nazwiska zmienia się liczba imienia?", "Tak. Numerolodzy uważają, że nowe nazwisko wnosi nową energię, ale liczba z imienia i nazwiska z urodzenia pozostaje Twoją podstawą. Możesz porównać oba wyniki."],
      ["Jak liczyć polskie litery w numerologii?", "Jak ich podstawowe odpowiedniki: Ą = A, Ć = C, Ę = E, Ł = L, Ń = N, Ó = O, Ś = S, Ź i Ż = Z."],
      ["Czym różni się liczba imienia od liczby drogi życia?", "Liczba drogi życia wynika z daty urodzenia i opisuje Twoją drogę. Liczba imienia wynika z liter imienia i nazwiska i opisuje Twoje talenty i sposób działania."],
    ],
    appName: "Kalkulator numerologii imienia",
  },
  {
    path: "/horoskop-chinski/",
    crumb: "Horoskop chiński",
    menu: ["Horoskop chiński", "Twój znak i rok Kozy 2027"],
    title: "Horoskop chiński 2027 – kalkulator znaku i rok Ognistej Kozy | Moontasia",
    description: "Sprawdź swój znak w horoskopie chińskim: kalkulator z datą chińskiego Nowego Roku, żywioł, yin/yang, cechy znaku, zgodność i prognoza na 2027, rok Ognistej Kozy (od 6 lutego 2027).",
    h1: "Horoskop chiński – jaki jestem znak?",
    aka: "chiński zodiak · rok Ognistej Kozy 2027 · kalkulator znaku",
    lead: "Wpisz datę urodzenia, a kalkulator pokaże Twój znak w horoskopie chińskim, żywioł i energię yin lub yang. Uwzględniamy datę chińskiego Nowego Roku, więc wynik jest poprawny także dla osób urodzonych w styczniu i lutym.",
    form: `<div class="frm">
        <div class="fld"><label for="ch-date">Data urodzenia</label><input type="date" id="ch-date"></div>
        <button class="go" id="ch-go">Pokaż mój znak</button>
      </div>
      <div class="err" id="ch-err"></div>`,
    result: `<div id="ch-result" style="display:none"><div class="ascres" id="ch-cards"></div><div class="panel" id="ch-desc" style="margin-top:14px"></div><p class="share-row"><button class="go share-btn" type="button" data-share>Udostępnij wynik</button></p></div>`,
    article: `
    <h2>Rok 2027: rok Ognistej Kozy</h2>
    <p>Chiński Nowy Rok 2027 wypada <strong>6 lutego 2027</strong>. Rozpoczyna się wtedy rok <strong>Ognistej Kozy</strong> (Owcy), który potrwa do 25 stycznia 2028. Koza to znak łagodności, twórczości i troski, a żywioł Ognia dodaje mu energii i odwagi. Według tradycji to dobry rok na sztukę, relacje, rodzinę i odpoczynek po intensywnym roku Ognistego Konia 2026.</p>
    <h2>Jak działa horoskop chiński?</h2>
    <p>Chiński zodiak to cykl 12 lat. Każdy rok ma swoje zwierzę: Szczur, Bawół, Tygrys, Królik, Smok, Wąż, Koń, Koza, Małpa, Kogut, Pies i Świnia. Do tego dochodzi jeden z pięciu żywiołów (Metal, Woda, Drewno, Ogień, Ziemia), który zmienia się co dwa lata, i energia yin lub yang. Pełny cykl zwierząt i żywiołów trwa 60 lat.</p>
    <p><strong>Ważne:</strong> chiński rok nie zaczyna się 1 stycznia, tylko w chiński Nowy Rok, między 21 stycznia a 20 lutego. Jeśli urodziłaś/eś się w styczniu lub na początku lutego, Twój znak może należeć do poprzedniego roku. Kalkulator sprawdza to automatycznie.</p>
    <h2>Znaki chińskiego zodiaku i lata</h2>
    <ul>
      <li><strong>Szczur:</strong> 1960, 1972, 1984, 1996, 2008, 2020</li>
      <li><strong>Bawół:</strong> 1961, 1973, 1985, 1997, 2009, 2021</li>
      <li><strong>Tygrys:</strong> 1962, 1974, 1986, 1998, 2010, 2022</li>
      <li><strong>Królik:</strong> 1963, 1975, 1987, 1999, 2011, 2023</li>
      <li><strong>Smok:</strong> 1964, 1976, 1988, 2000, 2012, 2024</li>
      <li><strong>Wąż:</strong> 1965, 1977, 1989, 2001, 2013, 2025</li>
      <li><strong>Koń:</strong> 1966, 1978, 1990, 2002, 2014, 2026</li>
      <li><strong>Koza:</strong> 1967, 1979, 1991, 2003, 2015, 2027</li>
      <li><strong>Małpa:</strong> 1968, 1980, 1992, 2004, 2016</li>
      <li><strong>Kogut:</strong> 1969, 1981, 1993, 2005, 2017</li>
      <li><strong>Pies:</strong> 1970, 1982, 1994, 2006, 2018</li>
      <li><strong>Świnia:</strong> 1971, 1983, 1995, 2007, 2019</li>
    </ul>
    <p>Lata podane są w uproszczeniu: dla urodzin w styczniu i lutym sprawdź wynik w kalkulatorze.</p>
    <h2>Zgodność znaków chińskiego zodiaku</h2>
    <p>Najlepiej dogadują się znaki z tej samej „trójki”: <strong>Szczur, Smok, Małpa</strong> · <strong>Bawół, Wąż, Kogut</strong> · <strong>Tygrys, Koń, Pies</strong> · <strong>Królik, Koza, Świnia</strong>. Najtrudniej mają znaki przeciwne, np. Szczur i Koń albo Bawół i Koza. Sprawdź też <a href="/zgodnosc-znakow/">zgodność znaków zodiaku</a> w astrologii zachodniej.</p>`,
    faq: [
      ["Kiedy zaczyna się rok 2027 w horoskopie chińskim?", "6 lutego 2027 roku. Wtedy zaczyna się rok Ognistej Kozy, który trwa do 25 stycznia 2028."],
      ["Jaki jestem znak, jeśli urodziłam się w styczniu?", "To zależy od daty chińskiego Nowego Roku w roku Twoich urodzin. Jeśli urodziłaś się przed nią, masz znak poprzedniego roku. Kalkulator na tej stronie sprawdza to automatycznie."],
      ["Czym różni się Koza od Owcy?", "To ten sam znak. Chińskie słowo oznacza i kozę, i owcę, dlatego w Polsce spotyka się obie nazwy."],
      ["Jaki żywioł ma rok 2027?", "Ogień. Rok 2027 to rok Ognistej Kozy, z energią yin."],
    ],
    appName: "Kalkulator horoskopu chińskiego",
  },
  {
    path: "/ogon-karmiczny/",
    crumb: "Ogon karmiczny",
    menu: ["Ogon karmiczny", "kalkulator lekcji karmicznych"],
    title: "Ogon karmiczny kalkulator – oblicz karmiczny ogon z daty urodzenia | Moontasia",
    description: "Darmowy kalkulator ogona karmicznego z matrycy przeznaczenia: wpisz datę urodzenia i poznaj swoje trzy karmiczne arkany z opisem, co powtarzasz i jaka lekcja jest do domknięcia.",
    h1: "Ogon karmiczny – kalkulator online",
    aka: "karmiczny ogon · ogon karmiczny w matrycy · lekcja karmiczna",
    lead: "Wpisz datę urodzenia, a kalkulator pokaże Twój ogon karmiczny: trzy energie z matrycy przeznaczenia, które opisują wzorce z przeszłości i lekcję do domknięcia w tym życiu.",
    form: `<div class="frm">
        <div class="fld"><label for="k-date">Data urodzenia</label><input type="date" id="k-date"></div>
        <button class="go" id="k-go">Oblicz ogon karmiczny</button>
      </div>
      <div class="err" id="k-err"></div>`,
    result: `<div id="k-result" style="display:none"><div class="ascres" id="k-cards"></div><div class="panel" id="k-desc" style="margin-top:14px"></div><p class="share-row"><button class="go share-btn" type="button" data-share>Udostępnij wynik</button></p></div>`,
    article: `
    <h2>Czym jest ogon karmiczny?</h2>
    <p>Ogon karmiczny to trzy punkty u dołu <a href="/matryca/">matrycy przeznaczenia</a> (macierzy przeznaczenia). Każdy z nich to jedna z 22 energii, czyli Wielkich Arkanów tarota. Razem opisują wzorce, które przynosisz z przeszłości i z rodu, oraz lekcję, która powtarza się w Twoim życiu, dopóki jej nie przepracujesz.</p>
    <h2>Jak kalkulator liczy ogon karmiczny?</h2>
    <ol>
      <li>A = dzień urodzenia, B = miesiąc, C = suma cyfr roku. Liczby większe niż 22 redukuje się, sumując cyfry.</li>
      <li>D = A + B + C, I = A + D, a środek ogona = I + D (każdy wynik zredukowany do 1–22).</li>
      <li>Ogon karmiczny to trzy liczby: <strong>I – środek – D</strong>.</li>
    </ol>
    <p><strong>Przykład:</strong> 14.03.1992 → A = 14, B = 3, C = 21, D = 11, I = 7, środek = 18. Ogon karmiczny: 7 – 18 – 11.</p>
    <h2>Jak czytać wynik?</h2>
    <ul>
      <li><strong>Pierwsza liczba:</strong> źródło wzorca, skąd się wziął.</li>
      <li><strong>Środkowa liczba:</strong> jak wzorzec przejawia się na co dzień.</li>
      <li><strong>Ostatnia liczba:</strong> lekcja do domknięcia. Gdy ją przepracujesz, ta energia staje się Twoją siłą.</li>
    </ul>
    <p>Więcej przykładów i wskazówek znajdziesz w artykule <a href="/blog/ogon-karmiczny/">Ogon karmiczny: jak go obliczyć i odczytać</a>, a znaczenie wszystkich liczb w artykule <a href="/blog/arkana-w-matrycy-przeznaczenia/">Energie w matrycy przeznaczenia 1–22</a>.</p>`,
    faq: [
      ["Jak obliczyć ogon karmiczny?", "Z daty urodzenia: A to dzień, B miesiąc, C suma cyfr roku. Potem D = A + B + C, I = A + D i środek = I + D, wszystko zredukowane do liczb od 1 do 22. Ogon karmiczny to trzy liczby I – środek – D. Kalkulator na tej stronie zrobi to za Ciebie i pokaże każdy krok."],
      ["Czy ogon karmiczny i karmiczny ogon to to samo?", "Tak, to dwie nazwy tej samej części matrycy przeznaczenia."],
      ["Czy ogon karmiczny to coś złego?", "Nie. To tematy do przepracowania, a nie wyrok. Każda energia ogona ma stronę „w minusie”, która się powtarza, i stronę „w plusie”, która pokazuje kierunek przemiany."],
      ["Gdzie zobaczę pełną matrycę?", "W <a href=\"/matryca/\">kalkulatorze matrycy przeznaczenia</a>. Pokazuje ogon karmiczny razem z talentami, linią miłości i pieniędzy oraz cyklami życia."],
    ],
    appName: "Kalkulator ogona karmicznego",
  },
  {
    path: "/tarot-tak-nie-3-karty/",
    crumb: "Tarot tak nie z 3 kart",
    menu: ["Tarot tak/nie z 3 kart", "pewniejsza odpowiedź z trzech kart"],
    title: "Tarot tak nie 3 karty – darmowa odpowiedź z trzech kart online | Moontasia",
    description: "Tarot tak nie na 3 karty online za darmo: zadaj pytanie, wylosuj trzy karty i zobacz, ile z nich mówi „tak”, a ile „nie”. Odpowiedź z wyjaśnieniem każdej karty.",
    h1: "Tarot tak nie – 3 karty",
    aka: "tarot tak czy nie · odpowiedź z trzech kart · wyrocznia tak nie",
    lead: "Jedna karta daje szybką odpowiedź, trzy karty pewniejszą. Zadaj pytanie, wylosuj trzy karty i zobacz, w którą stronę przechyla się odpowiedź.",
    form: `<div class="fld" style="max-width:560px;margin:0 auto"><label for="y3-q">Twoje pytanie (tak lub nie)</label><input type="text" id="y3-q" placeholder="np. Czy to dobry moment na zmianę pracy?" style="width:100%"></div>
      <p id="y3-echo"></p>
      <div class="y3-cards" id="y3-cards">
        <div class="y3-card"><span class="y3-pos">Przeszłość / tło sprawy</span><span class="y3-face"><span class="y3-back"></span></span></div>
        <div class="y3-card"><span class="y3-pos">Teraźniejszość / sedno</span><span class="y3-face"><span class="y3-back"></span></span></div>
        <div class="y3-card"><span class="y3-pos">Kierunek / wynik</span><span class="y3-face"><span class="y3-back"></span></span></div>
      </div>
      <div class="y3-btns"><button class="go" id="y3-go">Wylosuj 3 karty</button><button class="go" id="y3-all" style="background:transparent;border:1px solid var(--accent)">Odkryj wszystkie</button></div>
      <p class="hint"><label><input type="checkbox" id="y3-rev" checked> także karty odwrócone</label> · Po wylosowaniu dotknij każdej karty, aby ją odkryć.</p>`,
    result: `<div class="panel" id="y3-result"><div class="verdict-row" style="margin:6px 0 14px"><span class="verdict-badge" id="y3-verdict"></span></div><div id="y3-text"></div>
      <p style="margin-top:14px">Chcesz szybszej odpowiedzi? Wylosuj jedną kartę w <a href="/tarot-tak-nie/">tarocie tak/nie</a>. A na pytania otwarte wybierz <a href="/rozklad-3-karty/">rozkład na 3 karty</a>.</p></div>`,
    disclaimer: "Losowanie odbywa się w Twojej przeglądarce, a pytania nie są nigdzie wysyłane. Odpowiedź opiera się na tradycyjnych skojarzeniach kart z „tak” i „nie”. Potraktuj ją jako inspirację, nie ostateczne rozstrzygnięcie.",
    article: `
    <h2>Jak działa tarot tak nie na 3 karty?</h2>
    <p>Każda z 78 kart tarota ma tradycyjne skojarzenie z odpowiedzią: tak, raczej tak, niejasne, raczej nie albo nie. W wersji z trzema kartami liczymy, w którą stronę przechyla się cały rozkład. Dzięki temu jedna przypadkowa karta nie przesądza o wyniku, a Ty widzisz też, co sprzyja sprawie, a co jej przeszkadza.</p>
    <ul>
      <li><strong>Karta 1, tło sprawy:</strong> skąd wzięła się sytuacja.</li>
      <li><strong>Karta 2, sedno:</strong> co dzieje się teraz.</li>
      <li><strong>Karta 3, kierunek:</strong> dokąd zmierza sprawa. Ma największą wagę.</li>
    </ul>
    <h2>Jak liczymy odpowiedź?</h2>
    <p>Każda karta dostaje punkty: „tak” +2, „raczej tak” +1, „niejasne” 0, „raczej nie” −1 i „nie” −2. Suma trzech kart daje odpowiedź końcową: od wyraźnego „tak” do wyraźnego „nie”.</p>
    <h2>Jedna karta czy trzy?</h2>
    <p>Jedna karta w <a href="/tarot-tak-nie/">tarocie tak/nie</a> sprawdzi się przy prostych, szybkich pytaniach. Trzy karty wybierz, gdy sprawa jest ważna i chcesz zobaczyć, co za odpowiedzią stoi. Lista odpowiedzi tak/nie dla wszystkich 78 kart jest na stronie <a href="/tarot-tak-nie/">tarot tak nie</a>, a wskazówki, jak pytać, w artykule <a href="/blog/tarot-tak-czy-nie/">Tarot tak czy nie: jak pytać karty</a>.</p>`,
    faq: [
      ["Czy tarot tak nie na 3 karty jest za darmo?", "Tak. Losowanie i odpowiedź są bezpłatne i nie wymagają rejestracji."],
      ["Co jeśli karty dają różne odpowiedzi?", "To częste i bardzo wartościowe. Odpowiedź końcowa wynika z sumy, ale karta, która się wyłamuje, podpowiada, co może zmienić wynik albo o co trzeba zadbać."],
      ["Która karta jest najważniejsza?", "Trzecia, bo opisuje kierunek, w którym zmierza sprawa."],
      ["Czy mogę losować kilka razy?", "Tradycja tarota zaleca przyjęcie pierwszej odpowiedzi. Losowanie do skutku, aż wyjdzie „tak”, odbiera odczytowi sens."],
    ],
    appName: "Tarot tak nie z 3 kart",
    tarot: true,
  },
  {
    path: "/znak-ksiezyca/",
    crumb: "Znak Księżyca",
    menu: ["Znak Księżyca", "Twoje emocje i potrzeby"],
    title: "Znak Księżyca – kalkulator online: w jakim znaku jest Twój Księżyc? | Moontasia",
    description: "Oblicz znak Księżyca za darmo: podaj datę, godzinę i miejsce urodzenia. Poznasz swój Księżyc w znaku zodiaku, fazę Księżyca w dniu urodzenia i opis emocjonalnych potrzeb.",
    h1: "Znak Księżyca – kalkulator online",
    aka: "Księżyc w znaku · Księżyc urodzeniowy · wielka trójka",
    lead: "Znak zodiaku mówi, kim jesteś. Znak Księżyca mówi, co czujesz i czego potrzebujesz, żeby czuć się bezpiecznie. Sprawdź, w jakim znaku był Księżyc w chwili Twoich narodzin.",
    form: `<div class="frm">
        <div class="fld"><label for="m-date">Data urodzenia</label><input type="date" id="m-date"></div>
        <div class="fld"><label for="m-time">Godzina (jeśli znasz)</label><input type="time" id="m-time" step="60"></div>
        ${cityRow("m-city")}
        <button class="go" id="m-go">Oblicz znak Księżyca</button>
      </div>
      <p class="hint" style="text-align:center">Księżyc zmienia znak co około 2,5 dnia, więc często wystarczy sama data. Kalkulator powie Ci, jeśli tego dnia nastąpiła zmiana znaku.</p>
      <div class="err" id="m-err"></div>`,
    result: `<div id="m-result" style="display:none"><div class="ascres" id="m-cards"></div><div class="panel" id="m-desc" style="margin-top:14px"></div><p class="share-row"><button class="go share-btn" type="button" data-share>Udostępnij wynik</button></p></div>`,
    article: `
    <h2>Co oznacza znak Księżyca?</h2>
    <p>Księżyc w astrologii to świat emocji, intuicji, nawyków i potrzeb. Opisuje, jak reagujesz, gdy nikt nie patrzy, co daje Ci poczucie bezpieczeństwa i jak przeżywasz bliskość. Słońce to Twoje „chcę”, a Księżyc to Twoje „potrzebuję”.</p>
    <p>Dlatego dwie osoby spod tego samego znaku zodiaku mogą zupełnie inaczej przeżywać emocje: jedna z Księżycem w Raku będzie czuła i opiekuńcza, druga z Księżycem w Wodniku będzie potrzebować przestrzeni i rozmowy na chłodno.</p>
    <h2>Wielka trójka: Słońce, Księżyc i ascendent</h2>
    <ul>
      <li><strong>Słońce</strong>: tożsamość i energia życiowa. Zależy od daty.</li>
      <li><strong>Księżyc</strong>: emocje i potrzeby. Zależy od daty, czasem od godziny.</li>
      <li><strong>Ascendent</strong>: pierwsze wrażenie i styl bycia. Zależy od godziny i miejsca. Obliczysz go w <a href="/ascendent/">kalkulatorze ascendentu</a>.</li>
    </ul>
    <h2>Księżyc w znakach zodiaku w skrócie</h2>
    <ul>
      <li><strong>Księżyc w znakach ognia</strong> (Baran, Lew, Strzelec): emocje gorące, szybkie i ekspresyjne.</li>
      <li><strong>Księżyc w znakach ziemi</strong> (Byk, Panna, Koziorożec): potrzeba stabilności, konkretu i spokoju.</li>
      <li><strong>Księżyc w znakach powietrza</strong> (Bliźnięta, Waga, Wodnik): emocje przepracowywane przez rozmowę i myślenie.</li>
      <li><strong>Księżyc w znakach wody</strong> (Rak, Skorpion, Ryby): głęboka wrażliwość, intuicja i empatia.</li>
    </ul>
    <p>Opisy Księżyca we wszystkich znakach znajdziesz też w artykule <a href="/blog/ksiezyc-w-znakach-zodiaku/">Księżyc w znakach zodiaku</a>.</p>`,
    faq: [
      ["Jak obliczyć znak Księżyca?", "Potrzebujesz daty urodzenia, a najlepiej także godziny i miejsca. Kalkulator liczy położenie Księżyca astronomicznie (metodą Meeusa, z dokładnością do setnych części stopnia) i podaje znak zodiaku, w którym się znajdował."],
      ["Czy do obliczenia Księżyca potrzebna jest godzina urodzenia?", "Nie zawsze. Księżyc zmienia znak co około 2,5 dnia, więc w większości dni wystarczy sama data. Jeśli tego dnia Księżyc przechodził do kolejnego znaku, kalkulator to pokaże i poprosi o godzinę."],
      ["Czym różni się znak Księżyca od znaku zodiaku?", "Znak zodiaku to położenie Słońca i opisuje tożsamość. Znak Księżyca opisuje emocje, intuicję i potrzeby. Razem z ascendentem tworzą tzw. wielką trójkę."],
      ["Co oznacza faza Księżyca w dniu urodzenia?", "Faza (nów, kwadra, pełnia itd.) pokazuje relację Słońca i Księżyca w chwili narodzin. W astrologii opisuje ogólną energię: początki, działanie, spełnienie albo domykanie."],
    ],
    appName: "Kalkulator znaku Księżyca",
  },
  {
    path: "/karta-urodzenia/",
    crumb: "Karta urodzenia",
    menu: ["Karta urodzenia w tarocie", "karta duszy i karta roku"],
    title: "Karta urodzenia i karta roku 2027 – kalkulator tarota za darmo | Moontasia",
    description: "Karta urodzenia w tarocie z daty urodzenia: poznaj swoją kartę osobowości i kartę duszy z Wielkich Arkanów oraz kartę roku. Darmowy kalkulator z opisem kart.",
    h1: "Karta urodzenia w tarocie",
    aka: "karta duszy · karta osobowości · karta roku",
    lead: "Twoja data urodzenia kryje jedną, dwie, a czasem trzy karty Wielkich Arkanów. Opisują Twoją osobowość i głębsze zadanie duszy. Do tego karta roku podpowie, jaka energia towarzyszy Ci od ostatnich urodzin.",
    form: `<div class="frm">
        <div class="fld"><label for="b-date">Data urodzenia</label><input type="date" id="b-date"></div>
        <div class="fld"><label for="b-year">Na który rok? (np. 2026)</label><input type="number" id="b-year" min="1900" max="2100" style="width:110px"></div>
        <button class="go" id="b-go">Pokaż moje karty</button>
      </div>
      <p class="hint" style="text-align:center"><b>Karta roku</b> to karta tarota, która opisuje energię danego roku w Twoim życiu. W polu „Na który rok?” jest już wpisany bieżący rok. Możesz go zostawić albo wpisać inny, np. przyszły.</p>
      <div class="err" id="b-err"></div>`,
    result: `<div id="b-result" style="display:none"><div class="panel"><div class="bc-cards" id="b-cards"></div><div id="b-desc"></div></div><p class="share-row"><button class="go share-btn" type="button" data-share>Udostępnij wynik</button></p></div>`,
    article: `
    <h2>Jak oblicza się kartę urodzenia?</h2>
    <p>Najpopularniejszą metodę opisała amerykańska tarocistka Mary K. Greer. Dodajesz dzień, miesiąc i rok urodzenia, a potem sumujesz cyfry wyniku, aż otrzymasz liczbę od 1 do 21, czyli numer jednej z kart Wielkich Arkanów.</p>
    <p><strong>Przykład:</strong> 15.07.1990 → 15 + 7 + 1990 = 2012 → 2 + 0 + 1 + 2 = <strong>5 (Hierofant)</strong>. Liczba jest jednocyfrowa, więc to jednocześnie karta osobowości i duszy.</p>
    <p>Jeśli wynik jest dwucyfrowy, np. 16 (Wieża), sumujesz dalej: 1 + 6 = 7 (Rydwan). Wtedy Wieża jest kartą osobowości, a Rydwan kartą duszy. Wyjątkowa jest liczba 19 (Słońce), która daje aż trzy karty: 19 → 10 (Koło Fortuny) → 1 (Mag).</p>
    <h2>Karta osobowości i karta duszy</h2>
    <ul>
      <li><strong>Karta osobowości</strong> opisuje, jak działasz w świecie, jakie masz talenty i jakie wyzwania wracają w Twoim życiu.</li>
      <li><strong>Karta duszy</strong> to głębsza lekcja i źródło Twojej siły, do którego wracasz w ważnych momentach.</li>
    </ul>
    <h2>Karta roku</h2>
    <p>Kartę roku liczy się tak samo, ale zamiast roku urodzenia dodajesz bieżący rok. Obowiązuje od urodzin do urodzin i pokazuje główny temat tego okresu. Możesz sprawdzić także kartę na przyszły rok.</p>
    <p>Chcesz poznać więcej energii z daty urodzenia? Oblicz <a href="/matryca/">matrycę przeznaczenia</a>, w której każdy punkt to także jeden z Wielkich Arkanów.</p>
    <p>Opisy wszystkich 21 kart urodzenia znajdziesz w artykule <a href="/blog/karta-urodzenia-tarot/">Karta urodzenia w tarocie: znaczenie kart od 1 do 21</a>.</p>`,
    faq: [
      ["Jak obliczyć kartę urodzenia w tarocie?", "Dodaj dzień, miesiąc i rok urodzenia (np. 15 + 7 + 1990 = 2012), a potem sumuj cyfry, aż otrzymasz liczbę od 1 do 21. To numer Twojej karty z Wielkich Arkanów. Jeśli liczba jest dwucyfrowa, zsumuj jej cyfry jeszcze raz, by poznać kartę duszy."],
      ["Czy karta urodzenia zmienia się w ciągu życia?", "Nie. Karty urodzenia są stałe, bo wynikają z daty urodzenia. Co roku zmienia się natomiast karta roku."],
      ["Dlaczego niektórzy mają trzy karty urodzenia?", "Tylko suma 19 daje trzy karty: Słońce (19), Koło Fortuny (10) i Maga (1). To rzadka i bardzo dynamiczna kombinacja."],
      ["Czym karta urodzenia różni się od matrycy przeznaczenia?", "Obie metody korzystają z Wielkich Arkanów i daty urodzenia. Karta urodzenia daje 1–3 główne karty, a matryca przeznaczenia rozkłada datę na kilkadziesiąt punktów opisujących różne obszary życia."],
    ],
    appName: "Kalkulator karty urodzenia tarot",
    major: true,
  },
  {
    path: "/liczba-drogi-zycia/",
    crumb: "Liczba drogi życia",
    menu: ["Liczba drogi życia", "numerologia i rok osobisty"],
    title: "Liczba drogi życia – kalkulator numerologiczny i rok osobisty | Moontasia",
    description: "Oblicz liczbę drogi życia z daty urodzenia: znaczenie liczb 1–9 oraz mistrzowskich 11, 22 i 33, mocne strony, miłość i praca. Do tego Twój rok osobisty. Za darmo.",
    h1: "Liczba drogi życia – kalkulator numerologiczny",
    aka: "numer życia · liczba przeznaczenia · rok osobisty",
    lead: "Liczba drogi życia to najważniejsza liczba w numerologii. Opisuje Twoje talenty, wyzwania i kierunek, w którym prowadzi Cię życie. Rok osobisty podpowie, jaki etap dziewięcioletniego cyklu przeżywasz teraz.",
    form: `<div class="frm">
        <div class="fld"><label for="l-date">Data urodzenia</label><input type="date" id="l-date"></div>
        <div class="fld"><label for="l-year">Na który rok? (np. 2026)</label><input type="number" id="l-year" min="1900" max="2100" style="width:110px"></div>
        <button class="go" id="l-go">Oblicz</button>
      </div>
      <p class="hint" style="text-align:center"><b>Rok osobisty</b> to w numerologii liczba od 1 do 9, która opisuje, jaki to będzie dla Ciebie rok, np. czas nowych początków, miłości albo domykania spraw.<br>W polu „Na który rok?” jest już wpisany bieżący rok. Możesz go zostawić albo wpisać inny, np. przyszły, żeby sprawdzić, co Cię czeka.</p>
      <div class="err" id="l-err"></div>`,
    result: `<div id="l-result" style="display:none"><div class="ascres" id="l-cards"></div><div class="panel" id="l-desc" style="margin-top:14px"></div><p class="share-row"><button class="go share-btn" type="button" data-share>Udostępnij wynik</button></p></div>`,
    article: `
    <h2>Jak obliczyć liczbę drogi życia?</h2>
    <p>Każdą część daty urodzenia redukujesz osobno do jednej cyfry (albo liczby mistrzowskiej 11, 22, 33), a potem dodajesz wyniki i redukujesz jeszcze raz.</p>
    <p><strong>Przykład:</strong> 29.11.1987 → dzień 29 → 2 + 9 = 11 (liczba mistrzowska zostaje), miesiąc 11 (zostaje), rok 1987 → 1 + 9 + 8 + 7 = 25 → 7. Suma: 11 + 11 + 7 = 29 → 2 + 9 = <strong>11</strong>.</p>
    <h2>Liczby mistrzowskie 11, 22 i 33</h2>
    <p>Liczb 11, 22 i 33 nie redukuje się dalej. To wzmocnione wersje liczb 2, 4 i 6: dają większy potencjał, ale też większą presję i odpowiedzialność.</p>
    <h2>Rok osobisty</h2>
    <p>Rok osobisty liczy się z dnia i miesiąca urodzenia oraz bieżącego roku. Numerologia dzieli życie na dziewięcioletnie cykle: rok 1 to czas siania, rok 9 to czas domykania. Wiedząc, w którym roku jesteś, łatwiej zaplanować ważne decyzje.</p>
    <p>Numerologia łączy się też z tarotem: każdej liczbie odpowiada karta Wielkich Arkanów. Sprawdź swoją <a href="/karta-urodzenia/">kartę urodzenia</a> i <a href="/matryca/">matrycę przeznaczenia</a>.</p>
    <p>Pełne opisy wszystkich liczb znajdziesz w artykule <a href="/blog/liczba-drogi-zycia-znaczenie/">Liczba drogi życia: znaczenie liczb</a>.</p>`,
    faq: [
      ["Jak obliczyć liczbę drogi życia?", "Zredukuj osobno dzień, miesiąc i rok urodzenia do jednej cyfry (zostawiając 11, 22 i 33), dodaj wyniki i zredukuj jeszcze raz. Kalkulator pokazuje każdy krok obliczeń."],
      ["Co to jest liczba mistrzowska?", "To liczby 11, 22 i 33, których w numerologii się nie redukuje. Oznaczają wzmocnioną energię liczb 2, 4 i 6: duży potencjał, ale też wymagające lekcje."],
      ["Czym jest rok osobisty?", "To liczba od 1 do 9 opisująca energię danego roku w Twoim życiu. Liczy się ją z dnia i miesiąca urodzenia oraz bieżącego roku."],
      ["Czy liczba drogi życia to to samo co matryca przeznaczenia?", "Nie. Obie metody korzystają z daty urodzenia, ale liczba drogi życia to jedna liczba z klasycznej numerologii, a matryca przeznaczenia to cała mapa 22 energii powiązanych z arkanami tarota."],
    ],
    appName: "Kalkulator liczby drogi życia",
  },
  {
    path: "/zgodnosc-znakow/",
    crumb: "Zgodność znaków zodiaku",
    menu: ["Zgodność znaków zodiaku", "czy pasujecie do siebie?"],
    title: "Zgodność znaków zodiaku – kalkulator dopasowania w miłości | Moontasia",
    description: "Sprawdź zgodność znaków zodiaku: wybierz swój znak i znak partnera, a zobaczysz procent dopasowania, aspekt między znakami i opis, jak każdy z Was kocha.",
    h1: "Zgodność znaków zodiaku",
    aka: "dopasowanie znaków · horoskop partnerski · kompatybilność",
    lead: "Czy Baran pasuje do Wagi? Jak dogadują się Rak i Skorpion? Wybierz dwa znaki zodiaku i sprawdź, co mówi o Waszej relacji astrologia.",
    form: `<div class="frm">
        <div class="fld"><label for="z-a">Twój znak</label><select id="z-a"></select></div>
        <div class="fld"><label for="z-b">Znak partnera / partnerki</label><select id="z-b"></select></div>
        <button class="go" id="z-go">Sprawdź zgodność</button>
      </div>
      <p class="hint" style="text-align:center">Nie znasz znaku? Twój znak zodiaku to znak Słońca, który zależy od daty urodzenia. Znajdziesz go w <a href="/ascendent/">kalkulatorze ascendentu</a>.</p>`,
    result: `<div class="panel" id="z-res"></div><p class="share-row" id="z-share" style="display:none"><button class="go share-btn" type="button" data-share>Udostępnij wynik</button></p>`,
    article: `
    <h2>Jak liczymy zgodność znaków?</h2>
    <p>Kalkulator patrzy na <strong>aspekt</strong>, czyli odległość między znakami na kole zodiaku, oraz na ich <strong>żywioły</strong>:</p>
    <ul>
      <li><strong>Trygon</strong> (znaki tego samego żywiołu, np. Baran i Lew): największa harmonia.</li>
      <li><strong>Sekstyl</strong> (ogień z powietrzem, ziemia z wodą, np. Byk i Rak): przyjaźń i łatwa współpraca.</li>
      <li><strong>Opozycja</strong> (znaki naprzeciw siebie, np. Baran i Waga): przyciąganie przeciwieństw.</li>
      <li><strong>Kwadratura</strong> (np. Rak i Waga): napięcie, które może rozwijać albo męczyć.</li>
      <li><strong>Kwinkunks i znaki sąsiednie</strong>: inne potrzeby, które wymagają dopasowania.</li>
    </ul>
    <h2>Najlepiej dobrane pary według żywiołów</h2>
    <ul>
      <li><strong>Ogień</strong> (Baran, Lew, Strzelec) z ogniem i powietrzem.</li>
      <li><strong>Ziemia</strong> (Byk, Panna, Koziorożec) z ziemią i wodą.</li>
      <li><strong>Powietrze</strong> (Bliźnięta, Waga, Wodnik) z powietrzem i ogniem.</li>
      <li><strong>Woda</strong> (Rak, Skorpion, Ryby) z wodą i ziemią.</li>
    </ul>
    <div class="callout"><p>Pamiętaj: zgodność znaków Słońca to uproszczenie. Każda para może stworzyć udany związek, a pełniejszy obraz dają Księżyc, ascendent i <a href="/matryca-partnerska/">matryca partnerska</a>.</p></div>
    <p>Więcej o najlepszych i najtrudniejszych parach przeczytasz w artykule <a href="/blog/zgodnosc-znakow-zodiaku/">Zgodność znaków zodiaku: które znaki do siebie pasują?</a></p>`,
    faq: [
      ["Które znaki zodiaku najlepiej do siebie pasują?", "Najwięcej harmonii dają pary z tego samego żywiołu (trygon), np. Baran i Strzelec, Byk i Koziorożec, Bliźnięta i Wodnik, Rak i Ryby. Dobrze dobrane są też pary ogień–powietrze i ziemia–woda."],
      ["Czy znaki o niskiej zgodności nie mogą być razem?", "Mogą. Niska zgodność oznacza po prostu więcej różnic, które wymagają rozmowy i kompromisu. Wiele trwałych związków to pary „trudnych” znaków."],
      ["Czy zgodność znaków to to samo co horoskop partnerski?", "Nie do końca. Pełny horoskop partnerski (synastria) porównuje położenia wszystkich planet obu osób. Zgodność znaków Słońca to jego pierwszy, najprostszy krok."],
    ],
    appName: "Kalkulator zgodności znaków zodiaku",
  },
];
