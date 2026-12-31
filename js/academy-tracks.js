// Modulo START POINT Academy 2.0 (PAO 2027) e logica de caucao simbolica devolvida mediante presenca
(function initAcademyTracks(global) {
  'use strict';

  const TRACKS = [
    {
      id: 'ia',
      code: '01',
      title: 'IA Aplicada',
      titleEn: 'Applied AI',
      depositEur: 5,
      summary: 'Fluxos práticos com inteligência artificial para estudo, investigação e mercado de trabalho.',
      summaryEn: 'Practical AI workflows for study, research and the job market.'
    },
    {
      id: 'literacia-financeira',
      code: '02',
      title: 'Literacia Financeira',
      titleEn: 'Financial Literacy',
      depositEur: 5,
      summary: 'Gestão de orçamento pessoal, impostos no primeiro emprego, poupança e investimento.',
      summaryEn: 'Personal budgeting, taxes in your first job, saving and investing.'
    },
    {
      id: 'hard-skills',
      code: '03',
      title: 'Hard Skills',
      titleEn: 'Hard Skills',
      depositEur: 5,
      summary: 'Excel avançado, análise de dados, gestão ágil de projetos e ferramentas digitais.',
      summaryEn: 'Advanced Excel, data analysis, agile project management and digital tools.'
    },
    {
      id: 'certificacoes',
      code: '04',
      title: 'Certificações',
      titleEn: 'Certifications',
      depositEur: 10,
      summary: 'Preparação intensiva para certificações técnicas e profissionais valorizadas por recrutadores.',
      summaryEn: 'Intensive preparation for technical and professional certifications valued by recruiters.'
    },
    {
      id: 'inclusiva',
      code: '05',
      title: 'Academy Inclusiva: Working in Portugal',
      titleEn: 'Inclusive Academy: Working in Portugal',
      depositEur: 0,
      summary: 'Sessões bilingues (PT/EN) sobre contratação, vistos, cultura laboral e integração para estudantes internacionais.',
      summaryEn: 'Bilingual (PT/EN) sessions on hiring, visas, workplace culture and integration for international students.'
    }
  ];

  function getTracks(lang) {
    const isEn = lang === 'en';
    return TRACKS.map((tr) => ({
      id: tr.id,
      code: tr.code,
      title: isEn && tr.titleEn ? tr.titleEn : tr.title,
      depositEur: tr.depositEur,
      summary: isEn && tr.summaryEn ? tr.summaryEn : tr.summary
    }));
  }

  function getDepositLabel(trainingItem, lang) {
    const eur = Number(trainingItem && trainingItem.depositEur);
    if (!Number.isFinite(eur) || eur <= 0) {
      return lang === 'en' ? 'Free access' : 'Acesso gratuito';
    }
    return lang === 'en'
      ? eur + '€ refundable deposit (returned upon QR check-in)'
      : 'Caução simbólica de ' + eur + '€ (devolvida após presença via QR)';
  }

  function getDepositStatus(trainingId, user) {
    if (!user) return 'none';
    const checkedIn = Array.isArray(user.checkedInActivities) && user.checkedInActivities.includes(trainingId);
    if (checkedIn) return 'refunded';
    const enrolled = Array.isArray(user.enrolledActivities) && user.enrolledActivities.includes(trainingId);
    return enrolled ? 'pending' : 'none';
  }

  global.StartPointAcademy = {
    getTracks,
    getDepositLabel,
    getDepositStatus
  };
})(window);
