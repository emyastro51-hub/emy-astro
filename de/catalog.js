// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Astrologie-Pakete","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Paket Start ins Jahr 2027",21,29,"Solarhoroskop, Deutung des Glückspunkts und Aktivierung von Jupiter"],
    ["Paket Liebe und Beziehungen",40,50,"Synastrie, Deutung zu Ehe und Beziehungen sowie Lilith und Juno",75000],
    ["Entdecke deine berufliche Zukunft",30,38,"Solarhoroskop, Deutung zu Arbeit und Wohlstand, Aktivierung von Jupiter und eine Saturn-Deutung"],
    ["Goldenes Paket 2027",70,0,"Geburtshoroskop und Solarhoroskop",120000],
    ["Entdecke die Beziehung",35,55,"Synastrie und Composit-Horoskop",100000],
    ["Deutung für drei Monate",35,0,"Lunarhoroskop-Deutungen für Januar, Februar und März. Weitere Monate gibt es mit großem Rabatt dazu",50000],
    ["Deine eigene Auswahl",15,0,"Wähle drei Horoskopdeutungen aus der 5-$-Stufe",15000],
    ["Reisen und Leben im Ausland",15,0,"Eine Deutung der Häuser für Reisen und Auswanderung, Reisen und Leben im Ausland"],
    ["Geburtshoroskop-Angebot für Freunde",75,0,"Zwei Geburtshoroskop-Deutungen für zwei Personen, Gesamtpreis"]
  ]],
  ["Einzeldeutungen","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Deutung zu Ehe und Beziehungen",15,0,""],
    ["Deutung zu Arbeit und Wohlstand",15,0,""],
    ["Deutung von Lilith und Juno",5,0,""],
    ["Drei Horoskoppunkte deiner Wahl",10,0,""],
    ["Deutungen zu Ehe und Beruf zusammen",19,0,""]
  ]],
  ["Intuition und Hellsehen","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Paket Liebesdeutung",15,20,"Eine intuitive Deutung der Gefühle und Absichten deines Partners, der intimen Seite, der Herausforderungen und Lektionen der Beziehung und ihres wahrscheinlichen Verlaufs"],
    ["Vollständige Hellsehdeutung",15,25,"Liebe, Beruf, Gefühls- und Gesundheitsfragen, mit einer Deutung deiner aktuellen Energie und Orientierung für die kommende Zeit"],
    ["Kurze intuitive Botschaft",5,0,"Über alles, was dich beschäftigt"],
    ["Legung mit 3 Fragen",10,15,"",15000,20000],
    ["Vier ausführliche Fragen",10,0,"Die Themen, die dir wichtig sind, nach deiner Wahl"],
    ["Zwei ausführliche Fragen und eine Ja-oder-Nein-Frage",5,0,""],
    ["Eine Energieblockade aufdecken",10,0,"Eine Deutung zu Hindernissen und Verzögerungen"],
    ["Kompatibilität und Energie zwischen zwei Menschen",10,0,"Eine Deutung der Kompatibilität und des wahrscheinlichen Verlaufs der Beziehung"],
    ["Eine tiefe Deutung eines Themas oder einer Beziehung",10,15,"Eine ausführliche Deutung eines Ereignisses, einer Beziehung oder eines Themas, das dich beschäftigt"]
  ]],
  ["Deutungspakete","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Liebespaket mit Kompatibilität",15,30,"Deutung der Gefühle deines Partners und der Kompatibilität zwischen zwei Menschen",25000],
    ["Paket Neubeginn im neuen Jahr",15,40,"Vollständiges Hellsehen, vier Fragen deiner Wahl und eine intuitive Botschaft",25000],
    ["Deutungspaket für Freunde",15,20,"Vier Fragen für jede Person",25000],
    ["Das Kapitel 2026 abschließen",10,0,"Die Lektionen des letzten Jahres, die wiederkehrenden Muster in deinem Leben und deinen Beziehungen, was du hinter dir lassen musst, und deine Prioritäten für das neue Jahr"],
    ["Am Scheideweg",5,0,"Vergleich zweier Möglichkeiten in Beruf, Studium oder Beziehungen: Vor- und Nachteile, Chancen und Herausforderungen",10000],
    ["Selbstentdeckung",10,0,"Stärken, emotionale Bedürfnisse, innere Ängste, Beziehungsmuster und Orientierung für persönliches Wachstum"],
    ["Monatliches Deutungs-Abo",15,0,"Vier Deutungen in einem Monat, eine pro Woche, zu einem Thema deiner Wahl"],
    ["Astrologie und Intuition vereint",20,0,"Eine Deutung eines Bereichs deines Horoskops mit einer intuitiven Deutung zum selben Thema, etwa Beziehungen, Beruf oder persönliches Wachstum"]
  ]],
  ["Geschenke","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Neujahrs-Geschenkkarte",0,0,"Verschenke eine Deutung mit einer E-Karte mit Namen und einer Nachricht deiner Wahl. Frag auf Telegram nach dem Preis"],
    ["Das Überraschungsgeschenk",-10,0,"Eine zusätzliche kostenlose Frage deiner Wahl, wenn du intuitive Deutungen ab $10 buchst"],
    ["Buchungsgeschenke",-15,0,"Ab <bdi dir=\"ltr\">$15</bdi>: eine kostenlose Frage<br>Ab <bdi dir=\"ltr\">$30</bdi>: eine kostenlose Deutung von zwei Horoskoppunkten<br>Ab <bdi dir=\"ltr\">$50</bdi>: eine kostenlose Einzeldeutung im Wert von $10<br>Ein Geschenk pro Buchung, je nach Wert"]
  ]]
]
const regularGroups=[
  ["Horoskopdeutungen","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Geburtshoroskop",50,0,"",80000],
    ["Synastrie",50,0,"",80000],
    ["Solarhoroskop",25,0,""],
    ["Astrokartografie",25,0,""],
    ["Lunarhoroskop",15,0,""],
    ["Deutung eines Ereignishoroskops",15,0,""],
    ["Composit-Horoskop",20,0,""]
  ]],
  ["Sonderpakete","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Paket Astrologische Selbstentdeckung",15,0,"Deutung des Glückspunkts, Aktivierung der Venus und der Nord- und Südknoten"],
    ["Paket Ehrgeiz und Karriere",15,0,"Deutung zu Arbeit und Wohlstand, Aktivierung von Jupiter und Linderung von Saturns Härten"],
    ["Paket Studium und Fachrichtung",15,0,"Anzeichen für Erfolg im Studium und die passende Fachrichtung + eine Frage",25000],
    ["Paket Liebe und Anziehung",15,0,"Deutung zu Ehe und Beziehungen sowie Lilith und Juno"],
    ["Das Komplettpaket",15,0,"Eine Deutung von Jupiter, Saturn, Venus, dem Glückspunkt, Chiron und den Nord- und Südknoten"]
  ]],
  ["Aktivierung und Deutung wichtiger Punkte","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Deutung des Glückspunkts",5,0,"Wege zum wahren Glück"],
    ["Aktivierung von Jupiter",5,0,"Zeichen für Glück und Chancen"],
    ["Aktivierung der Venus",5,0,"Zeichen der Anziehung"],
    ["Saturns Härten lindern",5,0,"Saturns Lektionen und Herausforderungen"],
    ["Deutung der Nord- und Südknoten",5,0,"Hindernisse und innerer Frieden"]
  ]],
  ["Fragen und Anrufe","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Eine Frage",5,0,""],
    ["Fragen-Anruf, eine Stunde",25,0,"Nur für Frauen · jede Frage, die du möchtest"],
    ["Fragen-Anruf, zwei Stunden",40,0,"Nur für Frauen · jede Frage, die du möchtest"]
  ]]
]
const bookGroup=["Astrologie-Bücher","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["Dein Leitfaden zur Deutung von Horoskopen",15,40,"Dein vollständiger Leitfaden, um Horoskope von Grund auf selbst zu deuten, in einem einfachen und ausführlichen Stil, der das wichtigste astrologische Wissen in einem 145-seitigen Buch vereint, erhältlich auf Arabisch und Englisch",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Buch':(i===2||i===3)?(entry[0]==='Astrologie und Intuition vereint'?'Astrologie und Intuition':'Intuition'):'Astrologie'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
