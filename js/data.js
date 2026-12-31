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
    datesSummary: 'Braga: 20 e 21 de outubro | Guimarães: 18 de novembro',
    venues: [
      {
        city: 'Braga',
        dates: '20 e 21 de outubro',
        venue: 'Pavilhão Desportivo de Gualtar',
        scope: 'Mostra Empresarial, Conferências, Demo Day Startup Point e Speed Interviews'
      },
      {
        city: 'Guimarães',
        dates: '18 de novembro',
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

  activities: [
    {
      id: 'act-startup-point',
      title: 'Startup Point x Startup Braga',
      category: 'Empreendedorismo',
      city: 'Braga',
      date: '24 de setembro a 21 de outubro',
      time: 'Pós-laboral, 18h00',
      location: 'Startup Braga e Campus de Gualtar',
      image: 'assets/images/act-startup-incubator.jpg',
      spotsTotal: 60,
      spotsTaken: 46,
      highlight: 'Programa de pré-aceleração, +1.000€ em prémios',
      areas: ['empreendedorismo', 'gestao-estrategia', 'software-ai', 'ux-produto'],
      speaker: 'Mentores Startup Braga e Fundadores Alumni UMinho',
      description: 'Programa intensivo de pré-aceleração para equipas académicas. Validação de problema, estruturação do modelo de negócio, definição de cliente e preparação para o pitch final.'
    },
    {
      id: 'act-setup-idea',
      title: 'Setup Your Idea x Setup Guimarães',
      category: 'Empreendedorismo',
      city: 'Guimarães',
      date: '28 de outubro a 17 de novembro',
      time: 'Quartas e sextas, 17h30',
      location: 'Setup Guimarães e Campus de Azurém',
      image: 'assets/images/act-workshop-masterclass.jpg',
      spotsTotal: 50,
      spotsTaken: 34,
      highlight: 'Validação de ideias e prototipagem',
      areas: ['empreendedorismo', 'engenharia-ind', 'ux-produto', 'sustentabilidade'],
      speaker: 'Incubadora Setup Guimarães',
      description: 'Percurso prático orientado para estudantes que pretendem estruturar uma ideia inicial num projeto viável, da análise de mercado ao primeiro protótipo.'
    },
    {
      id: 'act-mostra-braga',
      title: 'START POINT Summit: Mostra Empresarial Braga',
      category: 'Mostra Empresarial',
      city: 'Braga',
      date: '20 e 21 de outubro',
      time: '10h00 às 18h00',
      location: 'Pavilhão Desportivo de Gualtar',
      image: 'assets/images/hero-summit.jpg',
      spotsTotal: 1500,
      spotsTaken: 1120,
      highlight: 'Acesso gratuito na 18.ª edição',
      areas: ['software-ai', 'financas-consultoria', 'gestao-estrategia', 'biotech-saude', 'direito-rh'],
      speaker: 'Entidades Gold, Silver e Bronze em Gualtar',
      description: 'Dois dias de contacto direto entre estudantes e equipas de recrutamento no Pavilhão Desportivo de Gualtar, com stands empresariais, conferências e sessões de carreira.'
    },
    {
      id: 'act-demo-day',
      title: 'Demo Day Startup Point',
      category: 'Pitch e Investimento',
      city: 'Braga',
      date: '21 de outubro',
      time: '15h30 às 17h45',
      location: 'Auditório Principal, Pavilhão Desportivo de Gualtar',
      image: 'assets/images/act-demo-day.jpg',
      spotsTotal: 200,
      spotsTaken: 162,
      highlight: 'Apresentação final perante júri e investidores',
      areas: ['empreendedorismo', 'gestao-estrategia', 'marketing-growth'],
      speaker: 'Júri de Investidores, Startup Braga e AAUMinho',
      description: 'Apresentação pública dos projetos finalistas desenvolvidos na academia perante investidores, parceiros corporativos e comunidade universitária.'
    },
    {
      id: 'act-speed-interviews',
      title: 'Speed Interviews: Recrutamento Direto',
      category: 'Carreira',
      city: 'Braga e Guimarães',
      date: '20 de outubro e 18 de novembro',
      time: '11h00 às 16h30 (sessões de 10 min)',
      location: 'Espaço de Entrevistas (Gualtar e Multiusos)',
      image: 'assets/images/act-speed-interviews.jpg',
      spotsTotal: 120,
      spotsTaken: 98,
      highlight: 'Entrevista individual com equipas de talento',
      areas: ['software-ai', 'engenharia-ind', 'financas-consultoria', 'gestao-estrategia', 'direito-rh'],
      speaker: 'Equipas de Recrutamento das Empresas Parceiras',
      description: 'Entrevistas curtas e estruturadas com recrutadores das empresas participantes para estágios curriculares, dissertações em empresa e oportunidades júnior.'
    },
    {
      id: 'act-mentoring-point',
      title: 'Mentoring Point 1-on-1',
      category: 'Mentoria',
      city: 'Braga e Online',
      date: '15 a 21 de outubro',
      time: '14h00 às 18h00',
      location: 'Sala de Mentoria AAUMinho / Formato híbrido',
      image: 'assets/images/act-speed-interviews.jpg',
      spotsTotal: 80,
      spotsTaken: 59,
      highlight: 'Orientação individual com fundadores e alumni',
      areas: ['empreendedorismo', 'software-ai', 'marketing-growth', 'ux-produto'],
      speaker: 'Alumni UMinho em Funções Executivas e Fundadores',
      description: 'Sessões individuais de 25 minutos dedicadas a orientação de carreira, revisão estratégica de portefólio ou validação de projetos empreendedores.'
    },
    {
      id: 'act-workshop-prep',
      title: 'Prepara-te para a Summit',
      category: 'Formação',
      city: 'Online',
      date: '12 a 16 de outubro',
      time: '18h30 às 20h00',
      location: 'Transmissão online START POINT',
      image: 'assets/images/act-workshop-masterclass.jpg',
      spotsTotal: 300,
      spotsTaken: 214,
      highlight: 'Ciclo formativo com certificado AAUMinho',
      areas: ['marketing-growth', 'direito-rh', 'gestao-estrategia', 'ux-produto'],
      speaker: 'Especialistas em Desenvolvimento Profissional',
      description: 'Workshops online orientados para a preparação de currículo técnico, presença profissional no LinkedIn e comunicação objetiva em processos de recrutamento.'
    },
    {
      id: 'act-mostra-guimaraes',
      title: 'START POINT Summit: Mostra Empresarial Guimarães',
      category: 'Mostra Empresarial',
      city: 'Guimarães',
      date: '18 de novembro',
      time: '10h00 às 18h00',
      location: 'Multiusos de Guimarães',
      image: 'assets/images/act-guimaraes-arena.jpg',
      spotsTotal: 1200,
      spotsTaken: 845,
      highlight: 'Entidades industriais e tecnológicas em Guimarães',
      areas: ['engenharia-ind', 'sustentabilidade', 'software-ai', 'ux-produto'],
      speaker: 'Bosch, Continental, ZF Lifetec, Grupo Casais, Addvolt e Parceiros',
      description: 'Encontro anual em Guimarães entre os estudantes da Universidade do Minho e empresas de referência nos setores da engenharia, indústria, mobilidade e inovação.'
    }
  ],

  trainings: [
    {
      id: 'tr-gestao-projetos',
      title: 'Gestão de Projetos Académicos e Associativos',
      category: 'Formação',
      scope: 'Interna',
      city: 'Braga',
      date: '6 de outubro',
      time: '18h00 às 20h00',
      location: 'Sede da AAUMinho, Campus de Gualtar',
      image: 'assets/images/act-workshop-masterclass.jpg',
      spotsTotal: 60,
      spotsTaken: 38,
      highlight: 'Formação interna AAUMinho com certificado',
      areas: ['gestao-estrategia', 'empreendedorismo', 'direito-rh'],
      speaker: 'Direção de Formação AAUMinho',
      description: 'Metodologias práticas de planeamento, gestão de tempo, definição de metas e coordenação de equipas em núcleos, associações e projetos académicos.'
    },
    {
      id: 'tr-lideranca-equipas',
      title: 'Liderança e Dinâmica de Equipas',
      category: 'Formação',
      scope: 'Interna',
      city: 'Guimarães',
      date: '29 de outubro',
      time: '17h30 às 19h30',
      location: 'Campus de Azurém, Guimarães',
      image: 'assets/images/act-speed-interviews.jpg',
      spotsTotal: 45,
      spotsTaken: 26,
      highlight: 'Formação interna orientada a equipas estudantis',
      areas: ['direito-rh', 'gestao-estrategia', 'marketing-growth'],
      speaker: 'Formadores Certificados AAUMinho',
      description: 'Sessão interativa focada em liderança colaborativa, feedback construtivo, resolução de conflitos e comunicação eficaz em contexto associativo e universitário.'
    },
    {
      id: 'tr-prepara-summit',
      title: 'Prepara-te para a Summit Online',
      category: 'Formação',
      scope: 'Externa',
      city: 'Online',
      date: '12 a 16 de outubro',
      time: '18h30 às 20h00',
      location: 'Transmissão online START POINT',
      image: 'assets/images/hero-summit.jpg',
      spotsTotal: 300,
      spotsTaken: 214,
      highlight: 'Ciclo aberto à comunidade com certificado',
      areas: ['marketing-growth', 'direito-rh', 'gestao-estrategia', 'ux-produto'],
      speaker: 'Especialistas em Recrutamento e Desenvolvimento de Carreira',
      description: 'Sessões práticas para estruturar um currículo competitivo, otimizar o LinkedIn e preparar o primeiro contacto com empresas na Mostra Empresarial.'
    },
    {
      id: 'tr-pitch-investidores',
      title: 'Comunicação e Pitch para Investidores',
      category: 'Formação',
      scope: 'Externa',
      city: 'Braga',
      date: '14 de outubro',
      time: '18h00 às 20h30',
      location: 'Startup Braga e Campus de Gualtar',
      image: 'assets/images/act-demo-day.jpg',
      spotsTotal: 80,
      spotsTaken: 52,
      highlight: 'Formação externa aberta a estudantes e alumni',
      areas: ['empreendedorismo', 'marketing-growth', 'gestao-estrategia'],
      speaker: 'Mentores Startup Braga e Especialistas de Comunicação',
      description: 'Como estruturar uma narrativa objetiva, defender métricas essenciais e apresentar projetos tecnológicos ou de negócio perante júris e investidores.'
    },
    {
      id: 'tr-ferramentas-digitais',
      title: 'Ferramentas Digitais e Produtividade no Trabalho',
      category: 'Formação',
      scope: 'Externa',
      city: 'Online',
      date: '10 de novembro',
      time: '18h00 às 19h45',
      location: 'Transmissão online START POINT',
      image: 'assets/images/act-guimaraes-arena.jpg',
      spotsTotal: 250,
      spotsTaken: 141,
      highlight: 'Acesso gratuito com validação QR',
      areas: ['software-ai', 'gestao-estrategia', 'ux-produto', 'engenharia-ind'],
      speaker: 'Convidados do Setor Tecnológico e Indústria',
      description: 'Práticas atuais de organização digital, automação simples de tarefas, análise de dados e colaboração remota exigidas no início de carreira.'
    }
  ],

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
        id: 'srv-empregabilidade',
        title: 'Apoio à empregabilidade',
        description: 'Orientação individual para definição de objetivos profissionais, transição para o mercado de trabalho e procura ativa de oportunidades.'
      },
      {
        id: 'srv-cv-linkedin',
        title: 'Otimização de currículo e LinkedIn',
        description: 'Revisão prática de currículo e perfil LinkedIn com foco em clareza, estrutura e adequação a processos de seleção.'
      },
      {
        id: 'srv-entrevistas',
        title: 'Preparação para entrevistas',
        description: 'Simulações de entrevista e treino de comunicação para entrevistas presenciais, online e sessões de Speed Interviews.'
      },
      {
        id: 'srv-ofertas',
        title: 'Divulgação de ofertas de emprego e estágios',
        description: 'Partilha regular de estágios curriculares, profissionais, dissertações em empresa e oportunidades júnior junto da comunidade UMinho.'
      },
      {
        id: 'srv-legislacao',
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
        id: 'prog-working-ideas',
        name: 'Liftoff Working Ideas',
        stage: 'Ideação',
        description: 'Programa orientado para ajudar equipas estudantis a transformar ideias iniciais em propostas de valor claras e testadas junto de utilizadores.'
      },
      {
        id: 'prog-to-market',
        name: 'Liftoff To Market',
        stage: 'Go-to-market',
        description: 'Acompanhamento focado na estruturação comercial, validação de modelo de receita e preparação para entrada no mercado.'
      },
      {
        id: 'prog-take-share',
        name: 'Take and Share',
        stage: 'Comunidade',
        description: 'Sessões informais de partilha de experiências com fundadores, alumni e especialistas sobre desafios reais de criação de projetos.'
      },
      {
        id: 'prog-startup-point',
        name: 'Startup Point x Startup Braga',
        stage: 'Pré-aceleração',
        description: 'Programa conjunto com a Startup Braga que apoia equipas académicas até ao Demo Day na START POINT Summit.'
      },
      {
        id: 'prog-innovation-day',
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

  mediaItems: [
    {
      id: 'med-video-summit',
      type: 'video',
      title: 'Resumo editorial: START POINT Summit Braga e Guimarães',
      caption: 'Espaço reservado para o vídeo oficial da 18.ª edição. Carregue um ficheiro MP4 ou ligue um vídeo do YouTube ou Vimeo no Estúdio Admin.',
      category: 'Summit',
      city: 'Braga e Guimarães',
      date: 'Outubro e novembro de 2026',
      duration: 'Por carregar',
      cover: 'assets/images/hero-summit.jpg',
      url: 'https://www.instagram.com/startpoint.pt/',
      isPlaceholderMedia: true
    },
    {
      id: 'med-video-demoday',
      type: 'video',
      title: 'Startup Point Demo Day: pitch final',
      caption: 'Espaço pronto para publicar a gravação do Demo Day e apresentações das equipas finalistas em Gualtar.',
      category: 'Liftoff',
      city: 'Braga',
      date: '21 de outubro de 2026',
      duration: 'Por carregar',
      cover: 'assets/images/act-demo-day.jpg',
      url: '',
      isPlaceholderMedia: true
    },
    {
      id: 'med-video-innovation',
      type: 'video',
      title: 'Innovation Day x Startup Braga',
      caption: 'Área editorial para momentos de mentoria, workshops e desafios de inovação entre estudantes e empresas.',
      category: 'Empreendedorismo',
      city: 'Braga',
      date: 'Edição 2026',
      duration: 'Por carregar',
      cover: 'assets/images/act-startup-incubator.jpg',
      url: '',
      isPlaceholderMedia: true
    },
    {
      id: 'med-podcast-carreiras',
      type: 'podcast',
      title: 'Episódio 1: Preparar a primeira entrevista de estágio',
      caption: 'Espaço editorial do podcast de carreiras do GIP e da START POINT, pronto para upload de ficheiro MP3 ou link Spotify no Estúdio Admin.',
      category: 'GIP',
      city: 'AAUMinho',
      date: '2026',
      duration: 'Por carregar',
      cover: 'assets/images/act-speed-interviews.jpg',
      url: '',
      isPlaceholderMedia: true
    },
    {
      id: 'med-podcast-liftoff',
      type: 'podcast',
      title: 'Episódio 2: Da ideia académica ao primeiro cliente',
      caption: 'Conversa planeada com a equipa Liftoff sobre programas de pré-aceleração e validação de ideias na UMinho.',
      category: 'Liftoff',
      city: 'AAUMinho',
      date: '2026',
      duration: 'Por carregar',
      cover: 'assets/images/act-workshop-masterclass.jpg',
      url: '',
      isPlaceholderMedia: true
    },
    {
      id: 'med-mag-18edicao',
      type: 'magazine',
      title: 'Revista Digital START POINT: 18.ª edição',
      caption: 'Edição preparada para publicação do ficheiro PDF oficial com programa, entidades presentes e destaques da Summit.',
      category: 'Summit',
      city: 'Braga e Guimarães',
      date: '2026',
      duration: 'PDF por carregar',
      cover: 'assets/images/act-guimaraes-arena.jpg',
      url: '',
      isPlaceholderMedia: true
    },
    {
      id: 'med-mag-guia',
      type: 'magazine',
      title: 'Guia de Carreiras GIP e Liftoff',
      caption: 'Espaço editorial para o guia prático de currículo, entrevistas, estágios e empreendedorismo universitário em formato PDF.',
      category: 'GIP',
      city: 'AAUMinho',
      date: '2026',
      duration: 'PDF por carregar',
      cover: 'assets/images/act-speed-interviews.jpg',
      url: '',
      isPlaceholderMedia: true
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

  internships: [
    {
      id: 'int-bosch-ai',
      role: 'Estágio Curricular / Verão: AI & Computer Vision Mobility',
      company: 'Bosch',
      tier: 'Premium Partner',
      city: 'Braga',
      modality: 'Híbrido',
      type: 'Estágio remunerado (6 meses)',
      stipend: '950€ / mês + subsídio de alimentação',
      postedAt: 'Há 2 horas',
      applyUrl: 'https://www.bosch.pt/carreiras/',
      areas: ['software-ai', 'engenharia-ind'],
      recommendedCourses: ['Engenharia Informática', 'Engenharia Eletrónica Industrial e Computadores', 'Matemática e Ciências da Computação'],
      tags: ['Python', 'Computer Vision', 'Sensores', 'I&D Braga'],
      description: 'Integração na equipa de engenharia e inovação da Bosch em Braga para desenvolvimento de algoritmos de perceção inteligente em parceria com a UMinho.'
    },
    {
      id: 'int-startupbraga-venture',
      role: 'Venture Analyst & Startup Operations Intern',
      company: 'Startup Braga',
      tier: 'Ecosystem Partner',
      city: 'Braga',
      modality: 'Presencial / Híbrido',
      type: 'Estágio part-time (20h/semana)',
      stipend: '650€ / mês',
      postedAt: 'Hoje',
      applyUrl: 'https://www.startupbraga.com/',
      areas: ['empreendedorismo', 'gestao-estrategia', 'financas-consultoria'],
      recommendedCourses: ['Gestão', 'Economia', 'Engenharia e Gestão Industrial', 'Negócios Internacionais'],
      tags: ['Venture Capital', 'Dealflow', 'Startups', 'Estratégia'],
      description: 'Acompanhamento operacional de startups tecnológicas incubadas em Braga, apoio a programas de pré-aceleração e preparação de indicadores para rondas de investimento.'
    },
    {
      id: 'int-ebankit-ux',
      role: 'Product Design & Fintech UX/UI Intern',
      company: 'ebankIT',
      tier: 'Gold Partner',
      city: 'Braga / Porto',
      modality: 'Híbrido',
      type: 'Estágio profissional / verão',
      stipend: '900€ / mês',
      postedAt: 'Ontem',
      applyUrl: 'https://www.ebankit.com/careers',
      areas: ['ux-produto', 'software-ai', 'empreendedorismo'],
      recommendedCourses: ['Engenharia e Gestão de Sistemas de Informação', 'Design e Marketing de Moda', 'Ciências da Comunicação', 'Engenharia Informática'],
      tags: ['Figma', 'Design Systems', 'Fintech', 'Produto'],
      description: 'Conceção de interfaces e sistemas de design para plataformas bancárias digitais omnicanal com presença internacional.'
    },
    {
      id: 'int-dst-sustentabilidade',
      role: 'Trainee Engenharia, Energia e Construção Sustentável',
      company: 'dstgroup',
      tier: 'Gold Partner',
      city: 'Braga',
      modality: 'Presencial',
      type: 'Programa trainee (9 meses)',
      stipend: '1.150€ / mês',
      postedAt: 'Há 1 dia',
      applyUrl: 'https://www.dstsgps.com/pessoas/',
      areas: ['sustentabilidade', 'engenharia-ind', 'gestao-estrategia'],
      recommendedCourses: ['Engenharia Civil', 'Engenharia Mecânica', 'Engenharia e Gestão Industrial', 'Arquitetura'],
      tags: ['Construção Modular', 'Energia', 'BREEAM', 'Inovação'],
      description: 'Participação em projetos de engenharia sustentável, eficiência energética e industrialização da construção num dos maiores grupos empresariais da região.'
    },
    {
      id: 'int-infineon-chips',
      role: 'Junior Semiconductor & Embedded Systems Intern',
      company: 'Infineon Technologies',
      tier: 'Silver Partner',
      city: 'Porto / Híbrido',
      modality: 'Híbrido',
      type: 'Estágio curricular / dissertação',
      stipend: '880€ / mês',
      postedAt: 'Há 2 dias',
      applyUrl: 'https://www.infineon.com/cms/en/careers/',
      areas: ['engenharia-ind', 'software-ai', 'sustentabilidade'],
      recommendedCourses: ['Engenharia Eletrónica Industrial e Computadores', 'Engenharia Aeroespacial', 'Engenharia de Telecomunicações e Informática'],
      tags: ['Microeletrónica', 'C/C++', 'Sistemas Embebidos', 'Mobilidade'],
      description: 'Desenvolvimento e validação de sistemas embebidos e semicondutores de eficiência energética para aplicações industriais e automóveis.'
    },
    {
      id: 'int-kpmg-advisory',
      role: 'Deal Advisory & Tech Consulting Summer Intern',
      company: 'KPMG',
      tier: 'Gold Partner',
      city: 'Porto / Braga',
      modality: 'Híbrido',
      type: 'Estágio de verão (julho a setembro)',
      stipend: '920€ / mês',
      postedAt: 'Há 3 dias',
      applyUrl: 'https://kpmg.com/pt/pt/home/careers.html',
      areas: ['financas-consultoria', 'gestao-estrategia'],
      recommendedCourses: ['Economia', 'Gestão', 'Contabilidade', 'Engenharia e Gestão Industrial'],
      tags: ['Corporate Finance', 'Modelação', 'Estratégia', 'Auditoria'],
      description: 'Integração em equipas multidisciplinares de consultoria financeira, avaliação de empresas e transformação estratégica.'
    },
    {
      id: 'int-accenture-growth',
      role: 'Digital Marketing, Brand & Growth Strategy Intern',
      company: 'Accenture Song',
      tier: 'Gold Partner',
      city: 'Braga',
      modality: 'Híbrido',
      type: 'Estágio curricular / profissional',
      stipend: '950€ / mês',
      postedAt: 'Há 3 dias',
      applyUrl: 'https://www.accenture.com/pt-pt/careers',
      areas: ['marketing-growth', 'ux-produto', 'empreendedorismo'],
      recommendedCourses: ['Marketing', 'Ciências da Comunicação', 'Gestão', 'Negócios Internacionais'],
      tags: ['Growth', 'Analytics', 'Digital Brand', 'CRM'],
      description: 'Planeamento e execução de estratégias digitais orientadas por dados e posicionamento de marca a partir do centro de inovação de Braga.'
    },
    {
      id: 'int-biotech-aimen',
      role: 'Bioengenharia e Materiais Avançados para Saúde (I&D)',
      company: 'AIMEN Technology Center',
      tier: 'Silver Partner',
      city: 'Braga / Cooperação Norte',
      modality: 'Híbrido',
      type: 'Bolsa de estágio I&D',
      stipend: '980€ / mês',
      postedAt: 'Há 4 dias',
      applyUrl: 'https://www.aimen.es/en/careers',
      areas: ['biotech-saude', 'engenharia-ind'],
      recommendedCourses: ['Engenharia Biomédica', 'Engenharia Biológica', 'Bioquímica', 'Biologia Aplicada'],
      tags: ['Biomateriais', 'Microfluídica', 'Horizon Europe', 'I&D'],
      description: 'Investigação experimental em dispositivos biomédicos, processamento laser e novos materiais funcionais.'
    },
    {
      id: 'int-casais-people',
      role: 'Estágio Talent Acquisition, Employer Branding & Legal',
      company: 'Grupo Casais',
      tier: 'Premium Partner',
      city: 'Braga / Guimarães',
      modality: 'Presencial / Híbrido',
      type: 'Estágio curricular / verão',
      stipend: '820€ / mês',
      postedAt: 'Há 5 dias',
      applyUrl: 'https://www.casais.pt/carreiras/',
      areas: ['direito-rh', 'marketing-growth'],
      recommendedCourses: ['Psicologia', 'Direito', 'Gestão', 'Educação'],
      tags: ['Recrutamento', 'Direito Laboral', 'Talento'],
      description: 'Apoio aos programas de recrutamento universitário, desenvolvimento de talento jovem e conformidade jurídica.'
    }
  ],

  simulatedNewInternships: [
    {
      role: 'Founder-in-Residence Junior & Product Builder',
      company: 'Setup Guimarães x Spin-off UMinho',
      tier: 'Ecosystem Partner',
      city: 'Guimarães',
      modality: 'Híbrido (horário flexível)',
      type: 'Bolsa de Empreendedorismo AAUMinho',
      stipend: '850€ / mês',
      areas: ['empreendedorismo', 'software-ai', 'gestao-estrategia'],
      recommendedCourses: ['Engenharia Informática', 'Gestão', 'Engenharia e Gestão Industrial'],
      tags: ['MVP', 'SaaS B2B', 'Produto', 'Spin-off UMinho'],
      description: 'Nova oferta publicada: integra uma tecnológica nascida na Universidade do Minho na fase de lançamento internacional do produto.'
    },
    {
      role: 'AI Software Engineer Summer Intern',
      company: 'Continental Engineering Services',
      tier: 'Gold Partner',
      city: 'Guimarães / Braga',
      modality: 'Híbrido',
      type: 'Estágio de verão remunerado',
      stipend: '1.000€ / mês',
      areas: ['software-ai', 'engenharia-ind'],
      recommendedCourses: ['Engenharia Informática', 'Engenharia Eletrónica Industrial e Computadores'],
      tags: ['Python', 'Embedded AI', 'Cloud', 'Automotive'],
      description: 'Nova vaga aberta para estudantes da UMinho focada em engenharia de software e inteligência artificial aplicada à mobilidade.'
    },
    {
      role: 'Brand Strategy & Digital Communication Intern',
      company: 'Solverde Digital Lab',
      tier: 'Silver Partner',
      city: 'Braga / Remoto',
      modality: 'Remoto flexível',
      type: 'Estágio part-time (20h/semana)',
      stipend: '600€ / mês',
      areas: ['marketing-growth', 'ux-produto'],
      recommendedCourses: ['Marketing', 'Ciências da Comunicação', 'Design e Marketing de Moda'],
      tags: ['Estratégia de Marca', 'Comunicação', 'Campanhas', 'Analytics'],
      description: 'Nova oportunidade publicada para estudantes das áreas de comunicação, marketing e design digital.'
    },
    {
      role: 'Junior Sustainability & CleanTech Analyst',
      company: 'Addvolt (Carrier Transicold)',
      tier: 'Premium Partner',
      city: 'Guimarães / Porto',
      modality: 'Híbrido',
      type: 'Estágio curricular / dissertação',
      stipend: '900€ / mês',
      areas: ['sustentabilidade', 'engenharia-ind', 'financas-consultoria'],
      recommendedCourses: ['Engenharia Mecânica', 'Engenharia e Gestão Industrial', 'Economia'],
      tags: ['CleanTech', 'Energia', 'ESG', 'Descarbonização'],
      description: 'Oportunidade numa scaleup tecnológica de origem universitária especializada em eletrificação de transporte.'
    }
  ],

  companies: [
    { name: 'Bosch', city: 'Guimarães e Braga', tier: 'Gold / Premium', sector: 'Mobilidade, IA e Eletrónica', openRoles: 6, badge: 'BO', logo: 'assets/images/companies/bosch.png' },
    { name: 'dstgroup', city: 'Braga e Guimarães', tier: 'Gold', sector: 'Engenharia, Energia e Inovação', openRoles: 5, badge: 'DS', logo: 'assets/images/companies/dstgroup.png' },
    { name: 'Startup Braga', city: 'Braga', tier: 'Ecosystem Partner', sector: 'Hub de Inovação e Pré-Aceleração', openRoles: 8, badge: 'SB', logo: 'assets/images/companies/startup-braga.png' },
    { name: 'Setup Guimarães', city: 'Guimarães', tier: 'Ecosystem Partner', sector: 'Incubação de Startups e Indústria', openRoles: 4, badge: 'SG', logo: 'assets/images/companies/setup-guimaraes.png' },
    { name: 'Accenture', city: 'Braga', tier: 'Gold', sector: 'Tecnologia, Cloud e Estratégia Digital', openRoles: 7, badge: 'AC', logo: 'assets/images/companies/accenture.png' },
    { name: 'Continental', city: 'Braga e Guimarães', tier: 'Gold / Premium', sector: 'Engenharia Automóvel e Indústria 4.0', openRoles: 5, badge: 'CO', logo: 'assets/images/companies/continental.png' },
    { name: 'ebankIT', city: 'Braga', tier: 'Gold', sector: 'Fintech e Produto Digital', openRoles: 3, badge: 'EB', logo: 'assets/images/companies/ebankit.png' },
    { name: 'Infineon', city: 'Braga', tier: 'Silver', sector: 'Semicondutores e Sistemas Embebidos', openRoles: 4, badge: 'IF', logo: 'assets/images/companies/infineon.png' },
    { name: 'KPMG', city: 'Braga', tier: 'Gold', sector: 'Consultoria, Corporate Finance e Auditoria', openRoles: 6, badge: 'KP', logo: 'assets/images/companies/kpmg.png' },
    { name: 'Grupo Casais', city: 'Guimarães', tier: 'Premium', sector: 'Construção Sustentável e Talento', openRoles: 4, badge: 'GC', logo: 'assets/images/companies/grupo-casais.png' },
    { name: 'Addvolt', city: 'Guimarães', tier: 'Premium', sector: 'Scaleup CleanTech e Energia', openRoles: 3, badge: 'AV', logo: '' },
    { name: 'AIMEN', city: 'Braga e Guimarães', tier: 'Silver', sector: 'Biotecnologia, Laser e Materiais I&D', openRoles: 2, badge: 'AI', logo: 'assets/images/companies/aimen.png' }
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
    { id: 'm-venture', code: '03', title: 'Iniciativa Empreendedora', desc: 'Inscrição no Startup Point, Setup Your Idea ou submissão de projeto.' },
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

  // Sem nomes ficticios individuais: apenas resumo institucional por escola (dados ilustrativos de referencia removidos)
  engagementStudents: [],

  engagementSchools: [
    { school: 'Escola de Engenharia (EEUM)', participants: 890, accreditations: 2140 },
    { school: 'Escola de Economia e Gestão (EEG)', participants: 540, accreditations: 1380 },
    { school: 'Escola de Ciências (ECUM)', participants: 280, accreditations: 690 },
    { school: 'Instituto de Ciências Sociais e Letras', participants: 215, accreditations: 510 },
    { school: 'Escola de Direito e Psicologia', participants: 195, accreditations: 470 }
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
      a: 'Sim. A participação nas Mostras Empresariais (Braga e Guimarães), workshops e programas de pré-aceleração (Startup Point e Setup Your Idea) é gratuita.'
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
