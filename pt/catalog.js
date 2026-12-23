// Each entry: name, USD, previous USD, description, optional IQD, optional previous IQD.
const seasonalGroups=[
  ["Pacotes de astrologia","M12 1L15 9L23 12L15 15L12 23L9 15L1 12L9 9Z",[
    ["Pacote Início de 2027",21,29,"Revolução solar, leitura da Parte da Fortuna e ativação de Júpiter"],
    ["Pacote Amor e Relacionamentos",40,50,"Sinastria, leitura de casamento e relacionamentos, e Lilith e Juno",75000],
    ["Descubra o seu futuro profissional",30,38,"Revolução solar, leitura de trabalho e riqueza, ativação de Júpiter e leitura de Saturno"],
    ["Pacote Dourado 2027",70,0,"Mapa natal e revolução solar",120000],
    ["Descubra o relacionamento",35,55,"Sinastria e mapa composto",100000],
    ["Leitura de três meses",35,0,"Leituras de revolução lunar de janeiro, fevereiro e março. É possível acrescentar mais meses com um grande desconto",50000],
    ["Suas próprias escolhas",15,0,"Escolha três leituras de mapa da faixa de $5",15000],
    ["Viagens e vida no exterior",15,0,"Uma leitura das casas de viagem e emigração, viagens e vida no exterior"],
    ["Oferta de mapa natal para amigos",75,0,"Leituras de mapa natal para duas pessoas, preço total"]
  ]],
  ["Leituras individuais","M20 16A10 10 0 0 1 8 3A10 10 0 1 0 20 16ZM17 2V10M13 6H21",[
    ["Leitura de casamento e relacionamentos",15,0,""],
    ["Leitura de trabalho e riqueza",15,0,""],
    ["Leitura de Lilith e Juno",5,0,""],
    ["Três pontos do mapa à sua escolha",10,0,""],
    ["Leituras de casamento e trabalho juntas",19,0,""]
  ]],
  ["Intuição e clarividência","M1 12Q12 -4 23 12Q12 28 1 12ZM16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12",[
    ["Pacote de leitura amorosa",15,20,"Uma leitura intuitiva dos sentimentos e intenções do seu parceiro, do lado íntimo, dos desafios e lições do relacionamento e do seu rumo provável"],
    ["Leitura de clarividência completa",15,25,"Amor, trabalho, questões emocionais e de saúde, com uma leitura da sua energia atual e orientação para o período que vem"],
    ["Mensagem intuitiva rápida",5,0,"Sobre qualquer coisa que esteja na sua mente"],
    ["Leitura de 3 perguntas",10,15,"",15000,20000],
    ["Quatro perguntas detalhadas",10,0,"Os temas que importam para você, à sua escolha"],
    ["Duas perguntas detalhadas e uma pergunta de sim ou não",5,0,""],
    ["Descobrindo um bloqueio de energia",10,0,"Uma leitura sobre obstáculos e atrasos"],
    ["Compatibilidade e energia entre duas pessoas",10,0,"Uma leitura da compatibilidade e do rumo provável do relacionamento"],
    ["Uma leitura profunda de um tema ou relacionamento",10,15,"Uma leitura detalhada de um acontecimento, um relacionamento ou um tema que esteja na sua mente"]
  ]],
  ["Pacotes de leituras","M12 21C-10 8 6 -4 12 6C18 -4 34 8 12 21Z",[
    ["Pacote amor com compatibilidade",15,30,"Leitura dos sentimentos do seu parceiro e da compatibilidade entre duas pessoas",25000],
    ["Pacote Começos de Ano Novo",15,40,"Clarividência completa, quatro perguntas à sua escolha e uma mensagem intuitiva",25000],
    ["Pacote de leituras para amigos",15,20,"Quatro perguntas para cada pessoa",25000],
    ["Fechando o capítulo de 2026",10,0,"As lições do último ano, os padrões que se repetem na sua vida e nos seus relacionamentos, o que você precisa superar e as suas prioridades para o novo ano"],
    ["Numa encruzilhada",5,0,"Comparação entre duas escolhas no trabalho, nos estudos ou nos relacionamentos: prós, contras, oportunidades e desafios",10000],
    ["Autoconhecimento",10,0,"Pontos fortes, necessidades emocionais, medos interiores, padrões nos relacionamentos e orientação para o crescimento pessoal"],
    ["Assinatura mensal de leituras",15,0,"Quatro leituras em um mês, uma por semana, sobre um tema à sua escolha"],
    ["Astrologia e intuição juntas",20,0,"Uma leitura de uma área do seu mapa com uma leitura intuitiva sobre o mesmo tema, como relacionamentos, trabalho ou crescimento pessoal"]
  ]],
  ["Presentes","M3 10V22H21V10M2 6H22V11H2ZM12 6V22M12 6C1 6 6 -4 12 6C23 6 18 -4 12 6",[
    ["Cartão-presente de Ano Novo",0,0,"Dê uma leitura de presente com um cartão digital com o nome e uma mensagem à sua escolha. Pergunte o preço no Telegram"],
    ["O presente surpresa",-10,0,"Uma pergunta extra grátis à sua escolha ao reservar leituras intuitivas a partir de $10"],
    ["Presentes da reserva",-15,0,"A partir de <bdi dir=\"ltr\">$15</bdi>: uma pergunta grátis<br>A partir de <bdi dir=\"ltr\">$30</bdi>: uma leitura grátis de dois pontos do mapa<br>A partir de <bdi dir=\"ltr\">$50</bdi>: uma leitura individual grátis no valor de $10<br>Um presente por reserva, conforme o valor"]
  ]]
]
const regularGroups=[
  ["Leituras de mapas","M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 2v5m0 10v5M2 12h5m10 0h5",[
    ["Mapa natal",50,0,"",80000],
    ["Mapa de sinastria",50,0,"",80000],
    ["Mapa de revolução solar",25,0,""],
    ["Mapa de astrocartografia",25,0,""],
    ["Mapa de revolução lunar",15,0,""],
    ["Leitura de mapa de evento",15,0,""],
    ["Mapa composto",20,0,""]
  ]],
  ["Pacotes especiais","M12 2 2 7l10 5 10-5-10-5ZM2 12l10 5 10-5M2 17l10 5 10-5",[
    ["Pacote Autoconhecimento Astrológico",15,0,"Leitura da Parte da Fortuna, ativação de Vênus e os Nodos Norte e Sul"],
    ["Pacote Ambição e Carreira",15,0,"Leitura de trabalho e riqueza, ativação de Júpiter e alívio das dificuldades de Saturno"],
    ["Pacote estudos e curso",15,0,"Indicações de destaque nos estudos e o curso ideal + uma pergunta",25000],
    ["Pacote Amor e Atração",15,0,"Leitura de casamento e relacionamentos, e Lilith e Juno"],
    ["O pacote completo",15,0,"Uma leitura de Júpiter, Saturno, Vênus, da Parte da Fortuna, de Quíron e dos Nodos Norte e Sul"]
  ]],
  ["Ativação e leitura de pontos-chave","M10 3q1 8 8 9-7 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6M16 5h6",[
    ["Leitura da Parte da Fortuna",5,0,"Caminhos para a felicidade verdadeira"],
    ["Ativação de Júpiter",5,0,"Sinais de sorte e oportunidade"],
    ["Ativação de Vênus",5,0,"Sinais de atração"],
    ["Aliviando as dificuldades de Saturno",5,0,"As lições e desafios de Saturno"],
    ["Leitura dos Nodos Norte e Sul",5,0,"Obstáculos e paz interior"]
  ]],
  ["Perguntas e chamadas","M21 16v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2h3l2 5-2 2q2 4 6 6l2-2 5 2Z",[
    ["Uma pergunta",5,0,""],
    ["Chamada de perguntas de uma hora",25,0,"Só para mulheres · qualquer pergunta que quiser"],
    ["Chamada de perguntas de duas horas",40,0,"Só para mulheres · qualquer pergunta que quiser"]
  ]]
]
const bookGroup=["Livros de astrologia","M12 5C8 2 4 3 2 4V20C6 19 9 19 12 22C15 19 18 19 22 20V4C20 3 16 2 12 5ZM12 5V22",[
  ["O seu guia para ler mapas astrais",15,40,"O seu guia completo para ler mapas astrais sozinho do zero, num estilo simples e detalhado que reúne os conhecimentos astrológicos mais importantes num único livro de 145 páginas, disponível em árabe e inglês",25000,60000]
]]
const groups=[...seasonalGroups,...regularGroups,bookGroup]
const menu = new Map(groups.flatMap(([group, , entries], i) => entries.map(entry =>
  [entry[0], {entry, seasonal:i<seasonalGroups.length, reading:i===2||i===3, kind:group===bookGroup[0]?'Livro':(i===2||i===3)?(entry[0]==='Astrologia e intuição juntas'?'Astrologia e intuição':'Intuição'):'Astrologia'}])))
function canOrder(item){return !!item && item.entry[1]>0 && (!item.seasonal || !offersEnded())}
