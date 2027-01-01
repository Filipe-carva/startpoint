// Dados oficiais e curados: START POINT 2.0 (AAUMinho)
// Linguagem institucional em PT-PT, fotografia editorial, sem emojis e sem metricas inventadas
window.STARTPOINT_DATA = {
  socialLinks: {
    instagram: 'https://www.instagram.com/startpoint.pt/',
    facebook: 'https://www.facebook.com/startpoint.pt/'
  },

  adminAllowlist: [
    'admin@aaum.pt',
    'startpoint@aaum.pt',
    'liftoff@aaum.pt',
    'gip@aaum.pt'
  ],

  editionFacts: {
    edition: '18.ª edição',
    year: 2026,
    stats: [
      { value: '+10', label: 'Oradores' },
      { value: '+2.000', label: 'Participantes' },
      { value: '+80', label: 'Entidades' },
      { value: '+1.000€', label: 'em Prémios' }
    ],
    datesSummary: 'Edição de 2026: Braga, 20 e 21 de outubro | Guimarães, 18 de novembro',
    venues: [
      {
        city: 'Braga',
        dates: '20 e 21 de outubro de 2026',
        venue: 'Pavilhão Desportivo de Gualtar',
        scope: 'Mostra Empresarial, Conferências, Demo Day START POINT e Speed Interviews'
      },
      {
        city: 'Guimarães',
        dates: '18 de novembro de 2026',
        venue: 'Multiusos de Guimarães',
        scope: 'Mostra Empresarial, Engenharia, Indústria, Mobilidade e Speed Interviews'
      }
    ]
  },

  interestAreas: [
    { id: 'software-ai', label: 'Software, Dados e IA' },
    { id: 'empreendedorismo', label: 'Empreendedorismo e Startups' },
    { id: 'engenharia-ind', label: 'Engenharia e Indústria 4.0' },
    { id: 'gestao-estrategia', label: 'Gestão, Negócios e Estratégia' },
    { id: 'financas-consultoria', label: 'Finanças, Auditoria e Consultoria' },
    { id: 'marketing-growth', label: 'Marketing Digital e Comunicação' },
    { id: 'ux-produto', label: 'Design de Produto, UX/UI e Moda' },
    { id: 'biotech-saude', label: 'Biotecnologia, Saúde e Ciências' },
    { id: 'sustentabilidade', label: 'Sustentabilidade, Energia e Construção' },
    { id: 'direito-rh', label: 'Direito, Pessoas e Talento' }
  ],

  courses: [
    {
      group: 'Escola de Engenharia (Gualtar e Azurém)',
      items: [
        'Engenharia Informática',
        'Engenharia e Gestão Industrial',
        'Engenharia Eletrónica Industrial e Computadores',
        'Engenharia Mecânica',
        'Engenharia Biomédica',
        'Engenharia Aeroespacial',
        'Engenharia Civil',
        'Engenharia Biológica',
        'Engenharia de Telecomunicações e Informática',
        'Engenharia e Gestão de Sistemas de Informação',
        'Design e Marketing de Moda'
      ]
    },
    {
      group: 'Escola de Economia e Gestão (EEG)',
      items: [
        'Gestão',
        'Economia',
        'Marketing',
        'Negócios Internacionais',
        'Contabilidade',
        'Ciência Política',
        'Relações Internacionais'
      ]
    },
    {
      group: 'Escola de Ciências, Direito, Letras e Psicologia',
      items: [
        'Direito',
        'Ciências da Comunicação',
        'Psicologia',
        'Arquitetura',
        'Bioquímica',
        'Biologia Aplicada',
        'Matemática e Ciências da Computação',
        'Educação'
      ]
    }
  ],

  // Programa, formacoes, estagios e media sao publicados no Estudio Admin (sem exemplos no codigo)
  activities: [],

  trainings: [],

  gip: {
    name: 'GIP: Gabinete de Inserção Profissional',
    shortName: 'GIP',
    entity: 'AAUMinho',
    email: 'aaum@aaum.pt',
    phone: '+351 253 273 359',
    locations: 'Campus de Gualtar (Braga) e Campus de Azurém (Guimarães)',
    mission: 'O Gabinete de Inserção Profissional da AAUMinho aproxima os estudantes e recém-diplomados da Universidade do Minho do mercado de trabalho, oferecendo acompanhamento prático de carreira, ferramentas de recrutamento e ligação direta a entidades empregadoras.',
    services: [
      {
        id: 'srv-empregabilidade', activityId: 'gip-sisgip',
        title: 'Apoio à empregabilidade',
        description: 'Orientação individual para definição de objetivos profissionais, transição para o mercado de trabalho e procura ativa de oportunidades.'
      },
      {
        id: 'srv-cv-linkedin', activityId: 'gip-cv-clinic',
        title: 'Otimização de currículo e LinkedIn',
        description: 'Revisão prática de currículo e perfil LinkedIn com foco em clareza, estrutura e adequação a processos de seleção.'
      },
      {
        id: 'srv-entrevistas', activityId: 'gip-entrevistas',
        title: 'Preparação para entrevistas',
        description: 'Simulações de entrevista e treino de comunicação para entrevistas presenciais, online e sessões de Speed Interviews.'
      },
      {
        id: 'srv-ofertas', activityId: 'gip-sisgip',
        title: 'Divulgação de ofertas de emprego e estágios',
        description: 'Partilha regular de estágios curriculares, profissionais, dissertações em empresa e oportunidades júnior junto da comunidade UMinho.'
      },
      {
        id: 'srv-legislacao', activityId: 'gip-direitos-laborais',
        title: 'Esclarecimentos sobre legislação laboral',
        description: 'Informação de apoio sobre tipos de contrato, direitos e deveres do trabalhador, estágios profissionais e primeiro emprego.'
      }
    ],
    team: [
      {
        name: 'Flávia Faria',
        role: 'Responsável pelo Gabinete de Inserção Profissional',
        note: 'No gabinete desde 2017',
        area: 'Acompanhamento de carreira e empregabilidade',
        photo: 'assets/images/team/flavia-faria.jpg'
      },
      {
        name: 'Lara Pereira',
        role: 'Vice-presidente AAUMinho',
        note: 'Carreiras: Emprego, Empreendedorismo e Formação',
        area: 'Coordenação estratégica',
        photo: 'assets/images/team/lara-pereira.jpg'
      },
      {
        name: 'Francisco Coelho',
        role: 'Direção AAUMinho',
        note: 'Emprego e Empreendedorismo',
        area: 'Relação com entidades e iniciativas de carreira',
        photo: 'assets/images/team/francisco-coelho.jpg'
      },
      {
        name: 'Daniela Rodrigues',
        role: 'Direção AAUMinho',
        note: 'Formação',
        area: 'Capacitação e workshops',
        photo: 'assets/images/team/daniela-rodrigues.jpg'
      }
    ],
    activities: [
      {
        id: 'gip-cv-clinic',
        title: 'Clínica de CV e LinkedIn',
        category: 'GIP',
        city: 'Braga e Guimarães',
        date: 'Sessões contínuas mediante marcação',
        time: 'Horário laboral',
        location: 'Campus de Gualtar e Campus de Azurém',
        image: 'assets/images/act-speed-interviews.jpg',
        description: 'Revisão individual do currículo e do perfil de LinkedIn com feedback direto para melhorar a candidatura a estágios e primeiro emprego.'
      },
      {
        id: 'gip-entrevistas',
        title: 'Preparação para Entrevistas de Recrutamento',
        category: 'GIP',
        city: 'Braga e Online',
        date: 'Ciclo semestral e pré-Summit',
        time: 'A confirmar por sessão',
        location: 'AAUMinho e transmissão online',
        image: 'assets/images/act-workshop-masterclass.jpg',
        description: 'Sessões práticas de simulação de entrevistas individuais e de grupo para reforçar a segurança e objetividade perante recrutadores.'
      },
      {
        id: 'gip-sisgip',
        title: 'Atendimento e Divulgação de Oportunidades',
        category: 'GIP',
        city: 'Braga e Guimarães',
        date: 'Ano letivo completo',
        time: 'Sob agendamento',
        location: 'GIP AAUMinho',
        image: 'assets/images/hero-summit.jpg',
        description: 'Acesso a orientação de empregabilidade, acompanhamento em candidaturas e divulgação segmentada de vagas de emprego e estágio.'
      },
      {
        id: 'gip-direitos-laborais',
        title: 'Sessão de Direitos e Legislação Laboral',
        category: 'GIP',
        city: 'Online',
        date: 'Edições regulares',
        time: '18h30',
        location: 'Transmissão online AAUMinho',
        image: 'assets/images/act-guimaraes-arena.jpg',
        description: 'Esclarecimento prático sobre contratos de trabalho, estágios profissionais, recibos verdes e enquadramento fiscal no início de carreira.'
      }
    ]
  },

  liftoff: {
    name: 'Liftoff: Gabinete de Empreendedorismo',
    shortName: 'Liftoff',
    entity: 'AAUMinho',
    email: 'liftoff@aaum.pt',
    phone: '+351 253 273 359',
    locations: 'Sede da AAUMinho (Braga) e Campus de Azurém (Guimarães)',
    mission: 'O Liftoff promove a cultura empreendedora e a inovação no seio da Universidade do Minho, apoiando estudantes na validação de ideias, desenvolvimento de projetos e ligação a incubadoras, mentores e investidores do ecossistema regional e nacional.',
    programs: [
      {
        id: 'prog-working-ideas', activityId: 'lo-working-ideas',
        name: 'Liftoff Working Ideas',
        stage: 'Ideação',
        description: 'Programa orientado para ajudar equipas estudantis a transformar ideias iniciais em propostas de valor claras e testadas junto de utilizadores.'
      },
      {
        id: 'prog-to-market', activityId: 'lo-to-market',
        name: 'Liftoff To Market',
        stage: 'Go-to-market',
        description: 'Acompanhamento focado na estruturação comercial, validação de modelo de receita e preparação para entrada no mercado.'
      },
      {
        id: 'prog-take-share', activityId: 'lo-take-share',
        name: 'Take and Share',
        stage: 'Comunidade',
        description: 'Sessões informais de partilha de experiências com fundadores, alumni e especialistas sobre desafios reais de criação de projetos.'
      },
      {
        id: 'prog-startup-point',
        name: 'START POINT x Startup Braga',
        stage: 'Pré-aceleração',
        description: 'Programa conjunto com a Startup Braga que apoia equipas académicas até ao Demo Day na START POINT Summit.'
      },
      {
        id: 'prog-innovation-day', activityId: 'lo-innovation-day',
        name: 'Innovation Day',
        stage: 'Inovação aberta',
        description: 'Iniciativa dedicada à ligação entre talento universitário, empresas e desafios tecnológicos reais.'
      }
    ],
    team: [
      {
        name: 'Sofia Pereira',
        role: 'Responsável pelo Gabinete de Empreendedorismo Liftoff',
        note: 'No gabinete desde 2010',
        area: 'Acompanhamento de projetos e ecossistema empreendedor',
        photo: 'assets/images/team/sofia-pereira.jpg'
      },
      {
        name: 'Lara Pereira',
        role: 'Vice-presidente AAUMinho',
        note: 'Carreiras: Emprego, Empreendedorismo e Formação',
        area: 'Coordenação estratégica',
        photo: 'assets/images/team/lara-pereira.jpg'
      },
      {
        name: 'Francisco Coelho',
        role: 'Direção AAUMinho',
        note: 'Emprego e Empreendedorismo',
        area: 'Apoio operacional e parcerias',
        photo: 'assets/images/team/francisco-coelho.jpg'
      }
    ],
    activities: [
      {
        id: 'lo-working-ideas',
        title: 'Liftoff Working Ideas',
        category: 'Liftoff',
        city: 'Braga e Guimarães',
        date: 'Edições anuais',
        time: 'Pós-laboral',
        location: 'Sede da AAUMinho e Campus de Azurém',
        image: 'assets/images/act-workshop-masterclass.jpg',
        description: 'Oficinas práticas de ideação, desenho de proposta de valor e validação rápida de problema com mentoria próxima.'
      },
      {
        id: 'lo-take-share',
        title: 'Take and Share',
        category: 'Liftoff',
        city: 'Braga',
        date: 'Sessões mensais',
        time: '18h00',
        location: 'Sede da AAUMinho',
        image: 'assets/images/act-startup-incubator.jpg',
        description: 'Conversas abertas com empreendedores e alumni UMinho sobre produto, financiamento, equipa e lições aprendidas.'
      },
      {
        id: 'lo-innovation-day',
        title: 'Innovation Day',
        category: 'Liftoff',
        city: 'Braga e Guimarães',
        date: 'Edição anual',
        time: 'Dia completo',
        location: 'Campi da Universidade do Minho',
        image: 'assets/images/act-demo-day.jpg',
        description: 'Dia dedicado à resolução de desafios de inovação em equipa com acompanhamento de mentores e parceiros empresariais.'
      },
      {
        id: 'lo-to-market',
        title: 'Liftoff To Market',
        category: 'Liftoff',
        city: 'Braga e Online',
        date: 'Após validação inicial',
        time: 'Sessões de mentoria',
        location: 'Liftoff AAUMinho e rede de parceiros',
        image: 'assets/images/act-guimaraes-arena.jpg',
        description: 'Apoio estruturado à transição de protótipo para o mercado, incluindo pitch, modelo de negócio e preparação para incubação.'
      }
    ]
  },

  mediaItems: [],

  news: [
    {
      id: 'news-bragatv-mil',
      type: 'press',
      title: 'Feira de Emprego da UMinho com mais de mil oportunidades de recrutamento',
      url: 'https://bragatv.pt/feira-de-emprego-da-uminho-com-mais-de-mil-oportunidades-de-recrutamento/',
      image: 'https://bragatv.pt/wp-content/uploads/socialmark-images/1781892293175526.jpg',
      excerpt: 'O evento decorre nos dias 15 e 16 de outubro em Braga.',
      source: 'BragaTV',
      publishedAt: '2025-10-15',
      approved: true
    },
    {
      id: 'news-diario-2022',
      type: 'press',
      title: 'START POINT Summit 2022 impulsiona carreiras na UMinho',
      url: 'https://www.diariodominho.pt/noticias/braga/start-point-summit-2022-impulsiona-carreiras-na-uminho-249820',
      image: 'https://www.diariodominho.pt/storage/seo/share_image1679314123.jpg',
      excerpt: 'Feira de Emprego, Empreendedorismo e Formação prolonga-se até quarta-feira.',
      source: 'Diário do Minho',
      publishedAt: '2022-10-18',
      approved: true
    },
    {
      id: 'news-bragatv-800',
      type: 'press',
      title: 'START POINT Summit da UMinho com mais de 800 oportunidades de emprego',
      url: 'https://bragatv.pt/start-point-summit-da-uminho-com-mais-de-800-oportunidades-de-emprego/',
      image: 'https://bragatv.pt/wp-content/uploads/socialmark-images/1781816549140897.jpg',
      excerpt: '16 e 17 de outubro.',
      source: 'BragaTV',
      publishedAt: '2024-10-16',
      approved: true
    },
    {
      id: 'news-uminho-17',
      type: 'press',
      title: 'Terminou no campus de Gualtar a 17.ª edição da START POINT',
      url: 'https://www.facebook.com/uminhooficial/videos/start-point-voltou-a-ser-refer%C3%AAncia-na-uminho/802988026072613/',
      image: '',
      excerpt: 'Resumo oficial da 17.ª edição no campus de Gualtar, Universidade do Minho.',
      source: 'Universidade do Minho',
      publishedAt: '2025-10-17',
      approved: true
    },
    {
      id: 'news-maisguimaraes',
      type: 'press',
      title: 'Universidade do Minho promove maior feira de emprego e networking em Guimarães',
      url: 'https://maisguimaraes.pt/universidade-do-minho-promove-maior-feira-de-emprego-e-networking-em-guimaraes/',
      image: 'https://maisguimaraes.pt/wp-content/uploads/2025/02/multiusos.png',
      excerpt: 'O maior evento de emprego, empreendedorismo e formação da Universidade do Minho chega ao Multiusos de Guimarães no próximo dia 4 de novembro.',
      source: 'Mais Guimarães',
      publishedAt: '2025-11-04',
      approved: true
    }
  ],

  testimonials: [
    {
      id: 'test-luis-1',
      quote: 'Não queremos apenas mostrar-vos oportunidades que vocês já sabem que existem, queremos ajudar-vos a descobrir aquelas que ainda nem sabiam que procuravam.',
      author: 'Luís Guedes',
      role: 'Presidente da AAUMinho',
      source: 'Universidade do Minho',
      category: 'START POINT',
      avatar: 'assets/images/team/luis-guedes.jpg',
      avatarKind: 'person',
      approved: true,
      verified: true,
      year: '2026'
    },
    {
      id: 'test-luis-2',
      quote: 'A Summit tem vindo a crescer e a estabelecer-se como um evento de referência a nível regional e nacional. É uma prova do impacto que apenas algumas dezenas de jovens podem ter no seu meio.',
      author: 'Luís Guedes',
      role: 'Presidente da AAUMinho',
      source: 'Universidade do Minho',
      category: 'START POINT',
      avatar: 'assets/images/team/luis-guedes.jpg',
      avatarKind: 'person',
      approved: true,
      verified: true,
      year: '2026'
    },
    {
      id: 'test-luis-3',
      quote: 'É um ponto de partida que assumirá formas diferentes para cada estudante que cá entrar.',
      author: 'Luís Guedes',
      role: 'Presidente da AAUMinho',
      source: 'Universidade do Minho',
      category: 'START POINT',
      avatar: 'assets/images/team/luis-guedes.jpg',
      avatarKind: 'person',
      approved: true,
      verified: true,
      year: '2026'
    },
    {
      id: 'test-aaum-sofia',
      quote: 'A Sofia é a responsável pelo Gabinete de Empreendedorismo e a pessoa que transforma sonhos em projetos reais.',
      author: 'AAUMinho',
      role: 'Sobre Sofia Pereira e o Liftoff',
      source: 'aauminho.pt',
      category: 'Liftoff',
      avatar: 'assets/images/team/sofia-pereira.jpg',
      avatarKind: 'person',
      approved: true,
      verified: true,
      year: '2026'
    },
    {
      id: 'test-aaum-flavia',
      quote: 'A Flávia é a responsável pelo Gabinete de Inserção Profissional e a pessoa que vai fazer com que o teu currículo brilhe.',
      author: 'AAUMinho',
      role: 'Sobre Flávia Faria e o GIP',
      source: 'aauminho.pt',
      category: 'GIP',
      avatar: 'assets/images/team/flavia-faria.jpg',
      avatarKind: 'person',
      approved: true,
      verified: true,
      year: '2026'
    },
    {
      id: 'test-gip-revista',
      quote: 'O GIP – Gabinete de Inserção Profissional é um grande aliado nesta tarefa. Contactando com uma vasta rede de recrutadores, o gabinete tem acesso privilegiado a oportunidades de emprego, estágio e formação que depois divulga através do seu site e redes sociais ou direciona para os seus utentes.',
      author: 'AAUMinho · GIP',
      role: 'Declaração institucional',
      source: 'aaum.pt (Revista AAUM)',
      category: 'GIP',
      avatar: 'assets/images/logo-gip.png',
      avatarKind: 'institution',
      approved: true,
      verified: true,
      year: '2026'
    },
    {
      id: 'test-liftoff-aaum',
      quote: 'O Liftoff afirma-se como um grande motor de incentivo ao empreendedorismo e a primeira linha de apoio aos jovens empresários da Academia.',
      author: 'AAUMinho · Liftoff',
      role: 'Declaração institucional',
      source: 'aaum.pt',
      category: 'Liftoff',
      avatar: 'assets/images/logo-aauminho.png',
      avatarKind: 'institution',
      approved: true,
      verified: true,
      year: '2026'
    },
    {
      id: 'test-reitoria',
      quote: 'Na passagem crítica da formação para a vida ativa, a iniciativa reforça o papel da academia na criação de pontes diretas com o tecido empresarial.',
      author: 'Reitoria da Universidade do Minho',
      role: 'Institucional',
      source: 'uminho.pt',
      category: 'START POINT',
      avatar: 'assets/images/logo-aauminho.png',
      avatarKind: 'institution',
      approved: true,
      verified: true,
      year: '2026'
    }
  ],

  internships: [],

  companies: [
    { id: 'comp-base-bosch', name: 'Bosch', city: 'Guimarães e Braga', tier: 'Gold / Premium', sector: 'Mobilidade, IA e Eletrónica', badge: 'BO', logo: 'assets/images/companies/bosch.png' },
    { id: 'comp-base-dstgroup', name: 'dstgroup', city: 'Braga e Guimarães', tier: 'Gold', sector: 'Engenharia, Energia e Inovação', badge: 'DS', logo: 'assets/images/companies/dstgroup.png' },
    { id: 'comp-base-startup-braga', name: 'Startup Braga', city: 'Braga', tier: 'Ecosystem Partner', sector: 'Hub de Inovação e Pré-Aceleração', badge: 'SB', logo: 'assets/images/companies/startup-braga.png' },
    { id: 'comp-base-setup-guimaraes', name: 'Setup Guimarães', city: 'Guimarães', tier: 'Ecosystem Partner', sector: 'Incubação de Startups e Indústria', badge: 'SG', logo: 'assets/images/companies/setup-guimaraes.png' },
    { id: 'comp-base-accenture', name: 'Accenture', city: 'Braga', tier: 'Gold', sector: 'Tecnologia, Cloud e Estratégia Digital', badge: 'AC', logo: 'assets/images/companies/accenture.png' },
    { id: 'comp-base-continental', name: 'Continental', city: 'Braga e Guimarães', tier: 'Gold / Premium', sector: 'Engenharia Automóvel e Indústria 4.0', badge: 'CO', logo: 'assets/images/companies/continental.png' },
    { id: 'comp-base-ebankit', name: 'ebankIT', city: 'Braga', tier: 'Gold', sector: 'Fintech e Produto Digital', badge: 'EB', logo: 'assets/images/companies/ebankit.png' },
    { id: 'comp-base-infineon', name: 'Infineon', city: 'Braga', tier: 'Silver', sector: 'Semicondutores e Sistemas Embebidos', badge: 'IF', logo: 'assets/images/companies/infineon.png' },
    { id: 'comp-base-kpmg', name: 'KPMG', city: 'Braga', tier: 'Gold', sector: 'Consultoria, Corporate Finance e Auditoria', badge: 'KP', logo: 'assets/images/companies/kpmg.png' },
    { id: 'comp-base-grupo-casais', name: 'Grupo Casais', city: 'Guimarães', tier: 'Premium', sector: 'Construção Sustentável e Talento', badge: 'GC', logo: 'assets/images/companies/grupo-casais.png' },
    { id: 'comp-base-addvolt', name: 'Addvolt', city: 'Guimarães', tier: 'Premium', sector: 'Scaleup CleanTech e Energia', badge: 'AV', logo: 'assets/images/companies/addvolt.png' },
    { id: 'comp-base-aimen', name: 'AIMEN', city: 'Braga e Guimarães', tier: 'Silver', sector: 'Biotecnologia, Laser e Materiais I&D', badge: 'AI', logo: 'assets/images/companies/aimen.png' }
  ],

  partnerLogos: [
    { name: 'Bosch', logo: 'assets/images/companies/bosch.png', filterKey: 'Bosch' },
    { name: 'dstgroup', logo: 'assets/images/companies/dstgroup.png', filterKey: 'dstgroup' },
    { name: 'Continental', logo: 'assets/images/companies/continental.png', filterKey: 'Continental' },
    { name: 'Accenture', logo: 'assets/images/companies/accenture.png', filterKey: 'Accenture' },
    { name: 'ebankIT', logo: 'assets/images/companies/ebankit.png', filterKey: 'ebankIT' },
    { name: 'Infineon', logo: 'assets/images/companies/infineon.png', filterKey: 'Infineon' },
    { name: 'Grupo Casais', logo: 'assets/images/companies/grupo-casais.png', filterKey: 'Grupo Casais' },
    { name: 'KPMG', logo: 'assets/images/companies/kpmg.png', filterKey: 'KPMG' },
    { name: 'AIMEN', logo: 'assets/images/companies/aimen.png', filterKey: 'AIMEN' },
    { name: 'EY', logo: 'assets/images/companies/ey.png', filterKey: 'EY' },
    { name: 'Aptiv', logo: 'assets/images/companies/aptiv.png', filterKey: 'Aptiv' },
    { name: 'BDO', logo: 'assets/images/companies/bdo.png', filterKey: 'BDO' },
    { name: 'Solverde', logo: 'assets/images/companies/solverde.jpg', filterKey: 'Solverde' },
    { name: 'Crédito Agrícola', logo: 'assets/images/companies/credito-agricola.jpg', filterKey: 'Crédito Agrícola' },
    { name: 'BPI', logo: 'assets/images/companies/bpi.jpg', filterKey: 'BPI' },
    { name: 'Startup Braga', logo: 'assets/images/companies/startup-braga.png', filterKey: 'Startup Braga' },
    { name: 'Setup Guimarães', logo: 'assets/images/companies/setup-guimaraes.png', filterKey: 'Setup Guimarães' }
  ],

  milestones: [
    { id: 'm-profile', code: '01', title: 'Perfil Académico Configurado', desc: 'Registo completo com número de aluno, curso e áreas de interesse.' },
    { id: 'm-activity', code: '02', title: 'Inscrição no Programa Oficial', desc: 'Participação confirmada numa sessão, workshop ou mostra empresarial.' },
    { id: 'm-venture', code: '03', title: 'Iniciativa Empreendedora', desc: 'Inscrição no START POINT, Setup Your Idea ou submissão de projeto.' },
    { id: 'm-internship', code: '04', title: 'Ligação ao Mercado de Trabalho', desc: 'Submissão de candidatura a estágio através da plataforma.' },
    { id: 'm-stand', code: '05', title: 'Acreditação Presencial em Stand', desc: 'Validação de presença por código QR junto de uma empresa parceira.' }
  ],

  distinctions: [
    { id: 'd-member', title: 'Estudante Acreditado', desc: 'Perfil académico verificado na plataforma.', reqMilestone: 'm-profile' },
    { id: 'd-founder', title: 'Percurso Empreendedor', desc: 'Participação ativa em programas de criação de startups.', reqMilestone: 'm-venture' },
    { id: 'd-network', title: 'Presença Empresarial', desc: 'Registo presencial validado em stands parceiros.', reqMilestone: 'm-stand' },
    { id: 'd-career', title: 'Candidato Qualificado', desc: 'Candidatura formalizada na Bolsa de Estágios.', reqMilestone: 'm-internship' },
    { id: 'd-complete', title: 'Passaporte Completo', desc: 'Todas as 5 etapas do percurso concluídas.', reqCount: 5 }
  ],

  privileges: [
    { id: 'priv-linkedin', category: 'Carreira', title: 'Retrato Profissional Executivo (LinkedIn)', reqSteps: 1, stock: 'Disponível no recinto', desc: 'Sessão fotográfica profissional no espaço institucional da AAUMinho.' },
    { id: 'priv-fasttrack', category: 'Recrutamento', title: 'Prioridade de Agendamento: Speed Interviews', reqSteps: 2, stock: 'Sujeito a disponibilidade', desc: 'Acesso antecipado à seleção de horários com entidades Gold e Premium.' },
    { id: 'priv-cert', category: 'Institucional', title: 'Certificado Oficial de Participação AAUMinho', reqSteps: 3, stock: 'Emissão digital', desc: 'Declaração institucional discriminando sessões e atividades frequentadas.' },
    { id: 'priv-mentoria', category: 'Empreendedorismo', title: 'Sessão Individual de Mentoria: Startup Braga', reqSteps: 4, stock: 'Por marcação', desc: 'Reunião privada de 30 minutos para validação de projeto ou plano de carreira.' },
    { id: 'priv-kit', category: 'Edição 18', title: 'Kit Oficial START POINT x AAUMinho', reqSteps: 5, stock: 'Limitado ao stock existente', desc: 'Peça oficial bordada da 18.ª edição reservada a passaportes completos.' }
  ],

  faqs: [
    {
      q: 'O que é a START POINT Summit?',
      a: 'A START POINT é o maior evento e plataforma de emprego, empreendedorismo e formação da região Norte, organizado pela Associação Académica da Universidade do Minho (AAUMinho).'
    },
    {
      q: 'Como funciona o envio de vagas de estágio por email?',
      a: 'No registo defines o teu curso e as tuas áreas de interesse. Sempre que uma entidade publica uma oferta, o sistema envia notificação por email e no computador apenas se a área coincidir com o teu perfil.'
    },
    {
      q: 'A inscrição nas atividades e nas Mostras Empresariais é gratuita?',
      a: 'Sim. A participação nas Mostras Empresariais (Braga e Guimarães), workshops e programas de pré-aceleração (START POINT e Setup Your Idea) é gratuita.'
    },
    {
      q: 'Para que serve o Passaporte Académico START POINT?',
      a: 'O Passaporte regista automaticamente as tuas inscrições, presenças em stands empresariais e candidaturas, dando acesso a prioridade em Speed Interviews, sessões de mentoria e certificado institucional da AAUMinho.'
    },
    {
      q: 'Estudantes externos à Universidade do Minho podem participar?',
      a: 'Sim. Embora organizada pela AAUMinho, a START POINT está aberta a estudantes e recém-diplomados de outras instituições de ensino superior.'
    },
    {
      q: 'Como pode uma empresa marcar presença ou divulgar vagas?',
      a: 'Através do formulário de inscrição empresarial disponível no cabeçalho e na secção Empresas, ou por email para startpoint@aaum.pt.'
    }
  ]
};
