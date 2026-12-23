// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Formules d'astrologie","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Formule Début 2027",21,29,"Révolution solaire, lecture de la Part de Fortune et activation de Jupiter"],
    ["Formule Amour et Relations",40,50,"Synastrie, lecture mariage et relations, et Lilith et Junon",75000],
    ["Découvrez votre avenir professionnel",30,38,"Révolution solaire, lecture travail et richesse, activation de Jupiter et lecture de Saturne"],
    ["Formule Or 2027",70,0,"Thème natal et révolution solaire",120000],
    ["Découvrir la relation",35,55,"Synastrie et thème composite",100000],
    ["Lecture sur trois mois",35,0,"Lectures de révolution lunaire pour janvier, février et mars. D'autres mois peuvent être ajoutés avec une forte réduction",50000],
    ["Votre propre sélection",15,0,"Choisissez trois lectures dans la catégorie à 5 $",15000],
    ["Voyages et vie à l'étranger",15,0,"Une lecture des maisons du voyage et de l'émigration, des voyages et de la vie à l'étranger"],
    ["Offre thème natal entre amis",75,0,"Deux lectures de thème natal pour deux personnes, prix total"]
  ]],
  ["Lectures individuelles","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Lecture mariage et relations",15,0,""],
    ["Lecture travail et richesse",15,0,""],
    ["Lecture de Lilith et Junon",5,0,""],
    ["Trois points du thème de votre choix",10,0,""],
    ["Lectures mariage et travail ensemble",19,0,""]
  ]],
  ["Intuition et voyance","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Formule lecture amoureuse",15,20,"Une lecture intuitive des sentiments et des intentions de votre partenaire, du côté intime, des défis et des leçons de la relation, et de son évolution probable"],
    ["Lecture de voyance complète",15,25,"Amour, travail, questions affectives et santé, avec une lecture de votre énergie actuelle et des conseils pour la période à venir"],
    ["Message intuitif rapide",5,0,"Sur tout ce qui vous préoccupe"],
    ["Lecture de 3 questions",10,15,"",15000,20000],
    ["Quatre questions détaillées",10,0,"Les sujets qui comptent pour vous, à votre choix"],
    ["Deux questions détaillées et une question oui ou non",5,0,""],
    ["Révéler un blocage énergétique",10,0,"Une lecture sur les obstacles et les retards"],
    ["Compatibilité et énergie entre deux personnes",10,0,"Une lecture de la compatibilité et de l'évolution probable de la relation"],
    ["Une lecture approfondie d'un sujet ou d'une relation",10,15,"Une lecture détaillée d'un événement, d'une relation ou d'un sujet qui vous préoccupe"]
  ]],
  ["Formules de lectures","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Formule amour avec compatibilité",15,30,"Lecture des sentiments de votre partenaire et de la compatibilité entre deux personnes",25000],
    ["Formule Nouveaux Départs",15,40,"Voyance complète, quatre questions de votre choix et un message intuitif",25000],
    ["Formule lectures entre amis",15,20,"Quatre questions pour chaque personne",25000],
    ["Clore le chapitre 2026",10,0,"Les leçons de l'année passée, les schémas qui se répètent dans votre vie et vos relations, ce que vous devez dépasser et vos priorités pour la nouvelle année"],
    ["À la croisée des chemins",5,0,"Comparer deux choix de travail, d'études ou de relation : avantages, inconvénients, opportunités et défis",10000],
    ["Connaissance de soi",10,0,"Forces, besoins affectifs, peurs intérieures, schémas relationnels et conseils pour l'évolution personnelle"],
    ["Abonnement mensuel de lectures",15,0,"Quatre lectures en un mois, une par semaine, sur le sujet de votre choix"],
    ["Astrologie et intuition réunies",20,0,"Une lecture d'un domaine de votre thème avec une lecture intuitive sur le même sujet, comme les relations, le travail ou l'évolution personnelle"]
  ]],
  ["Cadeaux","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Carte cadeau du Nouvel An",0,0,"Offrez une lecture avec une carte électronique portant le prénom et le message de votre choix. Demandez le prix sur Telegram"],
    ["Le cadeau mystère",-10,0,"Une question supplémentaire offerte au choix pour toute réservation de lectures intuitives de 10 $ ou plus"],
    ["Cadeaux de réservation",-15,0,"Dès <bdi dir=\"ltr\">15 $</bdi> : une question offerte<br>Dès <bdi dir=\"ltr\">30 $</bdi> : une lecture offerte de deux points du thème<br>Dès <bdi dir=\"ltr\">50 $</bdi> : une lecture individuelle offerte d'une valeur de 10 $<br>Un cadeau par réservation, selon son montant"]
  ]]
]
const regularGroups=[
  ["Lectures de thèmes","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Thème natal",50,0,"",80000],
    ["Synastrie",50,0,"",80000],
    ["Révolution solaire",25,0,""],
    ["Astrocartographie",25,0,""],
    ["Révolution lunaire",15,0,""],
    ["Lecture du thème d'un événement",15,0,""],
    ["Thème composite",20,0,""]
  ]],
  ["Formules spéciales","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Formule Connaissance de soi astrologique",15,0,"Lecture de la Part de Fortune, activation de Vénus, et les Nœuds Nord et Sud"],
    ["Formule Ambition et Carrière",15,0,"Lecture travail et richesse, activation de Jupiter et adoucissement des épreuves de Saturne"],
    ["Forfait études et spécialité",15,0,"Indices de réussite scolaire et la spécialité qui vous convient + une question",25000],
    ["Formule Amour et Séduction",15,0,"Lecture mariage et relations, et Lilith et Junon"],
    ["La formule complète",15,0,"Une lecture de Jupiter, Saturne, Vénus, la Part de Fortune, Chiron et les Nœuds Nord et Sud"]
  ]],
  ["Activation et lecture des points clés","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Lecture de la Part de Fortune",5,0,"Les chemins du vrai bonheur"],
    ["Activation de Jupiter",5,0,"Signes de chance et d'opportunités"],
    ["Activation de Vénus",5,0,"Signes de séduction"],
    ["Adoucir les épreuves de Saturne",5,0,"Leçons et défis de Saturne"],
    ["Lecture des Nœuds Nord et Sud",5,0,"Obstacles et paix intérieure"]
  ]],
  ["Questions et appels","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Une question",5,0,""],
    ["Appel de questions d'une heure",25,0,"Réservé aux femmes · toutes les questions que vous voulez"],
    ["Appel de questions de deux heures",40,0,"Réservé aux femmes · toutes les questions que vous voulez"]
  ]]
]
const bookGroup=["Livres d'astrologie","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["Votre guide pour lire les thèmes astraux",15,40,"Votre guide complet pour lire vous-même les thèmes astraux depuis le début, dans un style simple et détaillé qui réunit l'essentiel du savoir astrologique dans un livre de 145 pages, disponible en arabe et en anglais",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Livre':(i===2||i===3)?(entry[0]==='Astrologie et intuition réunies'?'Astrologie et intuition':'Intuition'):'Astrologie'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
