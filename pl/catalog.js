// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Pakiety astrologiczne","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Pakiet Początek 2027",21,29,"Horoskop solarny, odczyt Punktu Fortuny i aktywowanie Jowisza"],
    ["Pakiet Miłość i relacje",40,50,"Synastria, odczyt o małżeństwie i związkach oraz Lilith i Junona",75000],
    ["Odkryj swoją przyszłość zawodową",30,38,"Horoskop solarny, odczyt o pracy i bogactwie, aktywowanie Jowisza i odczyt Saturna"],
    ["Złoty Pakiet 2027",70,0,"Horoskop urodzeniowy i solarny",120000],
    ["Odkryj ten związek",35,55,"Synastria i horoskop kompozytowy",100000],
    ["Odczyt na trzy miesiące",35,0,"Odczyty lunariuszy na styczeń, luty i marzec. Kolejne miesiące można dodać z dużą zniżką",50000],
    ["Twój własny wybór",15,0,"Wybierz trzy odczyty horoskopów z poziomu 5 $",15000],
    ["Podróże i życie za granicą",15,0,"Odczyt domów podróży i emigracji, wyjazdów i życia za granicą"],
    ["Oferta horoskopów dla przyjaciół",75,0,"Dwa odczyty horoskopu urodzeniowego dla dwóch osób, cena łączna"]
  ]],
  ["Pojedyncze odczyty","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Odczyt o małżeństwie i związkach",15,0,""],
    ["Odczyt o pracy i bogactwie",15,0,""],
    ["Odczyt Lilith i Junony",5,0,""],
    ["Trzy wybrane punkty horoskopu",10,0,""],
    ["Odczyt o małżeństwie i pracy razem",19,0,""]
  ]],
  ["Intuicja i jasnowidzenie","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Pakiet odczytów o miłości",15,20,"Intuicyjny odczyt uczuć i zamiarów partnera, sfery intymnej, wyzwań i lekcji związku oraz jego prawdopodobnego przebiegu"],
    ["Pełny odczyt jasnowidzenia",15,25,"Miłość, praca, emocje i zdrowie, z odczytem obecnej energii i wskazówkami na najbliższy czas"],
    ["Szybka intuicyjna wiadomość",5,0,"O wszystkim, co cię nurtuje"],
    ["Odczyt 3 pytań",10,15,"",15000,20000],
    ["Cztery szczegółowe pytania",10,0,"Tematy, które są dla ciebie ważne, do wyboru"],
    ["Dwa szczegółowe pytania i jedno pytanie typu tak lub nie",5,0,""],
    ["Wykrywanie blokady energetycznej",10,0,"Odczyt o przeszkodach i opóźnieniach"],
    ["Dopasowanie i energia między dwiema osobami",10,0,"Odczyt dopasowania i prawdopodobnego przebiegu związku"],
    ["Głęboki odczyt jednego tematu lub związku",10,15,"Szczegółowy odczyt wydarzenia, związku lub sprawy, która cię zajmuje"]
  ]],
  ["Pakiety odczytów","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Pakiet miłosny z dopasowaniem",15,30,"Odczyt uczuć partnera i dopasowania dwóch osób",25000],
    ["Pakiet Noworoczne początki",15,40,"Pełne jasnowidzenie, cztery wybrane pytania i intuicyjna wiadomość",25000],
    ["Pakiet odczytów dla przyjaciół",15,20,"Cztery pytania dla każdej osoby",25000],
    ["Zamknięcie rozdziału 2026",10,0,"Lekcje minionego roku, powtarzające się schematy w życiu i związkach, to, co trzeba zostawić za sobą, i priorytety na nowy rok"],
    ["Na rozdrożu",5,0,"Porównanie dwóch wyborów w pracy, nauce lub związkach: plusy, minusy, szanse i wyzwania",10000],
    ["Odkrywanie siebie",10,0,"Mocne strony, potrzeby emocjonalne, wewnętrzne lęki, schematy w związkach i wskazówki do rozwoju osobistego"],
    ["Subskrypcja miesięcznych odczytów",15,0,"Cztery odczyty w miesiącu, po jednym co tydzień, na wybrany temat"],
    ["Astrologia i intuicja razem",20,0,"Odczyt jednego obszaru horoskopu wraz z intuicyjnym odczytem na ten sam temat, np. związków, pracy lub rozwoju osobistego"]
  ]],
  ["Prezenty","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Noworoczna karta podarunkowa",0,0,"Podaruj odczyt z elektroniczną kartką z imieniem i wybraną wiadomością. O cenę zapytaj na Telegramie"],
    ["Tajemniczy prezent",-10,0,"Jedno dodatkowe darmowe pytanie do wyboru przy rezerwacji odczytów intuicyjnych o wartości co najmniej 10 $"],
    ["Prezenty do rezerwacji",-15,0,"Od <bdi dir=\"ltr\">$15</bdi>: jedno darmowe pytanie<br>Od <bdi dir=\"ltr\">$30</bdi>: darmowy odczyt dwóch punktów horoskopu<br>Od <bdi dir=\"ltr\">$50</bdi>: darmowy pojedynczy odczyt o wartości 10 $<br>Jeden prezent na rezerwację, zależnie od jej wartości"]
  ]]
]
const regularGroups=[
  ["Odczyty horoskopów","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Horoskop urodzeniowy",50,0,"",80000],
    ["Synastria",50,0,"",80000],
    ["Horoskop solarny",25,0,""],
    ["Astrokartografia",25,0,""],
    ["Horoskop lunarny",15,0,""],
    ["Odczyt horoskopu wydarzenia",15,0,""],
    ["Horoskop kompozytowy",20,0,""]
  ]],
  ["Pakiety specjalne","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Pakiet Astrologiczne odkrywanie siebie",15,0,"Odczyt Punktu Fortuny, aktywowanie Wenus oraz Węzły Księżycowe północny i południowy"],
    ["Pakiet Ambicja i kariera",15,0,"Odczyt o pracy i bogactwie, aktywowanie Jowisza i łagodzenie trudów Saturna"],
    ["Pakiet Nauka i kierunek studiów",15,0,"Znaki sukcesów w nauce i właściwego kierunku + jedno pytanie",25000],
    ["Pakiet Miłość i przyciąganie",15,0,"Odczyt o małżeństwie i związkach oraz Lilith i Junona"],
    ["Pakiet Kompletny",15,0,"Odczyt Jowisza, Saturna, Wenus, Punktu Fortuny, Chirona oraz Węzłów północnego i południowego"]
  ]],
  ["Aktywowanie i czytanie ważnych punktów","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Odczyt Punktu Fortuny",5,0,"Drogi do prawdziwego szczęścia"],
    ["Aktywowanie Jowisza",5,0,"Znaki szczęścia i szans"],
    ["Aktywowanie Wenus",5,0,"Znaki przyciągania"],
    ["Łagodzenie trudów Saturna",5,0,"Lekcje i wyzwania Saturna"],
    ["Odczyt Węzłów północnego i południowego",5,0,"Przeszkody i spokój wewnętrzny"]
  ]],
  ["Pytania i rozmowy","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Jedno pytanie",5,0,""],
    ["Godzinna rozmowa z pytaniami",25,0,"Tylko dla kobiet · dowolne pytania"],
    ["Dwugodzinna rozmowa z pytaniami",40,0,"Tylko dla kobiet · dowolne pytania"]
  ]]
]
const bookGroup=["Książki astrologiczne","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["Twój przewodnik po czytaniu horoskopów",15,40,"Kompletny przewodnik, dzięki któremu nauczysz się samodzielnie czytać horoskopy od zera, w prostym i szczegółowym stylu, zbierający najważniejszą wiedzę astrologiczną w jednej 145-stronicowej książce, dostępnej po arabsku i angielsku",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Zarezerwuj':(i===2||i===3)?(entry[0]==='Astrologia i intuicja razem'?'Astrologia i intuicja':'Intuicja'):'Astrologia'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
