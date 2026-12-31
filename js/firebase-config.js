// Configuracao Firebase: START POINT 2.0 (AAUMinho)
// Substitua os valores abaixo pelos dados reais do seu projeto Firebase
// (Definicoes do Projeto > As suas apps > Aplicacao Web).
// Enquanto mantiver os placeholders, a aplicacao funciona em modo local de pre-visualizacao.

window.STARTPOINT_LEGAL_VERSION = '2026-12-28';

window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyAjb3sOsOV7zJmcqW77iJpELMbO9avdHnM',
  authDomain: 'aauminho-c0262.firebaseapp.com',
  projectId: 'aauminho-c0262',
  storageBucket: 'aauminho-c0262.firebasestorage.app',
  messagingSenderId: '215452149008',
  appId: '1:215452149008:web:59e2f942e645b1cdeef195',
  measurementId: 'G-EP08WEJ50Q'
};

window.isFirebaseConfigured = function isFirebaseConfigured() {
  const cfg = window.FIREBASE_CONFIG;
  if (!cfg || typeof cfg !== 'object') return false;
  const required = ['apiKey', 'authDomain', 'projectId', 'storageBucket', 'appId'];
  return required.every((key) => {
    const val = String(cfg[key] || '').trim();
    return val.length > 0 && !val.includes('REPLACE_WITH_');
  });
};
