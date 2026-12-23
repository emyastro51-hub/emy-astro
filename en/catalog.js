// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Astrology packages","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Start of 2027 Package",21,29,"Solar return chart, Part of Fortune reading and activating Jupiter"],
    ["Love and Relationships Package",40,50,"Synastry chart, marriage and relationships reading, and Lilith and Juno",75000],
    ["Discover Your Career Future",30,38,"Solar return chart, work and wealth reading, activating Jupiter and a Saturn reading"],
    ["Golden Package 2027",70,0,"Birth chart and solar return chart",120000],
    ["Discover the Relationship",35,55,"Synastry chart and composite chart",100000],
    ["Three-month reading",35,0,"Lunar return readings for January, February and March. More months can be added at a big discount",50000],
    ["Your own picks",15,0,"Choose three chart readings from the $5 tier",15000],
    ["Travel and living abroad",15,0,"A reading of the houses of travel and emigration, travel and life abroad"],
    ["Friends' birth chart offer",75,0,"Two birth chart readings for two people, total price"]
  ]],
  ["Single readings","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Marriage and relationships reading",15,0,""],
    ["Work and wealth reading",15,0,""],
    ["Lilith and Juno reading",5,0,""],
    ["Three chart points of your choice",10,0,""],
    ["Marriage and work readings together",19,0,""]
  ]],
  ["Intuition and clairvoyance","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Love reading package",15,20,"An intuitive reading of your partner's feelings and intentions, the intimate side, the relationship's challenges and lessons, and its likely course"],
    ["Complete clairvoyance reading",15,25,"Love, work, emotional and health matters, with a reading of your current energy and guidance for the period ahead"],
    ["Quick intuitive message",5,0,"About anything on your mind"],
    ["3-question reading",10,15,"",15000,20000],
    ["Four detailed questions",10,0,"The topics that matter to you, your choice"],
    ["Two detailed questions and one yes-or-no question",5,0,""],
    ["Uncovering an energy block",10,0,"A reading about obstacles and delays"],
    ["Compatibility and energy between two people",10,0,"A reading of compatibility and the relationship's likely course"],
    ["A deep reading of one topic or relationship",10,15,"A detailed reading of an event, a relationship or a topic on your mind"]
  ]],
  ["Reading packages","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Love package with compatibility",15,30,"Reading your partner's feelings and the compatibility between two people",25000],
    ["New Year Beginnings Package",15,40,"Complete clairvoyance, four questions of your choice and an intuitive message",25000],
    ["Friends' readings package",15,20,"Four questions for each person",25000],
    ["Closing the 2026 chapter",10,0,"Last year's lessons, the repeating patterns in your life and relationships, what you need to move past, and your priorities for the new year"],
    ["At a crossroads",5,0,"Comparing two choices in work, study or relationships: pros, cons, opportunities and challenges",10000],
    ["Self-discovery",10,0,"Strengths, emotional needs, inner fears, relationship patterns and guidance for personal growth"],
    ["Monthly readings subscription",15,0,"Four readings in one month, one each week, on a topic of your choice"],
    ["Astrology and intuition combined",20,0,"A reading of one area of your chart with an intuitive reading on the same topic, such as relationships, work or personal growth"]
  ]],
  ["Gifts","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["New Year gift card",0,0,"Give a reading as a gift with an e-card bearing the name and a message of your choice. Ask about the price on Telegram"],
    ["The mystery gift",-10,0,"One extra free question of your choice when you book intuitive readings worth $10 or more"],
    ["Booking gifts",-15,0,"From <bdi dir=\"ltr\">$15</bdi>: one free question<br>From <bdi dir=\"ltr\">$30</bdi>: a free reading of two chart points<br>From <bdi dir=\"ltr\">$50</bdi>: a free single reading worth $10<br>One gift per booking, based on its value"]
  ]]
]
const regularGroups=[
  ["Chart readings","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Birth chart",50,0,"",80000],
    ["Synastry chart",50,0,"",80000],
    ["Solar return chart",25,0,""],
    ["Astrocartography chart",25,0,""],
    ["Lunar return chart",15,0,""],
    ["Event chart reading",15,0,""],
    ["Composite chart",20,0,""]
  ]],
  ["Special packages","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Astrological Self-Discovery Package",15,0,"Part of Fortune reading, activating Venus, and the North and South Nodes"],
    ["Ambition and Career Package",15,0,"Work and wealth reading, activating Jupiter and easing Saturn's hardships"],
    ["Study and major package",15,0,"Signs of academic excellence and the right major + one question",25000],
    ["Love and Attraction Package",15,0,"Marriage and relationships reading, and Lilith and Juno"],
    ["The Complete Bundle",15,0,"A reading of Jupiter, Saturn, Venus, the Part of Fortune, Chiron and the North and South Nodes"]
  ]],
  ["Activating and reading key points","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Part of Fortune reading",5,0,"Ways to real happiness"],
    ["Activating Jupiter",5,0,"Signs of luck and opportunity"],
    ["Activating Venus",5,0,"Signs of attraction"],
    ["Easing Saturn's hardships",5,0,"Saturn's lessons and challenges"],
    ["North and South Nodes reading",5,0,"Obstacles and inner peace"]
  ]],
  ["Questions and calls","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["One question",5,0,""],
    ["One-hour question call",25,0,"Women only · any question you like"],
    ["Two-hour question call",40,0,"Women only · any question you like"]
  ]]
]
const bookGroup=["Astrology books","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["Your Guide to Reading Astrology Charts",15,40,"Your complete guide to reading astrology charts yourself from scratch, in a simple and detailed style that gathers the most important astrological knowledge in one 145-page book, available in Arabic and English",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Book':(i===2||i===3)?(entry[0]==='Astrology and intuition combined'?'Astrology and intuition':'Intuition'):'Astrology'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
