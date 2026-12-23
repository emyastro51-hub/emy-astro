// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Pacchetti astrologici","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Pacchetto Inizio 2027",21,29,"Rivoluzione solare, lettura della Parte di Fortuna e attivazione di Giove"],
    ["Pacchetto Amore e Relazioni",40,50,"Sinastria, lettura del matrimonio e delle relazioni, e Lilith e Giunone",75000],
    ["Scopri il tuo futuro professionale",30,38,"Rivoluzione solare, lettura del lavoro e della ricchezza, attivazione di Giove e lettura di Saturno"],
    ["Pacchetto Oro 2027",70,0,"Tema natale e rivoluzione solare",120000],
    ["Scopri la relazione",35,55,"Sinastria e tema composito",100000],
    ["Lettura di tre mesi",35,0,"Letture della rivoluzione lunare di gennaio, febbraio e marzo. Si possono aggiungere altri mesi con un grande sconto",50000],
    ["A tua scelta",15,0,"Scegli tre letture del tema nella fascia da $5",15000],
    ["Viaggi e vita all’estero",15,0,"Una lettura delle case dei viaggi e dell’emigrazione, dei viaggi e della vita all’estero"],
    ["Offerta tema natale per amiche",75,0,"Due letture del tema natale per due persone, prezzo totale"]
  ]],
  ["Letture singole","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Lettura del matrimonio e delle relazioni",15,0,""],
    ["Lettura del lavoro e della ricchezza",15,0,""],
    ["Lettura di Lilith e Giunone",5,0,""],
    ["Tre punti del tema a tua scelta",10,0,""],
    ["Letture del matrimonio e del lavoro insieme",19,0,""]
  ]],
  ["Intuito e chiaroveggenza","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Pacchetto lettura dell’amore",15,20,"Una lettura intuitiva dei sentimenti e delle intenzioni del partner, del lato intimo, delle sfide e delle lezioni della relazione e del suo probabile andamento"],
    ["Lettura di chiaroveggenza completa",15,25,"Amore, lavoro, questioni emotive e di salute, con una lettura della tua energia attuale e indicazioni per il periodo che arriva"],
    ["Messaggio intuitivo rapido",5,0,"Su qualsiasi cosa tu abbia in mente"],
    ["Lettura di 3 domande",10,15,"",15000,20000],
    ["Quattro domande dettagliate",10,0,"Gli argomenti che ti stanno a cuore, a tua scelta"],
    ["Due domande dettagliate e una domanda sì o no",5,0,""],
    ["Scoprire un blocco energetico",10,0,"Una lettura su ostacoli e ritardi"],
    ["Compatibilità ed energia tra due persone",10,0,"Una lettura della compatibilità e del probabile andamento della relazione"],
    ["Una lettura approfondita di un argomento o di una relazione",10,15,"Una lettura dettagliata di un evento, di una relazione o di un argomento che hai in mente"]
  ]],
  ["Pacchetti di letture","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Pacchetto amore con compatibilità",15,30,"Lettura dei sentimenti del partner e della compatibilità tra due persone",25000],
    ["Pacchetto Nuovi Inizi dell’anno",15,40,"Chiaroveggenza completa, quattro domande a tua scelta e un messaggio intuitivo",25000],
    ["Pacchetto letture per amiche",15,20,"Quattro domande per ogni persona",25000],
    ["Chiudere il capitolo 2026",10,0,"Le lezioni dell’anno passato, gli schemi che si ripetono nella tua vita e nelle relazioni, ciò che devi superare e le tue priorità per il nuovo anno"],
    ["A un bivio",5,0,"Confronto tra due scelte nel lavoro, nello studio o nelle relazioni: pro, contro, opportunità e sfide",10000],
    ["Scoperta di sé",10,0,"Punti di forza, bisogni emotivi, paure interiori, schemi nelle relazioni e indicazioni per la crescita personale"],
    ["Abbonamento mensile alle letture",15,0,"Quattro letture in un mese, una alla settimana, su un argomento a tua scelta"],
    ["Astrologia e intuito insieme",20,0,"Una lettura di un’area del tuo tema con una lettura intuitiva sullo stesso argomento, come relazioni, lavoro o crescita personale"]
  ]],
  ["Regali","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Carta regalo di Capodanno",0,0,"Regala una lettura con un biglietto elettronico con il nome e un messaggio a tua scelta. Chiedi il prezzo su Telegram"],
    ["Il regalo misterioso",-10,0,"Una domanda extra gratuita a tua scelta quando prenoti letture intuitive del valore di $10 o più"],
    ["Regali per le prenotazioni",-15,0,"Da <bdi dir=\"ltr\">$15</bdi>: una domanda gratuita<br>Da <bdi dir=\"ltr\">$30</bdi>: una lettura gratuita di due punti del tema<br>Da <bdi dir=\"ltr\">$50</bdi>: una lettura singola gratuita del valore di $10<br>Un regalo per prenotazione, in base al suo valore"]
  ]]
]
const regularGroups=[
  ["Letture del tema","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Tema natale",50,0,"",80000],
    ["Sinastria",50,0,"",80000],
    ["Rivoluzione solare",25,0,""],
    ["Astrocartografia",25,0,""],
    ["Rivoluzione lunare",15,0,""],
    ["Lettura del tema di un evento",15,0,""],
    ["Tema composito",20,0,""]
  ]],
  ["Pacchetti speciali","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Pacchetto Scoperta di Sé Astrologica",15,0,"Lettura della Parte di Fortuna, attivazione di Venere e Nodi Nord e Sud"],
    ["Pacchetto Ambizione e Carriera",15,0,"Lettura del lavoro e della ricchezza, attivazione di Giove e alleggerimento delle difficoltà di Saturno"],
    ["Pacchetto studio e specializzazione",15,0,"Indicatori di successo negli studi e l’indirizzo adatto + una domanda",25000],
    ["Pacchetto Amore e Attrazione",15,0,"Lettura del matrimonio e delle relazioni, e Lilith e Giunone"],
    ["Il pacchetto completo",15,0,"Una lettura di Giove, Saturno, Venere, Parte di Fortuna, Chirone e Nodi Nord e Sud"]
  ]],
  ["Attivazione e lettura dei punti chiave","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Lettura della Parte di Fortuna",5,0,"Le vie della vera felicità"],
    ["Attivazione di Giove",5,0,"Segni di fortuna e opportunità"],
    ["Attivazione di Venere",5,0,"Segni di attrazione"],
    ["Alleggerire le difficoltà di Saturno",5,0,"Le lezioni e le sfide di Saturno"],
    ["Lettura dei Nodi Nord e Sud",5,0,"Ostacoli e pace interiore"]
  ]],
  ["Domande e chiamate","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Una domanda",5,0,""],
    ["Chiamata di un’ora per domande",25,0,"Solo per donne · qualsiasi domanda tu voglia"],
    ["Chiamata di due ore per domande",40,0,"Solo per donne · qualsiasi domanda tu voglia"]
  ]]
]
const bookGroup=["Libri di astrologia","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["La tua guida alla lettura dei temi astrali",15,40,"La tua guida completa per leggere da sola i temi astrali partendo da zero, con uno stile semplice e dettagliato che raccoglie le conoscenze astrologiche più importanti in un unico libro di 145 pagine, disponibile in arabo e in inglese",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Prenota':(i===2||i===3)?(entry[0]==='Astrologia e intuito insieme'?'Astrologia e intuito':'Intuito'):'Astrologia'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
