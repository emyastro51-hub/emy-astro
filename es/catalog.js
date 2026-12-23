// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Paquetes de astrología","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Paquete Comienzo de 2027",21,29,"Revolución solar, lectura de la Parte de la Fortuna y activación de Júpiter"],
    ["Paquete Amor y Relaciones",40,50,"Sinastría, lectura de matrimonio y relaciones, y Lilith y Juno",75000],
    ["Descubre tu futuro profesional",30,38,"Revolución solar, lectura de trabajo y riqueza, activación de Júpiter y lectura de Saturno"],
    ["Paquete Dorado 2027",70,0,"Carta natal y revolución solar",120000],
    ["Descubre la relación",35,55,"Sinastría y carta compuesta",100000],
    ["Lectura de tres meses",35,0,"Lecturas de revolución lunar de enero, febrero y marzo. Puedes añadir más meses con un gran descuento",50000],
    ["Tu propia selección",15,0,"Elige tres lecturas de la categoría de $5",15000],
    ["Viajes y vida en el extranjero",15,0,"Una lectura de las casas de los viajes y la emigración, los viajes y la vida en el extranjero"],
    ["Oferta de carta natal para amigos",75,0,"Dos lecturas de carta natal para dos personas, precio total"]
  ]],
  ["Lecturas individuales","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Lectura de matrimonio y relaciones",15,0,""],
    ["Lectura de trabajo y riqueza",15,0,""],
    ["Lectura de Lilith y Juno",5,0,""],
    ["Tres puntos de la carta a tu elección",10,0,""],
    ["Lecturas de matrimonio y trabajo juntas",19,0,""]
  ]],
  ["Intuición y clarividencia","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Paquete de lectura de amor",15,20,"Una lectura intuitiva de los sentimientos e intenciones de tu pareja, el lado íntimo, los retos y lecciones de la relación y su rumbo probable"],
    ["Lectura completa de clarividencia",15,25,"Amor, trabajo, asuntos emocionales y de salud, con una lectura de tu energía actual y orientación para el periodo que viene"],
    ["Mensaje intuitivo rápido",5,0,"Sobre cualquier cosa que tengas en mente"],
    ["Lectura de 3 preguntas",10,15,"",15000,20000],
    ["Cuatro preguntas detalladas",10,0,"Los temas que te importan, a tu elección"],
    ["Dos preguntas detalladas y una pregunta de sí o no",5,0,""],
    ["Descubrir un bloqueo energético",10,0,"Una lectura sobre obstáculos y retrasos"],
    ["Compatibilidad y energía entre dos personas",10,0,"Una lectura de la compatibilidad y del rumbo probable de la relación"],
    ["Una lectura profunda de un tema o una relación",10,15,"Una lectura detallada de un evento, una relación o un tema que tengas en mente"]
  ]],
  ["Paquetes de lecturas","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Paquete de amor con compatibilidad",15,30,"Lectura de los sentimientos de tu pareja y de la compatibilidad entre dos personas",25000],
    ["Paquete Nuevos Comienzos",15,40,"Clarividencia completa, cuatro preguntas a tu elección y un mensaje intuitivo",25000],
    ["Paquete de lecturas para amigos",15,20,"Cuatro preguntas para cada persona",25000],
    ["Cerrar el capítulo de 2026",10,0,"Las lecciones del año pasado, los patrones que se repiten en tu vida y en tus relaciones, lo que necesitas dejar atrás y tus prioridades para el nuevo año"],
    ["En una encrucijada",5,0,"Comparar dos opciones de trabajo, estudios o relaciones: pros, contras, oportunidades y retos",10000],
    ["Autoconocimiento",10,0,"Fortalezas, necesidades emocionales, miedos internos, patrones en las relaciones y orientación para el crecimiento personal"],
    ["Suscripción mensual de lecturas",15,0,"Cuatro lecturas en un mes, una cada semana, sobre un tema a tu elección"],
    ["Astrología e intuición juntas",20,0,"Una lectura de un área de tu carta con una lectura intuitiva sobre el mismo tema, como las relaciones, el trabajo o el crecimiento personal"]
  ]],
  ["Regalos","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Tarjeta regalo de Año Nuevo",0,0,"Regala una lectura con una tarjeta electrónica con el nombre y el mensaje que elijas. Pregunta el precio por Telegram"],
    ["El regalo sorpresa",-10,0,"Una pregunta extra gratis a tu elección al reservar lecturas intuitivas de $10 o más"],
    ["Regalos por reserva",-15,0,"Desde <bdi dir=\"ltr\">$15</bdi>: una pregunta gratis<br>Desde <bdi dir=\"ltr\">$30</bdi>: una lectura gratis de dos puntos de la carta<br>Desde <bdi dir=\"ltr\">$50</bdi>: una lectura individual gratis por valor de $10<br>Un regalo por reserva, según su importe"]
  ]]
]
const regularGroups=[
  ["Lecturas de cartas","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Carta natal",50,0,"",80000],
    ["Sinastría",50,0,"",80000],
    ["Revolución solar",25,0,""],
    ["Astrocartografía",25,0,""],
    ["Revolución lunar",15,0,""],
    ["Lectura de la carta de un evento",15,0,""],
    ["Carta compuesta",20,0,""]
  ]],
  ["Paquetes especiales","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Paquete de autoconocimiento astrológico",15,0,"Lectura de la Parte de la Fortuna, activación de Venus y los Nodos Norte y Sur"],
    ["Paquete Ambición y Carrera",15,0,"Lectura de trabajo y riqueza, activación de Júpiter y alivio de las dificultades de Saturno"],
    ["Paquete de estudios y carrera",15,0,"Indicadores de éxito académico y la carrera adecuada + una pregunta",25000],
    ["Paquete Amor y Atracción",15,0,"Lectura de matrimonio y relaciones, y Lilith y Juno"],
    ["El paquete completo",15,0,"Una lectura de Júpiter, Saturno, Venus, la Parte de la Fortuna, Quirón y los Nodos Norte y Sur"]
  ]],
  ["Activación y lectura de puntos clave","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Lectura de la Parte de la Fortuna",5,0,"Caminos hacia la felicidad real"],
    ["Activación de Júpiter",5,0,"Señales de suerte y oportunidades"],
    ["Activación de Venus",5,0,"Señales de atracción"],
    ["Aliviar las dificultades de Saturno",5,0,"Lecciones y retos de Saturno"],
    ["Lectura de los Nodos Norte y Sur",5,0,"Obstáculos y paz interior"]
  ]],
  ["Preguntas y llamadas","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Una pregunta",5,0,""],
    ["Llamada de preguntas de una hora",25,0,"Solo mujeres · cualquier pregunta que quieras"],
    ["Llamada de preguntas de dos horas",40,0,"Solo mujeres · cualquier pregunta que quieras"]
  ]]
]
const bookGroup=["Libros de astrología","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["Tu guía para leer cartas astrales",15,40,"Tu guía completa para leer cartas astrales por tu cuenta desde cero, con un estilo sencillo y detallado que reúne los conocimientos astrológicos más importantes en un solo libro de 145 páginas, disponible en árabe y en inglés",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Libro':(i===2||i===3)?(entry[0]==='Astrología e intuición juntas'?'Astrología e intuición':'Intuición'):'Astrología'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
