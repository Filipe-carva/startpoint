// Modulo bilingue PT/EN: START POINT 2.0 (Academy Inclusiva "Working in Portugal")
(function initStartPointI18n(global) {
  'use strict';

  const STORAGE_KEY = 'startpoint_lang';

  const META = {
    pt: {
      title: 'START POINT | AAUMinho: Emprego, Empreendedorismo e Formação',
      description: 'START POINT 2.0 da AAUMinho: feira e plataforma de emprego, empreendedorismo, formação, GIP, Liftoff e bolsa de estágios para a comunidade da Universidade do Minho em Braga e Guimarães.',
      ogLocale: 'pt_PT',
      ogTitle: 'START POINT | AAUMinho: Emprego, Empreendedorismo e Formação',
      ogDescription: 'A maior feira e plataforma de emprego, empreendedorismo e formação da região Norte, em Braga e Guimarães.',
      twDescription: 'Emprego, empreendedorismo, GIP, Liftoff e Academy 2.0 na Universidade do Minho.'
    },
    en: {
      title: 'START POINT | AAUMinho: Employment, Entrepreneurship & Training',
      description: 'START POINT 2.0 by AAUMinho: career fair and platform for employment, entrepreneurship, training, GIP, Liftoff and internships for the University of Minho community in Braga and Guimarães.',
      ogLocale: 'en_GB',
      ogTitle: 'START POINT | AAUMinho: Employment, Entrepreneurship & Training',
      ogDescription: 'The largest employment, entrepreneurship and training fair and platform in Northern Portugal, in Braga and Guimarães.',
      twDescription: 'Employment, entrepreneurship, GIP, Liftoff and Academy 2.0 at the University of Minho.'
    }
  };

  const DICT = {
    pt: {
      // Navegação e cabeçalho
      'nav.brandAria': 'Voltar ao início START POINT',
      'nav.mainAria': 'Secções principais',
      'nav.mobileAria': 'Navegação móvel',
      'nav.home': 'Início',
      'nav.activities': 'Programa',
      'nav.trainings': 'Formações',
      'nav.internships': 'Estágios',
      'nav.gip': 'GIP',
      'nav.liftoff': 'Liftoff',
      'nav.media': 'Media',
      'nav.passport': 'Passaporte',
      'nav.companies': 'Empresas',
      'nav.account': 'A Minha Conta',
      'nav.admin': 'Admin',
      'nav.adminStudio': 'Estúdio Admin',
      'nav.signin': 'Entrar',
      'nav.logout': 'Sair',
      'nav.socialAria': 'Redes sociais START POINT',
      'nav.notifTitle': 'Notificações',
      'nav.notifAria': 'Abrir notificações',
      'nav.menuOpenAria': 'Abrir menu de navegação',
      'nav.menuCloseAria': 'Fechar menu de navegação',

      // Hero & Home
      'hero.titleHtml': '<span class="hero-word">Impulsionamos</span> <span class="hero-word hero-underline">carreiras</span> <span class="hero-word">e</span> <span class="hero-word hero-underline">ideias</span> <span class="hero-word">na</span> <span class="hero-word">Universidade</span> <span class="hero-word">do</span> <span class="hero-word">Minho</span>',
      'hero.subtitle': 'Feira e plataforma de emprego, empreendedorismo e formação da AAUMinho.',
      'hero.cta.primary': 'Junta-te a nós',
      'hero.cta.secondary': 'Explorar estágios',
      'hero.dates': 'Braga 20 e 21 out | Guimarães 18 nov',
      'home.about.heroAlt': 'Pavilhão Desportivo de Gualtar durante a feira START POINT Summit com estudantes e stands empresariais',
      'home.about.playAria': 'Abrir Media Hub da START POINT',
      'home.about.sub': 'Emprego, empreendedorismo e formação',
      'home.about.desc': 'Ligamos estudantes e diplomados da Universidade do Minho a empresas de referência, programas de pré-aceleração e apoio profissional através do GIP e do Liftoff.',
      'home.about.metricsAria': 'Indicadores da 18.ª edição',
      'home.metric.speakers': 'Oradores',
      'home.metric.participants': 'Participantes',
      'home.metric.entities': 'Entidades',
      'home.metric.prizes': 'Em prémios',
      'home.motto.aria': 'Pilares da START POINT',
      'home.motto.1': 'Emprego.',
      'home.motto.2': 'Empreendedorismo.',
      'home.motto.3': 'Formação.',
      'home.motto.4': 'Inovação.',
      'home.bento.summitDesc': 'Duas cidades, três dias de contacto direto entre estudantes e equipas de recrutamento na Universidade do Minho.',
      'home.bento.bragaDates': '20 e 21 de outubro, Pavilhão Desportivo de Gualtar',
      'home.bento.guiDates': '18 de novembro, Multiusos de Guimarães',
      'home.bento.btnBraga': 'Acreditar Braga',
      'home.bento.btnGui': 'Acreditar Guimarães',
      'home.bento.gipTitle': 'GIP: Inserção Profissional',
      'home.bento.gipDesc': 'Apoio a currículo, LinkedIn, entrevistas, legislação laboral e ofertas de emprego.',
      'home.bento.gipAction': 'Explorar GIP',
      'home.bento.liftoffTitle': 'Liftoff: Empreendedorismo',
      'home.bento.liftoffDesc': 'Pré-aceleração, mentoria e programas para transformar ideias académicas em projetos reais.',
      'home.bento.liftoffAction': 'Explorar Liftoff',
      'home.bento.internTitle': 'Bolsa de Estágios e Media',
      'home.bento.internDesc': 'Alertas seletivos por área de interesse, vídeos, podcasts e magazines digitais.',
      'home.bento.internAction': 'Ver estágios',
      'home.quotes.title': 'O que dizem sobre a START POINT',
      'home.quotes.subtitle': 'Declarações verificadas sobre o evento, o GIP e o Liftoff, com espaço de participação da comunidade.',
      'home.quotes.prev': 'Anterior',
      'home.quotes.prevAria': 'Opinião anterior',
      'home.quotes.next': 'Seguinte',
      'home.quotes.nextAria': 'Próxima opinião',
      'home.quotes.dotsAria': 'Selecionar opinião',
      'home.quotes.pause': 'Pausar',
      'home.featured.title': 'Programa em destaque',
      'home.featured.subtitle': 'Inscrição direta em programas de pré-aceleração, pitch e encontros empresariais.',
      'home.featured.submit': 'Submeter projeto',
      'home.featured.viewAll': 'Ver programa completo',
      'home.partners.title': 'Entidades parceiras',
      'home.faq.title': 'Perguntas Frequentes',

      // Comum
      'common.all': 'Todas',
      'common.allFem': 'Todas',
      'common.allEverything': 'Tudo',
      'common.myRegistrations': 'As minhas inscrições',
      'common.submitProject': 'Submeter projeto',
      'common.online': 'Online',
      'common.entrepreneurship': 'Empreendedorismo',
      'common.close': 'Fechar',
      'common.cancel': 'Cancelar',

      // Atividades
      'activities.title': 'Programa e Atividades',
      'activities.subtitle': 'Consulta a programação completa da START POINT Summit em Braga, Guimarães e Online.',
      'activities.searchPlaceholder': 'Pesquisar atividade ou local...',
      'activities.searchAria': 'Pesquisar atividades',

      // Formações
      'trainings.title': 'Formações',
      'trainings.subtitle': 'START POINT Academy 2.0 (PAO 2027): formações internas, externas e sessões inclusivas com caução simbólica devolvida após presença validada via QR.',
      'trainings.filter.internal': 'Internas',
      'trainings.filter.external': 'Externas',
      'trainings.searchPlaceholder': 'Pesquisar formação ou orador...',
      'trainings.searchAria': 'Pesquisar formações',
      'academy.heading': 'START POINT Academy 2.0 (PAO 2027)',
      'academy.note': 'Quatro trilhos práticos e o módulo Academy Inclusiva ("Working in Portugal") para estudantes internacionais.',
      'deposit.badge': 'Caução simbólica devolvida mediante presença',
      'deposit.free': 'Acesso gratuito',

      // Estágios
      'internships.title': 'Bolsa de Estágios e Oportunidades',
      'internships.subtitle': 'Ofertas de estágio curricular, de verão, dissertações em empresa e posições júnior nas entidades parceiras.',
      'internships.filter.all': 'Todas as ofertas',
      'internships.filter.matched': 'Compatíveis com o meu perfil',
      'internships.filter.applied': 'Candidaturas submetidas',
      'internships.searchPlaceholder': 'Pesquisar empresa ou curso...',
      'internships.searchAria': 'Pesquisar estágios',

      // GIP
      'gip.title': 'GIP: Gabinete de Inserção Profissional',
      'gip.subtitle': 'Apoio especializado da AAUMinho à empregabilidade, preparação para o mercado de trabalho e ligação a entidades empregadoras.',
      'gip.contact': 'Contactar GIP',
      'gip.services.title': 'Serviços de apoio à carreira',
      'gip.services.subtitle': 'Acompanhamento prático disponível nos campi de Gualtar e Azurém.',
      'gip.team.title': 'Equipa GIP e Direção AAUMinho',
      'gip.activities.title': 'Atividades GIP',
      'gip.activities.subtitle': 'Sessões ativas do gabinete e publicações geridas pelo Estúdio Admin.',

      // Liftoff
      'liftoff.title': 'Liftoff: Gabinete de Empreendedorismo',
      'liftoff.subtitle': 'Apoio a ideias académicas desde a validação inicial até ao contacto com incubadoras, mentores e investidores.',
      'liftoff.programs.title': 'Programas e iniciativas',
      'liftoff.programs.subtitle': 'Percursos estruturados para transformar conhecimento académico em projetos com impacto.',
      'liftoff.team.title': 'Equipa Liftoff e Direção AAUMinho',
      'liftoff.activities.title': 'Atividades Liftoff',
      'liftoff.activities.subtitle': 'Eventos, oficinas e publicações geridas pelo Estúdio Admin.',

      // Media
      'media.title': 'Media Hub',
      'media.subtitle': 'Vídeos, podcasts e magazines digitais da START POINT, do GIP e do Liftoff.',
      'media.publish': 'Publicar conteúdo',
      'media.filter.video': 'Vídeos',
      'media.filter.podcast': 'Podcasts',
      'media.filter.magazine': 'Magazines',
      'media.searchPlaceholder': 'Pesquisar vídeo, podcast ou magazine',
      'media.searchAria': 'Pesquisar conteúdos media',

      // Passaporte
      'passport.title': 'Passaporte Académico START POINT',
      'passport.subtitle': 'Acompanha o teu percurso na 18.ª edição através das etapas concluídas e das presenças validadas em stands.',
      'passport.enableNotif': 'Ativar notificações no PC',
      'passport.guestTag': 'Sessão de visitante',
      'passport.statusTitle': 'Etapas concluídas',
      'passport.pointsValue': '0 pontos',
      'passport.levelDefault': 'Explorador',
      'passport.standsDefault': '0 presenças validadas em stands',
      'passport.pctDefault': '0% concluído',
      'passport.heroDesc': 'Completa o perfil académico, participa no programa oficial e valida presença nos stands para desbloquear benefícios institucionais.',
      'passport.qr.title': 'Acreditação presencial',
      'passport.qr.desc': 'Os carimbos de stand são atribuídos apenas mediante validação presencial pela equipa AAUMinho ou entidades parceiras em Gualtar e Guimarães.',
      'passport.qr.btn': 'Ver o meu Código QR',
      'passport.points.title': 'Sistema de pontos verificado',
      'passport.points.r1': 'Perfil académico completo',
      'passport.points.r2': 'Presença QR em atividade',
      'passport.points.r3': 'Presença QR em stand',
      'passport.points.r4': 'Candidatura a estágio',
      'passport.milestones.title': 'Etapas do percurso',
      'passport.milestones.default': '0 de 5 concluídas',
      'passport.distinctions.title': 'Distinções de participação',
      'passport.privileges.title': 'Benefícios institucionais AAUMinho',
      'passport.privileges.default': 'Desbloqueados conforme etapas concluídas',
      'passport.facts.title': 'Resumo da 18.ª edição',
      'passport.schools.title': 'Adesão por unidade orgânica (UMinho)',

      // Empresas
      'companies.title': 'Entidades e Parceiros Presentes',
      'companies.subtitle': 'Diretório estruturado das empresas e incubadoras presentes na START POINT Summit.',
      'companies.registerBtn': 'Inscrever empresa',
      'companies.filter.all': 'Todas as localizações',
      'companies.filter.braga': 'Braga, Gualtar',
      'companies.filter.guimaraes': 'Guimarães, Multiusos',
      'companies.searchPlaceholder': 'Filtrar por nome ou setor',
      'companies.searchAria': 'Pesquisar empresas',

      // Conta
      'auth.title': 'A Minha Conta',
      'auth.subtitle': 'Gere o teu perfil académico, áreas de interesse, acreditações QR e preferências de notificação.',
      'auth.logout': 'Terminar sessão',
      'auth.guest.title': 'Inicia sessão para aceder à tua conta',
      'auth.guest.desc': 'Entra com a tua conta Google ou email para gerires inscrições, estágios compatíveis, passaporte e opiniões.',
      'auth.guest.loginBtn': 'Abrir janela de acesso',
      'auth.guest.registerBtn': 'Criar conta',

      // Admin
      'admin.title': 'Estúdio de Administração',
      'admin.subtitle': 'Gere todas as secções do website, publica magazines, vídeos, podcasts e atividades com pré-visualização imediata.',
      'admin.modeLocal': 'Modo local de pré-visualização',
      'admin.denied.title': 'Acesso reservado a administradores',
      'admin.denied.desc': 'Esta área está protegida por controlo de permissões (RBAC). Inicia sessão com uma conta autorizada para aceder ao Estúdio.',
      'admin.denied.backHome': 'Voltar ao início',

      // Rodapé
      'footer.cta.title': 'Quer recrutar na UMinho?',
      'footer.cta.desc': 'Garanta a presença da sua entidade nas Mostras Empresariais de Braga e Guimarães.',
      'footer.cta.btn': 'Inscreva a sua empresa',
      'footer.col.platform': 'Plataforma',
      'footer.col.ecosystem': 'Ecossistema AAUMinho',
      'footer.col.legal': 'Legal',
      'footer.col.contacts': 'Contactos',
      'footer.link.activities': 'Programa e atividades',
      'footer.link.internships': 'Bolsa de estágios',
      'footer.link.passport': 'Passaporte académico',
      'footer.link.companies': 'Empresas e parceiros',
      'footer.link.gip': 'Gabinete GIP',
      'footer.link.liftoff': 'Gabinete Liftoff',
      'footer.link.media': 'Media Hub',
      'footer.link.testimonials': 'Opiniões',
      'footer.link.terms': 'Termos e Condições',
      'footer.link.privacy': 'Política de Privacidade',
      'footer.link.account': 'Área de conta',
      'footer.link.admin': 'Estúdio Admin',
      'footer.link.submitProject': 'Submeter projeto',
      'footer.link.employerForm': 'Inscrição de empresas',
      'footer.bottom.org': 'START POINT, Associação Académica da Universidade do Minho (2026)',
      'footer.bottom.terms': 'Termos',
      'footer.bottom.privacy': 'Privacidade',
      'footer.bottom.cities': 'Braga e Guimarães',

      // Gaveta de Notificações
      'notif.aria': 'Centro de notificações',
      'notif.title': 'Notificações',
      'notif.status': 'Alertas em tempo real',
      'notif.closeAria': 'Fechar notificações',
      'notif.desktopLabel': 'Notificações no computador',
      'notif.enableBtn': 'Ativar no PC',

      // Modal de Autenticação
      'authModal.closeAria': 'Fechar janela de acesso',
      'authModal.title': 'Aceder à START POINT',
      'authModal.sub': 'Associação Académica da Universidade do Minho',
      'authModal.google': 'Continuar com Google',
      'authModal.divider': 'ou com email',
      'authModal.tabsAria': 'Modo de autenticação',
      'authModal.tabLogin': 'Iniciar sessão',
      'authModal.tabRegister': 'Criar conta',
      'authModal.login.idLabel': 'Email ou número de aluno',
      'authModal.login.idPlaceholder': 'Ex.: a104582@alunos.uminho.pt',
      'authModal.login.passLabel': 'Palavra-passe',
      'authModal.login.passPlaceholder': 'Introduz a tua palavra-passe',
      'authModal.login.showPassAria': 'Mostrar palavra-passe',
      'authModal.login.forgot': 'Esqueci-me da palavra-passe',
      'authModal.login.submit': 'Iniciar sessão',
      'authModal.reg.nameLabel': 'Nome completo *',
      'authModal.reg.namePlaceholder': 'Ex.: João Silva',
      'authModal.reg.ageLabel': 'Idade *',
      'authModal.reg.studentNumLabel': 'Número de aluno *',
      'authModal.reg.emailLabel': 'Email *',
      'authModal.reg.passLabel': 'Palavra-passe *',
      'authModal.reg.passPlaceholder': 'Mínimo 6 caracteres',
      'authModal.reg.courseLabel': 'Curso *',
      'authModal.reg.interestsLabel': 'Áreas de interesse *',
      'authModal.reg.prefEmail': 'Alertas por email nas minhas áreas',
      'authModal.reg.prefPc': 'Notificações no computador',
      'authModal.reg.legalHtml': 'Aceito os <a href="termos.html" target="_blank" rel="noopener">Termos e Condições</a> e a <a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a>.',
      'authModal.reg.submit': 'Criar conta',
      'authModal.gon.title': 'Concluir registo e consentimento RGPD',
      'authModal.gon.desc': 'Como é o teu primeiro acesso com a Google, preenche os teus dados académicos reais e confirma o consentimento antes de criarmos a tua conta.',
      'authModal.gon.emailLabel': 'Email Google',
      'authModal.gon.legalHtml': 'Li e aceito os <a href="termos.html" target="_blank" rel="noopener">Termos e Condições</a> e a <a href="privacidade.html" target="_blank" rel="noopener">Política de Privacidade</a> (RGPD).',
      'authModal.gon.submit': 'Concluir conta',
      'authModal.demo.label': 'Modo local de pré-visualização:',
      'authModal.demo.student': 'Estudante (demo)',
      'authModal.demo.admin': 'Admin (demo)',

      // v15: QR PNG, vídeo Sobre, carrosséis de instalações, podcasts e toasts
      'qr.downloadPng': 'Guardar QR Code (PNG)',
      'qr.offlineHint': 'Guarda esta imagem no telemóvel para mostrar offline no evento.',
      'about.video.watch': 'Ver vídeo de apresentação',
      'facilities.heading.gip': 'Instalações do GIP',
      'facilities.heading.liftoff': 'Instalações do Liftoff',
      'facilities.prev': 'Anterior',
      'facilities.next': 'Seguinte',
      'facilities.pause': 'Pausar',
      'facilities.resume': 'Retomar',
      'media.podcast.open': 'Ouvir / Abrir episódio',
      'media.video.open': 'Ver vídeo',
      'media.drive.hint': 'Suporta links do YouTube, Vimeo, Spotify ou Google Drive.',
      'toast.enroll.title': 'Inscrição confirmada',
      'toast.enroll.body': 'A atividade foi associada ao teu QR Code Universal.',
      'toast.cancel.title': 'Inscrição cancelada',
      'toast.cancel.body': 'A tua reserva foi removida do teu QR Code Universal.',
      'toast.profile.saved': 'Perfil atualizado com sucesso.',
      'toast.photo.saved': 'Fotografia de perfil atualizada.',
      'toast.qr.saved': 'Cartão QR Code guardado em PNG.'
    },
    en: {
      // Navigation & header
      'nav.brandAria': 'Back to START POINT home',
      'nav.mainAria': 'Main sections',
      'nav.mobileAria': 'Mobile navigation',
      'nav.home': 'Home',
      'nav.activities': 'Program',
      'nav.trainings': 'Trainings',
      'nav.internships': 'Internships',
      'nav.gip': 'GIP',
      'nav.liftoff': 'Liftoff',
      'nav.media': 'Media',
      'nav.passport': 'Passport',
      'nav.companies': 'Companies',
      'nav.account': 'My Account',
      'nav.admin': 'Admin',
      'nav.adminStudio': 'Admin Studio',
      'nav.signin': 'Sign in',
      'nav.logout': 'Sign out',
      'nav.socialAria': 'START POINT social media',
      'nav.notifTitle': 'Notifications',
      'nav.notifAria': 'Open notifications',
      'nav.menuOpenAria': 'Open navigation menu',
      'nav.menuCloseAria': 'Close navigation menu',

      // Hero & Home
      'hero.titleHtml': '<span class="hero-word">Empowering</span> <span class="hero-word hero-underline">careers</span> <span class="hero-word">and</span> <span class="hero-word hero-underline">ideas</span> <span class="hero-word">at</span> <span class="hero-word">University</span> <span class="hero-word">of</span> <span class="hero-word">Minho</span>',
      'hero.subtitle': 'AAUMinho fair and platform for employment, entrepreneurship and training.',
      'hero.cta.primary': 'Join us',
      'hero.cta.secondary': 'Explore internships',
      'hero.dates': 'Braga Oct 20 and 21 | Guimarães Nov 18',
      'home.about.heroAlt': 'Gualtar Sports Hall during the START POINT Summit career fair with students and company booths',
      'home.about.playAria': 'Open START POINT Media Hub',
      'home.about.sub': 'Employment, entrepreneurship and training',
      'home.about.desc': 'We connect University of Minho students and graduates with leading companies, pre-acceleration programs and career support through GIP and Liftoff.',
      'home.about.metricsAria': '18th edition highlights',
      'home.metric.speakers': 'Speakers',
      'home.metric.participants': 'Participants',
      'home.metric.entities': 'Organizations',
      'home.metric.prizes': 'In prizes',
      'home.motto.aria': 'START POINT pillars',
      'home.motto.1': 'Employment.',
      'home.motto.2': 'Entrepreneurship.',
      'home.motto.3': 'Training.',
      'home.motto.4': 'Innovation.',
      'home.bento.summitDesc': 'Two cities, three days of direct contact between students and recruiting teams at the University of Minho.',
      'home.bento.bragaDates': 'October 20–21, Gualtar Sports Hall',
      'home.bento.guiDates': 'November 18, Multiusos de Guimarães',
      'home.bento.btnBraga': 'Register Braga',
      'home.bento.btnGui': 'Register Guimarães',
      'home.bento.gipTitle': 'GIP: Career & Employability',
      'home.bento.gipDesc': 'CV, LinkedIn, interview coaching, labor law guidance and job opportunities.',
      'home.bento.gipAction': 'Explore GIP',
      'home.bento.liftoffTitle': 'Liftoff: Entrepreneurship',
      'home.bento.liftoffDesc': 'Pre-acceleration, mentoring and programs to turn academic ideas into real ventures.',
      'home.bento.liftoffAction': 'Explore Liftoff',
      'home.bento.internTitle': 'Internships & Media Hub',
      'home.bento.internDesc': 'Selective alerts by area of interest, videos, podcasts and digital magazines.',
      'home.bento.internAction': 'View internships',
      'home.quotes.title': 'What people say about START POINT',
      'home.quotes.subtitle': 'Verified statements about the event, GIP and Liftoff, plus a community feedback space.',
      'home.quotes.prev': 'Previous',
      'home.quotes.prevAria': 'Previous quote',
      'home.quotes.next': 'Next',
      'home.quotes.nextAria': 'Next quote',
      'home.quotes.dotsAria': 'Select quote',
      'home.quotes.pause': 'Pause',
      'home.featured.title': 'Featured program',
      'home.featured.subtitle': 'Direct registration for pre-acceleration, pitch and employer networking sessions.',
      'home.featured.submit': 'Submit project',
      'home.featured.viewAll': 'View full program',
      'home.partners.title': 'Partner organizations',
      'home.faq.title': 'Frequently Asked Questions',

      // Common
      'common.all': 'All',
      'common.allFem': 'All',
      'common.allEverything': 'All',
      'common.myRegistrations': 'My registrations',
      'common.submitProject': 'Submit project',
      'common.online': 'Online',
      'common.entrepreneurship': 'Entrepreneurship',
      'common.close': 'Close',
      'common.cancel': 'Cancel',

      // Activities
      'activities.title': 'Program & Activities',
      'activities.subtitle': 'Explore the full START POINT Summit schedule in Braga, Guimarães and Online.',
      'activities.searchPlaceholder': 'Search activity or venue...',
      'activities.searchAria': 'Search activities',

      // Trainings
      'trainings.title': 'Trainings',
      'trainings.subtitle': 'START POINT Academy 2.0 (PAO 2027): internal, external and inclusive sessions with a symbolic refundable deposit returned upon QR check-in.',
      'trainings.filter.internal': 'Internal',
      'trainings.filter.external': 'External',
      'trainings.searchPlaceholder': 'Search training or speaker...',
      'trainings.searchAria': 'Search trainings',
      'academy.heading': 'START POINT Academy 2.0 (PAO 2027)',
      'academy.note': 'Four practical tracks plus the Inclusive Academy ("Working in Portugal") for international students.',
      'deposit.badge': 'Symbolic deposit refunded upon attendance',
      'deposit.free': 'Free access',

      // Internships
      'internships.title': 'Internships & Opportunities Board',
      'internships.subtitle': 'Curricular and summer internships, company theses and junior roles from partner organizations.',
      'internships.filter.all': 'All offers',
      'internships.filter.matched': 'Matching my profile',
      'internships.filter.applied': 'Submitted applications',
      'internships.searchPlaceholder': 'Search company or degree...',
      'internships.searchAria': 'Search internships',

      // GIP
      'gip.title': 'GIP: Career & Employability Office',
      'gip.subtitle': 'Specialized AAUMinho support for employability, job market readiness and employer connections.',
      'gip.contact': 'Contact GIP',
      'gip.services.title': 'Career support services',
      'gip.services.subtitle': 'Hands-on guidance available at the Gualtar and Azurém campuses.',
      'gip.team.title': 'GIP Team & AAUMinho Board',
      'gip.activities.title': 'GIP Activities',
      'gip.activities.subtitle': 'Active office sessions and publications managed via the Admin Studio.',

      // Liftoff
      'liftoff.title': 'Liftoff: Entrepreneurship Office',
      'liftoff.subtitle': 'Supporting academic ideas from early validation to incubators, mentors and investors.',
      'liftoff.programs.title': 'Programs & initiatives',
      'liftoff.programs.subtitle': 'Structured pathways to transform academic knowledge into impactful projects.',
      'liftoff.team.title': 'Liftoff Team & AAUMinho Board',
      'liftoff.activities.title': 'Liftoff Activities',
      'liftoff.activities.subtitle': 'Events, workshops and publications managed via the Admin Studio.',

      // Media
      'media.title': 'Media Hub',
      'media.subtitle': 'Videos, podcasts and digital magazines from START POINT, GIP and Liftoff.',
      'media.publish': 'Publish content',
      'media.filter.video': 'Videos',
      'media.filter.podcast': 'Podcasts',
      'media.filter.magazine': 'Magazines',
      'media.searchPlaceholder': 'Search video, podcast or magazine',
      'media.searchAria': 'Search media content',

      // Passport
      'passport.title': 'START POINT Academic Passport',
      'passport.subtitle': 'Track your journey across the 18th edition through completed milestones and verified booth check-ins.',
      'passport.enableNotif': 'Enable desktop notifications',
      'passport.guestTag': 'Guest session',
      'passport.statusTitle': 'Milestones completed',
      'passport.pointsValue': '0 points',
      'passport.levelDefault': 'Explorer',
      'passport.standsDefault': '0 verified booth check-ins',
      'passport.pctDefault': '0% completed',
      'passport.heroDesc': 'Complete your academic profile, attend official sessions and check in at partner booths to unlock institutional benefits.',
      'passport.qr.title': 'On-site check-in',
      'passport.qr.desc': 'Booth stamps are granted only after in-person verification by the AAUMinho team or partner entities in Gualtar and Guimarães.',
      'passport.qr.btn': 'View my QR Code',
      'passport.points.title': 'Verified points system',
      'passport.points.r1': 'Complete academic profile',
      'passport.points.r2': 'QR check-in at activity',
      'passport.points.r3': 'QR check-in at booth',
      'passport.points.r4': 'Internship application',
      'passport.milestones.title': 'Journey milestones',
      'passport.milestones.default': '0 of 5 completed',
      'passport.distinctions.title': 'Participation distinctions',
      'passport.privileges.title': 'AAUMinho institutional benefits',
      'passport.privileges.default': 'Unlocked as milestones are completed',
      'passport.facts.title': '18th edition summary',
      'passport.schools.title': 'Participation by school (UMinho)',

      // Companies
      'companies.title': 'Participating Companies & Partners',
      'companies.subtitle': 'Directory of companies and incubators attending the START POINT Summit.',
      'companies.registerBtn': 'Register company',
      'companies.filter.all': 'All locations',
      'companies.filter.braga': 'Braga, Gualtar',
      'companies.filter.guimaraes': 'Guimarães, Multiusos',
      'companies.searchPlaceholder': 'Filter by name or sector',
      'companies.searchAria': 'Search companies',

      // Account
      'auth.title': 'My Account',
      'auth.subtitle': 'Manage your academic profile, areas of interest, QR check-ins and notification preferences.',
      'auth.logout': 'Sign out',
      'auth.guest.title': 'Sign in to access your account',
      'auth.guest.desc': 'Sign in with Google or email to manage registrations, matching internships, your passport and feedback.',
      'auth.guest.loginBtn': 'Open sign-in modal',
      'auth.guest.registerBtn': 'Create account',

      // Admin
      'admin.title': 'Admin Studio',
      'admin.subtitle': 'Manage all website sections and publish magazines, videos, podcasts and activities with live preview.',
      'admin.modeLocal': 'Local preview mode',
      'admin.denied.title': 'Administrator access only',
      'admin.denied.desc': 'This area is protected by role-based access control (RBAC). Sign in with an authorized account to open the Studio.',
      'admin.denied.backHome': 'Back to home',

      // Footer
      'footer.cta.title': 'Hiring at UMinho?',
      'footer.cta.desc': 'Reserve your organization’s presence at the Braga and Guimarães career fairs.',
      'footer.cta.btn': 'Register your company',
      'footer.col.platform': 'Platform',
      'footer.col.ecosystem': 'AAUMinho Ecosystem',
      'footer.col.legal': 'Legal',
      'footer.col.contacts': 'Contacts',
      'footer.link.activities': 'Program & activities',
      'footer.link.internships': 'Internships board',
      'footer.link.passport': 'Academic passport',
      'footer.link.companies': 'Companies & partners',
      'footer.link.gip': 'GIP Office',
      'footer.link.liftoff': 'Liftoff Office',
      'footer.link.media': 'Media Hub',
      'footer.link.testimonials': 'Testimonials',
      'footer.link.terms': 'Terms & Conditions',
      'footer.link.privacy': 'Privacy Policy',
      'footer.link.account': 'Account area',
      'footer.link.admin': 'Admin Studio',
      'footer.link.submitProject': 'Submit project',
      'footer.link.employerForm': 'Company registration',
      'footer.bottom.org': 'START POINT, University of Minho Students’ Union (2026)',
      'footer.bottom.terms': 'Terms',
      'footer.bottom.privacy': 'Privacy',
      'footer.bottom.cities': 'Braga and Guimarães',

      // Notification Drawer
      'notif.aria': 'Notifications center',
      'notif.title': 'Notifications',
      'notif.status': 'Real-time alerts',
      'notif.closeAria': 'Close notifications',
      'notif.desktopLabel': 'Desktop notifications',
      'notif.enableBtn': 'Enable on PC',

      // Auth Modal
      'authModal.closeAria': 'Close sign-in window',
      'authModal.title': 'Sign in to START POINT',
      'authModal.sub': 'University of Minho Students’ Union (AAUMinho)',
      'authModal.google': 'Continue with Google',
      'authModal.divider': 'or with email',
      'authModal.tabsAria': 'Authentication mode',
      'authModal.tabLogin': 'Sign in',
      'authModal.tabRegister': 'Create account',
      'authModal.login.idLabel': 'Email or student number',
      'authModal.login.idPlaceholder': 'e.g., a104582@alunos.uminho.pt',
      'authModal.login.passLabel': 'Password',
      'authModal.login.passPlaceholder': 'Enter your password',
      'authModal.login.showPassAria': 'Show password',
      'authModal.login.forgot': 'Forgot password?',
      'authModal.login.submit': 'Sign in',
      'authModal.reg.nameLabel': 'Full name *',
      'authModal.reg.namePlaceholder': 'e.g., John Doe',
      'authModal.reg.ageLabel': 'Age *',
      'authModal.reg.studentNumLabel': 'Student number *',
      'authModal.reg.emailLabel': 'Email *',
      'authModal.reg.passLabel': 'Password *',
      'authModal.reg.passPlaceholder': 'Minimum 6 characters',
      'authModal.reg.courseLabel': 'Degree *',
      'authModal.reg.interestsLabel': 'Areas of interest *',
      'authModal.reg.prefEmail': 'Email alerts for my areas',
      'authModal.reg.prefPc': 'Desktop notifications',
      'authModal.reg.legalHtml': 'I accept the <a href="termos.html" target="_blank" rel="noopener">Terms &amp; Conditions</a> and the <a href="privacidade.html" target="_blank" rel="noopener">Privacy Policy</a>.',
      'authModal.reg.submit': 'Create account',
      'authModal.gon.title': 'Complete registration & GDPR consent',
      'authModal.gon.desc': 'Since this is your first Google sign-in, please fill in your academic details and confirm your consent before we create your account.',
      'authModal.gon.emailLabel': 'Google email',
      'authModal.gon.legalHtml': 'I have read and accept the <a href="termos.html" target="_blank" rel="noopener">Terms &amp; Conditions</a> and the <a href="privacidade.html" target="_blank" rel="noopener">Privacy Policy</a> (GDPR).',
      'authModal.gon.submit': 'Complete account',
      'authModal.demo.label': 'Local preview mode:',
      'authModal.demo.student': 'Student (demo)',
      'authModal.demo.admin': 'Admin (demo)',

      // v15: QR PNG, About video, facilities carousels, podcasts and toasts
      'qr.downloadPng': 'Save QR Code (PNG)',
      'qr.offlineHint': 'Save this image on your phone to show offline at the event.',
      'about.video.watch': 'Watch intro video',
      'facilities.heading.gip': 'GIP Facilities',
      'facilities.heading.liftoff': 'Liftoff Facilities',
      'facilities.prev': 'Previous',
      'facilities.next': 'Next',
      'facilities.pause': 'Pause',
      'facilities.resume': 'Resume',
      'media.podcast.open': 'Listen / Open episode',
      'media.video.open': 'Watch video',
      'media.drive.hint': 'Supports YouTube, Vimeo, Spotify or Google Drive links.',
      'toast.enroll.title': 'Registration confirmed',
      'toast.enroll.body': 'This activity has been linked to your Universal QR Code.',
      'toast.cancel.title': 'Registration cancelled',
      'toast.cancel.body': 'Your spot has been removed from your Universal QR Code.',
      'toast.profile.saved': 'Profile updated successfully.',
      'toast.photo.saved': 'Profile photo updated.',
      'toast.qr.saved': 'QR Code card saved as PNG.'
    }
  };

  // Traduções EN para os dados estruturados de js/data.js (sem alterar IDs nem dados no Firestore)
  const DATA_EN = {
    area: {
      'software-ai': 'Software, Data & AI',
      'empreendedorismo': 'Entrepreneurship & Startups',
      'engenharia-ind': 'Engineering & Industry 4.0',
      'gestao-estrategia': 'Management, Business & Strategy',
      'financas-consultoria': 'Finance, Audit & Consulting',
      'marketing-growth': 'Digital Marketing & Communications',
      'ux-produto': 'Product Design, UX/UI & Fashion',
      'biotech-saude': 'Biotechnology, Health & Sciences',
      'sustentabilidade': 'Sustainability, Energy & Construction',
      'direito-rh': 'Law, People & Talent'
    },
    courseGroup: {
      'Escola de Engenharia (Gualtar e Azurém)': 'School of Engineering (Gualtar & Azurém)',
      'Escola de Economia e Gestão (EEG)': 'School of Economics and Management (EEG)',
      'Escola de Ciências, Direito, Letras e Psicologia': 'Schools of Sciences, Law, Letters & Psychology'
    },
    activity: {
      'act-startup-point': {
        category: 'Entrepreneurship',
        date: 'September 24 to October 21',
        time: 'After hours, 18:00',
        location: 'Startup Braga and Gualtar Campus',
        highlight: 'Pre-acceleration program, +€1,000 in prizes',
        speaker: 'Startup Braga Mentors & UMinho Alumni Founders',
        description: 'Intensive pre-acceleration program for academic teams. Problem validation, business model design, customer discovery and final pitch preparation.'
      },
      'act-setup-idea': {
        category: 'Entrepreneurship',
        date: 'October 28 to November 17',
        time: 'Wednesdays & Fridays, 17:30',
        location: 'Setup Guimarães and Azurém Campus',
        highlight: 'Idea validation and prototyping',
        speaker: 'Setup Guimarães Incubator',
        description: 'Hands-on journey for students looking to turn an early idea into a viable project, from market analysis to the first prototype.'
      },
      'act-mostra-braga': {
        title: 'START POINT Summit: Braga Career Fair',
        category: 'Career Fair',
        date: 'October 20–21',
        time: '10:00 to 18:00',
        location: 'Gualtar Sports Hall',
        highlight: 'Free admission in the 18th edition',
        speaker: 'Gold, Silver & Bronze Partners in Gualtar',
        description: 'Two days of direct contact between students and recruiting teams at the Gualtar Sports Hall, featuring booths, talks and career sessions.'
      },
      'act-demo-day': {
        category: 'Pitch & Investment',
        date: 'October 21',
        time: '15:30 to 17:45',
        location: 'Main Auditorium, Gualtar Sports Hall',
        highlight: 'Final pitch before jury and investors',
        speaker: 'Investor Jury, Startup Braga & AAUMinho',
        description: 'Public presentation of finalist academic ventures before investors, corporate partners and the university community.'
      },
      'act-speed-interviews': {
        title: 'Speed Interviews: Direct Recruiting',
        category: 'Career',
        city: 'Braga & Guimarães',
        date: 'October 20 & November 18',
        time: '11:00 to 16:30 (10-min sessions)',
        location: 'Interview Lounge (Gualtar & Multiusos)',
        highlight: '1-on-1 interview with talent teams',
        speaker: 'Partner Companies Recruiting Teams',
        description: 'Short structured interviews with recruiters for curricular internships, company theses and junior opportunities.'
      },
      'act-mentoring-point': {
        category: 'Mentoring',
        city: 'Braga & Online',
        date: 'October 15–21',
        time: '14:00 to 18:00',
        location: 'AAUMinho Mentoring Room / Hybrid',
        highlight: '1-on-1 guidance with founders and alumni',
        speaker: 'UMinho Alumni Executives & Founders',
        description: '25-minute individual sessions focused on career guidance, strategic portfolio review or venture validation.'
      },
      'act-workshop-prep': {
        title: 'Get Ready for the Summit',
        category: 'Training',
        date: 'October 12–16',
        time: '18:30 to 20:00',
        location: 'START POINT live stream',
        highlight: 'Training cycle with AAUMinho certificate',
        speaker: 'Career Development Specialists',
        description: 'Online workshops focused on building a technical CV, LinkedIn presence and clear communication in recruiting processes.'
      },
      'act-mostra-guimaraes': {
        title: 'START POINT Summit: Guimarães Career Fair',
        category: 'Career Fair',
        date: 'November 18',
        time: '10:00 to 18:00',
        location: 'Multiusos de Guimarães',
        highlight: 'Industrial and tech organizations in Guimarães',
        speaker: 'Bosch, Continental, ZF Lifetec, Grupo Casais, Addvolt & Partners',
        description: 'Annual meeting in Guimarães connecting UMinho students with leading companies in engineering, industry, mobility and innovation.'
      },
      'tr-gestao-projetos': {
        title: 'Academic & Student Project Management',
        category: 'Training',
        scopeLabel: 'Internal',
        date: 'October 6',
        time: '18:00 to 20:00',
        location: 'AAUMinho HQ, Gualtar Campus',
        highlight: 'Internal AAUMinho training with certificate',
        speaker: 'AAUMinho Training Board',
        description: 'Practical methodologies for planning, time management, goal setting and team coordination in student clubs and academic projects.'
      },
      'tr-lideranca-equipas': {
        title: 'Leadership & Team Dynamics',
        category: 'Training',
        scopeLabel: 'Internal',
        date: 'October 29',
        time: '17:30 to 19:30',
        location: 'Azurém Campus, Guimarães',
        highlight: 'Internal training designed for student teams',
        speaker: 'Certified AAUMinho Trainers',
        description: 'Interactive session focused on collaborative leadership, constructive feedback, conflict resolution and clear communication.'
      },
      'tr-prepara-summit': {
        title: 'Get Ready for the Summit Online',
        category: 'Training',
        scopeLabel: 'External',
        date: 'October 12–16',
        time: '18:30 to 20:00',
        location: 'START POINT live stream',
        highlight: 'Open to the community with certificate',
        speaker: 'Recruiting & Career Development Specialists',
        description: 'Practical sessions to craft a competitive CV, optimize LinkedIn and prepare your first pitch to recruiters at the Career Fair.'
      },
      'tr-pitch-investidores': {
        title: 'Communication & Investor Pitching',
        category: 'Training',
        scopeLabel: 'External',
        date: 'October 14',
        time: '18:00 to 20:30',
        location: 'Startup Braga & Gualtar Campus',
        highlight: 'External training open to students and alumni',
        speaker: 'Startup Braga Mentors & Communications Experts',
        description: 'How to structure a compelling narrative, defend key metrics and present tech or business ventures to juries and investors.'
      },
      'tr-ferramentas-digitais': {
        title: 'Digital Tools & Workplace Productivity',
        category: 'Training',
        scopeLabel: 'External',
        date: 'November 10',
        time: '18:00 to 19:45',
        location: 'START POINT live stream',
        highlight: 'Free access with QR check-in',
        speaker: 'Tech & Industry Guests',
        description: 'Modern practices for digital organization, lightweight automation, data analysis and remote collaboration for early-career talent.'
      },
      'gip-cv-clinic': {
        title: 'CV & LinkedIn Clinic',
        city: 'Braga & Guimarães',
        date: 'Ongoing sessions by appointment',
        time: 'Business hours',
        location: 'Gualtar & Azurém Campuses',
        description: 'One-on-one CV and LinkedIn profile review with direct feedback to strengthen your internship and first-job applications.'
      },
      'gip-entrevistas': {
        title: 'Job Interview Preparation',
        city: 'Braga & Online',
        date: 'Semester & pre-Summit cycle',
        time: 'TBA per session',
        location: 'AAUMinho & online stream',
        description: 'Mock individual and group interviews to build confidence and clarity when speaking with recruiters.'
      },
      'gip-sisgip': {
        title: 'Career Guidance & Job Alerts',
        city: 'Braga & Guimarães',
        date: 'Full academic year',
        time: 'By appointment',
        location: 'GIP AAUMinho',
        description: 'Access employability guidance, application support and targeted job and internship announcements.'
      },
      'gip-direitos-laborais': {
        title: 'Labor Rights & Employment Law Session',
        date: 'Regular editions',
        time: '18:30',
        location: 'AAUMinho online stream',
        description: 'Practical guidance on employment contracts, professional internships, freelancing and taxes at the start of your career.'
      },
      'lo-working-ideas': {
        city: 'Braga & Guimarães',
        date: 'Annual editions',
        time: 'After hours',
        location: 'AAUMinho HQ & Azurém Campus',
        description: 'Hands-on ideation workshops, value proposition design and rapid problem validation with close mentoring.'
      },
      'lo-take-share': {
        date: 'Monthly sessions',
        time: '18:00',
        location: 'AAUMinho HQ',
        description: 'Open conversations with entrepreneurs and UMinho alumni on product, funding, team and lessons learned.'
      },
      'lo-innovation-day': {
        city: 'Braga & Guimarães',
        date: 'Annual edition',
        time: 'Full day',
        location: 'University of Minho Campuses',
        description: 'A full day dedicated to solving real innovation challenges in teams with mentors and corporate partners.'
      },
      'lo-to-market': {
        city: 'Braga & Online',
        date: 'After initial validation',
        time: 'Mentoring sessions',
        location: 'Liftoff AAUMinho & partner network',
        description: 'Structured support for moving from prototype to market, covering pitch, business model and incubation readiness.'
      }
    },
    gipService: {
      'srv-empregabilidade': {
        title: 'Employability support',
        description: 'Individual guidance to define career goals, transition to the job market and actively search for opportunities.'
      },
      'srv-cv-linkedin': {
        title: 'CV & LinkedIn optimization',
        description: 'Practical review of your CV and LinkedIn profile focusing on clarity, structure and recruiting fit.'
      },
      'srv-entrevistas': {
        title: 'Interview preparation',
        description: 'Mock interviews and communication coaching for in-person, online and Speed Interview sessions.'
      },
      'srv-ofertas': {
        title: 'Job & internship postings',
        description: 'Regular sharing of curricular and professional internships, company theses and junior roles with the UMinho community.'
      },
      'srv-legislacao': {
        title: 'Labor law guidance',
        description: 'Helpful guidance on contract types, worker rights and duties, professional internships and your first job.'
      }
    },
    liftoffProgram: {
      'prog-working-ideas': {
        stage: 'Ideation',
        description: 'Program designed to help student teams turn early ideas into clear, user-tested value propositions.'
      },
      'prog-to-market': {
        stage: 'Go-to-market',
        description: 'Guidance focused on commercial structure, revenue model validation and market-entry readiness.'
      },
      'prog-take-share': {
        stage: 'Community',
        description: 'Informal experience-sharing sessions with founders, alumni and experts on real challenges of building ventures.'
      },
      'prog-startup-point': {
        stage: 'Pre-acceleration',
        description: 'Joint program with Startup Braga guiding academic teams up to the START POINT Summit Demo Day.'
      },
      'prog-innovation-day': {
        stage: 'Open innovation',
        description: 'Initiative connecting university talent, companies and real-world technological challenges.'
      }
    },
    media: {
      'med-video-summit': {
        title: 'Editorial recap: START POINT Summit Braga & Guimarães',
        caption: 'Reserved slot for the official 18th edition video. Upload an MP4 file or link a YouTube/Vimeo video in the Admin Studio.',
        city: 'Braga & Guimarães',
        date: 'October & November 2026',
        duration: 'Pending upload'
      },
      'med-video-demoday': {
        title: 'Startup Point Demo Day: final pitch',
        caption: 'Ready to publish the Demo Day recording and finalist team presentations in Gualtar.',
        date: 'October 21, 2026',
        duration: 'Pending upload'
      },
      'med-video-innovation': {
        title: 'Innovation Day x Startup Braga',
        caption: 'Editorial space for mentoring highlights, workshops and innovation challenges between students and companies.',
        category: 'Entrepreneurship',
        date: '2026 Edition',
        duration: 'Pending upload'
      },
      'med-podcast-carreiras': {
        title: 'Episode 1: Preparing your first internship interview',
        caption: 'GIP and START POINT career podcast slot, ready for MP3 upload or Spotify link in the Admin Studio.',
        duration: 'Pending upload'
      },
      'med-podcast-liftoff': {
        title: 'Episode 2: From academic idea to first customer',
        caption: 'Planned conversation with the Liftoff team about pre-acceleration programs and idea validation at UMinho.',
        duration: 'Pending upload'
      },
      'med-mag-18edicao': {
        title: 'START POINT Digital Magazine: 18th edition',
        caption: 'Ready to publish the official PDF featuring the schedule, participating companies and Summit highlights.',
        city: 'Braga & Guimarães',
        duration: 'PDF pending upload'
      },
      'med-mag-guia': {
        title: 'GIP & Liftoff Career Guide',
        caption: 'Editorial slot for the practical PDF guide on CVs, interviews, internships and university entrepreneurship.',
        duration: 'PDF pending upload'
      }
    },
    testimonial: {
      'test-luis-1': {
        quote: 'We do not only want to show you opportunities you already know exist; we want to help you discover the ones you did not even know you were looking for.',
        role: 'President of AAUMinho',
        source: 'University of Minho'
      },
      'test-luis-2': {
        quote: 'The Summit has been growing and establishing itself as a benchmark event regionally and nationally. It proves the impact a few dozen young people can have on their community.',
        role: 'President of AAUMinho',
        source: 'University of Minho'
      },
      'test-luis-3': {
        quote: 'It is a starting point that will take a different shape for every student who walks through its doors.',
        role: 'President of AAUMinho',
        source: 'University of Minho'
      },
      'test-aaum-sofia': {
        quote: 'Sofia leads the Entrepreneurship Office and is the person who turns dreams into real projects.',
        role: 'About Sofia Pereira & Liftoff'
      },
      'test-aaum-flavia': {
        quote: 'Flávia leads the Career & Employability Office and is the person who will make your CV shine.',
        role: 'About Flávia Faria & GIP'
      },
      'test-reitoria': {
        quote: 'In the critical transition from education to working life, the initiative strengthens academia’s role in building direct bridges with the business community.',
        author: 'Rectorate of the University of Minho',
        role: 'Institutional'
      }
    },
    internship: {
      'int-bosch-ai': {
        role: 'Curricular / Summer Internship: AI & Computer Vision Mobility',
        modality: 'Hybrid',
        type: 'Paid internship (6 months)',
        stipend: '€950 / month + meal allowance',
        postedAt: '2 hours ago',
        description: 'Join Bosch’s engineering and innovation team in Braga to develop intelligent perception algorithms in partnership with UMinho.'
      },
      'int-startupbraga-venture': {
        modality: 'On-site / Hybrid',
        type: 'Part-time internship (20h/week)',
        stipend: '€650 / month',
        postedAt: 'Today',
        description: 'Operational support for tech startups incubated in Braga, pre-acceleration programs and KPI preparation for funding rounds.'
      },
      'int-ebankit-ux': {
        modality: 'Hybrid',
        type: 'Professional / summer internship',
        stipend: '€900 / month',
        postedAt: 'Yesterday',
        description: 'Design interfaces and design systems for omnichannel digital banking platforms with an international footprint.'
      },
      'int-dst-sustentabilidade': {
        role: 'Engineering, Energy & Sustainable Construction Trainee',
        modality: 'On-site',
        type: 'Trainee program (9 months)',
        stipend: '€1,150 / month',
        postedAt: '1 day ago',
        description: 'Contribute to sustainable engineering, energy efficiency and industrialized construction projects at one of the region’s largest groups.'
      },
      'int-infineon-chips': {
        city: 'Porto / Hybrid',
        modality: 'Hybrid',
        type: 'Curricular internship / thesis',
        stipend: '€880 / month',
        postedAt: '2 days ago',
        description: 'Develop and validate embedded systems and energy-efficient semiconductors for industrial and automotive applications.'
      },
      'int-kpmg-advisory': {
        modality: 'Hybrid',
        type: 'Summer internship (July to September)',
        stipend: '€920 / month',
        postedAt: '3 days ago',
        description: 'Join multidisciplinary teams working on financial advisory, company valuation and strategic transformation.'
      },
      'int-accenture-growth': {
        modality: 'Hybrid',
        type: 'Curricular / professional internship',
        stipend: '€950 / month',
        postedAt: '3 days ago',
        description: 'Plan and execute data-driven digital strategies and brand positioning from the Braga innovation center.'
      },
      'int-biotech-aimen': {
        role: 'Bioengineering & Advanced Materials for Health (R&D)',
        city: 'Braga / Northern Cooperation',
        modality: 'Hybrid',
        type: 'R&D internship grant',
        stipend: '€980 / month',
        postedAt: '4 days ago',
        description: 'Experimental research in biomedical devices, laser processing and new functional materials.'
      },
      'int-casais-people': {
        role: 'Talent Acquisition, Employer Branding & Legal Intern',
        modality: 'On-site / Hybrid',
        type: 'Curricular / summer internship',
        stipend: '€820 / month',
        postedAt: '5 days ago',
        description: 'Support university recruiting programs, young talent development and legal compliance.'
      },
      'Founder-in-Residence Junior & Product Builder': {
        modality: 'Hybrid (flexible hours)',
        type: 'AAUMinho Entrepreneurship Grant',
        stipend: '€850 / month',
        postedAt: 'Published just now',
        description: 'New offer published: join a tech spin-off born at the University of Minho during its international product launch.'
      },
      'AI Software Engineer Summer Intern': {
        modality: 'Hybrid',
        type: 'Paid summer internship',
        stipend: '€1,000 / month',
        postedAt: 'Published just now',
        description: 'New opening for UMinho students focused on software engineering and artificial intelligence applied to mobility.'
      },
      'Brand Strategy & Digital Communication Intern': {
        city: 'Braga / Remote',
        modality: 'Flexible remote',
        type: 'Part-time internship (20h/week)',
        stipend: '€600 / month',
        postedAt: 'Published just now',
        description: 'New opportunity for students in communication, marketing and digital design.'
      },
      'Junior Sustainability & CleanTech Analyst': {
        modality: 'Hybrid',
        type: 'Curricular internship / thesis',
        stipend: '€900 / month',
        postedAt: 'Published just now',
        description: 'Opportunity at a university-born tech scaleup specializing in transport electrification.'
      }
    },
    company: {
      'Bosch': { city: 'Guimarães & Braga', sector: 'Mobility, AI & Electronics' },
      'dstgroup': { city: 'Braga & Guimarães', sector: 'Engineering, Energy & Innovation' },
      'Startup Braga': { sector: 'Innovation Hub & Pre-Acceleration' },
      'Setup Guimarães': { sector: 'Startup Incubation & Industry' },
      'Accenture': { sector: 'Technology, Cloud & Digital Strategy' },
      'Continental': { city: 'Braga & Guimarães', sector: 'Automotive Engineering & Industry 4.0' },
      'ebankIT': { sector: 'Fintech & Digital Product' },
      'Infineon': { sector: 'Semiconductors & Embedded Systems' },
      'KPMG': { sector: 'Consulting, Corporate Finance & Audit' },
      'Grupo Casais': { sector: 'Sustainable Construction & Talent' },
      'Addvolt': { sector: 'CleanTech Scaleup & Energy' },
      'AIMEN': { city: 'Braga & Guimarães', sector: 'Biotech, Laser & R&D Materials' }
    },
    milestone: {
      'm-profile': { title: 'Academic Profile Set Up', desc: 'Complete registration with student number, degree and areas of interest.' },
      'm-activity': { title: 'Official Program Registration', desc: 'Confirmed spot in a session, workshop or career fair.' },
      'm-venture': { title: 'Entrepreneurial Initiative', desc: 'Enrolled in Startup Point, Setup Your Idea or submitted a project.' },
      'm-internship': { title: 'Job Market Connection', desc: 'Internship application submitted through the platform.' },
      'm-stand': { title: 'On-site Booth Check-in', desc: 'Attendance verified via QR code with a partner company.' }
    },
    distinction: {
      'd-member': { title: 'Accredited Student', desc: 'Verified academic profile on the platform.' },
      'd-founder': { title: 'Entrepreneurial Track', desc: 'Active participation in startup creation programs.' },
      'd-network': { title: 'Corporate Presence', desc: 'Verified in-person check-in at partner booths.' },
      'd-career': { title: 'Qualified Candidate', desc: 'Formal application submitted on the Internships Board.' },
      'd-complete': { title: 'Full Passport', desc: 'All 5 journey milestones completed.' }
    },
    privilege: {
      'priv-linkedin': { category: 'Career', title: 'Executive LinkedIn Portrait', stock: 'Available on site', desc: 'Professional photo session at the AAUMinho institutional booth.' },
      'priv-fasttrack': { category: 'Recruiting', title: 'Priority Scheduling: Speed Interviews', stock: 'Subject to availability', desc: 'Early access to time slots with Gold and Premium partners.' },
      'priv-cert': { category: 'Institutional', title: 'Official AAUMinho Participation Certificate', stock: 'Digital issue', desc: 'Institutional statement listing attended sessions and activities.' },
      'priv-mentoria': { category: 'Entrepreneurship', title: '1-on-1 Mentoring Session: Startup Braga', stock: 'By appointment', desc: 'Private 30-minute meeting to validate a project or career plan.' },
      'priv-kit': { category: '18th Edition', title: 'Official START POINT x AAUMinho Kit', stock: 'While supplies last', desc: 'Official embroidered 18th edition item reserved for complete passports.' }
    },
    faq: [
      {
        q: 'What is START POINT Summit?',
        a: 'START POINT is the largest employment, entrepreneurship and training event and platform in Northern Portugal, organized by the University of Minho Students’ Union (AAUMinho).'
      },
      {
        q: 'How do internship email alerts work?',
        a: 'During sign-up you pick your degree and areas of interest. Whenever an organization posts an offer, you receive an email and desktop notification only if the area matches your profile.'
      },
      {
        q: 'Are activities and Career Fairs free to attend?',
        a: 'Yes. Attendance at the Braga and Guimarães Career Fairs, workshops and pre-acceleration programs (Startup Point and Setup Your Idea) is free. Academy 2.0 external tracks use a symbolic deposit refunded upon QR check-in.'
      },
      {
        q: 'What is the START POINT Academic Passport for?',
        a: 'The Passport automatically tracks your registrations, booth check-ins and applications, unlocking priority Speed Interviews, mentoring sessions and an official AAUMinho certificate.'
      },
      {
        q: 'Can students from outside the University of Minho participate?',
        a: 'Yes. Although organized by AAUMinho, START POINT is open to students and recent graduates from other higher education institutions.'
      },
      {
        q: 'How can a company attend or post internships?',
        a: 'Through the company registration form available in the footer and the Companies section, or by emailing startpoint@aaum.pt.'
      }
    ],
    school: {
      'Escola de Engenharia (EEUM)': 'School of Engineering (EEUM)',
      'Escola de Economia e Gestão (EEG)': 'School of Economics & Management (EEG)',
      'Escola de Ciências (ECUM)': 'School of Sciences (ECUM)',
      'Instituto de Ciências Sociais e Letras': 'Institute of Social Sciences & Letters',
      'Escola de Direito e Psicologia': 'Schools of Law & Psychology'
    },
    gipMeta: {
      name: 'GIP: Career & Employability Office',
      locations: 'Gualtar Campus (Braga) and Azurém Campus (Guimarães)',
      mission: 'AAUMinho’s Career & Employability Office connects University of Minho students and recent graduates with the job market, offering hands-on career guidance, recruiting tools and direct links to employers.'
    },
    liftoffMeta: {
      name: 'Liftoff: Entrepreneurship Office',
      locations: 'AAUMinho HQ (Braga) and Azurém Campus (Guimarães)',
      mission: 'Liftoff fosters entrepreneurship and innovation at the University of Minho, supporting students in validating ideas, building projects and connecting with incubators, mentors and investors.'
    },
    teamRole: {
      'Responsável pelo Gabinete de Inserção Profissional': 'Head of the Career & Employability Office (GIP)',
      'Responsável pelo Gabinete de Empreendedorismo Liftoff': 'Head of the Liftoff Entrepreneurship Office',
      'Vice-presidente AAUMinho': 'AAUMinho Vice President',
      'Direção AAUMinho': 'AAUMinho Board'
    },
    teamNote: {
      'No gabinete desde 2017': 'At the office since 2017',
      'No gabinete desde 2010': 'At the office since 2010',
      'Carreiras: Emprego, Empreendedorismo e Formação': 'Careers: Employment, Entrepreneurship & Training',
      'Emprego e Empreendedorismo': 'Employment & Entrepreneurship',
      'Formação': 'Training'
    }
  };

  let currentLang = 'pt';

  function readSavedLang() {
    try {
      const saved = global.localStorage.getItem(STORAGE_KEY);
      return saved === 'en' ? 'en' : 'pt';
    } catch (_e) {
      return 'pt';
    }
  }

  function t(key) {
    const table = DICT[currentLang] || DICT.pt;
    return table[key] !== undefined ? table[key] : (DICT.pt[key] !== undefined ? DICT.pt[key] : key);
  }

  function tr(pt, en) {
    return currentLang === 'en' ? en : pt;
  }

  function localize(kind, item, keyOverride) {
    if (currentLang !== 'en' || !item) return item;
    const map = DATA_EN[kind];
    if (!map) return item;
    const key = keyOverride !== undefined ? keyOverride : (item.id || item.name);
    let patch = key !== undefined ? map[key] : null;
    if (!patch && kind === 'internship') {
      patch = (item.seedKey && map[item.seedKey]) || (item.role && map[item.role]) || null;
    }
    if (!patch) return item;
    const merged = Object.assign({}, item, patch);
    if (kind === 'internship' && item.postedAt === 'Publicada agora') {
      merged.postedAt = 'Published just now';
    }
    return merged;
  }

  function getAreaLabelEn(areaId, fallback) {
    if (currentLang === 'en' && DATA_EN.area[areaId]) return DATA_EN.area[areaId];
    return fallback || areaId;
  }

  function getCourseGroupLabel(ptGroup) {
    if (currentLang === 'en' && DATA_EN.courseGroup[ptGroup]) return DATA_EN.courseGroup[ptGroup];
    return ptGroup;
  }

  function getTeamMember(member) {
    if (currentLang !== 'en' || !member) return member;
    return Object.assign({}, member, {
      role: DATA_EN.teamRole[member.role] || member.role,
      note: DATA_EN.teamNote[member.note] || member.note
    });
  }

  function getFaq(faq, index) {
    if (currentLang !== 'en' || !faq) return faq;
    const patch = DATA_EN.faq[index];
    return patch ? Object.assign({}, faq, patch) : faq;
  }

  function getSchoolName(ptName) {
    if (currentLang === 'en' && DATA_EN.school[ptName]) return DATA_EN.school[ptName];
    return ptName;
  }

  function getOfficeMeta(officeKey, raw) {
    if (currentLang !== 'en' || !raw) return raw;
    const patch = officeKey === 'gip' ? DATA_EN.gipMeta : officeKey === 'liftoff' ? DATA_EN.liftoffMeta : null;
    return patch ? Object.assign({}, raw, patch) : raw;
  }

  function applyMeta() {
    const doc = global.document;
    if (!doc) return;
    const m = META[currentLang] || META.pt;
    doc.title = m.title;
    const setMeta = (selector, attr, val) => {
      const el = doc.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };
    setMeta('meta[name="description"]', 'content', m.description);
    setMeta('meta[property="og:locale"]', 'content', m.ogLocale);
    setMeta('meta[property="og:title"]', 'content', m.ogTitle);
    setMeta('meta[property="og:description"]', 'content', m.ogDescription);
    setMeta('meta[name="twitter:description"]', 'content', m.twDescription);
  }

  function applyTranslations() {
    const doc = global.document;
    if (!doc) return;
    doc.documentElement.lang = currentLang === 'en' ? 'en' : 'pt-PT';
    applyMeta();

    doc.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key) return;
      const val = t(key);
      if (val !== undefined) el.textContent = val;
    });

    doc.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (!key) return;
      const val = t(key);
      if (val !== undefined) el.innerHTML = val;
    });

    doc.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (!key) return;
      el.setAttribute('placeholder', t(key));
    });

    doc.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (!key) return;
      el.setAttribute('aria-label', t(key));
    });

    doc.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (!key) return;
      el.setAttribute('title', t(key));
    });

    doc.querySelectorAll('[data-i18n-alt]').forEach((el) => {
      const key = el.getAttribute('data-i18n-alt');
      if (!key) return;
      el.setAttribute('alt', t(key));
    });

    doc.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const active = btn.getAttribute('data-lang-btn') === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function setLang(lang) {
    const next = lang === 'en' ? 'en' : 'pt';
    const changed = next !== currentLang;
    currentLang = next;
    try {
      global.localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_e) {
      // ignorar
    }
    applyTranslations();
    if (changed && typeof global.dispatchEvent === 'function') {
      try {
        global.dispatchEvent(new CustomEvent('startpoint:langchange', { detail: { lang: currentLang } }));
      } catch (_e) {
        // ignorar
      }
    }
  }

  function init() {
    currentLang = readSavedLang();
    applyTranslations();
    return currentLang;
  }

  global.StartPointI18n = {
    init,
    setLang,
    getLang: () => currentLang,
    t,
    tr,
    localize,
    getAreaLabelEn,
    getCourseGroupLabel,
    getTeamMember,
    getFaq,
    getSchoolName,
    getOfficeMeta,
    applyTranslations
  };
})(window);
