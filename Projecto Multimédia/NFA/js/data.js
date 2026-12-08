/* ==========================================================================
   NFA — Dados do Website (js/data.js)
   Edite este ficheiro para atualizar áreas, curiosidades, galeria ou perguntas do quiz.
   ========================================================================== */

window.NFA_DATA = {
  /* ---------- Áreas de Aplicação (5 áreas) ---------- */
  areas: [
    {
      id: "area-1",
      title: "Medicina",
      tag: "SAÚDE E BEM-ESTAR",
      image: "images/medicina.webp",
      summary: "Pequenas partículas. Novas possibilidades para cuidar da vida.",
      detail:
        "A nanomedicina explora materiais à escala nanométrica para melhorar o diagnóstico, transportar medicamentos de forma direcionada e desenvolver novas soluções de saúde. São possibilidades em investigação e aplicação que podem contribuir para cuidados mais precisos e acessíveis em África.",
      benefits: [
        "Transporte direcionado de medicamentos",
        "Diagnósticos mais rápidos e sensíveis",
        "Materiais para regeneração de tecidos"
      ]
    },
    {
      id: "area-2",
      title: "Agricultura",
      tag: "CULTIVAR O AMANHÃ",
      image: "images/agricultura.webp",
      summary: "Mais eficiência no campo. Mais futuro para quem cultiva.",
      detail:
        "Nanossensores, revestimentos e sistemas de libertação controlada de nutrientes abrem caminhos para uma agricultura mais inteligente e sustentável, ajudando a aumentar a produtividade e a preservar a segurança alimentar nas comunidades africanas.",
      benefits: [
        "Monitorização do solo com nanossensores",
        "Libertação controlada de nutrientes",
        "Uso mais eficiente de água e recursos"
      ]
    },
    {
      id: "area-3",
      title: "Água e Energia",
      tag: "UM FUTURO SUSTENTÁVEL",
      image: "images/agua-energia.webp",
      summary: "Água mais limpa e energia mais eficiente para as comunidades.",
      detail:
        "Nanomateriais podem filtrar bactérias e contaminantes da água potável e melhorar a captação e o armazenamento de energia solar. O objetivo é aproximar a inovação científica de desafios essenciais do continente africano.",
      benefits: [
        "Membranas para filtração de água potável",
        "Células solares mais eficientes",
        "Novos materiais para baterias e armazenamento"
      ]
    },
    {
      id: "area-4",
      title: "Indústria e Construção",
      tag: "MATERIAIS DO FUTURO",
      image: "images/industria-construcao.webp",
      summary: "Materiais mais resistentes, leves e preparados para durar.",
      detail:
        "À escala nano, é possível alterar propriedades estruturais dos materiais, reforçar a resistência ao desgaste e criar superfícies autolimpantes ou anticorrosivas, tornando edifícios e processos industriais mais duráveis e eficientes.",
      benefits: [
        "Revestimentos resistentes à corrosão",
        "Materiais leves e de alto desempenho",
        "Superfícies autolimpantes inspiradas na natureza"
      ]
    },
    {
      id: "area-5",
      title: "Tecnologia da Informação",
      tag: "CONECTAR POSSIBILIDADES",
      image: "images/tecnologia.webp",
      summary: "Uma nova escala de inovação para um mundo mais conectado.",
      detail:
        "Componentes eletrónicos cada vez menores tornam possível processar e armazenar mais informação com menor consumo energético. A nanoeletrónica explora novos materiais e arquiteturas para dispositivos mais rápidos e acessíveis.",
      benefits: [
        "Componentes eletrónicos miniaturizados",
        "Sensores de elevada precisão",
        "Menor consumo energético em dispositivos"
      ]
    }
  ],

  /* ---------- Perguntas do Quiz ---------- */
  questions: [
    {
      question: "Qual é a escala em que a nanotecnologia geralmente trabalha?",
      options: [
        "Entre 1 e 100 nanómetros",
        "Entre 1 e 100 metros",
        "Entre 1 e 100 quilómetros"
      ],
      answer: 0,
      info: "Um nanómetro equivale a 10⁻⁹ m (um bilionésimo de metro). É uma escala invisível a olho nu!"
    },
    {
      question: "Como pode a nanotecnologia contribuir para a agricultura?",
      options: [
        "Eliminando totalmente a necessidade de água",
        "Ajudando a libertar nutrientes de forma controlada",
        "Substituindo toda a luz solar"
      ],
      answer: 1,
      info: "Sistemas de libertação controlada melhoram o aproveitamento de nutrientes pelas plantas e reduzem desperdícios."
    },
    {
      question: "Qual destas é uma possível aplicação da nanomedicina?",
      options: [
        "Aumentar o tamanho de todos os medicamentos",
        "Dispensar a investigação clínica",
        "Transportar medicamentos de forma direcionada"
      ],
      answer: 2,
      info: "Nanopartículas podem transportar fármacos diretamente para células-alvo, aumentando a eficácia após rigorosa avaliação clínica."
    },
    {
      question: "Como podem os nanomateriais ajudar no acesso à água potável?",
      options: [
        "Com membranas que filtram contaminantes",
        "Aumentando a quantidade de chuva",
        "Tornando a água doce em água salgada"
      ],
      answer: 0,
      info: "Membranas e filtros com nanomateriais conseguem reter bactérias, metais pesados e outros contaminantes da água."
    },
    {
      question: "Que exemplo da natureza inspira superfícies autolimpantes?",
      options: [
        "A pedra do rio",
        "A folha de lótus",
        "A areia do deserto"
      ],
      answer: 1,
      info: "As micro e nanoestruturas da folha de lótus repelem a água e a sujidade, inspirando revestimentos científicos."
    }
  ],

  /* ---------- Curiosidades (Galeria) ---------- */
  facts: [
    {
      number: "01",
      title: "Um milésimo de milionésimo.",
      text: "Um nanómetro corresponde a 0,000 000 001 metros. Um fio de cabelo humano tem cerca de 80 000 nanómetros de espessura."
    },
    {
      number: "02",
      title: "A natureza já o faz.",
      text: "As folhas de lótus possuem estruturas nanométricas que repelem a água e a sujidade. A ciência inspira-se nesse efeito para criar superfícies autolimpantes."
    },
    {
      number: "03",
      title: "O mesmo material. Novas propriedades.",
      text: "À escala nano, propriedades como a cor, a condutividade elétrica e a resistência mecânica de um material mudam face à sua forma macroscópica."
    },
    {
      number: "04",
      title: "Inovação com responsabilidade.",
      text: "Avaliar o impacto dos nanomateriais na saúde e no ambiente é tão importante quanto desenvolver novas aplicações para as comunidades."
    }
  ],

  /* ---------- Cenas da Apresentação Visual Interativa ---------- */
  scenes: [
    {
      label: "01 / APRESENTAÇÃO DA NFA",
      title: "Aproximar a ciência de todos os africanos.",
      text: "A NFA — Nanotecnologia para o Futuro de África nasce na UCAN para traduzir a ciência emergente de forma clara, educativa e acessível."
    },
    {
      label: "02 / O QUE É A NANOTECNOLOGIA?",
      title: "Tudo começa numa escala invisível.",
      text: "Um nanómetro equivale a 10⁻⁹ metros. Exploramos estruturas geralmente entre 1 e 100 nanómetros, onde a matéria ganha novas propriedades."
    },
    {
      label: "03 / ÁREAS DE APLICAÇÃO",
      title: "Soluções reais para desafios reais.",
      text: "Já ajuda a cuidar da saúde, a produzir mais alimentos no campo, a purificar água e a gerar energia solar mais eficiente."
    },
    {
      label: "04 / FUTURO EXTRAORDINÁRIO",
      title: "O amanhã começa no que criamos hoje.",
      text: "Porque o futuro de África não deve ser definido pelos problemas do passado, mas pelas soluções científicas que somos capazes de construir."
    }
  ],

  /* ---------- Imagens da Galeria ---------- */
  galleryImages: [
    {
      src: "images/nano-hero.webp",
      tag: "CIÊNCIA E INOVAÇÃO",
      title: "O universo à escala nano"
    },
    {
      src: "images/medicina.webp",
      tag: "SAÚDE E DIAGNÓSTICO",
      title: "Precisão nanométrica na medicina"
    },
    {
      src: "images/agricultura.webp",
      tag: "NANOTECNOLOGIA NA AGRICULTURA",
      title: "O futuro também se cultiva"
    },
    {
      src: "images/agua-energia.webp",
      tag: "ENERGIA E SUSTENTABILIDADE",
      title: "Energia solar e água limpa para África"
    },
    {
      src: "images/industria-construcao.webp",
      tag: "MATERIAIS AVANÇADOS",
      title: "Superfícies inteligentes na construção"
    },
    {
      src: "images/nanotecnologia.webp",
      tag: "NOVAS POSSIBILIDADES",
      title: "A ligação entre o humano e a tecnologia"
    },
    {
      src: "images/agricultura-campo.webp",
      tag: "SEGURANÇA ALIMENTAR",
      title: "Inovação ao serviço do campo"
    },
    {
      src: "images/ressonancia.webp",
      tag: "IMAGIOLOGIA MÉDICA",
      title: "Equipamentos de diagnóstico de alta precisão"
    },
    {
      src: "images/dados-nano.webp",
      tag: "ANÁLISE E DADOS",
      title: "Monitorização inteligente em tempo real"
    }
  ]
};
