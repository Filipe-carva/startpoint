// START POINT 2.0 (AAUMinho) - Logica Principal, Auth Modal e Estudio Admin v2
(function () {
  const UI_STORAGE_KEY = 'startpoint_ui_v4';
  const D = window.STARTPOINT_DATA || {};
  const FS = window.FirebaseService;
  const I18N = () => window.StartPointI18n;
  const getLang = () => (I18N() && I18N().getLang) ? I18N().getLang() : 'pt';
  const L = (pt, en) => (I18N() && I18N().tr) ? I18N().tr(pt, en) : pt;
  const LX = (kind, item, keyOverride) => (I18N() && I18N().localize) ? I18N().localize(kind, item, keyOverride) : item;

  const SVG = {
    calendar: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    pin: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
    users: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    check: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    qr: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM18 18h3v3h-3z"/></svg>',
    mail: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
    phone: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    upload: '<svg class="svg-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    video: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="14" height="12" rx="2"/><polygon points="22 8 16 12 22 16 22 8"/></svg>',
    mic: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>',
    book: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/></svg>',
    external: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    trash: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>',
    eye: '<svg class="svg-icon svg-icon-sm" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
  };

  const ADMIN_SUBTABS = [
    { id: 'overview', label: 'Todo o website' },
    { id: 'checkin', label: 'Check-in QR' },
    { id: 'attendees', label: 'Inscritos & Excel' },
    { id: 'magazines', label: 'Magazines' },
    { id: 'av', label: 'Vídeos e Podcasts' },
    { id: 'events', label: 'Eventos, GIP e Liftoff' },
    { id: 'companies', label: 'Empresas' },
    { id: 'moderation', label: 'Opiniões e Admins' }
  ];

  const ADMIN_TYPES = [
    { id: 'video', label: 'Vídeo', group: 'av', collection: 'media', targetView: 'media', accept: 'video/*,.mp4,.webm,.mov', defaultCover: 'assets/images/act-demo-day.jpg', hint: 'Carrega um vídeo (MP4/WebM) ou cola um link do YouTube ou Vimeo.' },
    { id: 'podcast', label: 'Podcast', group: 'av', collection: 'media', targetView: 'media', accept: 'audio/*,.mp3,.m4a,.wav', defaultCover: 'assets/images/act-workshop-masterclass.jpg', hint: 'Carrega um áudio (MP3/M4A) ou cola um link do Spotify.' },
    { id: 'activity_program', label: 'Atividade Programa', group: 'events', collection: 'activities', targetView: 'activities', accept: 'image/jpeg,image/png,image/webp,image/avif', defaultCover: 'assets/images/hero-summit.jpg', hint: 'Carrega a fotografia de capa para publicar no Programa oficial.' },
    { id: 'activity_gip', label: 'Atividade GIP', group: 'events', collection: 'gip_activities', targetView: 'gip', accept: 'image/jpeg,image/png,image/webp,image/avif', defaultCover: 'assets/images/act-speed-interviews.jpg', hint: 'Publica uma nova sessão diretamente no hub GIP.' },
    { id: 'activity_liftoff', label: 'Atividade Liftoff', group: 'events', collection: 'liftoff_activities', targetView: 'liftoff', accept: 'image/jpeg,image/png,image/webp,image/avif', defaultCover: 'assets/images/act-startup-incubator.jpg', hint: 'Publica uma nova oficina ou desafio diretamente no hub Liftoff.' },
    { id: 'training', label: 'Formação (Interna/Externa)', group: 'events', collection: 'trainings', targetView: 'trainings', accept: 'image/jpeg,image/png,image/webp,image/avif', defaultCover: 'assets/images/act-workshop-masterclass.jpg', hint: 'Publica uma nova formação interna ou externa no separador Formações.' }
  ];

  const defaultUiState = {
    currentView: 'home',
    selectedRegInterests: ['software-ai', 'empreendedorismo'],
    activityFilter: 'all',
    trainingFilter: 'all',
    internshipFilter: 'all',
    companyFilter: 'all',
    mediaFilter: 'all',
    simCursor: 0,
    standCursor: 0,
    pendingEnrollId: null,
    emails: [],
    notifications: []
  };

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function loadUiState() {
    try {
      const raw = localStorage.getItem(UI_STORAGE_KEY);
      if (!raw) return clone(defaultUiState);
      return Object.assign(clone(defaultUiState), JSON.parse(raw));
    } catch (e) {
      return clone(defaultUiState);
    }
  }

  const ui = loadUiState();

  const state = {
    mode: 'local',
    user: null,
    activities: clone(D.activities || []),
    trainings: clone(D.trainings || []),
    internships: clone(D.internships || []),
    gipActivities: clone((D.gip && D.gip.activities) || []),
    liftoffActivities: clone((D.liftoff && D.liftoff.activities) || []),
    companies: clone(D.companies || []),
    media: clone(D.mediaItems || []),
    testimonials: clone(D.testimonials || []),
    adminSubtab: 'overview',
    adminDraft: {
      type: 'video',
      title: '',
      caption: '',
      category: '',
      city: 'Braga',
      scope: 'Interna',
      date: '',
      time: '',
      location: '',
      duration: '',
      externalUrl: '',
      file: null,
      filePreviewUrl: '',
      coverFile: null,
      coverPreviewUrl: ''
    },
    magDraft: {
      title: '',
      caption: '',
      issue: '',
      date: '',
      externalUrl: '',
      pdfFile: null,
      pdfPreviewUrl: '',
      coverFile: null,
      coverPreviewUrl: '',
      lastPublished: null
    }
  };

  let revealObserver = null;
  let quoteTimer = null;
  let quoteIndex = 0;
  let quotePaused = false;
  let quoteBound = false;
  let pendingGoogleOnboarding = false;
  let selectedGonInterests = ['software-ai', 'empreendedorismo'];
  let qrStream = null;
  let qrScanRaf = 0;
  let qrScanBusy = false;
  let lastScannedCode = '';
  let lastScannedAt = 0;
  let checkinTargetType = 'activity';
  let checkinTargetId = '';
  let checkinLogsCache = [];
  let attendeesCache = { users: [], registrations: [], checkins: [], applications: [] };
  let demoAttendeesLoaded = false;
  let attendeesUsersFailed = false;

  function saveUiState() {
    try {
      localStorage.setItem(UI_STORAGE_KEY, JSON.stringify(ui));
    } catch (e) {
      // Ignora restricoes de armazenamento local
    }
  }

  // ==================== SEGURANCA: ESCAPE E URLS ====================
  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeUrl(raw, allowBlobOrData) {
    const val = String(raw || '').trim();
    if (!val) return '';
    if (/^(assets\/|docs\/|termos\.html|privacidade\.html|index\.html)/i.test(val)) {
      return val;
    }
    if (allowBlobOrData) {
      if (/^blob:/i.test(val)) return val;
      if (/^data:(image\/(png|jpe?g|webp|avif)|video\/(mp4|webm|ogg)|audio\/(mpeg|mp3|wav|ogg|mp4|x-m4a)|application\/pdf);base64,/i.test(val)) {
        return val;
      }
    }
    if (/^https?:\/\//i.test(val)) {
      return val;
    }
    return '';
  }

  function safeEmbed(rawUrl) {
    const clean = sanitizeUrl(rawUrl, true);
    if (!clean) return { kind: 'none', embedUrl: '', originalUrl: '' };
    if (FS && typeof FS.parseEmbedUrl === 'function' && /^https?:\/\//i.test(clean)) {
      const parsed = FS.parseEmbedUrl(clean);
      if (parsed && parsed.embedUrl) {
        return {
          kind: parsed.kind || 'link',
          embedUrl: sanitizeUrl(parsed.embedUrl, false),
          originalUrl: sanitizeUrl(parsed.originalUrl || clean, false)
        };
      }
    }
    const yt = clean.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([A-Za-z0-9_-]{11})/);
    if (yt) return { kind: 'youtube', embedUrl: 'https://www.youtube-nocookie.com/embed/' + yt[1], originalUrl: clean };
    const vimeo = clean.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeo) return { kind: 'vimeo', embedUrl: 'https://player.vimeo.com/video/' + vimeo[1], originalUrl: clean };
    const gdrive = clean.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
    if (gdrive) return { kind: 'gdrive', embedUrl: 'https://drive.google.com/file/d/' + gdrive[1] + '/preview', originalUrl: clean };
    const spot = clean.match(/open\.spotify\.com\/(episode|show|track)\/([A-Za-z0-9]+)/);
    if (spot) return { kind: 'spotify', embedUrl: 'https://open.spotify.com/embed/' + spot[1] + '/' + spot[2], originalUrl: clean };
    if (/^data:video\/|\.mp4(\?|$)|\.webm(\?|$)/i.test(clean)) return { kind: 'video', embedUrl: clean, originalUrl: clean };
    if (/^data:audio\/|\.mp3(\?|$)|\.m4a(\?|$)|\.wav(\?|$)/i.test(clean)) return { kind: 'audio', embedUrl: clean, originalUrl: clean };
    if (/^data:application\/pdf|\.pdf(\?|$)/i.test(clean)) return { kind: 'pdf', embedUrl: clean, originalUrl: clean };
    return { kind: 'link', embedUrl: clean, originalUrl: clean };
  }

  function isAdmin() {
    return Boolean(state.user && state.user.isAdmin === true);
  }

  function getAreaLabel(areaId) {
    const found = (D.interestAreas || []).find(a => a.id === areaId);
    const ptLabel = found ? found.label : areaId;
    return (I18N() && I18N().getAreaLabelEn) ? I18N().getAreaLabelEn(areaId, ptLabel) : ptLabel;
  }

  function nowTimeLabel() {
    return new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
  }

  function formatDatePt(isoOrStr) {
    if (!isoOrStr) return '';
    const d = new Date(isoOrStr);
    if (isNaN(d.getTime())) return String(isoOrStr);
    return d.toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' });
  }

  function getInitials(name) {
    return String(name || 'SP')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(p => p.charAt(0).toUpperCase())
      .join('') || 'SP';
  }

  // ==================== REVEAL ANIMATIONS ====================
  function setupRevealObserver() {
    const items = document.querySelectorAll('.reveal-item');
    if (!items.length) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-visible'));
      return;
    }
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    items.forEach(el => {
      if (!el.classList.contains('is-visible')) {
        revealObserver.observe(el);
      }
    });
  }

  function syncNavbarScroll() {
    const nav = document.querySelector('.navbar');
    if (nav) {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    }
  }

  // ==================== INICIALIZACAO ====================
  async function bootstrap() {
    document.documentElement.classList.add('js');
    window.addEventListener('scroll', syncNavbarScroll, { passive: true });
    syncNavbarScroll();
    if (FS && typeof FS.init === 'function') {
      try {
        const res = await FS.init();
        state.mode = res && res.mode ? res.mode : 'local';
        if (res && res.user) {
          state.user = normalizeUser(res.user);
        }
      } catch (e) {
        state.mode = 'local';
      }
    }
    await reloadCollections();
    renderAll();
    if (ui.currentView && document.getElementById('view-' + ui.currentView)) {
      const needsAuth = ui.currentView === 'auth' || ui.currentView === 'passport' || ui.currentView === 'media';
      const startView = needsAuth && !state.user ? 'home' : ui.currentView;
      applyActiveView(startView, false);
    }
    setupRevealObserver();
  }

  function normalizeUser(raw) {
    if (!raw) return null;
    return {
      uid: raw.uid || raw.id || 'usr-local',
      name: raw.name || raw.displayName || 'Utilizador AAUMinho',
      age: raw.age || 21,
      studentNumber: raw.studentNumber || (raw.isAdmin ? 'ADMIN' : 'A104582'),
      email: raw.email || '',
      course: raw.course || (raw.isAdmin ? 'Equipa AAUMinho' : 'Engenharia Informática'),
      interests: Array.isArray(raw.interests) && raw.interests.length ? raw.interests : ['software-ai', 'empreendedorismo'],
      prefEmail: raw.prefEmail !== false,
      prefPc: raw.prefPc !== false,
      isAdmin: raw.isAdmin === true,
      enrolledActivities: Array.isArray(raw.enrolledActivities) ? raw.enrolledActivities : [],
      appliedInternships: Array.isArray(raw.appliedInternships) ? raw.appliedInternships : [],
      visitedStands: Array.isArray(raw.visitedStands) ? raw.visitedStands : [],
      checkedInActivities: Array.isArray(raw.checkedInActivities) ? raw.checkedInActivities : [],
      claimedPrivileges: Array.isArray(raw.claimedPrivileges) ? raw.claimedPrivileges : [],
      completedMilestones: Array.isArray(raw.completedMilestones) && raw.completedMilestones.length ? raw.completedMilestones : ['m-profile'],
      points: Number.isFinite(Number(raw.points)) ? Number(raw.points) : 0,
      photoUrl: raw.photoUrl || readLocalPhoto(raw.uid) || ''
    };
  }

  async function reloadCollections() {
    if (!FS || typeof FS.getCollection !== 'function') return;
    const names = ['activities', 'trainings', 'internships', 'gip_activities', 'liftoff_activities', 'media', 'testimonials', 'companies'];
    const results = await Promise.allSettled(names.map(name => FS.getCollection(name)));
    const [actsRes, trnRes, intsRes, gipRes, loRes, mediaRes, testRes, compRes] = results;

    if (actsRes.status === 'fulfilled' && Array.isArray(actsRes.value) && actsRes.value.length) {
      state.activities = actsRes.value;
    }
    if (trnRes.status === 'fulfilled' && Array.isArray(trnRes.value) && trnRes.value.length) {
      state.trainings = trnRes.value;
    }
    if (intsRes.status === 'fulfilled' && Array.isArray(intsRes.value) && intsRes.value.length) {
      state.internships = intsRes.value;
    }
    if (gipRes.status === 'fulfilled' && Array.isArray(gipRes.value)) {
      state.gipActivities = gipRes.value.length ? gipRes.value : clone((D.gip && D.gip.activities) || []);
    }
    if (loRes.status === 'fulfilled' && Array.isArray(loRes.value)) {
      state.liftoffActivities = loRes.value.length ? loRes.value : clone((D.liftoff && D.liftoff.activities) || []);
    }
    if (mediaRes.status === 'fulfilled' && Array.isArray(mediaRes.value)) {
      state.media = mediaRes.value.length ? mediaRes.value : clone(D.mediaItems || []);
    }
    if (testRes.status === 'fulfilled' && Array.isArray(testRes.value)) {
      state.testimonials = testRes.value.length ? testRes.value : clone(D.testimonials || []);
    }
    if (compRes && compRes.status === 'fulfilled' && Array.isArray(compRes.value)) {
      state.companies = compRes.value.length ? compRes.value : clone(D.companies || []);
    }
  }

  function readLocalPhoto(uid) {
    if (!uid) return '';
    try {
      return localStorage.getItem('startpoint_photo_' + uid) || '';
    } catch (_e) {
      return '';
    }
  }

  function saveLocalPhoto(uid, dataUrl) {
    if (!uid) return;
    try {
      if (dataUrl) localStorage.setItem('startpoint_photo_' + uid, dataUrl);
      else localStorage.removeItem('startpoint_photo_' + uid);
    } catch (_e) {
      // ignora quota cheia
    }
  }

  function togglePasswordVisibility(inputId, btn) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    if (btn) {
      btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      btn.setAttribute('aria-label', show ? 'Ocultar palavra-passe' : 'Mostrar palavra-passe');
      btn.innerHTML = show
        ? '<svg class="svg-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>'
        : '<svg class="svg-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
    }
  }

  function hydrateUser(raw) {
    if (!raw) return null;
    const uid = raw.uid || '';
    const cachedPhoto = readLocalPhoto(uid);
    return {
      ...raw,
      photoUrl: raw.photoUrl || cachedPhoto || ''
    };
  }

  async function persistUserProfile() {
    if (!state.user || !FS || typeof FS.updateUserProfile !== 'function') return { ok: true, localOnly: true };
    if (state.user.photoUrl) saveLocalPhoto(state.user.uid, state.user.photoUrl);
    try {
      await FS.updateUserProfile(state.user.uid, {
        name: state.user.name,
        age: state.user.age,
        studentNumber: state.user.studentNumber,
        course: state.user.course,
        photoUrl: state.user.photoUrl || '',
        interests: state.user.interests,
        prefEmail: state.user.prefEmail,
        prefPc: state.user.prefPc,
        enrolledActivities: state.user.enrolledActivities,
        appliedInternships: state.user.appliedInternships,
        visitedStands: state.user.visitedStands,
        claimedPrivileges: state.user.claimedPrivileges,
        completedMilestones: state.user.completedMilestones
      });
      return { ok: true, localOnly: false };
    } catch (e) {
      return { ok: false, error: e };
    }
  }

  function openAboutVideoModal() {
    let saved = null;
    try {
      const raw = localStorage.getItem('startpoint_about_video_v15');
      if (raw) saved = JSON.parse(raw);
    } catch (e) {
      saved = null;
    }
    const videoItem = state.media.find(m => m.type === 'video' && m.featuredAbout && m.url) ||
      (saved && saved.url ? saved : null) ||
      state.media.find(m => m.type === 'video' && m.url && !m.isPlaceholderMedia);

    if (!videoItem) {
      navigate('media');
      return;
    }
    const embed = safeEmbed(videoItem.url || videoItem.mediaUrl || '');
    const title = videoItem.title || L('Sobre a START POINT', 'About START POINT');
    let bodyHtml = '';
    if (embed.kind === 'youtube' || embed.kind === 'vimeo' || embed.kind === 'gdrive') {
      bodyHtml = '<div class="about-video-frame"><iframe src="' + escapeHtml(embed.embedUrl) + '" title="' + escapeHtml(title) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
    } else if (embed.kind === 'video') {
      bodyHtml = '<div class="about-video-frame"><video controls autoplay playsinline><source src="' + escapeHtml(embed.embedUrl) + '"></video></div>';
    } else if (embed.originalUrl) {
      bodyHtml = '<p class="text-muted mb-4">' + escapeHtml(L('Clica abaixo para abrir o vídeo de apresentação.', 'Click below to open the intro video.')) + '</p><a class="btn btn-primary btn-sm" href="' + escapeHtml(embed.originalUrl) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(L('Ver vídeo', 'Watch video')) + '</a>';
    } else {
      navigate('media');
      return;
    }

    const modal = document.getElementById('modal-content');
    modal.innerHTML =
      '<div class="about-video-modal">' +
        '<div class="flex-between"><h3 id="modal-title">' + escapeHtml(title) + '</h3>' +
        '<button type="button" class="btn btn-outline btn-sm" onclick="app.closeModal()">' + escapeHtml(L('Fechar', 'Close')) + '</button></div>' +
        bodyHtml +
        (videoItem.caption ? '<p class="text-muted">' + escapeHtml(videoItem.caption) + '</p>' : '') +
      '</div>';
    document.getElementById('modal-overlay').classList.add('open');
  }

  function downloadUniversalQrImage() {
    if (!state.user) {
      openAuthModal('login');
      return;
    }
    const payload = window.StartPointQR && typeof window.StartPointQR.encodeUniversalQr === 'function'
      ? window.StartPointQR.encodeUniversalQr(state.user)
      : 'SP2|PASS|' + (state.user.uid || '') + '|' + (state.user.studentNumber || '');
    const lang = (I18N() && typeof I18N().getLang === 'function') ? I18N().getLang() : 'pt';
    if (window.StartPointQR && typeof window.StartPointQR.downloadUniversalQrPng === 'function') {
      Promise.resolve(window.StartPointQR.downloadUniversalQrPng({
        user: state.user,
        qrPayload: payload,
        logoUrl: 'assets/images/logo-startpoint.png',
        lang
      })).then(() => {
        showPcToast(L('QR Code guardado', 'QR Code saved'), L('Imagem PNG descarregada', 'PNG image downloaded'), L('Guarda no telemóvel para mostrar offline no evento.', 'Save it on your phone to show offline at the event.'), 'success');
      }).catch(err => {
        showPcToast(L('QR Code', 'QR Code'), L('Erro ao gerar imagem', 'Failed to generate image'), err && err.message ? err.message : '');
      });
    } else {
      showPcToast(L('QR Code', 'QR Code'), L('Gerador indisponível', 'Generator unavailable'), L('Recarrega a página e tenta novamente.', 'Reload the page and try again.'));
    }
  }

  // ==================== CARROSSEIS DE INSTALACOES (GIP & LIFTOFF) ====================
  const FACILITY_SLIDES = {
    gip: [
      { img: 'assets/images/act-speed-interviews.jpg', titlePt: 'Atendimento e Entrevistas', titleEn: 'Career Guidance & Interviews', pt: 'Sala de atendimento individual e preparação de entrevistas', en: 'Individual career support and interview prep room' },
      { img: 'assets/images/act-workshop-masterclass.jpg', titlePt: 'Workshops de Empregabilidade', titleEn: 'Employability Workshops', pt: 'Espaço de workshops de CV, LinkedIn e desenvolvimento profissional', en: 'CV, LinkedIn and career development workshop space' },
      { img: 'assets/images/hero-summit.jpg', titlePt: 'Ligação ao Mercado', titleEn: 'Industry Connection', pt: 'Contacto direto entre estudantes e entidades no campus', en: 'Direct bridge between students and employers on campus' }
    ],
    liftoff: [
      { img: 'assets/images/act-startup-incubator.jpg', titlePt: 'Incubação e Mentoria', titleEn: 'Incubation & Mentoring', pt: 'Espaço de mentoria e pré-aceleração Liftoff', en: 'Liftoff mentoring and pre-acceleration space' },
      { img: 'assets/images/act-demo-day.jpg', titlePt: 'Auditório e Pitch', titleEn: 'Auditorium & Pitch', pt: 'Auditório para sessões de pitch e Demo Day', en: 'Auditorium for pitch sessions and Demo Day' },
      { img: 'assets/images/act-guimaraes-arena.jpg', titlePt: 'Braga e Guimarães', titleEn: 'Braga & Guimarães', pt: 'Iniciativas de inovação entre os dois campi', en: 'Innovation initiatives across both campuses' }
    ]
  };
  const facilityState = {
    gip: { idx: 0, paused: false, timer: null, bound: false },
    liftoff: { idx: 0, paused: false, timer: null, bound: false }
  };

  function renderFacilityCarousel(office) {
    const host = document.getElementById(office + '-facilities-carousel');
    if (!host) return;
    const slides = FACILITY_SLIDES[office] || [];
    const st = facilityState[office];
    if (!slides.length) return;
    st.idx = ((st.idx % slides.length) + slides.length) % slides.length;
    const s = slides[st.idx];
    const title = L(s.titlePt, s.titleEn);
    const caption = L(s.pt, s.en);
    const dotsHtml = slides.map((_, i) =>
      '<button type="button" class="facilities-dot-btn' + (i === st.idx ? ' active' : '') + '" aria-label="' + escapeHtml(L('Slide ' + (i + 1), 'Slide ' + (i + 1))) + '"' + (i === st.idx ? ' aria-current="true"' : '') + ' onclick="app.goFacility(\'' + office + '\', ' + i + ')"></button>'
    ).join('');

    host.innerHTML =
      '<div class="facilities-carousel" data-office="' + office + '">' +
        '<div class="facilities-stage">' +
          '<div class="facilities-slide">' +
            '<img src="' + escapeHtml(s.img) + '" alt="' + escapeHtml(title + ': ' + caption) + '" loading="lazy" width="960" height="540">' +
            '<div class="facilities-caption">' +
              '<strong>' + escapeHtml(title) + '</strong>' +
              '<span>' + escapeHtml(caption) + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="facilities-controls">' +
          '<div class="flex-row gap-2">' +
            '<button type="button" class="btn btn-outline btn-sm" onclick="app.stepFacility(\'' + office + '\', -1)">' + escapeHtml(L('Anterior', 'Previous')) + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" onclick="app.stepFacility(\'' + office + '\', 1)">' + escapeHtml(L('Seguinte', 'Next')) + '</button>' +
          '</div>' +
          '<div class="facilities-dots" role="group" aria-label="' + escapeHtml(L('Indicadores de slides', 'Slide indicators')) + '">' + dotsHtml + '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="app.toggleFacilityPause(\'' + office + '\')">' + escapeHtml(st.paused ? L('Retomar', 'Resume') : L('Pausar', 'Pause')) + '</button>' +
        '</div>' +
      '</div>';

    if (!st.bound) {
      st.bound = true;
      host.addEventListener('mouseenter', () => stopFacilityAutoplay(office));
      host.addEventListener('mouseleave', () => startFacilityAutoplay(office));
      host.addEventListener('focusin', () => stopFacilityAutoplay(office));
      host.addEventListener('focusout', () => startFacilityAutoplay(office));
    }
    startFacilityAutoplay(office);
  }

  function startFacilityAutoplay(office) {
    stopFacilityAutoplay(office);
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = facilityState[office];
    if (!st || reduced || st.paused) return;
    st.timer = setInterval(() => {
      if (ui.currentView === office && !st.paused) {
        st.idx += 1;
        renderFacilityCarousel(office);
      }
    }, 5500);
  }

  function stopFacilityAutoplay(office) {
    const st = facilityState[office];
    if (st && st.timer) {
      clearInterval(st.timer);
      st.timer = null;
    }
  }

  function stepFacility(office, delta) {
    const st = facilityState[office];
    if (!st) return;
    st.idx += delta;
    renderFacilityCarousel(office);
  }

  function goFacility(office, idx) {
    const st = facilityState[office];
    if (!st) return;
    st.idx = idx;
    renderFacilityCarousel(office);
  }

  function toggleFacilityPause(office) {
    const st = facilityState[office];
    if (!st) return;
    st.paused = !st.paused;
    renderFacilityCarousel(office);
  }

  // ==================== NOTIFICACOES E EMAIL ====================
  function pushNotification(opts) {
    const title = opts.title || L('Notificação', 'Notification');
    const body = opts.body || '';
    const category = opts.category || L('Sistema', 'System');
    const fireDesktop = opts.fireDesktop !== false;

    ui.notifications.unshift({
      id: 'ntf-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      title,
      body,
      category,
      time: nowTimeLabel(),
      unread: true
    });
    saveUiState();
    updateCountersAndNav();
    renderNotifDrawer();
    showPcToast(category, title, body);

    const allowPc = !state.user || state.user.prefPc !== false;
    if (fireDesktop && allowPc && 'Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification('START POINT: ' + title, { body });
      } catch (e) {
        // Toast visual ja emitido
      }
    }
  }

  function appBaseLink() {
    try {
      return window.location.origin + window.location.pathname;
    } catch (e) {
      return 'https://startpoint.pt';
    }
  }

  async function queueTransactionalEmail(opts) {
    const to = opts.to || '';
    const type = opts.type || 'welcome';
    const currentLang = window.StartPointI18n && typeof window.StartPointI18n.getLang === 'function'
      ? window.StartPointI18n.getLang()
      : 'pt';
    const vars = Object.assign({ link: appBaseLink(), lang: currentLang }, opts.vars || {});
    if (!to) return null;

    if (FS && typeof FS.queueEmail === 'function') {
      try {
        return await FS.queueEmail({ to, type, vars });
      } catch (e) {
        // Fallback silencioso para nao bloquear fluxo do utilizador
      }
    }
    return null;
  }

  function sendStudentEmail(opts) {
    ui.emails.unshift({
      id: 'mail-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      toEmail: opts.toEmail,
      toName: opts.toName,
      from: 'START POINT AAUMinho <startpoint@aaum.pt>',
      subject: opts.subject,
      tag: opts.tag,
      intro: opts.intro,
      bullets: Array.isArray(opts.bullets) ? opts.bullets : [],
      time: nowTimeLabel(),
      unread: true
    });
    saveUiState();
    updateCountersAndNav();
    queueTransactionalEmail({
      to: opts.toEmail,
      type: opts.templateType || 'welcome',
      vars: Object.assign(
        { lang: window.StartPointI18n && typeof window.StartPointI18n.getLang === 'function' ? window.StartPointI18n.getLang() : 'pt' },
        opts.templateVars || {
          name: opts.toName || 'Estudante',
          interests: opts.bullets || []
        }
      )
    }).then(res => {
      if (!res) return;
      if (res.sentViaApi === true) {
        showPcToast(L('Email enviado', 'Email sent'), L('Mensagem enviada', 'Message sent'), L('Email enviado para ', 'Email sent to ') + opts.toEmail + '.');
      } else if (res.queuedInFirestore === true) {
        showPcToast(L('Email em fila', 'Email queued'), L('Processamento Firebase', 'Firebase processing'), L('Email em fila na Firebase para ', 'Email queued in Firebase for ') + opts.toEmail + '.');
      } else if (state.mode === 'firebase') {
        showPcToast(L('Registo na conta', 'Saved to account'), L('Ação guardada no portal', 'Action saved in portal'), L('Sem envio automático de email neste momento; o registo ficou guardado na tua conta.', 'Automatic email delivery is unavailable right now; the record was saved to your account.'));
      }
    });
  }

  function showPcToast(category, title, body, variant) {
    const container = document.getElementById('pc-toast-container');
    if (!container) return;
    const isSuccess = variant === 'success';
    const el = document.createElement('div');
    el.className = 'pc-toast' + (isSuccess ? ' is-success' : '');
    el.innerHTML =
      '<div class="pc-toast-header">' +
        '<span class="flex-row gap-2">' +
          (isSuccess ? '<span class="toast-check-badge" aria-hidden="true">' + SVG.check + '</span>' : '') +
          '<span>' + escapeHtml(category) + '</span>' +
        '</span>' +
        '<span>' + escapeHtml(nowTimeLabel()) + '</span>' +
      '</div>' +
      '<strong>' + escapeHtml(title) + '</strong>' +
      '<p>' + escapeHtml(body) + '</p>';
    container.appendChild(el);
    setTimeout(() => {
      el.classList.add('is-leaving');
      setTimeout(() => el.remove(), 260);
    }, isSuccess ? 5200 : 4400);
  }

  function enableDesktopNotifications() {
    if (!('Notification' in window)) {
      pushNotification({
        title: L('Alertas no portal ativos', 'In-portal alerts enabled'),
        body: L('As notificações são apresentadas em tempo real nesta janela.', 'Notifications are shown in real time in this window.'),
        category: L('Sistema', 'System'),
        fireDesktop: false
      });
      return;
    }
    if (Notification.permission === 'granted') {
      pushNotification({
        title: L('Notificações no computador ativas', 'Desktop notifications enabled'),
        body: L('Receberás avisos imediatos de novas ofertas e inscrições.', 'You will receive instant alerts for new offers and registrations.'),
        category: L('Sistema', 'System'),
        fireDesktop: true
      });
      renderNotifDrawer();
      return;
    }
    Notification.requestPermission().then(perm => {
      renderNotifDrawer();
      pushNotification({
        title: perm === 'granted' ? L('Notificações nativas ativadas', 'Native notifications enabled') : L('Alertas visuais no portal ativos', 'Visual portal alerts enabled'),
        body: perm === 'granted'
          ? L('Configuração concluída para alertas de estágio e atividades.', 'Setup complete for internship and activity alerts.')
          : L('Os avisos continuam a surgir diretamente no ecrã.', 'Alerts will continue to appear directly on screen.'),
        category: L('Sistema', 'System'),
        fireDesktop: perm === 'granted'
      });
    });
  }

  // ==================== NAVEGACAO ====================
  function applyActiveView(viewId, shouldScroll) {
    const target = document.getElementById('view-' + viewId) ? viewId : 'home';
    ui.currentView = target;
    document.body.dataset.theme = target === 'gip' ? 'gip' : (target === 'liftoff' ? 'liftoff' : 'brand');
    saveUiState();

    document.querySelectorAll('.view-section').forEach(sec => {
      sec.classList.toggle('active', sec.id === 'view-' + target);
    });
    document.querySelectorAll('[data-view]').forEach(btn => {
      const isActive = btn.dataset.view === target;
      btn.classList.toggle('active', isActive);
      if (isActive) {
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.removeAttribute('aria-current');
      }
    });

    closeMobileMenu();

    if (target === 'admin') {
      renderAdminView();
    } else {
      stopQrScanner();
    }
    if (target === 'home') {
      setupRevealObserver();
    }

    if (shouldScroll) {
      window.scrollTo({ top: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    }
    syncNavbarScroll();
  }

  function navigate(viewId) {
    if (viewId === 'auth' && !state.user) {
      openAuthModal('login');
      return;
    }
    if (viewId === 'testimonials') {
      applyActiveView('home', false);
      setTimeout(() => {
        const target = document.getElementById('home-testimonials');
        if (target) {
          const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        }
      }, 60);
      return;
    }
    applyActiveView(viewId, true);
  }

  function handleHeroPrimaryCta() {
    if (state.user) {
      navigate(isAdmin() ? 'admin' : 'internships');
    } else {
      openAuthModal('register');
    }
  }

  function toggleMobileMenu() {
    const drawer = document.getElementById('mobile-nav-drawer');
    const toggle = document.getElementById('mobile-menu-toggle');
    if (!drawer || !toggle) return;
    const isHidden = drawer.hasAttribute('hidden');
    if (isHidden) {
      drawer.removeAttribute('hidden');
      drawer.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.getElementById('drawer-backdrop')?.classList.add('open');
    } else {
      closeMobileMenu();
    }
  }

  function closeMobileMenu() {
    const drawer = document.getElementById('mobile-nav-drawer');
    const toggle = document.getElementById('mobile-menu-toggle');
    if (!drawer || !toggle) return;
    drawer.setAttribute('hidden', '');
    drawer.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    document.getElementById('drawer-backdrop')?.classList.remove('open');
  }

  function toggleHidden(el, shouldHide) {
    if (!el) return;
    if (shouldHide) {
      el.classList.add('is-hidden');
      el.setAttribute('hidden', '');
    } else {
      el.classList.remove('is-hidden');
      el.removeAttribute('hidden');
    }
  }

  function shouldShowDemoStrip() {
    if (typeof window.isFirebaseConfigured === 'function' && window.isFirebaseConfigured()) return false;
    return state.mode === 'local';
  }

  // ==================== MODAL DE LOGIN UNICO ====================
  function openAuthModal(mode) {
    const overlay = document.getElementById('auth-modal-overlay');
    if (!overlay) return;
    closeMobileMenu();
    closeDrawers();
    populateAuthFormOptions();
    switchAuthMode(mode || 'login');
    toggleHidden(document.getElementById('auth-demo-strip'), !shouldShowDemoStrip());
    overlay.removeAttribute('hidden');
    overlay.classList.add('open');
    const focusTarget = mode === 'register'
      ? document.getElementById('reg-name')
      : document.getElementById('login-identifier');
    if (focusTarget) setTimeout(() => focusTarget.focus(), 60);
  }

  function closeAuthModal() {
    const overlay = document.getElementById('auth-modal-overlay');
    if (!overlay) return;
    if (pendingGoogleOnboarding) {
      pendingGoogleOnboarding = false;
      if (FS && typeof FS.cancelGoogleOnboarding === 'function') {
        FS.cancelGoogleOnboarding().catch(() => {});
      }
    }
    resetAuthModalPanels();
    overlay.classList.remove('open');
    overlay.setAttribute('hidden', '');
    setFormError('login-error', '');
    setFormError('register-error', '');
    setFormError('gon-error', '');
    const loginOk = document.getElementById('login-success');
    if (loginOk) {
      loginOk.textContent = '';
      loginOk.classList.add('is-hidden');
    }
  }

  function resetAuthModalPanels() {
    toggleHidden(document.getElementById('google-onboarding-panel'), true);
    toggleHidden(document.getElementById('btn-google-signin'), false);
    toggleHidden(document.querySelector('.auth-modal-divider'), false);
    toggleHidden(document.querySelector('.auth-modal-tabs'), false);
    toggleHidden(document.getElementById('auth-demo-strip'), !shouldShowDemoStrip());
  }

  function setFormError(elId, message) {
    const el = document.getElementById(elId);
    if (!el) return;
    if (message) {
      el.textContent = message;
      el.classList.remove('is-hidden');
    } else {
      el.textContent = '';
      el.classList.add('is-hidden');
    }
  }

  function switchAuthMode(mode) {
    const regForm = document.getElementById('register-form');
    const logForm = document.getElementById('login-form');
    const regBtn = document.getElementById('tab-btn-register');
    const logBtn = document.getElementById('tab-btn-login');
    const isReg = mode === 'register';

    if (regBtn) {
      regBtn.classList.toggle('active', isReg);
      regBtn.setAttribute('aria-selected', String(isReg));
    }
    if (logBtn) {
      logBtn.classList.toggle('active', !isReg);
      logBtn.setAttribute('aria-selected', String(!isReg));
    }
    toggleHidden(regForm, !isReg);
    toggleHidden(logForm, isReg);
    setFormError('register-error', '');
    setFormError('login-error', '');
    const loginOk = document.getElementById('login-success');
    if (loginOk) {
      loginOk.textContent = '';
      loginOk.classList.add('is-hidden');
    }
  }

  function populateAuthFormOptions() {
    const select = document.getElementById('reg-course');
    const prevRegVal = select ? select.value : '';
    const courseOptionsHtml =
      '<option value="" disabled' + (prevRegVal ? '' : ' selected') + '>' + escapeHtml(L('Seleciona o teu curso da UMinho', 'Select your UMinho degree')) + '</option>' +
      (D.courses || []).map(grp => {
        const gLabel = (I18N() && I18N().getCourseGroupLabel) ? I18N().getCourseGroupLabel(grp.group) : grp.group;
        return '<optgroup label="' + escapeHtml(gLabel) + '">' +
          grp.items.map(c => '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>').join('') +
          '</optgroup>';
      }).join('');
    if (select) {
      select.innerHTML = courseOptionsHtml;
      if (prevRegVal) select.value = prevRegVal;
    }
    const gonCourse = document.getElementById('gon-course');
    if (gonCourse) {
      const prevGonVal = gonCourse.value;
      gonCourse.innerHTML = courseOptionsHtml;
      if (prevGonVal) gonCourse.value = prevGonVal;
    }
    renderRegInterestsChips();
    renderGonInterestsChips();

    const numInput = document.getElementById('reg-student-number');
    const emailInput = document.getElementById('reg-email');
    if (numInput && emailInput && !numInput.dataset.bound) {
      numInput.dataset.bound = '1';
      numInput.addEventListener('blur', () => {
        const val = numInput.value.trim();
        if (val && !emailInput.value.trim()) {
          emailInput.value = val.toLowerCase() + '@alunos.uminho.pt';
        }
      });
    }

    const googleLabel = document.getElementById('btn-google-label');
    if (googleLabel) {
      googleLabel.textContent = L('Continuar com Google', 'Continue with Google');
    }
  }

  function renderRegInterestsChips() {
    const grid = document.getElementById('reg-interests-grid');
    if (!grid) return;
    grid.innerHTML = (D.interestAreas || []).map(area => {
      const selected = ui.selectedRegInterests.includes(area.id);
      return (
        '<button type="button" class="interest-check-chip' + (selected ? ' selected' : '') + '" ' +
        'aria-pressed="' + selected + '" onclick="app.toggleRegInterest(\'' + escapeHtml(area.id) + '\')">' +
          '<span>' + escapeHtml(getAreaLabel(area.id)) + '</span>' +
          '<span class="interest-check-mark">' + (selected ? SVG.check : '') + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function toggleRegInterest(areaId) {
    const idx = ui.selectedRegInterests.indexOf(areaId);
    if (idx >= 0) {
      if (ui.selectedRegInterests.length > 1) {
        ui.selectedRegInterests.splice(idx, 1);
      } else {
        showPcToast(L('Áreas de interesse', 'Areas of interest'), L('Mantém pelo menos uma área', 'Keep at least one area'), L('Necessário para os alertas seletivos por email.', 'Required for tailored email alerts.'));
      }
    } else {
      ui.selectedRegInterests.push(areaId);
    }
    saveUiState();
    renderRegInterestsChips();
  }

  function finishOnboarding(userObj) {
    state.user = normalizeUser(userObj);
    closeAuthModal();

    const matchedCount = state.internships.filter(i => evaluateInternshipMatch(i, state.user).matched).length;
    if (state.user.prefEmail && !state.user.isAdmin) {
      sendStudentEmail({
        toEmail: state.user.email,
        toName: state.user.name,
        subject: 'Confirmação de sessão START POINT: ' + matchedCount + ' ofertas compatíveis',
        tag: 'Conta Académica',
        intro: 'Sessão iniciada para ' + state.user.name + ' (' + state.user.studentNumber + ').',
        bullets: [
          'Áreas ativas: ' + state.user.interests.map(getAreaLabel).join(', '),
          matchedCount + ' ofertas correspondem ao teu perfil atual'
        ],
        templateType: 'welcome',
        templateVars: {
          name: state.user.name,
          studentNumber: state.user.studentNumber,
          course: state.user.course,
          interests: state.user.interests.map(getAreaLabel),
          matchedCount
        }
      });
    }

    pushNotification({
      title: state.user.isAdmin ? L('Sessão de administrador ativa', 'Admin session active') : L('Sessão iniciada', 'Signed in'),
      body: state.user.isAdmin
        ? L('O Estúdio Admin está disponível na navegação principal.', 'Admin Studio is available in the main navigation.')
        : L(state.user.name + ', ' + matchedCount + ' estágios compatíveis identificados.', state.user.name + ', ' + matchedCount + ' matching internships found.'),
      category: L('Autenticação', 'Authentication')
    });

    if (ui.pendingEnrollId && !state.user.isAdmin) {
      const actId = ui.pendingEnrollId;
      ui.pendingEnrollId = null;
      saveUiState();
      renderAll();
      enrollActivity(actId);
      navigate('activities');
      return;
    }

    renderAll();
  }

  async function handleRegister(event) {
    event.preventDefault();
    setFormError('register-error', '');

    const name = (document.getElementById('reg-name').value || '').trim();
    const age = parseInt(document.getElementById('reg-age').value, 10);
    const studentNumber = (document.getElementById('reg-student-number').value || '').trim().toUpperCase();
    const email = (document.getElementById('reg-email').value || '').trim();
    const password = document.getElementById('reg-password').value || '';
    const course = document.getElementById('reg-course').value || '';
    const prefEmail = document.getElementById('reg-pref-email').checked;
    const prefPc = document.getElementById('reg-pref-pc').checked;
    const acceptedLegal = document.getElementById('reg-accept-legal').checked;

    if (!name || !age || !studentNumber || !email || !password || !course) {
      setFormError('register-error', L('Preenche todos os campos obrigatórios.', 'Please fill in all required fields.'));
      return;
    }
    if (age < 18 || age > 100) {
      setFormError('register-error', L('A idade deve ser igual ou superior a 18 anos.', 'Age must be 18 or older.'));
      return;
    }
    if (password.length < 6) {
      setFormError('register-error', L('A palavra-passe deve ter pelo menos 6 caracteres.', 'Password must be at least 6 characters long.'));
      return;
    }
    if (!acceptedLegal) {
      setFormError('register-error', L('Tens de aceitar os Termos e Condições e a Política de Privacidade.', 'You must accept the Terms & Conditions and Privacy Policy.'));
      return;
    }

    try {
      const user = await FS.registerStudent({
        name,
        age,
        studentNumber,
        email,
        password,
        course,
        interests: [...ui.selectedRegInterests],
        prefEmail,
        prefPc,
        acceptedLegal
      });
      finishOnboarding(user);
    } catch (err) {
      setFormError('register-error', err && err.message ? err.message : L('Não foi possível concluir o registo.', 'Could not complete registration.'));
    }
  }

  async function handleLogin(event) {
    event.preventDefault();
    setFormError('login-error', '');

    const identifier = (document.getElementById('login-identifier').value || '').trim();
    const password = document.getElementById('login-password').value || '';

    if (!identifier || !password) {
      setFormError('login-error', L('Indica o email ou número de aluno e a palavra-passe.', 'Enter your email or student number and password.'));
      return;
    }

    try {
      const user = await FS.login({ identifier, password });
      finishOnboarding(user);
      if (user && user.isAdmin) {
        navigate('admin');
      }
    } catch (err) {
      setFormError('login-error', err && err.message ? err.message : L('Credenciais inválidas.', 'Invalid credentials.'));
    }
  }

  async function handlePasswordReset() {
    setFormError('login-error', '');
    const okEl = document.getElementById('login-success');
    const hideOk = () => {
      if (okEl) {
        okEl.textContent = '';
        okEl.classList.add('is-hidden');
      }
    };
    hideOk();

    const identifier = (document.getElementById('login-identifier')?.value || '').trim();
    if (!identifier || !identifier.includes('@')) {
      setFormError(
        'login-error',
        L(
          'Escreve primeiro o teu endereço de email no campo acima.',
          'Enter your email address in the field above first.'
        )
      );
      document.getElementById('login-identifier')?.focus();
      return;
    }

    const btn = document.getElementById('login-forgot-btn');
    if (btn) btn.disabled = true;
    try {
      const res = FS && typeof FS.sendPasswordReset === 'function'
        ? await FS.sendPasswordReset(identifier)
        : { sent: false, mode: 'local', email: identifier };
      if (okEl) {
        okEl.textContent = res.sent
          ? L(
              'Enviámos um email de reposição de palavra-passe para ' + res.email + '. Verifica a caixa de entrada e o spam.',
              'We sent a password reset email to ' + res.email + '. Check your inbox and spam folder.'
            )
          : L(
              'Modo de demonstração local: a reposição por email requer Firebase Auth ativo. Usa a conta demo ou contacta aaum@aaum.pt.',
              'Local demo mode: email password reset requires Firebase Auth to be enabled. Use the demo account or contact aaum@aaum.pt.'
            );
        okEl.classList.remove('is-hidden');
      }
    } catch (err) {
      const code = err && err.code ? String(err.code) : '';
      let msg = '';
      if (code === 'auth/invalid-email') {
        msg = L('Endereço de email inválido.', 'Invalid email address.');
      } else if (code === 'auth/user-not-found') {
        msg = L('Não encontrámos nenhuma conta com esse email.', 'No account was found with that email.');
      } else if (code === 'auth/too-many-requests') {
        msg = L('Demasiadas tentativas. Tenta novamente dentro de alguns minutos.', 'Too many attempts. Please try again in a few minutes.');
      } else if (code === 'auth/network-request-failed') {
        msg = L('Erro de ligação. Verifica a internet e tenta novamente.', 'Network error. Check your connection and try again.');
      } else {
        msg = err && err.message
          ? err.message
          : L('Não foi possível enviar o email de reposição.', 'Could not send the password reset email.');
      }
      setFormError('login-error', msg);
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function renderGonInterestsChips() {
    const grid = document.getElementById('gon-interests-grid');
    if (!grid) return;
    grid.innerHTML = (D.interestAreas || []).map(area => {
      const selected = selectedGonInterests.includes(area.id);
      return (
        '<button type="button" class="interest-check-chip' + (selected ? ' selected' : '') + '" ' +
        'aria-pressed="' + selected + '" onclick="app.toggleGonInterest(\'' + escapeHtml(area.id) + '\')">' +
          '<span>' + escapeHtml(getAreaLabel(area.id)) + '</span>' +
          '<span class="interest-check-mark">' + (selected ? SVG.check : '') + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function toggleGonInterest(areaId) {
    const idx = selectedGonInterests.indexOf(areaId);
    if (idx >= 0) {
      if (selectedGonInterests.length > 1) {
        selectedGonInterests.splice(idx, 1);
      } else {
        showPcToast(L('Áreas de interesse', 'Areas of interest'), L('Mantém pelo menos uma área', 'Keep at least one area'), L('Necessário para personalizar os estágios.', 'Required to personalize internships.'));
      }
    } else {
      selectedGonInterests.push(areaId);
    }
    renderGonInterestsChips();
  }

  function openGoogleOnboardingPanel(info) {
    pendingGoogleOnboarding = true;
    populateAuthFormOptions();
    toggleHidden(document.getElementById('btn-google-signin'), true);
    toggleHidden(document.querySelector('.auth-modal-divider'), true);
    toggleHidden(document.querySelector('.auth-modal-tabs'), true);
    toggleHidden(document.getElementById('login-form'), true);
    toggleHidden(document.getElementById('register-form'), true);
    toggleHidden(document.getElementById('auth-demo-strip'), true);
    toggleHidden(document.getElementById('google-onboarding-panel'), false);

    const nameEl = document.getElementById('gon-name');
    const emailEl = document.getElementById('gon-email');
    const ageEl = document.getElementById('gon-age');
    const numEl = document.getElementById('gon-student-number');
    const legalEl = document.getElementById('gon-accept-legal');
    if (nameEl) nameEl.value = (info && info.name) || '';
    if (emailEl) emailEl.value = (info && info.email) || '';
    if (ageEl) ageEl.value = '';
    if (numEl) numEl.value = '';
    if (legalEl) legalEl.checked = false;
    setFormError('gon-error', '');
  }

  async function handleGoogleOnboardingSubmit(event) {
    event.preventDefault();
    setFormError('gon-error', '');
    const name = (document.getElementById('gon-name').value || '').trim();
    const age = parseInt(document.getElementById('gon-age').value, 10);
    const studentNumber = (document.getElementById('gon-student-number').value || '').trim().toUpperCase();
    const course = document.getElementById('gon-course').value || '';
    const prefEmail = document.getElementById('gon-pref-email').checked;
    const prefPc = document.getElementById('gon-pref-pc').checked;
    const acceptedLegal = document.getElementById('gon-accept-legal').checked;

    if (!name || !age || !studentNumber || !course) {
      setFormError('gon-error', L('Preenche nome, idade, número de aluno e curso.', 'Fill in your name, age, student number and degree.'));
      return;
    }
    if (age < 18 || age > 100) {
      setFormError('gon-error', L('A idade deve ser igual ou superior a 18 anos.', 'Age must be 18 or older.'));
      return;
    }
    if (!acceptedLegal) {
      setFormError('gon-error', L('Para concluir o registo tens de aceitar os Termos e a Política de Privacidade (RGPD).', 'To finish signing up you must accept the Terms and Privacy Policy (GDPR).'));
      return;
    }

    try {
      const profile = await FS.completeGoogleOnboarding({
        name,
        age,
        studentNumber,
        course,
        interests: [...selectedGonInterests],
        prefEmail,
        prefPc,
        acceptedLegal: true
      });
      pendingGoogleOnboarding = false;
      resetAuthModalPanels();
      finishOnboarding(profile);
      await reloadCollections();
      renderAll();
      if (profile && profile.isAdmin) navigate('admin');
    } catch (err) {
      setFormError('gon-error', err && err.message ? err.message : L('Não foi possível concluir o perfil.', 'Could not complete your profile.'));
    }
  }

  async function cancelGoogleOnboarding() {
    pendingGoogleOnboarding = false;
    try {
      if (FS && typeof FS.cancelGoogleOnboarding === 'function') {
        await FS.cancelGoogleOnboarding();
      }
    } catch (e) {
      // Silencioso
    }
    resetAuthModalPanels();
    switchAuthMode('login');
  }

  async function handleGoogleLogin() {
    setFormError('login-error', '');
    setFormError('register-error', '');
    try {
      const result = await FS.loginWithGoogle();
      if (result && result.needsOnboarding) {
        openGoogleOnboardingPanel(result);
        return;
      }
      finishOnboarding(result);
      await reloadCollections();
      renderAll();
      if (result && result.isAdmin) {
        navigate('admin');
      }
    } catch (err) {
      const msg = err && err.message
        ? err.message
        : L('Não foi possível autenticar com a Google.', 'Could not sign in with Google.');
      setFormError('login-error', msg);
      showPcToast(L('Autenticação Google', 'Google Sign-in'), L('Atenção', 'Notice'), msg);
    }
  }

  async function loginDemoStudent() {
    try {
      const user = await FS.login({ identifier: 'a104582@alunos.uminho.pt', password: 'startpoint2026' });
      finishOnboarding(user);
    } catch (err) {
      setFormError('login-error', err && err.message ? err.message : 'Conta demo indisponível.');
    }
  }

  async function loginDemoAdmin() {
    try {
      const user = await FS.login({ identifier: 'admin@aaum.pt', password: 'admin2026' });
      finishOnboarding(user);
      navigate('admin');
    } catch (err) {
      setFormError('login-error', err && err.message ? err.message : 'Conta admin demo indisponível.');
    }
  }

  async function logout() {
    stopQrScanner();
    try {
      if (FS && typeof FS.logout === 'function') {
        await FS.logout();
      }
    } catch (e) {
      // Continua limpeza local
    }
    state.user = null;
    ui.notifications = [];
    ui.emails = [];
    saveUiState();
    closeDrawers();
    renderNotifDrawer();
    const root = document.getElementById('admin-studio-root');
    if (root) root.innerHTML = '';

    renderAll();
    if (ui.currentView === 'admin' || ui.currentView === 'auth' || ui.currentView === 'passport' || ui.currentView === 'media') {
      navigate('home');
    }
    syncNavbarScroll();
    showPcToast(L('Sessão terminada', 'Signed out'), L('Saíste da tua conta', 'You signed out of your account'), L('Podes voltar a entrar quando quiseres.', 'You can sign back in anytime.'));
  }

  function toggleProfileInterest(areaId) {
    if (!state.user) return;
    const idx = state.user.interests.indexOf(areaId);
    if (idx >= 0) {
      if (state.user.interests.length <= 1) {
        showPcToast(L('Preferências', 'Preferences'), L('Mantém pelo menos uma área ativa', 'Keep at least one active area'), L('Necessário para filtrar os alertas por email.', 'Required to filter email alerts.'));
        return;
      }
      state.user.interests.splice(idx, 1);
    } else {
      state.user.interests.push(areaId);
    }
    persistUserProfile();
    renderAll();
    showPcToast(L('Perfil atualizado', 'Profile updated'), L('Áreas de interesse guardadas', 'Areas of interest saved'), L('Os alertas seguintes seguirão a nova seleção.', 'Future alerts will follow your updated selection.'));
  }

  function toggleUserPref(field) {
    if (!state.user) return;
    state.user[field] = !state.user[field];
    persistUserProfile();
    if (field === 'prefPc' && state.user.prefPc) {
      enableDesktopNotifications();
    }
    renderAuthProfile();
  }

  function buildCourseOptionsHtml(selectedCourse) {
    return (D.courses || []).map(grp =>
      '<optgroup label="' + escapeHtml((I18N() && I18N().getCourseGroupLabel) ? I18N().getCourseGroupLabel(grp.group) : grp.group) + '">' +
      grp.items.map(c => '<option value="' + escapeHtml(c) + '"' + (c === selectedCourse ? ' selected' : '') + '>' + escapeHtml(c) + '</option>').join('') +
      '</optgroup>'
    ).join('');
  }

  async function handleProfilePhotoUpload(file) {
    if (!file || !state.user) return;
    try {
      let dataUrl = '';
      if (window.StartPointQR && typeof window.StartPointQR.compressImageFileToDataUrl === 'function') {
        dataUrl = await window.StartPointQR.compressImageFileToDataUrl(file, 256, 0.82);
      } else {
        dataUrl = await new Promise((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result || ''));
          reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'));
          reader.readAsDataURL(file);
        });
      }
      if (!dataUrl || dataUrl.length > 65000) {
        showPcToast(L('Fotografia', 'Photo'), L('Imagem demasiado grande', 'Image too large'), L('Escolhe uma fotografia mais pequena.', 'Please choose a smaller image.'));
        return;
      }
      state.user.photoUrl = dataUrl;
      saveLocalPhoto(state.user.uid, dataUrl);
      const saveRes = await persistUserProfile();
      updateCountersAndNav();
      renderAuthProfile();
      renderPassport();
      if (saveRes && saveRes.ok) {
        showPcToast(L('Fotografia atualizada', 'Photo updated'), L('Foto de perfil guardada', 'Profile photo saved'), L('Visível no topo, no teu perfil e no QR Code Universal.', 'Visible in the header, your profile and your Universal QR Code.'), 'success');
      } else {
        showPcToast(L('Fotografia guardada localmente', 'Photo saved locally'), L('Falta republicar regras na Firebase', 'Firebase rules need redeployment'), L('A foto fica guardada neste navegador; republica o firestore.rules para sincronizar entre dispositivos.', 'The photo is saved in this browser; redeploy firestore.rules to sync across devices.'));
      }
    } catch (err) {
      showPcToast(L('Fotografia', 'Photo'), L('Erro ao processar imagem', 'Image processing error'), err && err.message ? err.message : L('Tenta outra fotografia.', 'Please try another photo.'));
    }
  }

  async function handleProfileUpdate(event) {
    event.preventDefault();
    if (!state.user) return;
    setFormError('profile-edit-error', '');
    const name = (document.getElementById('prof-name').value || '').trim();
    const age = parseInt(document.getElementById('prof-age').value, 10);
    const studentNumber = (document.getElementById('prof-student-number').value || '').trim().toUpperCase();
    const course = document.getElementById('prof-course').value || '';

    if (!name || name.length < 2 || !studentNumber || !course) {
      setFormError('profile-edit-error', L('Preenche nome completo, número de aluno e curso.', 'Fill in your full name, student number and degree.'));
      return;
    }
    if (!Number.isFinite(age) || age < 18 || age > 100) {
      setFormError('profile-edit-error', L('A idade deve ser igual ou superior a 18 anos.', 'Age must be 18 or older.'));
      return;
    }

    state.user.name = name;
    state.user.age = age;
    state.user.studentNumber = studentNumber;
    state.user.course = course;
    await persistUserProfile();
    updateCountersAndNav();
    renderAuthProfile();
    renderPassport();
    showPcToast(L('Perfil guardado', 'Profile saved'), L('Alterações atualizadas', 'Changes updated'), L('Os teus dados foram guardados com sucesso.', 'Your details were saved successfully.'), 'success');
  }

  function downloadStudentBackup() {
    if (!state.user) {
      openAuthModal('login');
      return;
    }
    const payload = {
      exportedAt: new Date().toISOString(),
      source: 'START POINT 2.0',
      user: {
        uid: state.user.uid,
        name: state.user.name,
        age: state.user.age,
        studentNumber: state.user.studentNumber,
        email: state.user.email,
        course: state.user.course,
        interests: state.user.interests,
        points: state.user.points || 0,
        enrolledActivities: state.user.enrolledActivities.map(id => {
          const act = findAnyActivity(id);
          return act ? { id: act.id, title: act.title, date: act.date || '', location: act.location || '' } : { id };
        }),
        appliedInternships: state.user.appliedInternships,
        checkedInActivities: state.user.checkedInActivities || [],
        visitedStands: state.user.visitedStands || []
      }
    };
    const safeNum = String(state.user.studentNumber || 'estudante').replace(/[^a-zA-Z0-9_-]/g, '');
    if (window.StartPointQR && typeof window.StartPointQR.exportJsonBackup === 'function') {
      window.StartPointQR.exportJsonBackup('startpoint-backup-' + safeNum + '.json', payload);
    }
    showPcToast(L('Backup descarregado', 'Backup downloaded'), L('Cópia de segurança guardada', 'Backup saved'), L('Ficheiro JSON criado com os teus dados e inscrições.', 'JSON file created with your details and registrations.'), 'success');
  }

  function renderAuthProfile() {
    const guestBox = document.getElementById('auth-guest-container');
    const profBox = document.getElementById('auth-profile-container');
    const bannerLogout = document.getElementById('profile-banner-logout');
    if (!guestBox || !profBox) return;

    if (!state.user) {
      toggleHidden(guestBox, false);
      toggleHidden(profBox, true);
      toggleHidden(bannerLogout, true);
      return;
    }

    toggleHidden(guestBox, true);
    toggleHidden(profBox, false);
    toggleHidden(bannerLogout, false);

    const u = state.user;
    const totalMilestones = (D.milestones || []).length || 5;
    const stepsDone = u.completedMilestones.length;
    const roleLabel = isAdmin() ? L('Administrador AAUMinho', 'AAUMinho Administrator') : L('Estudante', 'Student');
    const photoUrl = sanitizeUrl(u.photoUrl || '', true);
    const initials = escapeHtml(getInitials(u.name));
    const firstName = String(u.name || L('Estudante', 'Student')).trim().split(/\s+/)[0] || L('Estudante', 'Student');
    const avatarHtml = photoUrl
      ? '<img class="profile-avatar-img" src="' + escapeHtml(photoUrl) + '" alt="' + escapeHtml(L('Fotografia de ', 'Photo of ') + u.name) + '" width="88" height="88">'
      : '<span class="profile-avatar-img">' + initials + '</span>';

    profBox.innerHTML =
      '<div class="profile-hero-card mb-6">' +
        '<div class="profile-hero-main">' +
          '<div class="profile-avatar-col">' +
            avatarHtml +
            '<label class="btn btn-outline btn-sm" for="profile-photo-input">' + escapeHtml(L('Alterar foto', 'Change photo')) + '</label>' +
            '<input type="file" id="profile-photo-input" class="sr-only" accept="image/*" capture="user" onchange="app.handleProfilePhotoUpload(this.files[0])">' +
          '</div>' +
          '<div class="profile-hero-info">' +
            '<span class="meta-plain-label">' + escapeHtml(roleLabel) + ', ' + escapeHtml(u.studentNumber) + '</span>' +
            '<h3 class="profile-greeting">' + escapeHtml(L('Olá, ', 'Hello, ') + firstName) + '</h3>' +
            '<p class="profile-meta-line">' + escapeHtml(u.age) + ' ' + escapeHtml(L('anos', 'years old')) + ', ' + escapeHtml(u.course) + '</p>' +
            '<p class="profile-meta-line">' + escapeHtml(u.email) + '</p>' +
            '<div class="flex-row flex-wrap gap-2 mt-4">' +
              '<button type="button" class="btn btn-primary btn-sm" onclick="app.openPersonalQrModal()">' + escapeHtml(L('QR Code Universal', 'Universal QR Code')) + '</button>' +
              (isAdmin() ? '<button type="button" class="btn btn-outline btn-sm" onclick="app.navigate(\'admin\')">' + escapeHtml(L('Estúdio Admin', 'Admin Studio')) + '</button>' : '') +
              '<button type="button" class="btn btn-outline btn-sm" onclick="app.logout()">' + escapeHtml(L('Terminar sessão', 'Sign out')) + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="profile-passport-box">' +
          '<span class="meta-plain-label">' + escapeHtml(L('Passaporte académico', 'Academic passport')) + '</span>' +
          '<p class="profile-points-big">' + (Number(u.points) || 0) + ' pts</p>' +
          '<p class="profile-meta-line">' + stepsDone + '/' + totalMilestones + ' ' + escapeHtml(L('etapas', 'milestones')) + ', ' + u.enrolledActivities.length + ' ' + escapeHtml(L('inscrições', 'registrations')) + '</p>' +
          '<button type="button" class="btn btn-primary btn-sm w-full" onclick="app.navigate(\'passport\')">' + escapeHtml(L('Consultar passaporte', 'View passport')) + '</button>' +
        '</div>' +
      '</div>' +

      '<div class="two-col-grid mb-6">' +
        '<div class="panel-card">' +
          '<h3>' + escapeHtml(L('Editar dados do perfil', 'Edit profile details')) + '</h3>' +
          '<form id="profile-edit-form" class="mt-3" onsubmit="app.handleProfileUpdate(event)" novalidate>' +
            '<div class="form-grid-2">' +
              '<div class="form-group"><label for="prof-name">' + escapeHtml(L('Nome completo *', 'Full name *')) + '</label><input type="text" id="prof-name" class="form-control" value="' + escapeHtml(u.name) + '" required></div>' +
              '<div class="form-group"><label for="prof-age">' + escapeHtml(L('Idade (18+) *', 'Age (18+) *')) + '</label><input type="number" id="prof-age" class="form-control" min="18" max="100" value="' + escapeHtml(u.age) + '" required></div>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="form-group"><label for="prof-student-number">' + escapeHtml(L('Número de aluno *', 'Student number *')) + '</label><input type="text" id="prof-student-number" class="form-control" value="' + escapeHtml(u.studentNumber) + '" required></div>' +
              '<div class="form-group"><label for="prof-course">' + escapeHtml(L('Curso *', 'Degree *')) + '</label><select id="prof-course" class="form-control" required>' + buildCourseOptionsHtml(u.course) + '</select></div>' +
            '</div>' +
            '<p class="form-error is-hidden" id="profile-edit-error" role="alert"></p>' +
            '<button type="submit" class="btn btn-primary btn-sm">' + escapeHtml(L('Guardar alterações', 'Save changes')) + '</button>' +
          '</form>' +
        '</div>' +

        '<div class="panel-card">' +
          '<h3>' + escapeHtml(L('Áreas de interesse e preferências', 'Areas of interest & preferences')) + '</h3>' +
          '<div class="interest-selector-grid mt-3">' +
            (D.interestAreas || []).map(area => {
              const sel = u.interests.includes(area.id);
              return (
                '<button type="button" class="interest-check-chip' + (sel ? ' selected' : '') + '" aria-pressed="' + sel + '" onclick="app.toggleProfileInterest(\'' + escapeHtml(area.id) + '\')">' +
                  '<span>' + escapeHtml(getAreaLabel(area.id)) + '</span>' +
                  '<span class="interest-check-mark">' + (sel ? SVG.check : '') + '</span>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<div class="notif-pref-box mt-4">' +
            '<label class="toggle-line"><input type="checkbox" ' + (u.prefEmail ? 'checked' : '') + ' onchange="app.toggleUserPref(\'prefEmail\')"><span>' + escapeHtml(L('Receber alertas nas minhas áreas de interesse', 'Receive alerts for my areas of interest')) + '</span></label>' +
            '<label class="toggle-line"><input type="checkbox" ' + (u.prefPc ? 'checked' : '') + ' onchange="app.toggleUserPref(\'prefPc\')"><span>' + escapeHtml(L('Ativar notificações no computador', 'Enable desktop notifications')) + '</span></label>' +
          '</div>' +
        '</div>' +
      '</div>' +

      '<div class="panel-card">' +
        '<div class="flex-between mb-3">' +
          '<h3>' + escapeHtml(L('As minhas inscrições (QR Code Universal)', 'My registrations (Universal QR Code)')) + '</h3>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="app.openPersonalQrModal()">' + escapeHtml(L('Abrir Passe Universal', 'Open Universal Pass')) + '</button>' +
        '</div>' +
        (u.enrolledActivities.length === 0
          ? '<p class="text-muted">' + escapeHtml(L('Ainda não tens inscrições ativas.', 'You have no active registrations yet.')) + '</p>'
          : '<div class="milestone-list">' + u.enrolledActivities.map(actId => {
              const rawAct = findAnyActivity(actId);
              if (!rawAct) return '';
              const act = LX('activity', rawAct);
              return (
                '<div class="milestone-item done">' +
                  '<div class="milestone-left">' +
                    '<div class="milestone-code">QR</div>' +
                    '<div><h4>' + escapeHtml(act.title) + '</h4><p>' + escapeHtml(act.date || '') + (act.location ? ', ' + escapeHtml(act.location) : '') + '</p></div>' +
                  '</div>' +
                  '<button type="button" class="btn btn-outline btn-sm" onclick="app.openPersonalQrModal()">' + escapeHtml(L('Ver QR Universal', 'View Universal QR')) + '</button>' +
                '</div>'
              );
            }).join('') + '</div>') +
      '</div>';
  }

  // ==================== ATIVIDADES (PROGRAMA, GIP, LIFTOFF) ====================
  function findAnyActivity(actId) {
    return state.activities.find(a => a.id === actId) ||
      state.trainings.find(a => a.id === actId) ||
      state.gipActivities.find(a => a.id === actId) ||
      state.liftoffActivities.find(a => a.id === actId) ||
      null;
  }

  function formatCampusLabel(city, location) {
    const rawCity = String(city || '').trim();
    const rawLoc = String(location || '').trim();
    const combined = (rawCity + ' ' + rawLoc).toLowerCase();
    const hasBraga = combined.includes('braga') || combined.includes('gualtar');
    const hasAzurem = combined.includes('azur');
    const hasMultiusos = combined.includes('multiusos');
    const hasGui = combined.includes('guimar') || hasAzurem;
    const hasOnline = combined.includes('online') || combined.includes('híbrid') || combined.includes('hybrid') || combined.includes('transmiss');
    const parts = [];
    if (hasBraga) parts.push('Gualtar, Braga');
    if (hasGui) {
      parts.push(hasMultiusos && !hasAzurem ? 'Multiusos, Guimarães' : 'Azurém, Guimarães');
    }
    if (hasOnline) parts.push('Online');
    if (parts.length) return parts.join(', ');
    if (rawCity === 'AAUMinho') return 'Gualtar, Braga / Azurém, Guimarães';
    return rawCity || 'Gualtar, Braga';
  }

  function buildActivityCard(rawAct, options) {
    const opts = options || {};
    const act = LX('activity', rawAct);
    const enrolled = state.user && state.user.enrolledActivities.includes(act.id);
    const total = Math.max(1, Number(act.spotsTotal) || 60);
    const taken = Math.min(total, Number(act.spotsTaken) || 0);
    const pct = Math.min(100, Math.round((taken / total) * 100));
    const spotsLeft = Math.max(0, total - taken);
    const imgUrl = sanitizeUrl(act.image || act.imageUrl || act.coverUrl || 'assets/images/hero-summit.jpg', true) || 'assets/images/hero-summit.jpg';
    const desc = act.description || act.caption || '';
    const campusLabel = formatCampusLabel(rawAct.city || act.city, rawAct.location || act.location);

    return (
      '<article class="activity-card">' +
        '<div class="activity-card-media">' +
          '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(act.title || L('Atividade START POINT', 'START POINT Activity')) + '" loading="lazy" width="640" height="400">' +
        '</div>' +
        '<div class="activity-card-body">' +
          '<div class="card-top-meta">' +
            '<span class="meta-plain-label">' + escapeHtml(act.category || L('Atividade', 'Activity')) + '</span>' +
            '<span class="campus-label">' + escapeHtml(campusLabel) + '</span>' +
          '</div>' +
          '<h3>' + escapeHtml(act.title || L('Título da atividade', 'Activity title')) + '</h3>' +
          (desc ? '<p>' + escapeHtml(desc) + '</p>' : '') +
          '<div class="activity-meta-list">' +
            (act.date ? '<span>' + SVG.calendar + ' ' + escapeHtml(act.date) + (act.time ? ', ' + escapeHtml(act.time) : '') + '</span>' : '') +
            (act.location ? '<span>' + SVG.pin + ' ' + escapeHtml(act.location) + '</span>' : '') +
            (act.highlight ? '<span>' + SVG.users + ' ' + escapeHtml(act.highlight) + '</span>' : '') +
          '</div>' +
          '<div class="spots-bar">' +
            '<div class="spots-meta"><span>' + escapeHtml(L('Ocupação: ', 'Capacity: ')) + pct + '%</span><span>' + spotsLeft + ' ' + escapeHtml(L('lugares', 'spots left')) + '</span></div>' +
            '<div class="progress-track"><div class="progress-fill" data-progress="' + pct + '"></div></div>' +
          '</div>' +
          '<div class="flex-row gap-2 mt-3">' +
            (opts.preview
              ? '<button type="button" class="btn btn-primary btn-sm w-full" disabled>' + escapeHtml(L('Pré-visualização', 'Preview')) + '</button>'
              : enrolled
                ? '<button type="button" class="btn btn-confirmed btn-sm w-full" onclick="app.openTicketModal(\'' + escapeHtml(act.id) + '\')">' + SVG.qr + '<span>' + escapeHtml(L('Ver bilhete QR', 'View QR ticket')) + '</span></button>' +
                  '<button type="button" class="btn btn-outline btn-sm" onclick="app.cancelActivity(\'' + escapeHtml(act.id) + '\')">' + escapeHtml(L('Cancelar', 'Cancel')) + '</button>'
                : '<button type="button" class="btn btn-primary btn-sm w-full" onclick="app.enrollActivity(\'' + escapeHtml(act.id) + '\')">' + escapeHtml(L('Inscrever na atividade', 'Register for activity')) + '</button>') +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function applyProgressBars(scope) {
    (scope || document).querySelectorAll('[data-progress]').forEach(el => {
      const val = Math.max(0, Math.min(100, Number(el.dataset.progress) || 0));
      el.style.width = val + '%';
    });
  }

  function renderHomeFeaturedActivities() {
    const box = document.getElementById('home-featured-activities');
    if (!box) return;
    const featuredIds = ['act-startup-point', 'act-setup-idea', 'act-demo-day'];
    let list = state.activities.filter(a => featuredIds.includes(a.id));
    if (!list.length) list = state.activities.slice(0, 3);
    box.innerHTML = list.map(rawAct => {
      const act = LX('activity', rawAct);
      const imgUrl = sanitizeUrl(act.image || act.imageUrl || act.coverUrl || 'assets/images/hero-summit.jpg', true) || 'assets/images/hero-summit.jpg';
      const enrolled = state.user && state.user.enrolledActivities.includes(act.id);
      return (
        '<article class="news-card">' +
          '<div class="news-thumb">' +
            '<img src="' + escapeHtml(imgUrl) + '" alt="' + escapeHtml(act.title) + '" loading="lazy" width="640" height="360">' +
          '</div>' +
          '<div class="news-card-body">' +
            '<p class="news-meta">' + escapeHtml((act.date || '') + (act.city ? ', ' + act.city : '')) + '</p>' +
            '<h3><span class="program-title-accent">' + escapeHtml(act.title) + '</span></h3>' +
            '<p>' + escapeHtml(act.description || '') + '</p>' +
            '<div class="news-card-actions">' +
              (enrolled
                ? '<button type="button" class="btn btn-confirmed btn-sm" onclick="app.openPersonalQrModal()">' + SVG.check + '<span>' + escapeHtml(L('Inscrito (QR Universal)', 'Registered (Universal QR)')) + '</span></button>'
                : '<button type="button" class="btn btn-outline btn-sm" onclick="app.enrollActivity(\'' + escapeHtml(act.id) + '\')">' + escapeHtml(L('Inscrever', 'Register')) + '</button>') +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderPartnersMarquee() {
    const track = document.getElementById('home-partners-track');
    if (!track) return;
    const logos = Array.isArray(D.partnerLogos) ? D.partnerLogos : [];
    if (!logos.length) return;
    const makeTile = (item, isDup) =>
      '<button type="button" class="partner-logo-tile"' +
      (isDup ? ' aria-hidden="true" tabindex="-1"' : ' aria-label="Ver estágios de ' + escapeHtml(item.name) + '"') +
      ' onclick="app.jumpToCompanyInternships(\'' + escapeHtml(item.filterKey || item.name) + '\')">' +
        '<img src="' + escapeHtml(sanitizeUrl(item.logo, false)) + '" alt="' + (isDup ? '' : escapeHtml(item.name)) + '" loading="lazy" width="160" height="64">' +
      '</button>';
    track.innerHTML =
      '<div class="partners-group">' + logos.map(l => makeTile(l, false)).join('') + '</div>' +
      '<div class="partners-group" aria-hidden="true">' + logos.map(l => makeTile(l, true)).join('') + '</div>';
  }

  function setActivityFilter(f) {
    ui.activityFilter = f;
    document.querySelectorAll('#activity-city-filters .filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.filter === f);
    });
    renderActivities();
  }

  function quickEnrollFromHero(actId) {
    if (!state.user) {
      ui.pendingEnrollId = actId;
      saveUiState();
      openAuthModal('login');
      return;
    }
    navigate('activities');
    enrollActivity(actId);
  }

  async function enrollActivity(actId) {
    if (!state.user) {
      ui.pendingEnrollId = actId;
      saveUiState();
      openAuthModal('login');
      return;
    }
    const act = findAnyActivity(actId);
    if (!act) return;

    if (state.user.enrolledActivities.includes(actId)) {
      openTicketModal(actId);
      return;
    }

    const code = 'SP-' + state.user.studentNumber + '-' + String(act.id).slice(-4).toUpperCase();
    try {
      if (FS && typeof FS.registerActivity === 'function') {
        await FS.registerActivity(act, state.user, code);
      }
    } catch (err) {
      showPcToast(L('Erro na inscrição', 'Registration error'), L('Não foi possível registar a inscrição', 'Could not complete registration'), err && err.message ? err.message : L('Tenta novamente.', 'Please try again.'));
      return;
    }

    state.user.enrolledActivities.push(actId);
    act.spotsTaken = Math.min(Number(act.spotsTotal) || 60, (Number(act.spotsTaken) || 0) + 1);
    completeMilestone('m-activity');
    if (act.category === 'Empreendedorismo' || act.category === 'Pitch e Investimento') {
      completeMilestone('m-venture');
    }

    if (state.user.prefEmail) {
      sendStudentEmail({
        toEmail: state.user.email,
        toName: state.user.name,
        subject: 'Acreditação confirmada: ' + act.title + ' (' + code + ')',
        tag: 'Programa Oficial',
        intro: 'Inscrição registada em "' + act.title + '":',
        bullets: [
          'Data: ' + (act.date || 'A confirmar') + (act.time ? ', ' + act.time : ''),
          'Local: ' + (act.location || 'Universidade do Minho'),
          'Referência QR: ' + code
        ],
        templateType: 'activity_registration',
        templateVars: {
          name: state.user.name,
          activityTitle: act.title,
          date: act.date || 'A confirmar',
          location: act.location || 'Universidade do Minho',
          ticketCode: code,
          interests: state.user.interests.map(getAreaLabel)
        }
      });
    }

    pushNotification({
      title: L('Inscrição confirmada: ', 'Registration confirmed: ') + (LX('activity', act).title || act.title),
      body: L('Associada ao teu QR Code Universal (', 'Linked to your Universal QR Code (') + code + ').',
      category: L('Programa', 'Program')
    });
    showPcToast(L('Inscrição confirmada', 'Registration confirmed'), L('Inscrição efetuada com sucesso', 'Successfully registered'), L('A atividade foi associada ao teu QR Code Universal. Podes consultar na tua conta e na página inicial.', 'This activity is linked to your Universal QR Code. You can view it in your account and on the homepage.'), 'success');

    await persistUserProfile();
    renderActivities();
    renderTrainings();
    renderHomeFeaturedActivities();
    renderGip();
    renderLiftoff();
    renderAuthProfile();
    renderPassport();
  }

  async function cancelActivity(actId) {
    if (!state.user) return;
    try {
      if (FS && typeof FS.cancelActivityRegistration === 'function') {
        await FS.cancelActivityRegistration(actId, state.user);
      }
    } catch (e) {
      showPcToast(L('Erro', 'Error'), L('Não foi possível cancelar a inscrição', 'Could not cancel registration'), L('Tenta novamente.', 'Please try again.'));
      return;
    }
    state.user.enrolledActivities = state.user.enrolledActivities.filter(id => id !== actId);
    const act = findAnyActivity(actId);
    if (act && act.spotsTaken > 0) act.spotsTaken -= 1;
    await persistUserProfile();
    renderActivities();
    renderTrainings();
    renderHomeFeaturedActivities();
    renderGip();
    renderLiftoff();
    renderAuthProfile();
    showPcToast(L('Inscrição cancelada', 'Registration canceled'), L('Vaga libertada', 'Spot released'), L('Podes inscrever-te novamente enquanto houver disponibilidade.', 'You can register again while spots remain available.'));
  }

  function renderActivities() {
    const grid = document.getElementById('activities-grid');
    if (!grid) return;
    const query = (document.getElementById('activity-search')?.value || '').trim().toLowerCase();

    const list = state.activities.filter(act => {
      if (ui.activityFilter === 'mine') {
        if (!state.user || !state.user.enrolledActivities.includes(act.id)) return false;
      } else if (ui.activityFilter === 'Empreendedorismo') {
        if (act.category !== 'Empreendedorismo' && act.category !== 'Pitch e Investimento') return false;
      } else if (ui.activityFilter !== 'all') {
        if (!String(act.city || '').includes(ui.activityFilter)) return false;
      }
      if (query) {
        const loc = LX('activity', act);
        const hay = [
          act.title, act.category, act.city, act.description, act.location, act.speaker,
          loc.title, loc.category, loc.city, loc.description, loc.location, loc.speaker
        ].join(' ').toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (!list.length) {
      grid.innerHTML =
        '<div class="panel-card text-center">' +
          '<h3>' + escapeHtml(L('Nenhuma atividade encontrada', 'No activities found')) + '</h3>' +
          '<p class="text-muted">' + escapeHtml(L('Ajusta os filtros ou limpa a pesquisa.', 'Adjust the filters or clear your search.')) + '</p>' +
          '<button type="button" class="btn btn-dark btn-sm mt-3" onclick="app.setActivityFilter(\'all\')">' + escapeHtml(L('Mostrar todas', 'Show all')) + '</button>' +
        '</div>';
      return;
    }

    grid.innerHTML = list.map(a => buildActivityCard(a)).join('');
    applyProgressBars(grid);
  }

  // ==================== GIP E LIFTOFF (VERDE E BRANCO + FOTOS REAIS) ====================
  function renderTeamGrid(containerId, team) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = (team || []).map(rawMember => {
      const member = (I18N() && I18N().getTeamMember) ? I18N().getTeamMember(rawMember) : rawMember;
      const photoUrl = sanitizeUrl(member.photo || '', false);
      const initials = escapeHtml(getInitials(member.name));
      const mediaHtml = photoUrl
        ? '<div class="team-photo-wrap">' +
            '<img class="team-photo" src="' + escapeHtml(photoUrl) + '" alt="' + escapeHtml(L('Fotografia de ', 'Photo of ') + member.name) + '" loading="lazy" width="80" height="80" onerror="this.hidden=true;this.nextElementSibling.hidden=false;">' +
            '<div class="team-avatar" hidden aria-hidden="true">' + initials + '</div>' +
          '</div>'
        : '<div class="team-avatar" aria-hidden="true">' + initials + '</div>';
      return (
        '<article class="team-card">' +
          mediaHtml +
          '<div>' +
            '<h4>' + escapeHtml(member.name) + '</h4>' +
            '<p>' + escapeHtml(member.role) + '</p>' +
            (member.note ? '<span class="text-muted">' + escapeHtml(member.note) + '</span>' : '') +
          '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderGip() {
    const gip = (I18N() && I18N().getOfficeMeta) ? I18N().getOfficeMeta('gip', D.gip || {}) : (D.gip || {});
    const hero = document.getElementById('gip-hero-panel');
    if (hero) {
      hero.innerHTML =
        '<div class="office-hero-grid">' +
          '<div>' +
            '<h3>' + escapeHtml(gip.name || L('GIP: Gabinete de Inserção Profissional', 'GIP: Career & Employability Office')) + '</h3>' +
            '<p>' + escapeHtml(gip.mission || L('Apoio à empregabilidade, preparação para o mercado de trabalho e ligação entre academia e empresas.', 'Employability support, job market readiness and bridges between academia and employers.')) + '</p>' +
            '<div class="office-contact-list mt-4">' +
              '<span>' + SVG.mail + ' <a href="mailto:' + escapeHtml(gip.email || 'aaum@aaum.pt') + '">' + escapeHtml(gip.email || 'aaum@aaum.pt') + '</a></span>' +
              '<span>' + SVG.phone + ' <a href="tel:+351253273359">' + escapeHtml(gip.phone || '+351 253 273 359') + '</a></span>' +
              '<span>' + SVG.pin + ' ' + escapeHtml(gip.locations || L('Campus de Gualtar e Campus de Azurém', 'Gualtar Campus & Azurém Campus')) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="gip-hero-logo-slot">' +
            '<img src="assets/images/logo-gip.png" alt="GIP" class="gip-logo-img-large" width="287" height="175">' +
          '</div>' +
        '</div>';
    }

    const servicesBox = document.getElementById('gip-services-grid');
    if (servicesBox) {
      servicesBox.innerHTML = (gip.services || []).map((rawSvc, idx) => {
        const svc = typeof rawSvc === 'string' ? rawSvc : LX('gipService', rawSvc);
        const title = typeof svc === 'string' ? svc : svc.title;
        const desc = typeof svc === 'string' ? '' : (svc.description || svc.desc || '');
        const isLead = idx === 0;
        return (
          '<article class="service-item' + (isLead ? ' bento-lead-green' : '') + '">' +
            '<span class="feature-index">0' + (idx + 1) + '</span>' +
            '<div><h4>' + escapeHtml(title) + '</h4>' + (desc ? '<p>' + escapeHtml(desc) + '</p>' : '') + '</div>' +
          '</article>'
        );
      }).join('');
    }

    renderTeamGrid('gip-team-grid', gip.team || []);
    renderFacilityCarousel('gip');

    const actBox = document.getElementById('gip-activities-grid');
    if (actBox) {
      if (!state.gipActivities.length) {
        actBox.innerHTML = '<div class="panel-card text-center"><p class="text-muted">' + escapeHtml(L('Sem atividades GIP publicadas neste momento.', 'No GIP activities published at this moment.')) + '</p></div>';
      } else {
        actBox.innerHTML = state.gipActivities.map(a => buildActivityCard(a)).join('');
        applyProgressBars(actBox);
      }
    }
  }

  function renderLiftoff() {
    const lo = (I18N() && I18N().getOfficeMeta) ? I18N().getOfficeMeta('liftoff', D.liftoff || {}) : (D.liftoff || {});
    const hero = document.getElementById('liftoff-hero-panel');
    if (hero) {
      hero.innerHTML =
        '<div>' +
          '<h3>' + escapeHtml(lo.name || L('Liftoff: Gabinete de Empreendedorismo', 'Liftoff: Entrepreneurship Office')) + '</h3>' +
          '<p>' + escapeHtml(lo.mission || L('Promoção da cultura empreendedora e acompanhamento de ideias e projetos académicos na Universidade do Minho.', 'Promoting entrepreneurship and supporting academic ideas and projects at the University of Minho.')) + '</p>' +
        '</div>' +
        '<div class="office-contact-list">' +
          '<span>' + SVG.mail + ' <a href="mailto:' + escapeHtml(lo.email || 'liftoff@aaum.pt') + '">' + escapeHtml(lo.email || 'liftoff@aaum.pt') + '</a></span>' +
          '<span>' + SVG.phone + ' <a href="tel:+351253273359">' + escapeHtml(lo.phone || '+351 253 273 359') + '</a></span>' +
          '<span>' + SVG.pin + ' ' + escapeHtml(lo.locations || L('Sede AAUMinho e Campus de Azurém', 'AAUMinho HQ & Azurém Campus')) + '</span>' +
        '</div>';
    }

    const progBox = document.getElementById('liftoff-programs-grid');
    if (progBox) {
      progBox.innerHTML = (lo.programs || []).map((rawProg, idx) => {
        const prog = typeof rawProg === 'string' ? rawProg : LX('liftoffProgram', rawProg);
        const title = typeof prog === 'string' ? prog : (prog.title || prog.name);
        const desc = typeof prog === 'string' ? L('Iniciativa do gabinete Liftoff da AAUMinho.', 'Initiative by AAUMinho’s Liftoff office.') : (prog.description || prog.desc || '');
        const tag = typeof prog === 'object' && prog.stage ? prog.stage : L('Programa Liftoff', 'Liftoff Program');
        const isLead = idx === 0;
        return (
          '<article class="program-card' + (isLead ? ' bento-lead-green' : '') + '">' +
            '<span class="feature-index">0' + (idx + 1) + '</span>' +
            '<div><span class="meta-plain-label">' + escapeHtml(tag) + '</span><h3>' + escapeHtml(title) + '</h3><p>' + escapeHtml(desc) + '</p></div>' +
          '</article>'
        );
      }).join('');
    }

    renderTeamGrid('liftoff-team-grid', lo.team || []);
    renderFacilityCarousel('liftoff');

    const actBox = document.getElementById('liftoff-activities-grid');
    if (actBox) {
      if (!state.liftoffActivities.length) {
        actBox.innerHTML = '<div class="panel-card text-center"><p class="text-muted">' + escapeHtml(L('Sem atividades Liftoff publicadas neste momento.', 'No Liftoff activities published at this moment.')) + '</p></div>';
      } else {
        actBox.innerHTML = state.liftoffActivities.map(a => buildActivityCard(a)).join('');
        applyProgressBars(actBox);
      }
    }
  }

  // ==================== MEDIA HUB ====================
  function setMediaFilter(f) {
    ui.mediaFilter = f;
    document.querySelectorAll('#media-type-filters .filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.mfilter === f);
    });
    renderMedia();
  }

  function mediaTypeLabel(type) {
    if (type === 'video') return L('Vídeo', 'Video');
    if (type === 'podcast') return 'Podcast';
    if (type === 'magazine') return 'Magazine';
    return 'Media';
  }

  function mediaTypeIcon(type) {
    if (type === 'video') return SVG.video;
    if (type === 'podcast') return SVG.mic;
    return SVG.book;
  }

  function buildMediaCard(rawItem, options) {
    const opts = options || {};
    const item = LX('media', rawItem);
    const type = item.type || 'video';
    const title = item.title || L('Título da publicação', 'Publication title');
    const caption = item.caption || item.description || '';
    const cover = sanitizeUrl(item.imageUrl || item.coverUrl || item.cover || item.image || (type === 'podcast' ? 'assets/images/act-workshop-masterclass.jpg' : type === 'magazine' ? 'assets/images/hero-summit.jpg' : 'assets/images/act-demo-day.jpg'), true);
    const embed = safeEmbed(item.url || item.mediaUrl || '');
    const metaParts = [];
    if (item.category) metaParts.push(item.category);
    if (item.duration) metaParts.push(item.duration);
    if (item.issue) metaParts.push(item.issue);
    if (item.date) metaParts.push(item.date);
    else if (item.createdAt) metaParts.push(formatDatePt(item.createdAt));

    let playerHtml = '';
    if (type === 'video') {
      if (embed.kind === 'youtube' || embed.kind === 'vimeo' || embed.kind === 'gdrive') {
        playerHtml =
          '<div class="media-embed-box">' +
            '<iframe class="media-iframe" src="' + escapeHtml(embed.embedUrl) + '" title="' + escapeHtml(title) + '" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>' +
          '</div>';
      } else if (embed.kind === 'video') {
        playerHtml =
          '<div class="media-embed-box">' +
            '<video class="media-video" controls preload="metadata"' + (cover ? ' poster="' + escapeHtml(cover) + '"' : '') + '>' +
              '<source src="' + escapeHtml(embed.embedUrl) + '">' +
            '</video>' +
          '</div>';
      } else {
        playerHtml =
          '<div class="media-cover">' +
            '<img src="' + escapeHtml(cover || 'assets/images/act-demo-day.jpg') + '" alt="' + escapeHtml(title) + '" loading="lazy" width="640" height="360">' +
          '</div>';
      }
    } else if (type === 'podcast') {
      if (embed.kind === 'spotify' || embed.kind === 'gdrive') {
        playerHtml =
          '<div class="media-embed-box">' +
            '<iframe class="media-iframe" src="' + escapeHtml(embed.embedUrl) + '" title="' + escapeHtml(title) + '" loading="lazy" allow="encrypted-media"></iframe>' +
          '</div>';
      } else if (embed.kind === 'audio') {
        playerHtml =
          '<div class="media-cover">' +
            '<img src="' + escapeHtml(cover || 'assets/images/act-workshop-masterclass.jpg') + '" alt="' + escapeHtml(title) + '" loading="lazy" width="640" height="360">' +
          '</div>' +
          '<div class="media-audio-wrap">' +
            '<audio class="media-audio" controls preload="none" src="' + escapeHtml(embed.embedUrl) + '"></audio>' +
          '</div>';
      } else {
        playerHtml =
          '<div class="media-cover">' +
            '<img src="' + escapeHtml(cover || 'assets/images/act-workshop-masterclass.jpg') + '" alt="' + escapeHtml(title) + '" loading="lazy" width="640" height="360">' +
          '</div>';
      }
    } else {
      playerHtml =
        '<div class="media-cover">' +
          '<img src="' + escapeHtml(cover || 'assets/images/hero-summit.jpg') + '" alt="' + escapeHtml(title) + '" loading="lazy" width="480" height="620">' +
        '</div>';
    }

    const actionLink = embed.originalUrl && !opts.preview
      ? '<a class="btn btn-outline btn-sm mt-auto" href="' + escapeHtml(embed.originalUrl) + '" target="_blank" rel="noopener noreferrer">' +
          SVG.external +
          '<span>' + escapeHtml(type === 'magazine' ? L('Abrir PDF', 'Open PDF') : type === 'podcast' ? L('Ouvir / Abrir episódio', 'Listen / Open episode') : L('Ver vídeo', 'Watch video')) + '</span>' +
        '</a>'
      : '';

    return (
      '<article class="media-card ' + (type === 'podcast' ? 'is-podcast' : type === 'video' ? 'is-video' : 'media-card-magazine') + '">' +
        playerHtml +
        '<div class="media-body">' +
          '<div class="card-top-meta">' +
            '<span class="meta-plain-label">' + escapeHtml(mediaTypeLabel(type)) + '</span>' +
            (item.isPlaceholderMedia ? '<span class="text-muted">' + escapeHtml(L('Espaço editorial', 'Editorial slot')) + '</span>' : '') +
          '</div>' +
          '<h3>' + escapeHtml(title) + '</h3>' +
          (caption ? '<p>' + escapeHtml(caption) + '</p>' : '') +
          '<div class="media-footer">' +
            '<span class="text-muted">' + escapeHtml(metaParts.join(', ')) + '</span>' +
            actionLink +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function renderMedia() {
    const grid = document.getElementById('media-grid');
    if (!grid) return;
    const filterBar = document.getElementById('media-filter-bar');
    if (!state.user) {
      toggleHidden(filterBar, true);
      grid.innerHTML =
        '<div class="panel-card locked-gate-card public-teaser text-center">' +
          '<h3>' + escapeHtml(L('Media Hub exclusivo para membros', 'Members-only Media Hub')) + '</h3>' +
          '<p class="text-muted">' + escapeHtml(L('Inicia sessão para aceder aos vídeos, podcasts e magazines digitais da START POINT, do GIP e do Liftoff.', 'Sign in to unlock videos, podcasts and digital magazines from START POINT, GIP and Liftoff.')) + '</p>' +
          '<ul class="teaser-features">' +
            '<li>' + escapeHtml(L('Vídeos de sessões, keynotes e resumos da Summit em Braga e Guimarães', 'Session videos, keynotes and Summit recaps from Braga and Guimarães')) + '</li>' +
            '<li>' + escapeHtml(L('Podcasts sobre carreira, empreendedorismo e percursos Alumni UMinho', 'Podcasts on careers, entrepreneurship and UMinho Alumni journeys')) + '</li>' +
            '<li>' + escapeHtml(L('Magazines digitais oficiais e guias práticos para estudantes', 'Official digital magazines and practical student guides')) + '</li>' +
          '</ul>' +
          '<button type="button" class="btn btn-primary btn-pill" onclick="app.openAuthModal(\'login\')">' + escapeHtml(L('Entrar para aceder ao Media Hub', 'Sign in to access Media Hub')) + '</button>' +
        '</div>';
      return;
    }
    toggleHidden(filterBar, false);
    const query = (document.getElementById('media-search')?.value || '').trim().toLowerCase();

    const list = state.media.filter(item => {
      if (ui.mediaFilter !== 'all' && item.type !== ui.mediaFilter) return false;
      if (query) {
        const loc = LX('media', item);
        const hay = [
          item.title, item.caption, item.description, item.category, item.issue,
          loc.title, loc.caption, loc.description, loc.category, loc.issue
        ].join(' ').toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (!list.length) {
      grid.innerHTML =
        '<div class="panel-card text-center">' +
          '<h3>' + escapeHtml(L('Sem conteúdos para este filtro', 'No content for this filter')) + '</h3>' +
          '<p class="text-muted">' + escapeHtml(L('Experimenta outro formato ou publica um novo item no Estúdio Admin.', 'Try another format or publish a new item in the Admin Studio.')) + '</p>' +
        '</div>';
      return;
    }

    grid.innerHTML = list.map(item => buildMediaCard(item)).join('');
  }

  // ==================== OPINIOES E COMUNIDADE (CARROSSEL ANIMADO) ====================
  function getVisibleTestimonials() {
    return state.testimonials.filter(t => t.approved !== false);
  }

  function hydrateTestimonialAvatar(t) {
    const seeds = Array.isArray(D.testimonials) ? D.testimonials : [];
    const byId = t.id ? seeds.find(s => s.id === t.id) : null;
    const byAuthorAndRole = !byId && t.author
      ? seeds.find(s => s.author && s.author.toLowerCase() === t.author.toLowerCase() && (!t.role || !s.role || s.role === t.role))
      : null;
    const byAuthor = !byId && !byAuthorAndRole && t.author
      ? seeds.find(s => s.author && s.author.toLowerCase() === t.author.toLowerCase())
      : null;
    const match = byId || byAuthorAndRole || byAuthor;
    return {
      avatar: (match && match.avatar) ? match.avatar : (t.avatar || ''),
      avatarKind: (match && match.avatarKind) ? match.avatarKind : (t.avatarKind || 'person')
    };
  }

  function buildTestimonialSlideHtml(rawT) {
    const t = LX('testimonial', rawT);
    const hydrated = hydrateTestimonialAvatar(rawT);
    const avatarUrl = sanitizeUrl(hydrated.avatar || '', false);
    const isInst = hydrated.avatarKind === 'institution';
    const initials = escapeHtml(getInitials(t.author || 'AA'));
    const avatarHtml = avatarUrl
      ? '<div class="quote-avatar-wrap">' +
          '<img class="' + (isInst ? 'quote-avatar-inst' : 'quote-avatar-person') + '" src="' + escapeHtml(avatarUrl) + '" alt="' + escapeHtml(t.author || L('Autor', 'Author')) + '" width="64" height="64" onerror="this.hidden=true;">' +
        '</div>'
      : '<div class="quote-avatar-wrap"><span class="quote-avatar-person" aria-hidden="true">' + initials + '</span></div>';

    return (
      '<article class="quote-active-card quote-enter">' +
        '<blockquote class="quote-text">' + escapeHtml(t.quote || t.text || '') + '</blockquote>' +
        '<footer class="quote-author-row">' +
          avatarHtml +
          '<div class="quote-author quote-author-meta">' +
            '<strong>' + escapeHtml(t.author || L('Participante', 'Participant')) + '</strong>' +
            (t.role ? '<span>' + escapeHtml(t.role) + '</span>' : '') +
            (t.source ? '<span class="quote-source">' + escapeHtml(t.source) + '</span>' : '') +
          '</div>' +
        '</footer>' +
      '</article>'
    );
  }

  function renderQuoteDots(total) {
    const dotsEl = document.getElementById('home-quotes-dots');
    if (!dotsEl) return;
    dotsEl.innerHTML = Array.from({ length: total }).map((_, idx) =>
      '<button type="button" role="tab" aria-selected="' + (idx === quoteIndex) + '" aria-label="' + escapeHtml(L('Ver opinião ', 'View quote ') + (idx + 1)) + '" ' +
      'class="quote-dot-btn' + (idx === quoteIndex ? ' active' : '') + '" onclick="app.goToQuote(' + idx + ')"></button>'
    ).join('');
  }

  function showQuoteAt(targetIdx, animateExit) {
    const stage = document.getElementById('home-testimonials-grid');
    if (!stage) return;
    const list = getVisibleTestimonials();
    if (!list.length) {
      stage.innerHTML = '<div class="panel-card text-center"><p class="text-muted">' + escapeHtml(L('Ainda não existem opiniões publicadas.', 'No testimonials published yet.')) + '</p></div>';
      renderQuoteDots(0);
      return;
    }
    quoteIndex = ((targetIdx % list.length) + list.length) % list.length;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const currentCard = stage.querySelector('.quote-active-card');

    if (animateExit && currentCard && !reduced) {
      currentCard.classList.remove('quote-enter');
      currentCard.classList.add('quote-exit');
      setTimeout(() => {
        stage.innerHTML = buildTestimonialSlideHtml(list[quoteIndex]);
        renderQuoteDots(list.length);
      }, 240);
    } else {
      stage.innerHTML = buildTestimonialSlideHtml(list[quoteIndex]);
      renderQuoteDots(list.length);
    }
  }

  function startQuoteAutoplay() {
    stopQuoteAutoplay();
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || quotePaused) return;
    const list = getVisibleTestimonials();
    if (list.length <= 1) return;
    quoteTimer = setInterval(() => {
      if (ui.currentView === 'home' && !quotePaused) {
        showQuoteAt(quoteIndex + 1, true);
      }
    }, 6200);
  }

  function stopQuoteAutoplay() {
    if (quoteTimer) {
      clearInterval(quoteTimer);
      quoteTimer = null;
    }
  }

  function nextQuote() {
    showQuoteAt(quoteIndex + 1, true);
    startQuoteAutoplay();
  }

  function prevQuote() {
    showQuoteAt(quoteIndex - 1, true);
    startQuoteAutoplay();
  }

  function goToQuote(idx) {
    showQuoteAt(idx, true);
    startQuoteAutoplay();
  }

  function toggleQuotePause() {
    quotePaused = !quotePaused;
    const btn = document.getElementById('btn-quotes-pause');
    if (btn) btn.textContent = quotePaused ? L('Retomar', 'Resume') : L('Pausar', 'Pause');
    if (quotePaused) stopQuoteAutoplay();
    else startQuoteAutoplay();
  }

  function renderTestimonials() {
    showQuoteAt(quoteIndex, false);
    const pauseBtn = document.getElementById('btn-quotes-pause');
    if (pauseBtn) pauseBtn.textContent = quotePaused ? L('Retomar', 'Resume') : L('Pausar', 'Pause');
    const carousel = document.getElementById('home-testimonials-carousel');
    if (carousel && !quoteBound) {
      quoteBound = true;
      carousel.addEventListener('mouseenter', stopQuoteAutoplay);
      carousel.addEventListener('mouseleave', startQuoteAutoplay);
      carousel.addEventListener('focusin', stopQuoteAutoplay);
      carousel.addEventListener('focusout', startQuoteAutoplay);
    }
    startQuoteAutoplay();

    const box = document.getElementById('community-testimonial-box');
    if (!box) return;
    if (!state.user) {
      box.innerHTML =
        '<h3>' + escapeHtml(L('Partilha a tua experiência', 'Share your experience')) + '</h3>' +
        '<p class="text-muted mb-4">' + escapeHtml(L('Inicia sessão com a tua conta para submeter um comentário sobre a START POINT, o GIP ou o Liftoff. Todas as submissões passam por moderação antes de ficarem visíveis.', 'Sign in with your account to share feedback about START POINT, GIP or Liftoff. All submissions are moderated before becoming visible.')) + '</p>' +
        '<button type="button" class="btn btn-primary btn-sm" onclick="app.openAuthModal(\'login\')">' + escapeHtml(L('Entrar para comentar', 'Sign in to comment')) + '</button>';
      return;
    }

    box.innerHTML =
      '<h3>' + escapeHtml(L('Partilha a tua experiência', 'Share your experience')) + '</h3>' +
      '<p class="text-muted mb-4">' + escapeHtml(L('Submete a tua opinião como ', 'Submit your feedback as ')) + '<strong>' + escapeHtml(state.user.name) + '</strong>. ' + escapeHtml(L('Ficará pendente de aprovação pela equipa AAUMinho.', 'It will remain pending approval by the AAUMinho team.')) + '</p>' +
      '<form onsubmit="app.submitTestimonialForm(event)">' +
        '<div class="form-grid-2">' +
          '<div class="form-group">' +
            '<label for="test-topic">' + escapeHtml(L('Área relacionada', 'Related area')) + '</label>' +
            '<select id="test-topic" class="form-control">' +
              '<option value="START POINT Summit">START POINT Summit</option>' +
              '<option value="GIP">' + escapeHtml(L('GIP: Inserção Profissional', 'GIP: Career & Employability')) + '</option>' +
              '<option value="Liftoff">' + escapeHtml(L('Liftoff: Empreendedorismo', 'Liftoff: Entrepreneurship')) + '</option>' +
            '</select>' +
          '</div>' +
          '<div class="form-group">' +
            '<label for="test-role">' + escapeHtml(L('Curso ou função', 'Degree or role')) + '</label>' +
            '<input type="text" id="test-role" class="form-control" value="' + escapeHtml(state.user.course) + '" required>' +
          '</div>' +
        '</div>' +
        '<div class="form-group">' +
          '<label for="test-quote">' + escapeHtml(L('A tua opinião *', 'Your feedback *')) + '</label>' +
          '<textarea id="test-quote" class="form-control" rows="3" minlength="15" maxlength="500" placeholder="' + escapeHtml(L('Escreve pelo menos 15 caracteres sobre o evento ou gabinetes', 'Write at least 15 characters about the event or offices')) + '" required></textarea>' +
        '</div>' +
        '<button type="submit" class="btn btn-primary btn-sm">' + escapeHtml(L('Enviar para moderação', 'Submit for moderation')) + '</button>' +
      '</form>';
  }

  async function submitTestimonialForm(event) {
    event.preventDefault();
    if (!state.user) return;
    const category = document.getElementById('test-topic').value;
    const role = (document.getElementById('test-role').value || '').trim();
    const quote = (document.getElementById('test-quote').value || '').trim();
    if (!quote) return;

    try {
      const saved = await FS.submitCommunityTestimonial({
        author: state.user.name,
        role,
        category,
        quote,
        source: 'Submissão da comunidade'
      }, state.user);
      state.testimonials.unshift(saved || {
        id: 'tst-' + Date.now(),
        author: state.user.name,
        role,
        category,
        quote,
        source: 'Submissão da comunidade',
        approved: false,
        verified: false,
        createdAt: new Date().toISOString()
      });
      document.getElementById('test-quote').value = '';
      pushNotification({
        title: L('Comentário enviado para moderação', 'Testimonial submitted for review'),
        body: L('Ficará público após validação no Estúdio Admin.', 'It will go live after approval in the Admin Studio.'),
        category: L('Comunidade', 'Community')
      });
      if (isAdmin() && state.adminSubtab === 'moderation') {
        renderModerationQueue();
      }
    } catch (err) {
      showPcToast(L('Erro', 'Error'), L('Não foi possível enviar o comentário', 'Could not submit testimonial'), err && err.message ? err.message : L('Tenta novamente.', 'Please try again.'));
    }
  }

  // ==================== ESTAGIOS ====================
  function evaluateInternshipMatch(internship, user) {
    if (!user) return { matched: false, score: 0, matchedAreas: [], courseMatch: false };
    const areas = Array.isArray(internship.areas) ? internship.areas : [];
    const matchedAreas = areas.filter(a => user.interests.includes(a));
    const courseMatch = (internship.recommendedCourses || []).includes(user.course);
    if (!matchedAreas.length) {
      return { matched: false, score: courseMatch ? 35 : 0, matchedAreas: [], courseMatch };
    }
    return {
      matched: true,
      score: Math.min(99, 68 + matchedAreas.length * 14 + (courseMatch ? 12 : 0)),
      matchedAreas,
      courseMatch
    };
  }

  function setInternshipFilter(f) {
    if (f === 'matched' && !state.user) {
      openAuthModal('login');
      return;
    }
    ui.internshipFilter = f;
    document.querySelectorAll('#internship-filters .filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.ifilter === f);
    });
    renderInternships();
  }

  async function applyInternship(intId) {
    if (!state.user) {
      openAuthModal('login');
      return;
    }
    const job = state.internships.find(i => i.id === intId);
    if (!job || state.user.appliedInternships.includes(intId)) return;

    try {
      if (FS && typeof FS.submitApplication === 'function') {
        await FS.submitApplication({
          internshipId: job.id,
          company: job.company,
          role: job.role,
          city: job.city || '',
          modality: job.modality || '',
          stipend: job.stipend || ''
        }, state.user);
      }
    } catch (err) {
      showPcToast(L('Erro na candidatura', 'Application error'), L('Não foi possível registar a candidatura', 'Could not submit application'), err && err.message ? err.message : L('Tenta novamente.', 'Please try again.'));
      return;
    }

    state.user.appliedInternships.push(intId);
    completeMilestone('m-internship');

    if (state.user.prefEmail) {
      sendStudentEmail({
        toEmail: state.user.email,
        toName: state.user.name,
        subject: 'Candidatura registada: ' + job.role + ', ' + job.company,
        tag: 'Bolsa de Estágios',
        intro: 'A tua candidatura (' + state.user.studentNumber + ', ' + state.user.course + ') foi registada na plataforma START POINT e disponibilizada à equipa de recrutamento/GIP.',
        bullets: [
          'Posição: ' + job.role,
          'Entidade: ' + job.company,
          'Condições: ' + job.stipend + ' (' + job.modality + ')',
          'Etapa 04 do Passaporte atualizada'
        ]
      });
    }

    pushNotification({
      title: L('Candidatura registada: ' + job.company, 'Application saved: ' + job.company),
      body: L('Disponibilizada na plataforma START POINT para a equipa de recrutamento/GIP.', 'Shared on the START POINT platform with the recruiting/GIP team.'),
      category: L('Estágios', 'Internships')
    });

    await persistUserProfile();
    renderInternships();
    renderPassport();
  }

  function simulateNewInternshipPublished() {
    const selector = document.getElementById('sim-internship-area');
    let chosenArea = selector ? selector.value : 'auto';
    if (chosenArea === 'auto') {
      chosenArea = state.user && state.user.interests.length ? state.user.interests[0] : 'empreendedorismo';
    }

    const pool = D.simulatedNewInternships || [];
    if (!pool.length) return;
    const template = pool.find(p => p.areas[0] === chosenArea) || pool[ui.simCursor % pool.length];
    ui.simCursor += 1;

    const newJob = Object.assign(clone(template), {
      id: 'int-live-' + Date.now(),
      seedKey: template.role,
      postedAt: 'Publicada agora',
      areas: [chosenArea].concat(template.areas.filter(a => a !== chosenArea)).slice(0, 2)
    });

    state.internships.unshift(newJob);
    saveUiState();
    updateCountersAndNav();

    if (!state.user) {
      pushNotification({
        title: L('Nova oferta: ', 'New offer: ') + newJob.company,
        body: L('Entra na tua conta para receber alertas apenas das tuas áreas.', 'Sign in to receive alerts only for your areas of interest.'),
        category: L('Estágios', 'Internships')
      });
      renderInternships();
      return;
    }

    const locNewJob = LX('internship', newJob);
    const match = evaluateInternshipMatch(newJob, state.user);
    if (match.matched && state.user.prefEmail) {
      sendStudentEmail({
        toEmail: state.user.email,
        toName: state.user.name,
        subject: 'Nova oferta compatível (' + match.score + '%): ' + newJob.role,
        tag: 'Alerta de Estágio',
        intro: 'Foi publicada uma vaga na área "' + match.matchedAreas.map(getAreaLabel).join(', ') + '":',
        bullets: [
          'Entidade: ' + newJob.company + ', ' + newJob.city,
          'Condições: ' + newJob.stipend
        ],
        templateType: 'internship_match',
        templateVars: {
          name: state.user.name,
          company: newJob.company,
          role: newJob.role,
          stipend: newJob.stipend,
          score: match.score,
          interests: match.matchedAreas.map(getAreaLabel)
        }
      });
      pushNotification({
        title: L('Alerta enviado (', 'Alert sent (') + match.score + '%)',
        body: locNewJob.company + ': ' + locNewJob.role,
        category: L('Alerta de Estágio', 'Internship Alert')
      });
    } else {
      pushNotification({
        title: L('Filtro seletivo ativo', 'Selective filter active'),
        body: L(
          'Vaga de ' + getAreaLabel(chosenArea) + ' publicada sem envio de email por estar fora das tuas áreas.',
          'An opening in ' + getAreaLabel(chosenArea) + ' was posted without sending an email because it is outside your areas.'
        ),
        category: L('Filtro de Email', 'Email Filter')
      });
    }
    renderInternships();
  }

  function setTrainingFilter(f) {
    ui.trainingFilter = f;
    document.querySelectorAll('#training-filters .filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.tfilter === f);
    });
    renderTrainings();
  }

  function renderAcademyTracks() {
    const box = document.getElementById('academy-tracks-container');
    if (!box || !window.StartPointAcademy) return;
    const lang = getLang();
    const tracks = window.StartPointAcademy.getTracks(lang);
    const heading = window.StartPointI18n ? window.StartPointI18n.t('academy.heading') : 'START POINT Academy 2.0 (PAO 2027)';
    const note = window.StartPointI18n ? window.StartPointI18n.t('academy.note') : 'Quatro trilhos práticos e o módulo Academy Inclusiva ("Working in Portugal") para estudantes internacionais.';
    box.innerHTML =
      '<h3>' + escapeHtml(heading) + '</h3>' +
      '<p class="text-muted">' + escapeHtml(note) + '</p>' +
      '<div class="academy-tracks-grid">' +
        tracks.map(tr =>
          '<article class="academy-track-card">' +
            '<span class="meta-plain-label">' + escapeHtml(tr.code) + '</span>' +
            '<h4>' + escapeHtml(tr.title) + '</h4>' +
            '<p>' + escapeHtml(tr.summary) + '</p>' +
            '<span class="deposit-note">' + escapeHtml(window.StartPointAcademy.getDepositLabel(tr, lang)) + '</span>' +
          '</article>'
        ).join('') +
      '</div>';
  }

  function renderTrainings() {
    renderAcademyTracks();
    const grid = document.getElementById('trainings-grid');
    if (!grid) return;
    const query = (document.getElementById('training-search')?.value || '').trim().toLowerCase();

    const list = state.trainings.filter(item => {
      if (ui.trainingFilter === 'mine') {
        if (!state.user || !state.user.enrolledActivities.includes(item.id)) return false;
      } else if (ui.trainingFilter === 'Interna' || ui.trainingFilter === 'Externa') {
        if (String(item.scope || '') !== ui.trainingFilter) return false;
      } else if (ui.trainingFilter !== 'all') {
        if (!String(item.city || '').includes(ui.trainingFilter)) return false;
      }
      if (query) {
        const loc = LX('activity', item);
        const hay = [
          item.title, item.category, item.scope, item.city, item.description, item.location, item.speaker,
          loc.title, loc.category, loc.scopeLabel, loc.city, loc.description, loc.location, loc.speaker
        ].join(' ').toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });

    if (!list.length) {
      grid.innerHTML =
        '<div class="panel-card text-center">' +
          '<h3>' + escapeHtml(L('Nenhuma formação encontrada', 'No trainings found')) + '</h3>' +
          '<p class="text-muted">' + escapeHtml(L('Ajusta os filtros ou limpa a pesquisa.', 'Adjust the filters or clear your search.')) + '</p>' +
          '<button type="button" class="btn btn-dark btn-sm mt-3" onclick="app.setTrainingFilter(\'all\')">' + escapeHtml(L('Mostrar todas', 'Show all')) + '</button>' +
        '</div>';
      return;
    }

    grid.innerHTML = list.map(rawT => {
      const t = LX('activity', rawT);
      const lang = getLang();
      const depStatus = window.StartPointAcademy ? window.StartPointAcademy.getDepositStatus(t.id, state.user) : 'none';
      const depEur = t.depositEur !== undefined ? Number(t.depositEur) : (String(t.scope || '') === 'Externa' ? 5 : 0);
      const depText = depStatus === 'refunded'
        ? L('Caução devolvida (presença confirmada via QR)', 'Deposit refunded (QR verified)')
        : (window.StartPointAcademy ? window.StartPointAcademy.getDepositLabel({ depositEur: depEur }, lang) : '');
      const scopeLabel = t.scopeLabel || (t.scope ? (lang === 'en' ? (t.scope === 'Interna' ? 'Internal Training' : t.scope === 'Externa' ? 'External Training' : t.scope) : 'Formação ' + t.scope) : '');
      return buildActivityCard(Object.assign({}, t, {
        category: scopeLabel || (t.category || L('Formação', 'Training')),
        highlight: depText || t.highlight || ''
      }));
    }).join('');
    applyProgressBars(grid);
  }

  function trackInternshipExternalClick(intId) {
    const job = state.internships.find(i => i.id === intId);
    if (!job) return;
    if (state.user) {
      if (!state.user.appliedInternships.includes(intId)) {
        state.user.appliedInternships.push(intId);
        completeMilestone('m-internship');
        persistUserProfile();
      }
      showPcToast(L('Oferta externa', 'External offer'), L('A abrir site da empresa', 'Opening company website'), L('A redirecionar para a página oficial de ', 'Redirecting to the official page of ') + job.company + '.');
      renderInternships();
      renderPassport();
    } else {
      showPcToast(L('Oferta externa', 'External offer'), L('A abrir site oficial', 'Opening official website'), L('A redirecionar para a página de ', 'Redirecting to the page of ') + job.company + '.');
    }
  }

  function renderInternships() {
    const grid = document.getElementById('internships-grid');
    if (!grid) return;

    const query = (document.getElementById('internship-search')?.value || '').trim().toLowerCase();
    const list = state.internships
      .map(job => ({ job, match: evaluateInternshipMatch(job, state.user) }))
      .filter(({ job, match }) => {
        if (ui.internshipFilter === 'matched' && !match.matched) return false;
        if (ui.internshipFilter === 'applied' && (!state.user || !state.user.appliedInternships.includes(job.id))) return false;
        if (query) {
          const loc = LX('internship', job);
          const hay = [
            job.role, job.company, job.city, job.modality, job.type, job.description,
            loc.role, loc.company, loc.city, loc.modality, loc.type, loc.description,
            (job.tags || []).join(' '), (job.recommendedCourses || []).join(' ')
          ].join(' ').toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => b.match.score - a.match.score);

    if (!list.length) {
      grid.innerHTML =
        '<div class="panel-card text-center">' +
          '<h3>' + escapeHtml(L('Nenhuma oferta encontrada', 'No offers found')) + '</h3>' +
          '<p class="text-muted">' + escapeHtml(L('Ajusta os filtros ou limpa a pesquisa.', 'Adjust the filters or clear your search.')) + '</p>' +
          '<button type="button" class="btn btn-dark btn-sm mt-3" onclick="app.setInternshipFilter(\'all\')">' + escapeHtml(L('Ver todas as ofertas', 'View all offers')) + '</button>' +
        '</div>';
      return;
    }

    grid.innerHTML = list.map(({ job: rawJob, match }) => {
      const job = LX('internship', rawJob);
      const applied = state.user && state.user.appliedInternships.includes(job.id);
      return (
        '<article class="internship-card' + (match.matched ? ' matched-highlight' : '') + '">' +
          '<div>' +
            '<div class="card-top-meta">' +
              '<span class="text-muted">' + escapeHtml(job.company) + ', ' + escapeHtml(job.city) + '</span>' +
              (match.matched
                ? '<span class="match-badge">' + escapeHtml(L('Compatível ', 'Match ')) + match.score + '%</span>'
                : '<span class="text-muted">' + escapeHtml(job.postedAt || '') + '</span>') +
            '</div>' +
            '<h3>' + escapeHtml(job.role) + '</h3>' +
            '<p>' + escapeHtml(job.description) + '</p>' +
            '<div class="meta-list">' +
              '<span><strong>' + escapeHtml(L('Condições:', 'Compensation:')) + '</strong> ' + escapeHtml(job.stipend) + '</span>' +
              '<span><strong>' + escapeHtml(L('Formato:', 'Format:')) + '</strong> ' + escapeHtml(job.type) + ', ' + escapeHtml(job.modality) + '</span>' +
              '<span><strong>' + escapeHtml(L('Áreas:', 'Areas:')) + '</strong> ' + escapeHtml((job.areas || []).map(getAreaLabel).join(', ')) + '</span>' +
            '</div>' +
            '<div class="tag-row">' + (job.tags || []).map(t => '<span class="mini-tag">' + escapeHtml(t) + '</span>').join('') + '</div>' +
          '</div>' +
          (function () {
            const extUrl = sanitizeUrl(job.applyUrl || '', false);
            if (extUrl) {
              return '<a class="btn btn-primary btn-sm w-full" href="' + escapeHtml(extUrl) + '" target="_blank" rel="noopener noreferrer" onclick="app.trackInternshipExternalClick(\'' + escapeHtml(job.id) + '\')">' +
                SVG.external + '<span>' + escapeHtml(L('Candidatar no site da empresa', 'Apply on company site')) + '</span>' +
              '</a>';
            }
            return applied
              ? '<button type="button" class="btn btn-confirmed btn-sm w-full" disabled>' + escapeHtml(L('Candidatura registada', 'Application submitted')) + '</button>'
              : '<button type="button" class="btn btn-primary btn-sm w-full" onclick="app.applyInternship(\'' + escapeHtml(job.id) + '\')">' + escapeHtml(L('Submeter candidatura', 'Submit application')) + '</button>';
          })() +
        '</article>'
      );
    }).join('');
  }

  // ==================== PASSAPORTE ====================
  function completeMilestone(milestoneId) {
    if (!state.user || !milestoneId) return;
    if (!state.user.completedMilestones.includes(milestoneId)) {
      state.user.completedMilestones.push(milestoneId);
      persistUserProfile();
      updateCountersAndNav();
      renderPassport();
    }
  }

  function getPassportLevel(points) {
    const pts = Number(points) || 0;
    if (pts >= 300) return L('Líder UMinho', 'UMinho Leader');
    if (pts >= 150) return L('Embaixador START POINT', 'START POINT Ambassador');
    if (pts >= 50) return L('Participante Ativo', 'Active Participant');
    return L('Explorador', 'Explorer');
  }

  function renderRealQrModal(title, subtitle, payload, metaRows, closeLabel) {
    const modal = document.getElementById('modal-content');
    modal.innerHTML =
      '<div class="text-center">' +
        '<h3 id="modal-title">' + escapeHtml(title) + '</h3>' +
        '<p class="text-muted">' + escapeHtml(subtitle) + '</p>' +
        '<div class="qr-canvas-wrap" id="modal-qr-canvas" aria-label="' + escapeHtml(L('Código QR escaneável', 'Scannable QR code')) + '"></div>' +
        '<div class="meta-list mb-4">' + metaRows.map(r => '<span><strong>' + escapeHtml(r.label) + ':</strong> ' + escapeHtml(r.value) + '</span>').join('') + '</div>' +
        '<button type="button" class="btn btn-dark w-full" onclick="app.closeModal()">' + escapeHtml(closeLabel || L('Fechar', 'Close')) + '</button>' +
      '</div>';
    document.getElementById('modal-overlay').classList.add('open');
    const holder = document.getElementById('modal-qr-canvas');
    if (holder && window.StartPointQR && typeof window.StartPointQR.renderQrInto === 'function') {
      window.StartPointQR.renderQrInto(holder, payload, 188);
    } else if (holder) {
      holder.textContent = payload;
    }
  }

  function openPersonalQrModal() {
    if (!state.user) {
      openAuthModal('login');
      return;
    }
    const u = state.user;
    const payload = window.StartPointQR && typeof window.StartPointQR.encodeUniversalQr === 'function'
      ? window.StartPointQR.encodeUniversalQr(u)
      : 'SP2|PASS|' + (u.uid || '') + '|' + (u.studentNumber || '');
    const photoUrl = sanitizeUrl(u.photoUrl || '', true);
    const avatarHtml = photoUrl
      ? '<img class="student-avatar-img" src="' + escapeHtml(photoUrl) + '" alt="Fotografia de ' + escapeHtml(u.name) + '" width="64" height="64">'
      : '<span class="student-avatar">' + escapeHtml(getInitials(u.name)) + '</span>';
    const enrolledList = u.enrolledActivities.map(id => findAnyActivity(id)).filter(Boolean).map(a => LX('activity', a));

    const modal = document.getElementById('modal-content');
    modal.innerHTML =
      '<div class="universal-qr-card">' +
        '<div class="universal-qr-header">' +
          avatarHtml +
          '<div>' +
            '<h3 id="modal-title">' + escapeHtml(u.name) + '</h3>' +
            '<p class="text-muted">' + escapeHtml(u.studentNumber) + ', ' + escapeHtml(u.age) + ' ' + escapeHtml(L('anos', 'years old')) + ', ' + escapeHtml(u.course) + '</p>' +
            '<p class="text-muted">' + escapeHtml(u.email) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="qr-canvas-wrap" id="modal-qr-canvas" aria-label="' + escapeHtml(L('QR Code Universal escaneável', 'Scannable Universal QR Code')) + '"></div>' +
        '<div class="universal-qr-activities">' +
          '<h4>' + escapeHtml(L('Atividades e formações inscritas', 'Registered activities & trainings')) + ' (' + enrolledList.length + ')</h4>' +
          (enrolledList.length
            ? '<ul>' + enrolledList.map(a => '<li><strong>' + escapeHtml(a.title) + '</strong><span>' + escapeHtml(a.date || '') + '</span></li>').join('') + '</ul>'
            : '<p class="text-muted">' + escapeHtml(L('Ainda sem inscrições ativas.', 'No active registrations yet.')) + '</p>') +
          '<p class="text-muted mt-2"><strong>' + escapeHtml(L('Pontos verificados:', 'Verified points:')) + '</strong> ' + (Number(u.points) || 0) + ' pts (' + escapeHtml(getPassportLevel(u.points)) + ')</p>' +
        '</div>' +
        '<p class="text-muted mt-3">' + escapeHtml(L('Guarda esta imagem no telemóvel para mostrar offline no evento.', 'Save this image on your phone to show offline at the event.')) + '</p>' +
        '<div class="flex-row flex-wrap gap-2 mt-4">' +
          '<button type="button" class="btn btn-primary btn-sm flex-1" onclick="app.downloadUniversalQrImage()">' + escapeHtml(L('Guardar QR Code (PNG)', 'Save QR Code (PNG)')) + '</button>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="app.closeModal()">' + escapeHtml(L('Fechar', 'Close')) + '</button>' +
        '</div>' +
      '</div>';
    document.getElementById('modal-overlay').classList.add('open');
    const holder = document.getElementById('modal-qr-canvas');
    if (holder && window.StartPointQR && typeof window.StartPointQR.renderQrInto === 'function') {
      window.StartPointQR.renderQrInto(holder, payload, 192);
    } else if (holder) {
      holder.textContent = payload;
    }
  }

  function claimPrivilege(privId) {
    if (!state.user) {
      openAuthModal('login');
      return;
    }
    const priv = (D.privileges || []).find(p => p.id === privId);
    if (!priv || state.user.claimedPrivileges.includes(privId)) return;

    const doneCount = state.user.completedMilestones.length;
    if (doneCount < priv.reqSteps) {
      showPcToast(L('Etapas insuficientes', 'Not enough milestones'), L('Requer ' + priv.reqSteps + ' etapa(s) concluída(s)', 'Requires ' + priv.reqSteps + ' completed milestone(s)'), L('Tens atualmente ' + doneCount + ' etapas concluídas.', 'You currently have ' + doneCount + ' completed milestones.'));
      return;
    }

    state.user.claimedPrivileges.push(privId);
    persistUserProfile();

    const code = 'AAUM-' + priv.id.slice(5).toUpperCase() + '-' + state.user.studentNumber;
    if (state.user.prefEmail) {
      sendStudentEmail({
        toEmail: state.user.email,
        toName: state.user.name,
        subject: 'Benefício confirmado: ' + priv.title,
        tag: 'Passaporte Académico',
        intro: 'Reserva confirmada para ' + state.user.studentNumber + ':',
        bullets: ['Benefício: ' + priv.title, 'Código: ' + code],
        templateType: 'passport_benefit',
        templateVars: {
          name: state.user.name,
          studentNumber: state.user.studentNumber,
          benefitTitle: priv.title,
          code,
          interests: state.user.interests.map(getAreaLabel)
        }
      });
    }
    pushNotification({
      title: L('Benefício confirmado: ', 'Privilege confirmed: ') + (LX('privilege', priv).title || priv.title),
      body: L('Código ', 'Code ') + code + L(' registado.', ' registered.'),
      category: L('Passaporte', 'Passport')
    });
    renderPassport();
  }

  function renderPassport() {
    const fracEl = document.getElementById('pass-fraction');
    if (!fracEl) return;

    const teaserEl = document.getElementById('passport-public-teaser');
    const authContentEl = document.getElementById('passport-authenticated-content');
    const notifBtn = document.getElementById('passport-enable-notif-btn');

    if (!state.user) {
      toggleHidden(authContentEl, true);
      toggleHidden(notifBtn, true);
      if (teaserEl) {
        toggleHidden(teaserEl, false);
        teaserEl.innerHTML =
          '<div class="panel-card locked-gate-card public-teaser text-center">' +
            '<h3>' + escapeHtml(L('O teu Passaporte Académico START POINT', 'Your START POINT Academic Passport')) + '</h3>' +
            '<p class="text-muted">' + escapeHtml(L('Acompanha a tua participação na 18.ª edição com acreditação digital via QR Code Universal, pontos verificados e benefícios exclusivos AAUMinho.', 'Track your participation in the 18th edition with Universal QR Code check-in, verified points and exclusive AAUMinho benefits.')) + '</p>' +
            '<ul class="teaser-features">' +
              '<li>' + escapeHtml(L('QR Code Universal pessoal para check-in em atividades e stands', 'Personal Universal QR Code for activity and booth check-in')) + '</li>' +
              '<li>' + escapeHtml(L('Pontos verificados por etapa, candidatura a estágio e presença', 'Verified points for milestones, internship applications and attendance')) + '</li>' +
              '<li>' + escapeHtml(L('Distinções de participação, certificados UMinho e privilégios AAUMinho', 'Participation distinctions, UMinho certificates and AAUMinho perks')) + '</li>' +
            '</ul>' +
            '<button type="button" class="btn btn-primary btn-pill" onclick="app.openAuthModal(\'login\')">' + escapeHtml(L('Entrar para ver o meu Passaporte', 'Sign in to view my Passport')) + '</button>' +
          '</div>';
      }
      return;
    }

    toggleHidden(teaserEl, true);
    toggleHidden(authContentEl, false);
    toggleHidden(notifBtn, false);

    const milestones = D.milestones || [];
    const done = state.user ? state.user.completedMilestones : [];
    const stands = state.user ? state.user.visitedStands : [];
    const checkedActs = state.user ? (state.user.checkedInActivities || []) : [];
    const pts = state.user ? (Number(state.user.points) || 0) : 0;
    const total = Math.max(1, milestones.length);
    const pct = Math.round((done.length / total) * 100);

    const ptsEl = document.getElementById('pass-points-value');
    const lvlEl = document.getElementById('pass-level-badge');
    if (ptsEl) ptsEl.textContent = pts + ' ' + L('pontos', 'points');
    if (lvlEl) lvlEl.textContent = getPassportLevel(pts);

    fracEl.textContent = done.length + ' / ' + total;
    document.getElementById('pass-student-tag').textContent = state.user
      ? state.user.name + ', ' + state.user.studentNumber + ', ' + state.user.course
      : L('Sessão de visitante', 'Guest session');
    const personalCodeEl = document.getElementById('pass-personal-code');
    if (personalCodeEl) {
      personalCodeEl.textContent = state.user ? 'SP-' + state.user.studentNumber : L('SP-ESTUDANTE', 'SP-STUDENT');
    }
    document.getElementById('pass-stands-count').textContent =
      getLang() === 'en'
        ? checkedActs.length + ' activity & ' + stands.length + ' booth check-in(s) verified'
        : checkedActs.length + ' atividade(s) e ' + stands.length + ' stand(s) validados presencialmente';
    document.getElementById('pass-pct-label').textContent = pct + '% ' + L('concluído', 'completed');
    const bar = document.getElementById('pass-progress-bar');
    if (bar) bar.style.width = pct + '%';
    document.getElementById('milestones-progress-label').textContent = done.length + ' ' + L('de', 'of') + ' ' + total + ' ' + L('concluídas', 'completed');
    document.getElementById('privileges-unlock-label').textContent = done.length + ' ' + L('etapa(s) concluída(s)', 'milestone(s) completed');

    document.getElementById('milestones-list').innerHTML = milestones.map(rawM => {
      const m = LX('milestone', rawM);
      const isDone = done.includes(m.id);
      return (
        '<div class="milestone-item' + (isDone ? ' done' : '') + '">' +
          '<div class="milestone-left">' +
            '<div class="milestone-code">' + (isDone ? SVG.check : escapeHtml(m.code)) + '</div>' +
            '<div><h4>' + escapeHtml(m.title) + '</h4><p>' + escapeHtml(m.desc) + '</p></div>' +
          '</div>' +
          '<span class="status-tag">' + escapeHtml(isDone ? L('Concluída', 'Completed') : L('Pendente', 'Pending')) + '</span>' +
        '</div>'
      );
    }).join('');

    document.getElementById('distinctions-grid').innerHTML = (D.distinctions || []).map(rawD => {
      const d = LX('distinction', rawD);
      const unlocked = state.user && ((d.reqMilestone && done.includes(d.reqMilestone)) || (d.reqCount && done.length >= d.reqCount));
      return (
        '<div class="distinction-tile' + (unlocked ? ' unlocked' : '') + '">' +
          '<span class="status-tag">' + escapeHtml(unlocked ? L('Atribuída', 'Unlocked') : L('Por desbloquear', 'Locked')) + '</span>' +
          '<h4>' + escapeHtml(d.title) + '</h4>' +
          '<p>' + escapeHtml(d.desc) + '</p>' +
        '</div>'
      );
    }).join('');

    document.getElementById('privileges-grid').innerHTML = (D.privileges || []).map(rawP => {
      const p = LX('privilege', rawP);
      const claimed = state.user && state.user.claimedPrivileges.includes(p.id);
      const eligible = done.length >= p.reqSteps;
      return (
        '<div class="privilege-card">' +
          '<div class="card-top-meta">' +
            '<span class="text-muted">' + escapeHtml(p.category) + '</span>' +
            '<span class="status-tag">' + p.reqSteps + ' ' + escapeHtml(L('etapa(s)', 'step(s)')) + '</span>' +
          '</div>' +
          '<h4>' + escapeHtml(p.title) + '</h4>' +
          '<p>' + escapeHtml(p.desc) + '</p>' +
          '<span class="text-muted">' + escapeHtml(p.stock) + '</span>' +
          (claimed
            ? '<button type="button" class="btn btn-confirmed btn-sm mt-3" disabled>' + escapeHtml(L('Comprovativo emitido', 'Voucher issued')) + '</button>'
            : '<button type="button" class="btn ' + (eligible ? 'btn-primary' : 'btn-outline') + ' btn-sm mt-3" onclick="app.claimPrivilege(\'' + escapeHtml(p.id) + '\')">' +
                escapeHtml(eligible ? L('Requerer benefício', 'Claim benefit') : L('Requer ' + p.reqSteps + ' etapas', 'Requires ' + p.reqSteps + ' steps')) +
              '</button>') +
        '</div>'
      );
    }).join('');

    const factsBox = document.getElementById('edition-facts-list');
    if (factsBox) {
      const rawFacts = D.editionFacts;
      const statLabelMap = {
        'Oradores': 'Speakers',
        'Participantes': 'Participants',
        'Entidades': 'Organizations',
        'em Prémios': 'in Prizes'
      };
      const venueDateMap = {
        '20 e 21 de outubro': 'October 20 and 21',
        '18 de novembro': 'November 18'
      };
      const venueNameMap = {
        'Pavilhão Desportivo de Gualtar': 'Gualtar Sports Hall'
      };
      let rows = [];
      if (rawFacts && typeof rawFacts === 'object') {
        rows = [{ label: L('Edição', 'Edition'), value: getLang() === 'en' ? '18th edition' : (rawFacts.edition || '18.ª edição') }];
        if (Array.isArray(rawFacts.stats)) {
          rawFacts.stats.forEach(st => rows.push({
            label: getLang() === 'en' ? (statLabelMap[st.label] || st.label || '') : (st.label || ''),
            value: st.value || ''
          }));
        }
        if (Array.isArray(rawFacts.venues)) {
          rawFacts.venues.forEach(v => {
            const dt = getLang() === 'en' ? (venueDateMap[v.dates] || v.dates || '') : (v.dates || '');
            const vn = getLang() === 'en' ? (venueNameMap[v.venue] || v.venue || '') : (v.venue || '');
            rows.push({ label: v.city || L('Local', 'Venue'), value: dt + ', ' + vn });
          });
        }
      }
      factsBox.innerHTML = rows.map(r =>
        '<div class="data-row"><strong>' + escapeHtml(r.label) + '</strong><span class="text-muted">' + escapeHtml(r.value) + '</span></div>'
      ).join('');
    }

    document.getElementById('engagement-schools').innerHTML = (D.engagementSchools || []).map((sc, idx) => {
      const sName = (I18N() && I18N().getSchoolName) ? I18N().getSchoolName(sc.school) : sc.school;
      const locale = getLang() === 'en' ? 'en-GB' : 'pt-PT';
      return '<div class="data-row">' +
        '<div class="flex-row gap-2">' +
          '<span class="rank-num">' + (idx + 1) + '</span>' +
          '<div><strong>' + escapeHtml(sName) + '</strong><div class="text-muted">' + sc.participants + ' ' + escapeHtml(L('participantes', 'participants')) + '</div></div>' +
        '</div>' +
        '<strong>' + Number(sc.accreditations || 0).toLocaleString(locale) + ' ' + escapeHtml(L('acreditações', 'check-ins')) + '</strong>' +
      '</div>';
    }).join('');
  }

  // ==================== EMPRESAS E FAQ ====================
  function setCompanyFilter(f) {
    ui.companyFilter = f;
    document.querySelectorAll('#company-city-filters .filter-chip').forEach(c => {
      c.classList.toggle('active', c.dataset.cfilter === f);
    });
    renderCompanies();
  }

  function renderCompanies() {
    const grid = document.getElementById('companies-grid');
    if (!grid) return;
    const q = (document.getElementById('company-search')?.value || '').trim().toLowerCase();

    const list = (state.companies || D.companies || []).filter(c => {
      if (ui.companyFilter !== 'all' && !String(c.city || '').includes(ui.companyFilter)) return false;
      if (q) {
        const loc = LX('company', c, c.name);
        if (!(c.name + ' ' + c.sector + ' ' + c.city + ' ' + loc.sector + ' ' + loc.city).toLowerCase().includes(q)) return false;
      }
      return true;
    });

    grid.innerHTML = list.map(rawC => {
      const c = LX('company', rawC, rawC.name);
      const logoUrl = sanitizeUrl(c.logo || '', false);
      const brandMark = logoUrl
        ? '<div class="company-logo-box">' +
            '<img class="company-logo-img" src="' + escapeHtml(logoUrl) + '" alt="' + escapeHtml(L('Logótipo ', 'Logo ') + c.name) + '" loading="lazy" width="140" height="54" onerror="this.hidden=true;this.nextElementSibling.hidden=false;">' +
            '<div class="company-monogram" hidden aria-hidden="true">' + escapeHtml(c.badge) + '</div>' +
          '</div>'
        : '<div class="company-monogram">' + escapeHtml(c.badge) + '</div>';
      return (
        '<article class="company-card">' +
          '<div>' +
            '<div class="card-top-meta">' +
              brandMark +
              '<span class="status-tag">' + escapeHtml(c.tier) + '</span>' +
            '</div>' +
            '<h3>' + escapeHtml(c.name) + '</h3>' +
            '<p>' + escapeHtml(c.sector) + '</p>' +
            '<span class="text-muted">' + escapeHtml(c.city) + ', ' + c.openRoles + ' ' + escapeHtml(L('vagas', 'open roles')) + '</span>' +
          '</div>' +
          '<button type="button" class="btn btn-outline btn-sm mt-3" onclick="app.jumpToCompanyInternships(\'' + escapeHtml(c.name) + '\')">' + escapeHtml(L('Ver ofertas', 'View offers')) + '</button>' +
        '</article>'
      );
    }).join('');
  }

  function jumpToCompanyInternships(companyName) {
    navigate('internships');
    const search = document.getElementById('internship-search');
    if (search) {
      search.value = String(companyName || '').split(' ')[0];
      setInternshipFilter('all');
    }
  }

  function renderFaqs() {
    const box = document.getElementById('home-faq-list');
    if (!box) return;
    box.innerHTML = (D.faqs || []).map((rawF, i) => {
      const f = (I18N() && I18N().getFaq) ? I18N().getFaq(rawF, i) : rawF;
      return '<details class="faq-item"' + (i < 2 ? ' open' : '') + '>' +
        '<summary>' + escapeHtml(f.q) + '</summary>' +
        '<p>' + escapeHtml(f.a) + '</p>' +
      '</details>';
    }).join('');
  }

  // ==================== ESTUDIO ADMIN V2 (RBAC + 5 SUB-ABAS) ====================
  function getAdminTypeConfig(typeId) {
    return ADMIN_TYPES.find(t => t.id === typeId) || ADMIN_TYPES[0];
  }

  function setAdminSubtab(subtabId) {
    if (state.adminSubtab === 'checkin' && subtabId !== 'checkin') {
      stopQrScanner();
    }
    state.adminSubtab = subtabId;
    if (subtabId === 'av' && !['video', 'podcast'].includes(state.adminDraft.type)) {
      state.adminDraft.type = 'video';
    }
    if (subtabId === 'events' && !['activity_program', 'activity_gip', 'activity_liftoff'].includes(state.adminDraft.type)) {
      state.adminDraft.type = 'activity_program';
    }
    renderAdminView();
  }

  function renderAdminView() {
    const denied = document.getElementById('admin-access-denied');
    const root = document.getElementById('admin-studio-root');
    const pill = document.getElementById('admin-mode-pill');

    if (pill) {
      pill.textContent = state.mode === 'firebase' ? L('Firebase ligado', 'Firebase connected') : L('Modo local de pré-visualização', 'Local preview mode');
      pill.classList.toggle('is-firebase', state.mode === 'firebase');
      pill.classList.toggle('is-local', state.mode !== 'firebase');
    }

    if (!isAdmin()) {
      stopQrScanner();
      toggleHidden(denied, false);
      toggleHidden(root, true);
      if (root) root.innerHTML = '';
      return;
    }

    toggleHidden(denied, true);
    toggleHidden(root, false);

    const tabsHtml =
      '<div class="admin-subtabs mb-6" role="tablist" aria-label="' + escapeHtml(L('Secções do Estúdio Admin', 'Admin Studio sections')) + '">' +
        ADMIN_SUBTABS.map(tab =>
          '<button type="button" role="tab" aria-selected="' + (state.adminSubtab === tab.id) + '" ' +
          'class="admin-subtab' + (state.adminSubtab === tab.id ? ' active' : '') + '" ' +
          'onclick="app.setAdminSubtab(\'' + tab.id + '\')">' + escapeHtml(tab.label) + '</button>'
        ).join('') +
      '</div>';

    root.innerHTML = tabsHtml + '<div id="admin-subtab-body"></div>';
    const body = document.getElementById('admin-subtab-body');

    if (state.adminSubtab === 'overview') renderAdminOverview(body);
    else if (state.adminSubtab === 'checkin') renderAdminCheckin(body);
    else if (state.adminSubtab === 'attendees') renderAdminAttendees(body);
    else if (state.adminSubtab === 'magazines') renderAdminMagazines(body);
    else if (state.adminSubtab === 'av') renderAdminMediaOrEvents(body, 'av');
    else if (state.adminSubtab === 'events') renderAdminMediaOrEvents(body, 'events');
    else if (state.adminSubtab === 'companies') renderAdminCompanies(body);
    else renderAdminModeration(body);
  }

  // ==================== ADMIN: CHECK-IN QR (APP DE STAFF) ====================
  function getAllCheckinActivities() {
    return []
      .concat(state.activities.map(a => ({ id: a.id, title: a.title, group: 'Programa' })))
      .concat(state.trainings.map(a => ({ id: a.id, title: a.title, group: 'Formação' })))
      .concat(state.gipActivities.map(a => ({ id: a.id, title: a.title, group: 'GIP' })))
      .concat(state.liftoffActivities.map(a => ({ id: a.id, title: a.title, group: 'Liftoff' })));
  }

  function getCheckinTargets(type) {
    if (type === 'stand') {
      return (D.companies || []).map(c => ({
        id: 'stand-' + String(c.name || '').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: c.name
      }));
    }
    return getAllCheckinActivities().map(a => ({ id: a.id, title: a.title + ' (' + a.group + ')' }));
  }

  async function renderAdminCheckin(container) {
    checkinTargetType = 'activity';
    const targets = getCheckinTargets('activity');
    if (!targets.some(t => t.id === checkinTargetId) && targets.length) {
      checkinTargetId = targets[0].id;
    }

    container.innerHTML =
      '<div class="checkin-grid">' +
        '<div class="panel-card qr-scanner-box">' +
          '<h3>Leitor QR de Admissão</h3>' +
          '<div class="form-group mt-3">' +
            '<label for="checkin-target-id">Atividade</label>' +
            '<select id="checkin-target-id" class="form-control" onchange="app.setCheckinTargetId(this.value)">' +
              targets.map(t => '<option value="' + escapeHtml(t.id) + '"' + (t.id === checkinTargetId ? ' selected' : '') + '>' + escapeHtml(t.title) + '</option>').join('') +
            '</select>' +
          '</div>' +
          '<div class="qr-video-frame mt-3">' +
            '<video id="qr-scanner-video" playsinline muted></video>' +
            '<canvas id="qr-scanner-canvas" hidden></canvas>' +
          '</div>' +
          '<div class="flex-row flex-wrap gap-2 mt-3">' +
            '<button type="button" class="btn btn-primary btn-sm" onclick="app.startQrScanner()">Ligar câmara</button>' +
            '<button type="button" class="btn btn-outline btn-sm" onclick="app.stopQrScanner()">Parar câmara</button>' +
          '</div>' +
          '<form class="checkin-manual-row mt-4" onsubmit="app.handleManualCheckin(event)">' +
            '<input type="text" id="checkin-manual-input" class="form-control" placeholder="N.º de aluno (ex.: A104582) ou código QR">' +
            '<button type="submit" class="btn btn-primary btn-sm">Admitir presença</button>' +
          '</form>' +
          '<div id="qr-scan-status" class="qr-scan-status mt-3" aria-live="polite">Pronto para validar entradas.</div>' +
          '<div id="checkin-student-preview" class="mt-3"></div>' +
        '</div>' +
        '<div class="panel-card">' +
          '<h3>Últimas presenças validadas</h3>' +
          '<div id="admin-checkin-log" class="checkin-log-list mt-3"><p class="text-muted">A carregar registos...</p></div>' +
        '</div>' +
      '</div>';

    await refreshCheckinLog();
  }

  function setCheckinTargetType(type) {
    checkinTargetType = type === 'stand' ? 'stand' : 'activity';
    const targets = getCheckinTargets(checkinTargetType);
    checkinTargetId = targets.length ? targets[0].id : '';
    const body = document.getElementById('admin-subtab-body');
    if (body && state.adminSubtab === 'checkin') renderAdminCheckin(body);
  }

  function setCheckinTargetId(id) {
    checkinTargetId = id;
  }

  function setScanStatus(kind, message) {
    const el = document.getElementById('qr-scan-status');
    if (!el) return;
    el.className = 'qr-scan-status mt-3' + (kind ? ' is-' + kind : '');
    el.textContent = message;
  }

  async function startQrScanner() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setScanStatus('error', 'Este browser não permite acesso à câmara. Usa a admissão manual.');
      return;
    }
    stopQrScanner();
    try {
      qrStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      const video = document.getElementById('qr-scanner-video');
      if (!video) {
        stopQrScanner();
        return;
      }
      video.srcObject = qrStream;
      await video.play();
      setScanStatus('', 'Câmara ativa. Aponta para o código QR do estudante.');

      const hasBarcode = 'BarcodeDetector' in window;
      let detector = null;
      let jsQrFn = null;
      if (hasBarcode) {
        try {
          detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        } catch (e) {
          detector = null;
        }
      }
      if (!detector && window.StartPointQR && typeof window.StartPointQR.loadJsQr === 'function') {
        try {
          jsQrFn = await window.StartPointQR.loadJsQr();
        } catch (e) {
          jsQrFn = null;
        }
      }

      const canvas = document.getElementById('qr-scanner-canvas');
      const ctx = canvas ? canvas.getContext('2d', { willReadFrequently: true }) : null;

      const tick = async () => {
        if (!qrStream || state.adminSubtab !== 'checkin' || ui.currentView !== 'admin') {
          stopQrScanner();
          return;
        }
        if (video.readyState >= 2 && !qrScanBusy) {
          let decoded = '';
          if (detector) {
            try {
              const found = await detector.detect(video);
              if (found && found[0] && found[0].rawValue) decoded = found[0].rawValue;
            } catch (e) {
              // Ignora frame
            }
          } else if (jsQrFn && canvas && ctx) {
            canvas.width = video.videoWidth || 320;
            canvas.height = video.videoHeight || 240;
            ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
            const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQrFn(img.data, img.width, img.height);
            if (code && code.data) decoded = code.data;
          }
          if (decoded) {
            const now = Date.now();
            if (decoded !== lastScannedCode || now - lastScannedAt > 3500) {
              lastScannedCode = decoded;
              lastScannedAt = now;
              await processCheckinAdmission(decoded);
            }
          }
        }
        qrScanRaf = requestAnimationFrame(tick);
      };
      qrScanRaf = requestAnimationFrame(tick);
    } catch (err) {
      setScanStatus('error', 'Não foi possível ligar a câmara (' + (err && err.message ? err.message : 'permissão negada') + '). Usa a admissão manual.');
    }
  }

  function stopQrScanner() {
    if (qrScanRaf) {
      cancelAnimationFrame(qrScanRaf);
      qrScanRaf = 0;
    }
    if (qrStream) {
      try {
        qrStream.getTracks().forEach(t => t.stop());
      } catch (e) {
        // Silencioso
      }
      qrStream = null;
    }
    const video = document.getElementById('qr-scanner-video');
    if (video) video.srcObject = null;
  }

  async function handleManualCheckin(event) {
    event.preventDefault();
    const input = document.getElementById('checkin-manual-input');
    const raw = (input && input.value || '').trim();
    if (!raw) return;
    await processCheckinAdmission(raw);
    if (input) input.value = '';
  }

  async function processCheckinAdmission(rawValue) {
    if (!isAdmin()) return;
    if (!FS || typeof FS.admitStudentCheckin !== 'function') {
      setScanStatus('error', 'Serviço de check-in indisponível.');
      return;
    }
    const parsed = window.StartPointQR && typeof window.StartPointQR.parseQrPayload === 'function'
      ? window.StartPointQR.parseQrPayload(rawValue)
      : { kind: 'manual', uid: '', studentNumber: String(rawValue || '').trim().toUpperCase(), activityId: '' };

    const targets = getCheckinTargets(checkinTargetType);
    const chosenTarget = targets.find(t => t.id === checkinTargetId) || targets[0];
    const targetId = parsed.activityId && checkinTargetType === 'activity' ? parsed.activityId : (chosenTarget ? chosenTarget.id : 'geral');
    const targetTitle = chosenTarget ? chosenTarget.title : targetId;
    const points = checkinTargetType === 'stand' ? 30 : 50;

    qrScanBusy = true;
    try {
      const res = await FS.admitStudentCheckin({
        studentUid: parsed.uid || '',
        studentNumber: parsed.studentNumber || '',
        targetType: checkinTargetType,
        targetId,
        targetTitle,
        points
      }, state.user);

      const stu = (res && res.student) || null;
      const stuPhoto = stu && stu.photoUrl ? sanitizeUrl(stu.photoUrl, true) : '';
      const stuEnrolled = stu && Array.isArray(stu.enrolledActivities) ? stu.enrolledActivities : [];
      const wasEnrolled = checkinTargetType === 'activity' ? stuEnrolled.includes(targetId) : true;
      const previewEl = document.getElementById('checkin-student-preview');
      if (previewEl && stu) {
        previewEl.innerHTML =
          '<div class="checkin-student-preview">' +
            (stuPhoto
              ? '<img class="student-avatar-img" src="' + escapeHtml(stuPhoto) + '" alt="Foto de ' + escapeHtml(stu.name || '') + '" width="56" height="56">'
              : '<span class="student-avatar">' + escapeHtml(getInitials(stu.name || parsed.studentNumber)) + '</span>') +
            '<div>' +
              '<strong>' + escapeHtml(stu.name || parsed.studentNumber) + ' (' + escapeHtml(stu.studentNumber || '') + ')</strong>' +
              '<div class="text-muted">' + escapeHtml(stu.course || '') + '</div>' +
              (checkinTargetType === 'activity'
                ? '<div class="meta-plain-label">' + (wasEnrolled ? 'Estava inscrito nesta atividade' : 'Sem inscrição prévia nesta atividade') + '</div>'
                : '') +
            '</div>' +
          '</div>';
      }

      if (res && res.alreadyCheckedIn) {
        setScanStatus('warning', 'Já validado: ' + ((stu && stu.name) || parsed.studentNumber) + ' já tinha presença neste alvo.');
      } else {
        const stuName = (stu && stu.name) || parsed.studentNumber || 'Estudante';
        const ptsAwarded = (res && res.pointsAwarded) || points;
        setScanStatus('success', 'Presença admitida: ' + stuName + ' (+' + ptsAwarded + ' pts). Total: ' + ((res && res.newTotalPoints) || ptsAwarded) + ' pts.');
        if (state.user && stu && state.user.uid === stu.uid) {
          state.user.points = res.newTotalPoints;
          renderPassport();
        }
      }
      await refreshCheckinLog();
    } catch (err) {
      setScanStatus('error', err && err.message ? err.message : 'Não foi possível validar a presença.');
    } finally {
      qrScanBusy = false;
    }
  }

  async function refreshCheckinLog() {
    const box = document.getElementById('admin-checkin-log');
    if (!box) return;
    if (!FS || typeof FS.getAllCheckins !== 'function') {
      box.innerHTML = '<p class="text-muted">Sem histórico disponível.</p>';
      return;
    }
    try {
      const list = await FS.getAllCheckins(state.user);
      checkinLogsCache = Array.isArray(list) ? list : [];
      if (!checkinLogsCache.length) {
        box.innerHTML = '<p class="text-muted">Ainda sem presenças validadas.</p>';
        return;
      }
      box.innerHTML = checkinLogsCache.slice(0, 20).map(c =>
        '<div class="checkin-log-item">' +
          '<div><strong>' + escapeHtml(c.studentName || c.studentNumber || 'Estudante') + '</strong>' +
          '<div class="text-muted">' + escapeHtml(c.targetTitle || c.targetId || '') + '</div></div>' +
          '<span class="meta-plain-label">+' + (Number(c.pointsAwarded) || 0) + ' pts</span>' +
        '</div>'
      ).join('');
    } catch (err) {
      box.innerHTML = '<p class="text-muted">Erro ao carregar presenças.</p>';
    }
  }

  // ==================== ADMIN: INSCRITOS & EXCEL ====================
  function buildDemoAttendeesFixture() {
    const acts = getAllCheckinActivities();
    const pickAct = (i, fallbackId, fallbackTitle, fallbackCity) => {
      if (acts.length) {
        const a = acts[i % acts.length];
        return { id: a.id, title: a.title, city: a.city || a.location || fallbackCity };
      }
      return { id: fallbackId, title: fallbackTitle, city: fallbackCity };
    };
    const a0 = pickAct(0, 'act-demo-1', 'Speed Interviews', 'Braga, Gualtar');
    const a1 = pickAct(1, 'act-demo-2', 'Workshop CV e LinkedIn', 'Braga, Gualtar');
    const a2 = pickAct(2, 'act-demo-3', 'Demo Day Liftoff', 'Guimarães, Multiusos');
    const a3 = pickAct(3, 'act-demo-4', 'Feira de Estágios START POINT', 'Guimarães, Azurém');

    const now = Date.now();
    const isoDaysAgo = (d, h) => new Date(now - d * 86400000 - (h || 0) * 3600000).toISOString();

    const users = [
      { uid: 'demo-u1', name: 'Beatriz Ferreira', age: 21, studentNumber: 'A104218', email: 'a104218@alunos.uminho.pt', course: 'Engenharia Informática', interests: ['tecnologia', 'empreendedorismo'], points: 90, createdAt: isoDaysAgo(14), isDemoSample: true },
      { uid: 'demo-u2', name: 'Diogo Nogueira', age: 22, studentNumber: 'A103845', email: 'a103845@alunos.uminho.pt', course: 'Gestão', interests: ['gestao', 'marketing'], points: 60, createdAt: isoDaysAgo(12), isDemoSample: true },
      { uid: 'demo-u3', name: 'Mariana Oliveira', age: 20, studentNumber: 'A105102', email: 'a105102@alunos.uminho.pt', course: 'Engenharia Biomédica', interests: ['saude', 'investigacao'], points: 110, createdAt: isoDaysAgo(11), isDemoSample: true },
      { uid: 'demo-u4', name: 'Tomás Ribeiro', age: 23, studentNumber: 'A102691', email: 'a102691@alunos.uminho.pt', course: 'Design de Produto', interests: ['design', 'empreendedorismo'], points: 30, createdAt: isoDaysAgo(9), isDemoSample: true },
      { uid: 'demo-u5', name: 'Inês Carvalho', age: 21, studentNumber: 'A104730', email: 'a104730@alunos.uminho.pt', course: 'Economia', interests: ['gestao', 'sustentabilidade'], points: 60, createdAt: isoDaysAgo(8), isDemoSample: true },
      { uid: 'demo-u6', name: 'André Martins', age: 24, studentNumber: 'A101954', email: 'a101954@alunos.uminho.pt', course: 'Engenharia Eletrónica Industrial e Computadores', interests: ['tecnologia', 'industria'], points: 120, createdAt: isoDaysAgo(6), isDemoSample: true },
      { uid: 'demo-u7', name: 'Sofia Mendes', age: 19, studentNumber: 'A106311', email: 'a106311@alunos.uminho.pt', course: 'Ciências da Comunicação', interests: ['marketing', 'design'], points: 30, createdAt: isoDaysAgo(4), isDemoSample: true },
      { uid: 'demo-u8', name: 'Vasco Pereira', age: 22, studentNumber: 'A103529', email: 'a103529@alunos.uminho.pt', course: 'Direito', interests: ['gestao', 'impacto'], points: 0, createdAt: isoDaysAgo(2), isDemoSample: true }
    ];

    const mkReg = (u, act, status, daysAgo, ticket) => ({
      id: u.uid + '_' + act.id,
      uid: u.uid,
      activityId: act.id,
      activityTitle: act.title,
      city: act.city,
      location: act.city,
      studentName: u.name,
      studentNumber: u.studentNumber,
      studentEmail: u.email,
      studentAge: u.age,
      studentCourse: u.course,
      status,
      ticketCode: ticket,
      createdAt: isoDaysAgo(daysAgo, 2),
      isDemoSample: true
    });

    const registrations = [
      mkReg(users[0], a0, 'Confirmado', 10, 'SP-DEMO-101'),
      mkReg(users[0], a2, 'Confirmado', 9, 'SP-DEMO-102'),
      mkReg(users[1], a0, 'Confirmado', 9, 'SP-DEMO-103'),
      mkReg(users[1], a1, 'Inscrito', 7, 'SP-DEMO-104'),
      mkReg(users[2], a0, 'Confirmado', 8, 'SP-DEMO-105'),
      mkReg(users[2], a2, 'Confirmado', 6, 'SP-DEMO-106'),
      mkReg(users[2], a3, 'Inscrito', 5, 'SP-DEMO-107'),
      mkReg(users[3], a2, 'Confirmado', 5, 'SP-DEMO-108'),
      mkReg(users[4], a1, 'Confirmado', 4, 'SP-DEMO-109'),
      mkReg(users[4], a3, 'Inscrito', 3, 'SP-DEMO-110'),
      mkReg(users[5], a0, 'Confirmado', 4, 'SP-DEMO-111'),
      mkReg(users[5], a3, 'Confirmado', 3, 'SP-DEMO-112'),
      mkReg(users[6], a1, 'Confirmado', 2, 'SP-DEMO-113'),
      mkReg(users[7], a3, 'Inscrito', 1, 'SP-DEMO-114')
    ];

    const mkChk = (u, act, daysAgo) => ({
      id: 'chk_' + u.uid + '_' + act.id,
      studentUid: u.uid,
      studentName: u.name,
      studentNumber: u.studentNumber,
      studentEmail: u.email,
      activityId: act.id,
      activityTitle: act.title,
      checkedInAt: isoDaysAgo(daysAgo, 1),
      pointsAwarded: 30,
      isDemoSample: true
    });

    const checkins = [
      mkChk(users[0], a0, 2),
      mkChk(users[0], a2, 1),
      mkChk(users[1], a0, 2),
      mkChk(users[2], a0, 2),
      mkChk(users[2], a2, 1),
      mkChk(users[4], a1, 1),
      mkChk(users[5], a0, 2),
      mkChk(users[5], a3, 1)
    ];

    users.forEach(u => {
      u.enrolledActivities = registrations.filter(r => r.uid === u.uid).map(r => r.activityId);
      u.checkedInActivities = checkins.filter(c => c.studentUid === u.uid).map(c => c.activityId);
    });

    return { users, registrations, checkins };
  }

  function getEffectiveAttendeesData() {
    if (!demoAttendeesLoaded) return attendeesCache;
    const demo = buildDemoAttendeesFixture();
    return {
      users: attendeesCache.users.concat(demo.users),
      registrations: attendeesCache.registrations.concat(demo.registrations),
      checkins: attendeesCache.checkins.concat(demo.checkins),
      applications: attendeesCache.applications
    };
  }

  function normalizeStudentKey(obj) {
    if (!obj || typeof obj !== 'object') return '';
    const uid = String(obj.uid || obj.studentUid || '').trim();
    const email = String(obj.email || obj.studentEmail || '').trim().toLowerCase();
    const num = String(obj.studentNumber || '').trim().toUpperCase();
    if (uid) return 'uid:' + uid;
    if (email) return 'email:' + email;
    if (num && num !== 'N/A') return 'num:' + num;
    return '';
  }

  function formatDateTimePt(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return String(iso);
    return d.toLocaleString('pt-PT', { dateStyle: 'short', timeStyle: 'short' });
  }

  function buildUnifiedAttendeesModel() {
    const raw = getEffectiveAttendeesData();
    const userByKey = new Map();
    const users = [];

    const registerKey = (record, u) => {
      const uid = String(record.uid || record.studentUid || '').trim();
      const email = String(record.email || record.studentEmail || '').trim().toLowerCase();
      const num = String(record.studentNumber || '').trim().toUpperCase();
      if (uid) userByKey.set('uid:' + uid, u);
      if (email) userByKey.set('email:' + email, u);
      if (num && num !== 'N/A') userByKey.set('num:' + num, u);
    };

    const findOrCreateUser = (record) => {
      const uid = String(record.uid || record.studentUid || '').trim();
      const email = String(record.email || record.studentEmail || '').trim().toLowerCase();
      const num = String(record.studentNumber || '').trim().toUpperCase();
      let found = (uid && userByKey.get('uid:' + uid)) ||
        (email && userByKey.get('email:' + email)) ||
        (num && num !== 'N/A' && userByKey.get('num:' + num)) ||
        null;
      if (found) return found;

      const cur = state.user;
      const matchesCurrent = cur && (
        (uid && cur.uid && uid === cur.uid) ||
        (email && cur.email && email === String(cur.email).toLowerCase())
      );

      found = {
        uid: uid || (matchesCurrent ? cur.uid : ''),
        name: record.name || record.studentName || (matchesCurrent ? cur.name : '') || (email ? email.split('@')[0] : L('Estudante', 'Student')),
        age: record.age || record.studentAge || (matchesCurrent ? cur.age : '') || '',
        studentNumber: record.studentNumber || (matchesCurrent ? cur.studentNumber : '') || '',
        email: record.email || record.studentEmail || (matchesCurrent ? cur.email : '') || '',
        course: record.course || record.studentCourse || (matchesCurrent ? cur.course : '') || '',
        interests: Array.isArray(record.interests) ? record.interests.slice() : (matchesCurrent && Array.isArray(cur.interests) ? cur.interests.slice() : []),
        points: Number(record.points) || (matchesCurrent ? Number(cur.points) || 0 : 0),
        createdAt: record.createdAt || record.checkedInAt || '',
        enrolledSet: new Set(Array.isArray(record.enrolledActivities) ? record.enrolledActivities : []),
        checkedInSet: new Set(Array.isArray(record.checkedInActivities) ? record.checkedInActivities : []),
        visitedStandsCount: Array.isArray(record.visitedStands) ? record.visitedStands.length : 0,
        isSynthesized: false
      };
      users.push(found);
      registerKey(found, found);
      return found;
    };

    raw.users.forEach(u => {
      const merged = findOrCreateUser(u);
      if (!merged.name && u.name) merged.name = u.name;
      if (!merged.age && u.age) merged.age = u.age;
      if (!merged.course && u.course) merged.course = u.course;
      if (!merged.studentNumber && u.studentNumber) merged.studentNumber = u.studentNumber;
      if (Array.isArray(u.enrolledActivities)) u.enrolledActivities.forEach(id => { if (id) merged.enrolledSet.add(id); });
      if (Array.isArray(u.checkedInActivities)) u.checkedInActivities.forEach(id => { if (id) merged.checkedInSet.add(id); });
      if (Number(u.points) > merged.points) merged.points = Number(u.points);
    });

    const checkinByPair = new Map();
    raw.checkins.forEach(c => {
      const u = findOrCreateUser(c);
      const actId = String(c.activityId || '').trim();
      if (actId) u.checkedInSet.add(actId);
      const pKey = (u.uid || u.email.toLowerCase() || u.studentNumber) + '|' + actId;
      if (actId) checkinByPair.set(pKey, c);
      registerKey(c, u);
    });

    const regs = raw.registrations.map(r => {
      const u = findOrCreateUser(r);
      const actId = String(r.activityId || '').trim();
      if (actId) u.enrolledSet.add(actId);
      registerKey(r, u);
      const actMeta = actId ? findAnyActivity(actId) : null;
      const pKey = (u.uid || u.email.toLowerCase() || u.studentNumber) + '|' + actId;
      const chk = actId ? checkinByPair.get(pKey) : null;
      return {
        raw: r,
        student: u,
        activityId: actId,
        activityTitle: r.activityTitle || (actMeta ? actMeta.title : actId || 'Atividade START POINT'),
        campus: r.city || r.location || (actMeta ? (actMeta.city || actMeta.location || '') : ''),
        status: r.status || (chk ? 'Confirmado' : 'Inscrito'),
        checkedIn: Boolean(chk || (actId && u.checkedInSet.has(actId))),
        checkedInAt: chk ? (chk.checkedInAt || '') : '',
        registeredAt: r.createdAt || u.createdAt || ''
      };
    });

    users.forEach(u => {
      u.enrolledActivities = Array.from(u.enrolledSet);
      u.checkedInActivities = Array.from(u.checkedInSet);
      u.regCount = u.enrolledActivities.length;
      u.chkCount = u.checkedInActivities.length + (u.visitedStandsCount || 0);
    });

    users.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return { users, regs, checkins: raw.checkins, applications: raw.applications, registrations: raw.registrations };
  }

  function buildFilteredAttendeesSlice() {
    const model = buildUnifiedAttendeesModel();
    const q = (document.getElementById('attendees-search')?.value || '').trim().toLowerCase();
    const actFilter = document.getElementById('attendees-activity-filter')?.value || 'all';

    const matchQuery = (u, extra) => {
      if (!q) return true;
      const hay = [u.name, u.studentNumber, u.email, u.course, extra || ''].join(' ').toLowerCase();
      return hay.includes(q);
    };

    const students = model.users.filter(u => {
      if (actFilter !== 'all' && !u.enrolledActivities.includes(actFilter)) return false;
      return matchQuery(u, '');
    });

    const filteredRegs = model.regs.filter(r => {
      if (actFilter !== 'all' && r.activityId !== actFilter) return false;
      return matchQuery(r.student, r.activityTitle + ' ' + r.campus);
    });

    const detailedRows = filteredRegs.map((r, i) => ({
      index: i + 1,
      name: r.student.name || '',
      studentNumber: r.student.studentNumber || '',
      email: r.student.email || '',
      age: r.student.age || '',
      course: r.student.course || '',
      activityTitle: r.activityTitle || '',
      campus: r.campus || '',
      regStatus: r.status || 'Inscrito',
      checkinStatus: r.checkedIn ? 'Presente' : 'Por validar',
      registeredAt: formatDateTimePt(r.registeredAt),
      checkedInAt: r.checkedInAt ? formatDateTimePt(r.checkedInAt) : '',
      points: Number(r.student.points) || 0
    }));

    const studentsWithReg = new Set(filteredRegs.map(r => normalizeStudentKey(r.student)));
    students.forEach(u => {
      if (!studentsWithReg.has(normalizeStudentKey(u))) {
        detailedRows.push({
          index: detailedRows.length + 1,
          name: u.name || '',
          studentNumber: u.studentNumber || '',
          email: u.email || '',
          age: u.age || '',
          course: u.course || '',
          activityTitle: 'Sem atividade associada',
          campus: '',
          regStatus: 'Inscrito',
          checkinStatus: u.chkCount > 0 ? 'Presente' : 'Por validar',
          registeredAt: formatDateTimePt(u.createdAt),
          checkedInAt: '',
          points: Number(u.points) || 0
        });
      }
    });

    return { model, students, filteredRegs, filteredCheckins: model.checkins.filter(c => {
      const actFilterId = String(c.activityId || '').trim();
      if (actFilter !== 'all' && actFilterId !== actFilter) return false;
      if (!q) return true;
      const hay = [c.studentName, c.studentNumber, c.studentEmail, c.activityTitle].join(' ').toLowerCase();
      return hay.includes(q);
    }), detailedRows };
  }

  function updateAttendeesStats() {
    const model = buildUnifiedAttendeesModel();
    const totalPts = model.users.reduce((acc, u) => acc + (Number(u.points) || 0), 0);
    const totalRegs = Math.max(model.registrations.length, model.regs.length);
    const statsEl = document.getElementById('attendees-stats-row');
    if (statsEl) {
      statsEl.innerHTML =
        '<div class="attendee-stat-card"><strong>' + model.users.length + '</strong><span>' + escapeHtml(L('Inscritos', 'Students')) + '</span></div>' +
        '<div class="attendee-stat-card"><strong>' + totalRegs + '</strong><span>' + escapeHtml(L('Inscrições', 'Registrations')) + '</span></div>' +
        '<div class="attendee-stat-card"><strong>' + model.checkins.length + '</strong><span>' + escapeHtml(L('Presenças', 'Check-ins')) + '</span></div>' +
        '<div class="attendee-stat-card"><strong>' + totalPts + '</strong><span>' + escapeHtml(L('Pontos atribuídos', 'Points awarded')) + '</span></div>';
    }
    const demoBtn = document.getElementById('attendees-demo-btn');
    if (demoBtn) {
      demoBtn.textContent = demoAttendeesLoaded
        ? L('Limpar alunos demo', 'Clear demo students')
        : L('Carregar alunos demo (teste Excel)', 'Load demo students (Excel test)');
    }
  }

  function toggleDemoAttendees() {
    demoAttendeesLoaded = !demoAttendeesLoaded;
    updateAttendeesStats();
    filterAttendeesTable();
    if (demoAttendeesLoaded) {
      showPcToast(L('Dados de teste', 'Test data'), L('8 alunos demo carregados', '8 demo students loaded'), L('Visíveis apenas nesta sessão para testar a tabela e a exportação Excel/CSV.', 'Visible only in this session to test the table and Excel/CSV export.'), 'success');
    } else {
      showPcToast(L('Dados de teste', 'Test data'), L('Alunos demo removidos', 'Demo students cleared'), L('A mostrar apenas os registos reais carregados.', 'Showing only real loaded records.'));
    }
  }

  async function renderAdminAttendees(container) {
    container.innerHTML =
      '<div class="attendees-stats-row mb-6" id="attendees-stats-row">' +
        '<div class="attendee-stat-card"><strong>...</strong><span>' + escapeHtml(L('Inscritos', 'Students')) + '</span></div>' +
        '<div class="attendee-stat-card"><strong>...</strong><span>' + escapeHtml(L('Inscrições', 'Registrations')) + '</span></div>' +
        '<div class="attendee-stat-card"><strong>...</strong><span>' + escapeHtml(L('Presenças', 'Check-ins')) + '</span></div>' +
        '<div class="attendee-stat-card"><strong>...</strong><span>' + escapeHtml(L('Pontos', 'Points')) + '</span></div>' +
      '</div>' +
      '<div class="panel-card">' +
        '<div class="attendees-toolbar mb-4">' +
          '<div class="flex-row flex-wrap gap-2">' +
            '<input type="search" id="attendees-search" class="search-input" placeholder="' + escapeHtml(L('Pesquisar nome, n.º aluno, email ou curso', 'Search name, student ID, email or degree')) + '" oninput="app.filterAttendeesTable()">' +
            '<select id="attendees-activity-filter" class="sim-select" aria-label="' + escapeHtml(L('Filtrar por atividade', 'Filter by activity')) + '" onchange="app.filterAttendeesTable()">' +
              '<option value="all">' + escapeHtml(L('Todas as atividades', 'All activities')) + '</option>' +
              getAllCheckinActivities().map(a => '<option value="' + escapeHtml(a.id) + '">' + escapeHtml(a.title) + '</option>').join('') +
            '</select>' +
          '</div>' +
          '<div class="export-btn-group">' +
            '<button type="button" id="attendees-demo-btn" class="btn btn-outline btn-sm" onclick="app.toggleDemoAttendees()">' + escapeHtml(demoAttendeesLoaded ? L('Limpar alunos demo', 'Clear demo students') : L('Carregar alunos demo (teste Excel)', 'Load demo students (Excel test)')) + '</button>' +
            '<button type="button" class="btn btn-primary btn-sm" onclick="app.exportAttendeesExcel()">' + escapeHtml(L('Exportar Excel (.xlsx)', 'Export Excel (.xlsx)')) + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" onclick="app.exportAttendeesCsv()">' + escapeHtml(L('Exportar CSV', 'Export CSV')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div id="attendees-sync-note"></div>' +
        '<div class="admin-table-wrap" id="admin-attendees-table"><p class="text-muted">' + escapeHtml(L('A carregar inscritos...', 'Loading attendees...')) + '</p></div>' +
      '</div>';

    const results = await Promise.allSettled([
      FS && FS.getAllUsers ? FS.getAllUsers(state.user) : Promise.resolve([]),
      FS && FS.getAllRegistrations ? FS.getAllRegistrations(state.user) : Promise.resolve([]),
      FS && FS.getAllCheckins ? FS.getAllCheckins(state.user) : Promise.resolve([]),
      FS && FS.getApplications ? FS.getApplications(state.user) : Promise.resolve([])
    ]);
    attendeesUsersFailed = results[0].status === 'rejected';
    attendeesCache = {
      users: results[0].status === 'fulfilled' && Array.isArray(results[0].value) ? results[0].value : [],
      registrations: results[1].status === 'fulfilled' && Array.isArray(results[1].value) ? results[1].value : [],
      checkins: results[2].status === 'fulfilled' && Array.isArray(results[2].value) ? results[2].value : [],
      applications: results[3].status === 'fulfilled' && Array.isArray(results[3].value) ? results[3].value : []
    };

    const noteEl = document.getElementById('attendees-sync-note');
    if (noteEl && attendeesUsersFailed) {
      noteEl.innerHTML = '<p class="text-muted mb-3">' + escapeHtml(L('Lista de perfis indisponível neste momento. A tabela abaixo inclui todos os estudantes reconstruídos a partir das inscrições e presenças.', 'Profile list unavailable right now. The table below includes all students reconstructed from registrations and check-ins.')) + '</p>';
    }

    updateAttendeesStats();
    filterAttendeesTable();
  }

  function filterAttendeesTable() {
    const box = document.getElementById('admin-attendees-table');
    if (!box) return;
    const { students } = buildFilteredAttendeesSlice();

    if (!students.length) {
      box.innerHTML = '<p class="text-muted">' + escapeHtml(L('Nenhum estudante encontrado.', 'No students found.')) + '</p>';
      return;
    }

    box.innerHTML =
      '<table class="admin-table">' +
        '<thead><tr><th>' + escapeHtml(L('Nome', 'Name')) + '</th><th>' + escapeHtml(L('Idade', 'Age')) + '</th><th>' + escapeHtml(L('N.º Aluno', 'Student ID')) + '</th><th>Email</th><th>' + escapeHtml(L('Curso', 'Degree')) + '</th><th>' + escapeHtml(L('Áreas', 'Interests')) + '</th><th>' + escapeHtml(L('Inscrições', 'Registrations')) + '</th><th>' + escapeHtml(L('Presenças', 'Check-ins')) + '</th><th>' + escapeHtml(L('Pontos', 'Points')) + '</th><th>' + escapeHtml(L('Registo', 'Joined')) + '</th></tr></thead>' +
        '<tbody>' +
          students.map(u => {
            const areas = Array.isArray(u.interests) ? u.interests.map(getAreaLabel).join(', ') : '';
            return (
              '<tr>' +
                '<td><strong>' + escapeHtml(u.name || '') + '</strong></td>' +
                '<td>' + escapeHtml(u.age || '') + '</td>' +
                '<td>' + escapeHtml(u.studentNumber || '') + '</td>' +
                '<td>' + escapeHtml(u.email || '') + '</td>' +
                '<td>' + escapeHtml(u.course || '') + '</td>' +
                '<td>' + escapeHtml(areas) + '</td>' +
                '<td>' + u.regCount + '</td>' +
                '<td>' + u.chkCount + '</td>' +
                '<td><strong>' + (Number(u.points) || 0) + '</strong></td>' +
                '<td>' + escapeHtml(formatDatePt(u.createdAt)) + '</td>' +
              '</tr>'
            );
          }).join('') +
        '</tbody>' +
      '</table>';
  }

  function exportAttendeesExcel() {
    if (!window.StartPointQR || typeof window.StartPointQR.exportExcelWorkbook !== 'function') {
      exportAttendeesCsv();
      return;
    }
    const { model, students, filteredRegs, filteredCheckins, detailedRows } = buildFilteredAttendeesSlice();
    window.StartPointQR.exportExcelWorkbook({
      users: students,
      registrations: filteredRegs.map(r => Object.assign({}, r.raw, {
        studentName: r.student.name || r.raw.studentName || '',
        studentNumber: r.student.studentNumber || r.raw.studentNumber || '',
        studentEmail: r.student.email || r.raw.studentEmail || '',
        studentAge: r.student.age || r.raw.studentAge || '',
        studentCourse: r.student.course || r.raw.studentCourse || '',
        activityTitle: r.activityTitle || r.raw.activityTitle || '',
        city: r.campus || r.raw.city || '',
        status: r.status || 'Inscrito',
        checkedIn: r.checkedIn,
        checkedInAt: r.checkedInAt || '',
        points: Number(r.student.points) || 0
      })),
      checkins: filteredCheckins,
      applications: model.applications,
      detailedRows,
      filename: 'startpoint-inscritos.xlsx'
    });
  }

  function exportAttendeesCsv() {
    if (!window.StartPointQR || typeof window.StartPointQR.exportCsv !== 'function') return;
    const { detailedRows } = buildFilteredAttendeesSlice();
    const headers = ['N.º', 'Nome do Aluno', 'N.º de Aluno', 'Email', 'Idade', 'Curso', 'Atividade', 'Campus / Local', 'Estado de Inscrição', 'Presença / Check-in', 'Data de Inscrição', 'Data/Hora Check-in', 'Pontos Passaporte'];
    const rows = detailedRows.map(r => [
      r.index,
      r.name,
      r.studentNumber,
      r.email,
      r.age,
      r.course,
      r.activityTitle,
      r.campus,
      r.regStatus,
      r.checkinStatus,
      r.registeredAt,
      r.checkedInAt,
      r.points
    ]);
    window.StartPointQR.exportCsv('startpoint-inscritos.csv', headers, rows);
  }

  function renderAdminCompanies(container) {
    const list = state.companies || [];
    container.innerHTML =
      '<div class="two-col-grid">' +
        '<div class="panel-card">' +
          '<h3>Adicionar Empresa Parceira</h3>' +
          '<p class="text-muted mb-4">As empresas adicionadas aparecem imediatamente no diretório de Empresas.</p>' +
          '<form id="admin-company-form" onsubmit="app.handleAdminAddCompany(event)">' +
            '<div class="form-grid-2">' +
              '<div class="form-group"><label for="adm-comp-name">Nome da empresa *</label><input type="text" id="adm-comp-name" class="form-control" placeholder="Ex.: Bosch" required></div>' +
              '<div class="form-group"><label for="adm-comp-city">Localização *</label><select id="adm-comp-city" class="form-control"><option value="Braga">Braga</option><option value="Guimarães">Guimarães</option><option value="Braga e Guimarães">Braga e Guimarães</option></select></div>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="form-group"><label for="adm-comp-tier">Parceria</label><select id="adm-comp-tier" class="form-control"><option value="Gold">Gold</option><option value="Silver">Silver</option><option value="Bronze">Bronze</option><option value="Premium">Premium</option><option value="Ecosystem Partner">Ecosystem Partner</option></select></div>' +
              '<div class="form-group"><label for="adm-comp-roles">N.º de vagas</label><input type="number" id="adm-comp-roles" class="form-control" min="0" max="1000" value="1"></div>' +
            '</div>' +
            '<div class="form-group"><label for="adm-comp-sector">Setor de atividade *</label><input type="text" id="adm-comp-sector" class="form-control" placeholder="Ex.: Engenharia, IA e Mobilidade" required></div>' +
            '<div class="form-group"><label for="adm-comp-logo">URL do logótipo (opcional)</label><input type="url" id="adm-comp-logo" class="form-control" placeholder="https://..."></div>' +
            '<button type="submit" class="btn btn-primary btn-sm">Adicionar empresa</button>' +
          '</form>' +
        '</div>' +
        '<div class="panel-card">' +
          '<h3>Empresas publicadas (' + list.length + ')</h3>' +
          (list.length === 0
            ? '<p class="text-muted">Sem empresas registadas.</p>'
            : '<div class="admin-table-wrap mt-3"><table class="admin-table"><thead><tr><th>Empresa</th><th>Cidade</th><th>Parceria</th><th>Ações</th></tr></thead><tbody>' +
              list.map(c =>
                '<tr>' +
                  '<td><strong>' + escapeHtml(c.name) + '</strong></td>' +
                  '<td>' + escapeHtml(c.city || '') + '</td>' +
                  '<td>' + escapeHtml(c.tier || '') + '</td>' +
                  '<td>' + (c.id ? '<button type="button" class="btn btn-outline btn-sm" onclick="app.deleteAdminCompany(\'' + escapeHtml(c.id) + '\')">Remover</button>' : '<span class="text-muted">Base</span>') + '</td>' +
                '</tr>'
              ).join('') +
              '</tbody></table></div>') +
        '</div>' +
      '</div>';
  }

  async function handleAdminAddCompany(event) {
    event.preventDefault();
    if (!isAdmin()) return;
    const name = (document.getElementById('adm-comp-name')?.value || '').trim();
    const city = document.getElementById('adm-comp-city')?.value || 'Braga';
    const tier = document.getElementById('adm-comp-tier')?.value || 'Gold';
    const openRoles = Math.max(0, parseInt(document.getElementById('adm-comp-roles')?.value || '0', 10) || 0);
    const sector = (document.getElementById('adm-comp-sector')?.value || '').trim();
    const logo = (document.getElementById('adm-comp-logo')?.value || '').trim();
    if (!name || !sector) return;
    const badge = name.replace(/[^a-zA-Z0-9]/g, '').slice(0, 2).toUpperCase() || 'EM';
    const payload = {
      id: 'comp-' + Date.now(),
      name,
      city,
      tier,
      sector,
      openRoles,
      badge,
      logo: sanitizeUrl(logo, false) || '',
      active: true
    };
    try {
      const saved = (FS && typeof FS.createItem === 'function')
        ? await FS.createItem('companies', payload, state.user)
        : payload;
      state.companies.unshift(saved);
      renderCompanies();
      renderAdmin();
      showPcToast(L('Empresas', 'Companies'), L('Empresa adicionada', 'Company added'), L(name + ' já está visível no diretório de Empresas.', name + ' is now visible in the Companies directory.'), 'success');
    } catch (err) {
      showPcToast(L('Erro', 'Error'), L('Não foi possível adicionar a empresa', 'Could not add company'), err && err.message ? err.message : L('Tenta novamente.', 'Please try again.'));
    }
  }

  async function deleteAdminCompany(id) {
    if (!isAdmin() || !id) return;
    try {
      if (FS && typeof FS.deleteItem === 'function') {
        await FS.deleteItem('companies', id, state.user);
      }
      state.companies = state.companies.filter(c => c.id !== id);
      renderCompanies();
      renderAdmin();
      showPcToast(L('Empresas', 'Companies'), L('Empresa removida', 'Company removed'), L('Diretório atualizado.', 'Directory updated.'));
    } catch (err) {
      showPcToast(L('Erro', 'Error'), L('Não foi possível remover a empresa', 'Could not remove company'), err && err.message ? err.message : L('Tenta novamente.', 'Please try again.'));
    }
  }

  function renderAdminOverview(container) {
    const magazines = state.media.filter(m => m.type === 'magazine');
    const avItems = state.media.filter(m => m.type === 'video' || m.type === 'podcast');
    const pendingTests = state.testimonials.filter(t => t.approved === false).length;
    const approvedTests = state.testimonials.filter(t => t.approved !== false).length;

    const cards = [
      { title: 'Início', count: '1 página', desc: 'Hero editorial, 2 cidades, hubs rápidos, parceiros e FAQ.', view: 'home', actionLabel: 'Ver no site' },
      { title: 'Programa', count: state.activities.length + ' atividades', desc: 'Mostras, workshops, pré-aceleração e Speed Interviews.', view: 'activities', manageTab: 'events' },
      { title: 'Formações', count: state.trainings.length + ' formações', desc: 'Formações internas e externas com inscrição direta e bilhete QR.', view: 'trainings', manageTab: 'events' },
      { title: 'Estágios', count: state.internships.length + ' ofertas', desc: 'Bolsa de estágios com ligação direta ao site oficial das empresas.', view: 'internships', actionLabel: 'Ver no site' },
      { title: 'GIP', count: state.gipActivities.length + ' atividades', desc: 'Gabinete de Inserção Profissional em verde e branco.', view: 'gip', manageTab: 'events' },
      { title: 'Liftoff', count: state.liftoffActivities.length + ' atividades', desc: 'Gabinete de Empreendedorismo em azul e branco.', view: 'liftoff', manageTab: 'events' },
      { title: 'Media Hub', count: avItems.length + ' vídeos/podcasts', desc: 'Publicações audiovisuais com player automático.', view: 'media', manageTab: 'av' },
      { title: 'Magazines', count: magazines.length + ' edições', desc: 'Aba dedicada para capa, PDF e legenda editorial.', view: 'media', manageTab: 'magazines', filterMedia: 'magazine' },
      { title: 'Opiniões', count: approvedTests + ' publicadas, ' + pendingTests + ' pendentes', desc: 'Citações verificadas e fila de moderação comunitária.', view: 'testimonials', manageTab: 'moderation' },
      { title: 'Passaporte', count: (D.milestones || []).length + ' etapas', desc: 'Etapas, distinções, benefícios e adesão por escola.', view: 'passport', actionLabel: 'Ver no site' },
      { title: 'Empresas', count: (state.companies || D.companies || []).length + ' entidades', desc: 'Diretório de parceiros em Braga e Guimarães.', view: 'companies', manageTab: 'companies' }
    ];

    container.innerHTML =
      '<div class="admin-header-bar mb-4">' +
        '<div>' +
          '<h3>Visão geral de todo o website</h3>' +
          '<p class="text-muted">Modo atual: <strong>' + (state.mode === 'firebase' ? 'Firebase (aauminho-c0262)' : 'Pré-visualização local') + '</strong>. Acede rapidamente a qualquer secção ou publica novos conteúdos.</p>' +
        '</div>' +
        '<button type="button" class="btn btn-primary btn-sm" onclick="app.setAdminSubtab(\'magazines\')">Publicar Magazine</button>' +
      '</div>' +
      '<div class="admin-site-grid">' +
        cards.map(c =>
          '<article class="admin-site-card">' +
            '<div>' +
              '<div class="admin-site-card-head"><h3>' + escapeHtml(c.title) + '</h3><span class="admin-site-count">' + escapeHtml(c.count) + '</span></div>' +
              '<p class="text-muted">' + escapeHtml(c.desc) + '</p>' +
            '</div>' +
            '<div class="admin-site-actions">' +
              '<button type="button" class="btn btn-outline btn-sm" onclick="' + (c.filterMedia ? 'app.setMediaFilter(\'' + c.filterMedia + '\');' : '') + 'app.navigate(\'' + c.view + '\')">Ver no site</button>' +
              (c.manageTab ? '<button type="button" class="btn btn-primary btn-sm" onclick="app.setAdminSubtab(\'' + c.manageTab + '\')">Gerir</button>' : '') +
            '</div>' +
          '</article>'
        ).join('') +
      '</div>';
  }

  // ==================== ABA DEDICADA: MAGAZINES ====================
  function renderAdminMagazines(container) {
    const magazines = state.media.filter(m => m.type === 'magazine');
    const last = state.magDraft.lastPublished;

    const confirmHtml = last
      ? '<div class="magazine-confirm-banner mb-6" id="mag-confirm-banner">' +
          '<img src="' + escapeHtml(sanitizeUrl(last.imageUrl || last.cover || 'assets/images/hero-summit.jpg', true)) + '" alt="' + escapeHtml(last.title) + '" width="120" height="160">' +
          '<div>' +
            '<span class="status-tag">Magazine publicada com sucesso</span>' +
            '<h3 class="magazine-confirm-title">' + escapeHtml(last.title) + '</h3>' +
            '<p class="text-muted">' + escapeHtml(last.issue ? last.issue + ', ' : '') + escapeHtml(last.date || '') + '</p>' +
            '<p>' + escapeHtml(last.caption || '') + '</p>' +
            '<div class="flex-row flex-wrap gap-2 mt-3">' +
              (sanitizeUrl(last.url, true) ? '<a class="btn btn-outline btn-sm" href="' + escapeHtml(sanitizeUrl(last.url, true)) + '" target="_blank" rel="noopener">Abrir PDF</a>' : '') +
              '<button type="button" class="btn btn-primary btn-sm" onclick="app.setMediaFilter(\'magazine\');app.navigate(\'media\')">Ver na aba Media</button>' +
            '</div>' +
          '</div>' +
        '</div>'
      : '';

    container.innerHTML =
      confirmHtml +
      '<div class="magazine-studio-grid mb-6">' +
        '<div class="admin-form-card">' +
          '<h3>Nova Magazine Digital</h3>' +
          '<p class="text-muted mb-4">Carrega a imagem de capa, o ficheiro PDF (ou link externo) e o pequeno texto que aparece debaixo da revista.</p>' +

          '<form id="mag-publish-form" onsubmit="app.handleMagazinePublish(event)">' +
            '<div class="upload-dropzone mb-4" id="mag-cover-dropzone" tabindex="0" role="button" aria-label="Carregar imagem de capa da magazine">' +
              SVG.upload +
              '<p>Arrasta a imagem de capa (JPG, PNG, WEBP) ou clica</p>' +
              '<span class="text-muted" id="mag-cover-label">' + escapeHtml(state.magDraft.coverFile ? state.magDraft.coverFile.name : 'Sem imagem selecionada') + '</span>' +
              '<input type="file" id="mag-cover-input" class="sr-only" accept="image/jpeg,image/png,image/webp,image/avif">' +
            '</div>' +

            '<div class="upload-dropzone mb-4" id="mag-pdf-dropzone" tabindex="0" role="button" aria-label="Carregar ficheiro PDF da magazine">' +
              SVG.book +
              '<p>Arrasta o ficheiro PDF da magazine ou clica</p>' +
              '<span class="text-muted" id="mag-pdf-label">' + escapeHtml(state.magDraft.pdfFile ? state.magDraft.pdfFile.name : 'Opcional se indicares link externo abaixo') + '</span>' +
              '<input type="file" id="mag-pdf-input" class="sr-only" accept="application/pdf,.pdf">' +
            '</div>' +

            '<div class="form-group">' +
              '<label for="mag-external-url">Ligação externa do PDF (opcional)</label>' +
              '<input type="url" id="mag-external-url" class="form-control" placeholder="https://..." value="' + escapeHtml(state.magDraft.externalUrl) + '" oninput="app.updateMagDraft(\'externalUrl\', this.value)">' +
            '</div>' +

            '<div class="form-group">' +
              '<label for="mag-title">Título da Magazine *</label>' +
              '<input type="text" id="mag-title" class="form-control" placeholder="Ex.: START POINT Magazine 18.ª edição" value="' + escapeHtml(state.magDraft.title) + '" required oninput="app.updateMagDraft(\'title\', this.value)">' +
            '</div>' +

            '<div class="form-grid-2">' +
              '<div class="form-group">' +
                '<label for="mag-issue">Edição</label>' +
                '<input type="text" id="mag-issue" class="form-control" placeholder="Ex.: N.º 01 / 2026" value="' + escapeHtml(state.magDraft.issue) + '" oninput="app.updateMagDraft(\'issue\', this.value)">' +
              '</div>' +
              '<div class="form-group">' +
                '<label for="mag-date">Data</label>' +
                '<input type="text" id="mag-date" class="form-control" placeholder="Ex.: Outubro 2026" value="' + escapeHtml(state.magDraft.date) + '" oninput="app.updateMagDraft(\'date\', this.value)">' +
              '</div>' +
            '</div>' +

            '<div class="form-group">' +
              '<label for="mag-caption">Pequeno texto em baixo (legenda) *</label>' +
              '<textarea id="mag-caption" class="form-control" rows="2" placeholder="Resumo editorial exibido debaixo da capa" required oninput="app.updateMagDraft(\'caption\', this.value)">' + escapeHtml(state.magDraft.caption) + '</textarea>' +
            '</div>' +

            '<div class="upload-progress-track is-hidden mb-3" id="mag-progress-wrap">' +
              '<div class="upload-progress-fill" id="mag-progress-fill"></div>' +
            '</div>' +

            '<p class="form-error is-hidden" id="mag-publish-error" role="alert"></p>' +

            '<div class="flex-row flex-wrap gap-2">' +
              '<button type="submit" class="btn btn-primary" id="mag-publish-btn">Publicar Magazine</button>' +
              '<button type="button" class="btn btn-outline" onclick="app.resetMagDraft()">Limpar</button>' +
            '</div>' +
          '</form>' +
        '</div>' +

        '<div class="magazine-preview-card">' +
          '<div class="flex-between mb-3">' +
            '<h3>Pré-visualização editorial</h3>' +
            '<span class="status-tag">Magazine</span>' +
          '</div>' +
          '<div id="mag-live-preview"></div>' +
        '</div>' +
      '</div>' +

      '<div class="panel-card">' +
        '<div class="flex-between mb-4">' +
          '<h3>Prateleira de Magazines publicadas (' + magazines.length + ')</h3>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="app.setMediaFilter(\'magazine\');app.navigate(\'media\')">Abrir no site</button>' +
        '</div>' +
        '<div class="magazine-shelf-grid" id="mag-shelf-grid">' +
          (magazines.length
            ? magazines.map(m =>
                '<article class="magazine-shelf-card">' +
                  '<div class="magazine-preview-cover">' +
                    '<img src="' + escapeHtml(sanitizeUrl(m.imageUrl || m.coverUrl || m.cover || 'assets/images/hero-summit.jpg', true)) + '" alt="' + escapeHtml(m.title) + '" loading="lazy" width="320" height="420">' +
                  '</div>' +
                  '<div class="magazine-shelf-body">' +
                    '<h4>' + escapeHtml(m.title) + '</h4>' +
                    '<p class="text-muted">' + escapeHtml(m.caption || m.description || '') + '</p>' +
                    '<div class="flex-row flex-wrap gap-2 mt-3">' +
                      (sanitizeUrl(m.url, true) ? '<a class="btn btn-outline btn-sm" href="' + escapeHtml(sanitizeUrl(m.url, true)) + '" target="_blank" rel="noopener">Abrir PDF</a>' : '') +
                      '<button type="button" class="btn btn-outline btn-sm" onclick="app.deleteAdminItem(\'media\', \'' + escapeHtml(m.id) + '\')">' + SVG.trash + '<span>Remover</span></button>' +
                    '</div>' +
                  '</div>' +
                '</article>'
              ).join('')
            : '<p class="text-muted">Ainda sem magazines publicadas.</p>') +
        '</div>' +
      '</div>';

    bindDropzone('mag-cover-dropzone', 'mag-cover-input', handleMagCoverSelected);
    bindDropzone('mag-pdf-dropzone', 'mag-pdf-input', handleMagPdfSelected);
    updateMagPreview();
  }

  function bindDropzone(zoneId, inputId, onFile) {
    const zone = document.getElementById(zoneId);
    const input = document.getElementById(inputId);
    if (!zone || !input) return;

    zone.onclick = () => input.click();
    zone.onkeydown = e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        input.click();
      }
    };
    input.onchange = () => {
      if (input.files && input.files[0]) onFile(input.files[0]);
    };
    zone.ondragover = e => {
      e.preventDefault();
      zone.classList.add('is-dragover');
    };
    zone.ondragleave = () => zone.classList.remove('is-dragover');
    zone.ondrop = e => {
      e.preventDefault();
      zone.classList.remove('is-dragover');
      if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
        onFile(e.dataTransfer.files[0]);
      }
    };
  }

  function handleMagCoverSelected(file) {
    if (!file) return;
    if (state.magDraft.coverPreviewUrl && state.magDraft.coverPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.magDraft.coverPreviewUrl);
    }
    state.magDraft.coverFile = file;
    state.magDraft.coverPreviewUrl = URL.createObjectURL(file);
    const lbl = document.getElementById('mag-cover-label');
    if (lbl) lbl.textContent = file.name + ' (' + (file.size / (1024 * 1024)).toFixed(2) + ' MB)';
    updateMagPreview();
  }

  function handleMagPdfSelected(file) {
    if (!file) return;
    if (state.magDraft.pdfPreviewUrl && state.magDraft.pdfPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.magDraft.pdfPreviewUrl);
    }
    state.magDraft.pdfFile = file;
    state.magDraft.pdfPreviewUrl = URL.createObjectURL(file);
    const lbl = document.getElementById('mag-pdf-label');
    if (lbl) lbl.textContent = file.name + ' (' + (file.size / (1024 * 1024)).toFixed(2) + ' MB)';
    const titleEl = document.getElementById('mag-title');
    if (titleEl && !titleEl.value.trim()) {
      const base = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      titleEl.value = base;
      state.magDraft.title = base;
    }
    updateMagPreview();
  }

  function updateMagDraft(field, value) {
    state.magDraft[field] = value;
    updateMagPreview();
  }

  function updateMagPreview() {
    const box = document.getElementById('mag-live-preview');
    if (!box) return;
    const d = state.magDraft;
    box.innerHTML = buildMediaCard({
      type: 'magazine',
      title: d.title || 'Título da Magazine',
      caption: d.caption || 'O pequeno texto editorial aparece automaticamente debaixo da capa.',
      issue: d.issue,
      date: d.date || '2026',
      coverUrl: d.coverPreviewUrl || 'assets/images/hero-summit.jpg',
      url: d.pdfPreviewUrl || d.externalUrl
    }, { preview: true });
  }

  async function handleMagazinePublish(event) {
    event.preventDefault();
    if (!isAdmin()) return;
    setFormError('mag-publish-error', '');

    const d = state.magDraft;
    const title = (d.title || '').trim();
    const caption = (d.caption || '').trim();
    if (!title || !caption) {
      setFormError('mag-publish-error', 'Preenche o título e o pequeno texto em baixo antes de publicar.');
      return;
    }

    const btn = document.getElementById('mag-publish-btn');
    const progWrap = document.getElementById('mag-progress-wrap');
    const progFill = document.getElementById('mag-progress-fill');
    if (btn) btn.disabled = true;
    toggleHidden(progWrap, false);
    if (progFill) progFill.style.width = '12%';

    try {
      let pdfUrl = sanitizeUrl(d.externalUrl, false);
      let coverUrl = 'assets/images/hero-summit.jpg';

      if (d.pdfFile && FS && typeof FS.uploadMediaFile === 'function') {
        const upPdf = await FS.uploadMediaFile(d.pdfFile, 'media', pct => {
          if (progFill) progFill.style.width = Math.max(12, Math.min(85, Number(pct) || 30)) + '%';
        });
        if (upPdf && upPdf.url) pdfUrl = upPdf.url;
      }

      if (d.coverFile && FS && typeof FS.uploadMediaFile === 'function') {
        const upCov = await FS.uploadMediaFile(d.coverFile, 'covers', () => {});
        if (upCov && upCov.url) coverUrl = upCov.url;
      }

      if (progFill) progFill.style.width = '100%';

      const payload = {
        type: 'magazine',
        title,
        caption,
        description: caption,
        issue: (d.issue || '').trim(),
        date: (d.date || '').trim() || formatDatePt(new Date().toISOString()),
        category: 'Magazine',
        url: pdfUrl,
        cover: coverUrl,
        coverUrl,
        imageUrl: coverUrl,
        isPlaceholderMedia: false,
        createdAt: new Date().toISOString()
      };

      const created = await FS.createItem('media', payload, state.user);
      const finalItem = created || Object.assign({ id: 'mag-' + Date.now() }, payload);
      if (!finalItem.cover && coverUrl) finalItem.cover = coverUrl;
      if (!finalItem.imageUrl && coverUrl) finalItem.imageUrl = coverUrl;

      state.media.unshift(finalItem);
      state.magDraft.lastPublished = finalItem;
      state.magDraft.title = '';
      state.magDraft.caption = '';
      state.magDraft.issue = '';
      state.magDraft.date = '';
      state.magDraft.externalUrl = '';
      state.magDraft.pdfFile = null;
      state.magDraft.pdfPreviewUrl = '';
      state.magDraft.coverFile = null;
      state.magDraft.coverPreviewUrl = '';

      renderMedia();
      renderAdminView();

      pushNotification({
        title: L('Magazine publicada', 'Magazine published'),
        body: L('"' + title + '" está agora disponível na prateleira e no Media Hub.', '"' + title + '" is now available on the shelf and in Media Hub.'),
        category: L('Magazines', 'Magazines')
      });
    } catch (err) {
      setFormError('mag-publish-error', err && err.message ? err.message : 'Não foi possível publicar a magazine.');
    } finally {
      if (btn) btn.disabled = false;
      setTimeout(() => toggleHidden(progWrap, true), 500);
    }
  }

  function resetMagDraft() {
    state.magDraft.title = '';
    state.magDraft.caption = '';
    state.magDraft.issue = '';
    state.magDraft.date = '';
    state.magDraft.externalUrl = '';
    state.magDraft.pdfFile = null;
    state.magDraft.pdfPreviewUrl = '';
    state.magDraft.coverFile = null;
    state.magDraft.coverPreviewUrl = '';
    renderAdminView();
  }

  // ==================== ABAS: VIDEOS/PODCASTS & EVENTOS ====================
  function renderAdminMediaOrEvents(container, group) {
    const groupTypes = ADMIN_TYPES.filter(t => t.group === group);
    if (!groupTypes.some(t => t.id === state.adminDraft.type)) {
      state.adminDraft.type = groupTypes[0].id;
    }
    const cfg = getAdminTypeConfig(state.adminDraft.type);

    container.innerHTML =
      '<div class="admin-mode-tabs mb-4" id="admin-type-tabs" role="tablist">' +
        groupTypes.map(t =>
          '<button type="button" role="tab" aria-selected="' + (t.id === state.adminDraft.type) + '" class="filter-chip' + (t.id === state.adminDraft.type ? ' active' : '') + '" data-atype="' + t.id + '" onclick="app.selectAdminType(\'' + t.id + '\')">' + escapeHtml(t.label) + '</button>'
        ).join('') +
      '</div>' +

      '<div class="admin-studio-grid mb-6">' +
        '<div class="admin-form-card">' +
          '<h3 id="admin-form-heading">Novo item: ' + escapeHtml(cfg.label) + '</h3>' +
          '<p class="text-muted mb-4" id="admin-type-hint">' + escapeHtml(cfg.hint) + '</p>' +

          '<form id="admin-publish-form" onsubmit="app.handleAdminPublish(event)">' +
            '<div class="upload-dropzone mb-4" id="admin-dropzone" tabindex="0" role="button" aria-label="Carregar ficheiro">' +
              SVG.upload +
              '<p>Arrasta um ficheiro ou clica para selecionar</p>' +
              '<span class="text-muted" id="admin-dropzone-file">Formatos: ' + escapeHtml(cfg.accept) + '</span>' +
              '<input type="file" id="admin-file-input" class="sr-only" accept="' + escapeHtml(cfg.accept) + '">' +
            '</div>' +

            (group === 'av'
              ? '<div class="form-group"><label for="admin-external-url">' + escapeHtml(L('Link externo (YouTube, Vimeo, Spotify ou Google Drive)', 'External link (YouTube, Vimeo, Spotify or Google Drive)')) + '</label><input type="url" id="admin-external-url" class="form-control" placeholder="https://..." oninput="app.updateAdminDraftField(\'externalUrl\', this.value)"></div>' +
                '<label class="toggle-line mb-3"><input type="checkbox" id="admin-featured-about"><span>' + escapeHtml(L('Usar como vídeo de apresentação "Sobre a START POINT" na página inicial', 'Use as the "About START POINT" intro video on the home page')) + '</span></label>'
              : '') +

            '<div class="form-group">' +
              '<label for="admin-title">Título *</label>' +
              '<input type="text" id="admin-title" class="form-control" required oninput="app.updateAdminDraftField(\'title\', this.value)">' +
            '</div>' +

            '<div class="form-group">' +
              '<label for="admin-caption">Pequeno texto em baixo *</label>' +
              '<textarea id="admin-caption" class="form-control" rows="2" required oninput="app.updateAdminDraftField(\'caption\', this.value)"></textarea>' +
            '</div>' +

            '<div id="admin-dynamic-fields" class="form-grid-2"></div>' +

            (group === 'av'
              ? '<div class="form-group"><label for="admin-cover-input">Imagem de capa opcional</label><input type="file" id="admin-cover-input" class="form-control" accept="image/jpeg,image/png,image/webp,image/avif" onchange="app.handleAdminCoverSelected(this.files[0])"></div>'
              : '') +

            '<div class="upload-progress-track is-hidden mb-3" id="admin-progress-wrap">' +
              '<div class="upload-progress-fill" id="admin-progress-fill"></div>' +
            '</div>' +

            '<p class="form-error is-hidden" id="admin-publish-error" role="alert"></p>' +
            '<div id="admin-publish-success" class="is-hidden mb-3"></div>' +

            '<div class="flex-row flex-wrap gap-2">' +
              '<button type="submit" class="btn btn-primary" id="admin-publish-btn">Publicar agora</button>' +
              '<button type="button" class="btn btn-outline" onclick="app.resetAdminDraft()">Limpar</button>' +
            '</div>' +
          '</form>' +
        '</div>' +

        '<div class="admin-preview-card">' +
          '<div class="flex-between mb-3">' +
            '<h3>Pré-visualização automática</h3>' +
            '<span class="status-tag" id="admin-preview-layout-tag">' + escapeHtml(cfg.label) + '</span>' +
          '</div>' +
          '<div id="admin-live-preview"></div>' +
        '</div>' +
      '</div>' +

      '<div class="panel-card">' +
        '<h3>Itens publicados (' + (group === 'av' ? 'Vídeos e Podcasts' : 'Eventos, GIP e Liftoff') + ')</h3>' +
        '<div class="admin-table-wrap mt-3">' +
          '<table class="admin-table">' +
            '<thead><tr><th>Tipo</th><th>Título</th><th>Destino</th><th>Ações</th></tr></thead>' +
            '<tbody id="admin-content-tbody"></tbody>' +
          '</table>' +
        '</div>' +
      '</div>';

    renderAdminDynamicFields();
    bindDropzone('admin-dropzone', 'admin-file-input', handleAdminFileSelected);
    updateAdminPreview();
    renderAdminContentTable(group);
  }

  function renderAdminDynamicFields() {
    const box = document.getElementById('admin-dynamic-fields');
    if (!box) return;
    const t = state.adminDraft.type;
    if (t === 'video' || t === 'podcast') {
      box.innerHTML =
        '<div class="form-group"><label for="admin-category">Categoria</label><input type="text" id="admin-category" class="form-control" placeholder="Ex.: Resumo, Carreira" value="' + escapeHtml(state.adminDraft.category) + '" oninput="app.updateAdminDraftField(\'category\', this.value)"></div>' +
        '<div class="form-group"><label for="admin-duration">Duração</label><input type="text" id="admin-duration" class="form-control" placeholder="Ex.: 04:15" value="' + escapeHtml(state.adminDraft.duration) + '" oninput="app.updateAdminDraftField(\'duration\', this.value)"></div>';
    } else {
      const scopeHtml = t === 'training'
        ? '<div class="form-group"><label for="admin-scope">Âmbito</label><select id="admin-scope" class="form-control" onchange="app.updateAdminDraftField(\'scope\', this.value)"><option value="Interna"' + (state.adminDraft.scope !== 'Externa' ? ' selected' : '') + '>Interna</option><option value="Externa"' + (state.adminDraft.scope === 'Externa' ? ' selected' : '') + '>Externa</option></select></div>'
        : '';
      box.innerHTML =
        scopeHtml +
        '<div class="form-group"><label for="admin-city">Cidade</label><select id="admin-city" class="form-control" onchange="app.updateAdminDraftField(\'city\', this.value)"><option value="Braga">Braga</option><option value="Guimarães">Guimarães</option><option value="Online">Online</option></select></div>' +
        '<div class="form-group"><label for="admin-date">Data</label><input type="text" id="admin-date" class="form-control" placeholder="Ex.: 14 de novembro" value="' + escapeHtml(state.adminDraft.date) + '" oninput="app.updateAdminDraftField(\'date\', this.value)"></div>' +
        '<div class="form-group"><label for="admin-time">Hora</label><input type="text" id="admin-time" class="form-control" placeholder="Ex.: 14h30" value="' + escapeHtml(state.adminDraft.time) + '" oninput="app.updateAdminDraftField(\'time\', this.value)"></div>' +
        '<div class="form-group"><label for="admin-location">Local</label><input type="text" id="admin-location" class="form-control" placeholder="Ex.: Campus de Gualtar" value="' + escapeHtml(state.adminDraft.location) + '" oninput="app.updateAdminDraftField(\'location\', this.value)"></div>';
    }
  }

  function selectAdminType(typeId) {
    state.adminDraft.type = typeId;
    state.adminDraft.file = null;
    if (state.adminDraft.filePreviewUrl && state.adminDraft.filePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.adminDraft.filePreviewUrl);
    }
    state.adminDraft.filePreviewUrl = '';
    const cfg = getAdminTypeConfig(typeId);
    document.querySelectorAll('#admin-type-tabs .filter-chip').forEach(btn => {
      const active = btn.dataset.atype === typeId;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    const heading = document.getElementById('admin-form-heading');
    if (heading) heading.textContent = 'Novo item: ' + cfg.label;
    const hint = document.getElementById('admin-type-hint');
    if (hint) hint.textContent = cfg.hint;
    const tag = document.getElementById('admin-preview-layout-tag');
    if (tag) tag.textContent = cfg.label;
    const input = document.getElementById('admin-file-input');
    if (input) {
      input.value = '';
      input.setAttribute('accept', cfg.accept);
    }
    const fileLabel = document.getElementById('admin-dropzone-file');
    if (fileLabel) fileLabel.textContent = 'Formatos: ' + cfg.accept;
    renderAdminDynamicFields();
    updateAdminPreview();
  }

  function handleAdminFileSelected(file) {
    if (!file) return;
    if (state.adminDraft.filePreviewUrl && state.adminDraft.filePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.adminDraft.filePreviewUrl);
    }
    state.adminDraft.file = file;
    state.adminDraft.filePreviewUrl = URL.createObjectURL(file);
    const fileLabel = document.getElementById('admin-dropzone-file');
    if (fileLabel) fileLabel.textContent = file.name + ' (' + (file.size / (1024 * 1024)).toFixed(2) + ' MB)';
    const titleInput = document.getElementById('admin-title');
    if (titleInput && !titleInput.value.trim()) {
      const base = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ');
      titleInput.value = base;
      state.adminDraft.title = base;
    }
    updateAdminPreview();
  }

  function handleAdminCoverSelected(file) {
    if (!file) {
      state.adminDraft.coverFile = null;
      state.adminDraft.coverPreviewUrl = '';
      updateAdminPreview();
      return;
    }
    if (state.adminDraft.coverPreviewUrl && state.adminDraft.coverPreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(state.adminDraft.coverPreviewUrl);
    }
    state.adminDraft.coverFile = file;
    state.adminDraft.coverPreviewUrl = URL.createObjectURL(file);
    updateAdminPreview();
  }

  function updateAdminDraftField(field, value) {
    state.adminDraft[field] = value;
    updateAdminPreview();
  }

  function updateAdminPreview() {
    const box = document.getElementById('admin-live-preview');
    if (!box) return;
    const d = state.adminDraft;
    const cfg = getAdminTypeConfig(d.type);
    const activeUrl = d.filePreviewUrl || d.externalUrl;

    if (d.type === 'video' || d.type === 'podcast') {
      box.innerHTML = buildMediaCard({
        type: d.type,
        title: d.title || 'Título da publicação',
        caption: d.caption || 'O pequeno texto de legenda aparece aqui com a tipografia oficial.',
        category: d.category || cfg.label,
        duration: d.duration,
        coverUrl: d.coverPreviewUrl || cfg.defaultCover,
        url: activeUrl,
        createdAt: new Date().toISOString()
      }, { preview: true });
    } else {
      const cover = d.coverPreviewUrl || (d.file && d.file.type && d.file.type.startsWith('image/') ? d.filePreviewUrl : cfg.defaultCover);
      box.innerHTML = buildActivityCard({
        id: 'preview-act',
        title: d.title || 'Título da atividade',
        description: d.caption || 'A descrição breve da sessão aparece automaticamente no cartão final.',
        category: cfg.id === 'activity_gip' ? 'GIP' : cfg.id === 'activity_liftoff' ? 'Liftoff' : (d.category || 'Programa'),
        city: d.city || 'Braga',
        date: d.date || 'Data a definir',
        time: d.time || '',
        location: d.location || 'Universidade do Minho',
        image: cover,
        spotsTotal: 60,
        spotsTaken: 0
      }, { preview: true });
      applyProgressBars(box);
    }
  }

  async function handleAdminPublish(event) {
    event.preventDefault();
    if (!isAdmin()) return;

    setFormError('admin-publish-error', '');
    const successBox = document.getElementById('admin-publish-success');
    toggleHidden(successBox, true);

    const d = state.adminDraft;
    const cfg = getAdminTypeConfig(d.type);
    const title = (d.title || '').trim();
    const caption = (d.caption || '').trim();
    if (!title || !caption) {
      setFormError('admin-publish-error', 'Preenche o título e o pequeno texto em baixo antes de publicar.');
      return;
    }

    const btn = document.getElementById('admin-publish-btn');
    const progWrap = document.getElementById('admin-progress-wrap');
    const progFill = document.getElementById('admin-progress-fill');
    if (btn) btn.disabled = true;
    toggleHidden(progWrap, false);
    if (progFill) progFill.style.width = '12%';

    try {
      let mediaUrl = sanitizeUrl(d.externalUrl, false);
      let coverUrl = cfg.defaultCover;

      if (d.file && FS && typeof FS.uploadMediaFile === 'function') {
        const up = await FS.uploadMediaFile(d.file, cfg.collection === 'media' ? 'media' : 'covers', pct => {
          if (progFill) progFill.style.width = Math.max(12, Math.min(92, Number(pct) || 25)) + '%';
        });
        if (up && up.url) {
          if (cfg.collection === 'media') mediaUrl = up.url;
          else coverUrl = up.url;
        }
      }

      if (d.coverFile && FS && typeof FS.uploadMediaFile === 'function') {
        const cov = await FS.uploadMediaFile(d.coverFile, 'covers', () => {});
        if (cov && cov.url) coverUrl = cov.url;
      }

      if (progFill) progFill.style.width = '100%';

      let payload;
      const featuredAbout = cfg.collection === 'media' && d.type === 'video' && Boolean(document.getElementById('admin-featured-about')?.checked);
      if (cfg.collection === 'media') {
        payload = {
          type: d.type,
          title,
          caption,
          description: caption,
          category: d.category || cfg.label,
          duration: d.duration || '',
          url: mediaUrl,
          cover: coverUrl,
          coverUrl,
          imageUrl: coverUrl,
          featuredAbout,
          isPlaceholderMedia: false,
          createdAt: new Date().toISOString()
        };
        if (featuredAbout && mediaUrl) {
          try {
            localStorage.setItem('startpoint_about_video_v15', JSON.stringify({ title, caption, url: mediaUrl }));
          } catch (e) {
            // Ignora restricoes
          }
          state.media.forEach(m => { if (m.type === 'video') m.featuredAbout = false; });
        }
      } else {
        payload = {
          title,
          description: caption,
          caption,
          category: cfg.id === 'activity_gip' ? 'GIP' : cfg.id === 'activity_liftoff' ? 'Liftoff' : cfg.id === 'training' ? 'Formação' : (d.category || 'Programa'),
          scope: cfg.id === 'training' ? (d.scope === 'Externa' ? 'Externa' : 'Interna') : '',
          city: d.city || 'Braga',
          date: d.date || 'Data a confirmar',
          time: d.time || '',
          location: d.location || 'Universidade do Minho',
          image: coverUrl,
          imageUrl: coverUrl,
          highlight: cfg.id === 'activity_gip' ? 'Sessão GIP AAUMinho' : cfg.id === 'activity_liftoff' ? 'Iniciativa Liftoff AAUMinho' : cfg.id === 'training' ? 'Formação ' + (d.scope === 'Externa' ? 'Externa' : 'Interna') + ' AAUMinho' : 'Programa oficial START POINT',
          spotsTotal: 60,
          spotsTaken: 0,
          areas: ['empreendedorismo', 'gestao-estrategia'],
          createdAt: new Date().toISOString()
        };
      }

      const created = await FS.createItem(cfg.collection, payload, state.user);
      const finalItem = created || Object.assign({ id: cfg.collection + '-' + Date.now() }, payload);

      if (cfg.collection === 'media') state.media.unshift(finalItem);
      if (cfg.collection === 'activities') state.activities.unshift(finalItem);
      if (cfg.collection === 'trainings') state.trainings.unshift(finalItem);
      if (cfg.collection === 'gip_activities') state.gipActivities.unshift(finalItem);
      if (cfg.collection === 'liftoff_activities') state.liftoffActivities.unshift(finalItem);

      updateCountersAndNav();
      renderHomeFeaturedActivities();
      renderActivities();
      renderTrainings();
      renderGip();
      renderLiftoff();
      renderMedia();
      renderAdminContentTable(cfg.group);

      if (successBox) {
        successBox.innerHTML =
          '<div class="status-tag">Publicado em ' + escapeHtml(cfg.label) + '. ' +
          '<button type="button" class="topbar-link" onclick="app.navigate(\'' + cfg.targetView + '\')">Ver publicação</button></div>';
        toggleHidden(successBox, false);
      }

      pushNotification({
        title: L('Conteúdo publicado', 'Content published'),
        body: L('"' + title + '" está agora disponível em ' + cfg.label + '.', '"' + title + '" is now available in ' + cfg.label + '.'),
        category: L('Estúdio Admin', 'Admin Studio')
      });

      resetAdminDraft(true);
    } catch (err) {
      setFormError('admin-publish-error', err && err.message ? err.message : 'Não foi possível publicar o conteúdo.');
    } finally {
      if (btn) btn.disabled = false;
      setTimeout(() => toggleHidden(progWrap, true), 500);
    }
  }

  function resetAdminDraft(keepSuccess) {
    state.adminDraft.title = '';
    state.adminDraft.caption = '';
    state.adminDraft.category = '';
    state.adminDraft.date = '';
    state.adminDraft.time = '';
    state.adminDraft.location = '';
    state.adminDraft.duration = '';
    state.adminDraft.externalUrl = '';
    state.adminDraft.file = null;
    state.adminDraft.filePreviewUrl = '';
    state.adminDraft.coverFile = null;
    state.adminDraft.coverPreviewUrl = '';
    const form = document.getElementById('admin-publish-form');
    if (form) form.reset();
    if (!keepSuccess) toggleHidden(document.getElementById('admin-publish-success'), true);
    renderAdminDynamicFields();
    updateAdminPreview();
  }

  function renderAdminContentTable(group) {
    const tbody = document.getElementById('admin-content-tbody');
    if (!tbody) return;
    let rows = [];
    if (group === 'av') {
      rows = state.media.filter(m => m.type === 'video' || m.type === 'podcast')
        .map(m => ({ id: m.id, collection: 'media', target: 'media', typeLabel: mediaTypeLabel(m.type), title: m.title }));
    } else {
      rows = []
        .concat(state.activities.map(a => ({ id: a.id, collection: 'activities', target: 'activities', typeLabel: 'Programa', title: a.title })))
        .concat(state.trainings.map(a => ({ id: a.id, collection: 'trainings', target: 'trainings', typeLabel: 'Formação', title: a.title })))
        .concat(state.gipActivities.map(a => ({ id: a.id, collection: 'gip_activities', target: 'gip', typeLabel: 'GIP', title: a.title })))
        .concat(state.liftoffActivities.map(a => ({ id: a.id, collection: 'liftoff_activities', target: 'liftoff', typeLabel: 'Liftoff', title: a.title })));
    }
    tbody.innerHTML = rows.map(r =>
      '<tr>' +
        '<td><span class="status-tag">' + escapeHtml(r.typeLabel) + '</span></td>' +
        '<td><strong>' + escapeHtml(r.title) + '</strong></td>' +
        '<td>' + escapeHtml(r.target) + '</td>' +
        '<td><div class="flex-row gap-2">' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="app.navigate(\'' + r.target + '\')">' + SVG.eye + '<span>Ver</span></button>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="app.deleteAdminItem(\'' + r.collection + '\', \'' + escapeHtml(r.id) + '\')">' + SVG.trash + '<span>Remover</span></button>' +
        '</div></td>' +
      '</tr>'
    ).join('');
  }

  function renderAdminModeration(container) {
    container.innerHTML =
      '<div class="two-col-grid mb-6">' +
        '<div class="panel-card">' +
          '<h3>Moderação de opiniões</h3>' +
          '<div class="moderation-list mt-3" id="admin-moderation-list"></div>' +
        '</div>' +
        '<div class="panel-card">' +
          '<h3>Administradores autorizados</h3>' +
          '<div class="admin-list-grid mt-3" id="admin-allowlist-grid"></div>' +
        '</div>' +
      '</div>' +
      '<div class="panel-card">' +
        '<h3>Candidaturas a Estágios Recebidas</h3>' +
        '<div class="admin-table-wrap mt-3" id="admin-applications-list"><p class="text-muted">A carregar candidaturas...</p></div>' +
      '</div>';
    renderModerationQueue();
    renderAdminAllowlist();
    renderAdminApplications();
  }

  async function renderAdminApplications() {
    const box = document.getElementById('admin-applications-list');
    if (!box) return;
    if (!FS || typeof FS.getApplications !== 'function') {
      box.innerHTML = '<p class="text-muted">Sem serviço de candidaturas disponível.</p>';
      return;
    }
    try {
      const apps = await FS.getApplications(state.user);
      if (!Array.isArray(apps) || !apps.length) {
        box.innerHTML = '<p class="text-muted">Ainda sem candidaturas registadas.</p>';
        return;
      }
      box.innerHTML =
        '<table class="admin-table">' +
          '<thead><tr><th>Estudante</th><th>N.º Aluno</th><th>Curso</th><th>Empresa</th><th>Vaga</th><th>Estado</th></tr></thead>' +
          '<tbody>' +
            apps.map(a =>
              '<tr>' +
                '<td><strong>' + escapeHtml(a.studentName || 'Estudante') + '</strong><div class="text-muted">' + escapeHtml(a.studentEmail || '') + '</div></td>' +
                '<td>' + escapeHtml(a.studentNumber || '') + '</td>' +
                '<td>' + escapeHtml(a.course || '') + '</td>' +
                '<td>' + escapeHtml(a.company || '') + '</td>' +
                '<td>' + escapeHtml(a.role || '') + '</td>' +
                '<td><span class="meta-plain-label">' + escapeHtml(a.status || 'Registada') + '</span></td>' +
              '</tr>'
            ).join('') +
          '</tbody>' +
        '</table>';
    } catch (err) {
      box.innerHTML = '<p class="text-muted">Não foi possível carregar as candidaturas: ' + escapeHtml(err && err.message ? err.message : 'erro de permissões') + '.</p>';
    }
  }

  async function deleteAdminItem(collection, itemId) {
    if (!isAdmin()) return;
    try {
      await FS.deleteItem(collection, itemId, state.user);
      if (collection === 'media') state.media = state.media.filter(x => x.id !== itemId);
      if (collection === 'activities') state.activities = state.activities.filter(x => x.id !== itemId);
      if (collection === 'trainings') state.trainings = state.trainings.filter(x => x.id !== itemId);
      if (collection === 'gip_activities') state.gipActivities = state.gipActivities.filter(x => x.id !== itemId);
      if (collection === 'liftoff_activities') state.liftoffActivities = state.liftoffActivities.filter(x => x.id !== itemId);
      if (collection === 'testimonials') state.testimonials = state.testimonials.filter(x => x.id !== itemId);

      updateCountersAndNav();
      renderHomeFeaturedActivities();
      renderActivities();
      renderTrainings();
      renderGip();
      renderLiftoff();
      renderMedia();
      renderTestimonials();
      if (ui.currentView === 'admin') renderAdminView();
      showPcToast(L('Estúdio Admin', 'Admin Studio'), L('Item removido', 'Item removed'), L('A alteração já está refletida na plataforma.', 'The change is already live on the platform.'));
    } catch (err) {
      showPcToast(L('Erro', 'Error'), L('Não foi possível remover', 'Could not remove item'), err && err.message ? err.message : L('Sem permissões.', 'Insufficient permissions.'));
    }
  }

  function renderModerationQueue() {
    const listEl = document.getElementById('admin-moderation-list');
    if (!listEl) return;
    const pending = state.testimonials.filter(t => t.approved === false);
    if (!pending.length) {
      listEl.innerHTML = '<p class="text-muted">Sem opiniões pendentes de moderação.</p>';
      return;
    }
    listEl.innerHTML = pending.map(t =>
      '<div class="moderation-item">' +
        '<div><strong>' + escapeHtml(t.author) + '</strong> <span class="text-muted">(' + escapeHtml(t.category || t.topic || 'Comunidade') + ')</span><p>' + escapeHtml(t.quote || t.text || '') + '</p></div>' +
        '<div class="flex-row gap-2">' +
          '<button type="button" class="btn btn-primary btn-sm" onclick="app.approveTestimonial(\'' + escapeHtml(t.id) + '\')">Aprovar</button>' +
          '<button type="button" class="btn btn-outline btn-sm" onclick="app.deleteAdminItem(\'testimonials\', \'' + escapeHtml(t.id) + '\')">Remover</button>' +
        '</div>' +
      '</div>'
    ).join('');
  }

  async function approveTestimonial(id) {
    if (!isAdmin()) return;
    try {
      await FS.updateItem('testimonials', id, { approved: true }, state.user);
      const item = state.testimonials.find(t => t.id === id);
      if (item) item.approved = true;
      renderTestimonials();
      renderModerationQueue();
      showPcToast(L('Moderação', 'Moderation'), L('Opinião aprovada', 'Testimonial approved'), L('Já está visível na secção Opiniões.', 'It is now visible in the Testimonials section.'));
    } catch (err) {
      showPcToast(L('Erro', 'Error'), L('Não foi possível aprovar', 'Could not approve testimonial'), err && err.message ? err.message : L('Tenta novamente.', 'Please try again.'));
    }
  }

  function renderAdminAllowlist() {
    const el = document.getElementById('admin-allowlist-grid');
    if (!el) return;
    const list = D.adminAllowlist || ['admin@aaum.pt', 'startpoint@aaum.pt', 'liftoff@aaum.pt', 'gip@aaum.pt'];
    el.innerHTML =
      '<p class="text-muted mb-3">' +
        (state.mode === 'firebase'
          ? 'Em produção (Firebase aauminho-c0262), as permissões de administrador são verificadas no documento Firestore /admins/{uid} e nas custom claims.'
          : 'Em modo local, estas contas têm permissão de administrador:') +
      '</p>' +
      list.map(email => '<div class="data-row"><strong>' + escapeHtml(email) + '</strong><span class="status-tag">Admin</span></div>').join('');
  }

  // ==================== GAVETAS ====================
  function toggleDrawer(which) {
    const backdrop = document.getElementById('drawer-backdrop');
    const notifDr = document.getElementById('notif-drawer');
    if (which === 'notif' && notifDr) {
      ui.notifications.forEach(n => (n.unread = false));
      notifDr.classList.add('open');
      backdrop?.classList.add('open');
      renderNotifDrawer();
      saveUiState();
      updateCountersAndNav();
    }
  }

  function closeDrawers() {
    document.getElementById('drawer-backdrop')?.classList.remove('open');
    document.getElementById('notif-drawer')?.classList.remove('open');
    closeMobileMenu();
  }

  function renderEmailDrawer() {
    // Caixa de email removida na v4; mantemos funcao vazia para compatibilidade
  }

  function renderNotifDrawer() {
    const list = document.getElementById('notif-drawer-list');
    const status = document.getElementById('pc-notif-permission-status');
    const btn = document.getElementById('btn-enable-pc-notif');
    if (!list) return;
    const granted = 'Notification' in window && Notification.permission === 'granted';
    if (status) status.textContent = granted ? L('Notificações nativas no PC ativas', 'Native desktop notifications enabled') : L('Alertas no portal ativos', 'Portal alerts active');
    if (btn) btn.textContent = granted ? L('Ativo no PC', 'Enabled on PC') : L('Ativar no PC', 'Enable on PC');

    if (!ui.notifications.length) {
      list.innerHTML = '<div class="panel-card text-center"><p class="text-muted">' + escapeHtml(L('Sem notificações registadas.', 'No notifications yet.')) + '</p></div>';
      return;
    }
    list.innerHTML = ui.notifications.map(n =>
      '<div class="notif-item' + (n.unread ? ' unread' : '') + '">' +
        '<div class="email-meta"><span class="status-tag">' + escapeHtml(n.category) + '</span><span>' + escapeHtml(n.time) + '</span></div>' +
        '<strong>' + escapeHtml(n.title) + '</strong>' +
        '<p class="text-muted">' + escapeHtml(n.body) + '</p>' +
      '</div>'
    ).join('');
  }

  // ==================== MODAIS ====================
  async function exportAdminBackup() {
    if (!isAdmin()) return;
    try {
      const snap = FS && typeof FS.exportFullBackup === 'function'
        ? await FS.exportFullBackup(state.user)
        : Object.assign({ exportedAt: new Date().toISOString() }, attendeesCache);
      if (window.StartPointQR && typeof window.StartPointQR.exportJsonBackup === 'function') {
        window.StartPointQR.exportJsonBackup('startpoint-backup-completo.json', snap);
      }
      showPcToast(L('Backup completo', 'Full backup'), L('Cópia JSON descarregada', 'JSON copy downloaded'), L('Inclui inscritos, presenças, candidaturas e conteúdos.', 'Includes registrations, attendance, applications and content.'), 'success');
    } catch (err) {
      showPcToast(L('Backup', 'Backup'), L('Erro ao exportar backup', 'Failed to export backup'), err && err.message ? err.message : L('Tenta novamente.', 'Please try again.'));
    }
  }

  function openTicketModal() {
    openPersonalQrModal();
  }

  function openIdeaModal() {
    const modal = document.getElementById('modal-content');
    modal.innerHTML =
      '<h3 id="modal-title">' + escapeHtml(L('Submeter projeto ou ideia de startup', 'Submit project or startup idea')) + '</h3>' +
      '<p class="text-muted mb-4">' + escapeHtml(L('Apresenta a tua proposta para acompanhamento nos programas Liftoff, Startup Braga e Setup Guimarães.', 'Share your proposal to get support from Liftoff, Startup Braga and Setup Guimarães programs.')) + '</p>' +
      '<form onsubmit="app.submitStartupIdea(event)">' +
        '<div class="form-group"><label for="idea-title">' + escapeHtml(L('Nome do projeto *', 'Project name *')) + '</label><input type="text" id="idea-title" class="form-control" placeholder="' + escapeHtml(L('Ex.: MinhoGrid', 'e.g., MinhoGrid')) + '" required></div>' +
        '<div class="form-group"><label for="idea-program">' + escapeHtml(L('Programa', 'Program')) + '</label><select id="idea-program" class="form-control"><option value="Startup Point x Startup Braga">Startup Point x Startup Braga</option><option value="Setup Your Idea x Setup Guimarães">Setup Your Idea x Setup Guimarães</option><option value="Liftoff Working Ideas">Liftoff Working Ideas</option></select></div>' +
        '<div class="form-group"><label for="idea-email">' + escapeHtml(L('Email de contacto *', 'Contact email *')) + '</label><input type="email" id="idea-email" class="form-control" value="' + escapeHtml(state.user ? state.user.email : '') + '" placeholder="a104582@alunos.uminho.pt" required></div>' +
        '<div class="form-group"><label for="idea-desc">' + escapeHtml(L('Resumo da proposta *', 'Proposal summary *')) + '</label><textarea id="idea-desc" class="form-control" rows="3" minlength="10" placeholder="' + escapeHtml(L('Problema, solução e perfil de equipa pretendido', 'Problem, solution and desired team profile')) + '" required></textarea></div>' +
        '<div class="flex-row gap-2"><button type="submit" class="btn btn-primary w-full">' + escapeHtml(L('Submeter proposta', 'Submit proposal')) + '</button><button type="button" class="btn btn-outline" onclick="app.closeModal()">' + escapeHtml(L('Cancelar', 'Cancel')) + '</button></div>' +
      '</form>';
    document.getElementById('modal-overlay').classList.add('open');
  }

  async function submitStartupIdea(event) {
    event.preventDefault();
    const title = (document.getElementById('idea-title').value || '').trim();
    const program = document.getElementById('idea-program').value;
    const email = (document.getElementById('idea-email').value || '').trim();
    const description = (document.getElementById('idea-desc').value || '').trim();
    closeModal();

    if (FS && typeof FS.submitForm === 'function') {
      try {
        await FS.submitForm('submissions', { type: 'startup_idea', title, program, description, email });
      } catch (e) {
        // Continua notificacao
      }
    }

    if (state.user) {
      completeMilestone('m-venture');
      if (state.user.prefEmail) {
        sendStudentEmail({
          toEmail: state.user.email,
          toName: state.user.name,
          subject: 'Registo de projeto: ' + title,
          tag: 'Empreendedorismo',
          intro: 'Confirmamos a receção da proposta "' + title + '" no programa ' + program + '.',
          bullets: ['Etapa 03 do Passaporte concluída'],
          templateType: 'project_submission',
          templateVars: {
            name: state.user.name,
            projectTitle: title,
            program,
            interests: state.user.interests.map(getAreaLabel)
          }
        });
      }
    } else if (email) {
      queueTransactionalEmail({
        to: email,
        type: 'project_submission',
        vars: { name: 'Empreendedor', projectTitle: title, program, interests: ['Empreendedorismo e Startups'] }
      });
    }

    pushNotification({
      title: L('Projeto registado: ' + title, 'Project submitted: ' + title),
      body: L('Proposta encaminhada para a equipa de empreendedorismo da AAUMinho.', 'Proposal forwarded to the AAUMinho entrepreneurship team.'),
      category: 'Liftoff'
    });
  }

  function openEmployerModal() {
    const modal = document.getElementById('modal-content');
    modal.innerHTML =
      '<h3 id="modal-title">' + escapeHtml(L('Inscrição de entidade empresarial', 'Company registration')) + '</h3>' +
      '<p class="text-muted mb-4">' + escapeHtml(L('Solicita informações sobre a presença em Braga e Guimarães ou divulgação na Bolsa de Estágios.', 'Request details about attending Braga and Guimarães or posting on the Internships Board.')) + '</p>' +
      '<form onsubmit="app.submitEmployerForm(event)">' +
        '<div class="form-grid-2">' +
          '<div class="form-group"><label for="emp-company">' + escapeHtml(L('Empresa *', 'Company *')) + '</label><input type="text" id="emp-company" class="form-control" required></div>' +
          '<div class="form-group"><label for="emp-contact">' + escapeHtml(L('Responsável *', 'Contact person *')) + '</label><input type="text" id="emp-contact" class="form-control" required></div>' +
        '</div>' +
        '<div class="form-grid-2">' +
          '<div class="form-group"><label for="emp-email">' + escapeHtml(L('Email corporativo *', 'Corporate email *')) + '</label><input type="email" id="emp-email" class="form-control" required></div>' +
          '<div class="form-group"><label for="emp-mode">' + escapeHtml(L('Modalidade', 'Package')) + '</label><select id="emp-mode" class="form-control"><option value="Braga, Guimarães e Bolsa de Estágios">' + escapeHtml(L('Braga, Guimarães e Bolsa de Estágios', 'Braga, Guimarães & Internships Board')) + '</option><option value="Mostra Braga (Gualtar)">' + escapeHtml(L('Mostra Braga (Gualtar)', 'Braga Career Fair (Gualtar)')) + '</option><option value="Mostra Guimarães (Multiusos)">' + escapeHtml(L('Mostra Guimarães (Multiusos)', 'Guimarães Career Fair (Multiusos)')) + '</option><option value="Bolsa de Estágios">' + escapeHtml(L('Bolsa de Estágios', 'Internships Board')) + '</option></select></div>' +
        '</div>' +
        '<div class="flex-row gap-2"><button type="submit" class="btn btn-primary w-full">' + escapeHtml(L('Enviar formulário', 'Submit form')) + '</button><button type="button" class="btn btn-outline" onclick="app.closeModal()">' + escapeHtml(L('Fechar', 'Close')) + '</button></div>' +
      '</form>';
    document.getElementById('modal-overlay').classList.add('open');
  }

  async function submitEmployerForm(event) {
    event.preventDefault();
    const company = (document.getElementById('emp-company').value || '').trim();
    const contact = (document.getElementById('emp-contact').value || '').trim();
    const email = (document.getElementById('emp-email').value || '').trim();
    const mode = document.getElementById('emp-mode').value;
    closeModal();

    if (FS && typeof FS.submitForm === 'function') {
      try {
        await FS.submitForm('submissions', { type: 'employer_inquiry', company, contact, email, modality: mode });
      } catch (e) {
        // Continua notificacao
      }
    }
    queueTransactionalEmail({
      to: email,
      type: 'employer_inquiry',
      vars: { name: contact, company, modality: mode, interests: ['Mostra Empresarial', 'Bolsa de Estágios'] }
    });

    pushNotification({
      title: L('Formulário enviado: ' + company, 'Form submitted: ' + company),
      body: L('A equipa de Relações Externas da AAUMinho responderá brevemente.', 'The AAUMinho External Relations team will reply shortly.'),
      category: L('Empresas', 'Companies')
    });
  }

  function closeModal() {
    document.getElementById('modal-overlay')?.classList.remove('open');
  }

  // ==================== CABECALHO E RENDERIZACAO GERAL ====================
  function updateCountersAndNav() {
    const unreadEmails = ui.emails.filter(e => e.unread).length;
    const unreadNotifs = ui.notifications.filter(n => n.unread).length;

    const eBadge = document.getElementById('email-unread-badge');
    const nBadge = document.getElementById('notif-unread-badge');
    if (eBadge) {
      eBadge.textContent = String(unreadEmails);
      toggleHidden(eBadge, unreadEmails === 0);
    }
    if (nBadge) {
      nBadge.textContent = String(unreadNotifs);
      toggleHidden(nBadge, unreadNotifs === 0);
    }

    const actCount = document.getElementById('nav-activities-count');
    if (actCount) actCount.textContent = String(state.activities.length);
    const trnCount = document.getElementById('nav-trainings-count');
    if (trnCount) trnCount.textContent = String(state.trainings.length);
    const intCount = document.getElementById('nav-internships-count');
    if (intCount) intCount.textContent = String(state.internships.length);

    const adminFlag = isAdmin();
    const isLoggedIn = Boolean(state.user);
    toggleHidden(document.getElementById('nav-passport-tab'), !isLoggedIn);
    toggleHidden(document.getElementById('mobile-passport-tab'), !isLoggedIn);
    toggleHidden(document.getElementById('nav-admin-tab'), !adminFlag);
    toggleHidden(document.getElementById('mobile-admin-tab'), !adminFlag);
    toggleHidden(document.getElementById('footer-admin-item'), !adminFlag);
    toggleHidden(document.getElementById('media-admin-shortcut'), !adminFlag);

    document.querySelectorAll('[data-auth-only="true"]').forEach(el => {
      toggleHidden(el, !isLoggedIn);
    });
    if (!isLoggedIn) {
      if (ui.activityFilter === 'mine') {
        ui.activityFilter = 'all';
        document.querySelectorAll('#activity-city-filters .filter-chip').forEach(c => {
          c.classList.toggle('active', c.dataset.filter === 'all');
        });
      }
      if (ui.trainingFilter === 'mine') {
        ui.trainingFilter = 'all';
        document.querySelectorAll('#training-filters .filter-chip').forEach(c => {
          c.classList.toggle('active', c.dataset.tfilter === 'all');
        });
      }
      if (ui.internshipFilter === 'matched' || ui.internshipFilter === 'applied') {
        ui.internshipFilter = 'all';
        document.querySelectorAll('#internship-filters .filter-chip').forEach(c => {
          c.classList.toggle('active', c.dataset.ifilter === 'all');
        });
      }
    }

    const mobileAuth = document.getElementById('mobile-auth-tab');
    const mobileSignin = document.getElementById('mobile-signin-btn');
    const mobileLogout = document.getElementById('mobile-logout-btn');
    const userSlot = document.getElementById('nav-user-slot');
    const heroBtn = document.getElementById('hero-primary-cta');

    if (state.user) {
      const firstName = state.user.name.split(/\s+/)[0];
      const initials = getInitials(state.user.name);
      toggleHidden(mobileAuth, false);
      toggleHidden(mobileSignin, true);
      toggleHidden(mobileLogout, false);
      if (mobileAuth) mobileAuth.textContent = L('Conta', 'Account') + ' (' + state.user.studentNumber + ')';
      if (heroBtn) heroBtn.textContent = adminFlag ? L('Abrir Estúdio Admin', 'Open Admin Studio') : L('Ver estágios compatíveis', 'View matching internships');
      if (userSlot) {
        const navPhoto = sanitizeUrl(state.user.photoUrl || '', true);
        const navAvatar = navPhoto
          ? '<img class="student-avatar-img" src="' + escapeHtml(navPhoto) + '" alt="" width="30" height="30">'
          : escapeHtml(initials);
        userSlot.innerHTML =
          '<div class="flex-row gap-2">' +
            '<button type="button" class="student-nav-chip" onclick="app.navigate(\'auth\')" aria-label="' + escapeHtml(L('Abrir perfil', 'Open profile')) + '">' +
              '<span class="student-avatar">' + navAvatar + '</span>' +
              '<span class="student-chip-meta">' +
                '<strong>' + escapeHtml(firstName) + '</strong>' +
                '<span>' + escapeHtml(adminFlag ? 'Admin' : state.user.studentNumber) + '</span>' +
              '</span>' +
            '</button>' +
            '<button type="button" class="btn btn-secondary nav-logout-btn btn-sm" onclick="app.logout()">' + escapeHtml(L('Sair', 'Sign out')) + '</button>' +
          '</div>';
      }
    } else {
      toggleHidden(mobileAuth, true);
      toggleHidden(mobileSignin, false);
      toggleHidden(mobileLogout, true);
      if (heroBtn) heroBtn.textContent = L('Junta-te a nós', 'Join us');
      if (userSlot) {
        userSlot.innerHTML = '<button type="button" class="btn btn-primary btn-sm" onclick="app.openAuthModal(\'login\')">' + escapeHtml(L('Entrar', 'Sign in')) + '</button>';
      }
    }
  }

  function renderAll() {
    populateAuthFormOptions();
    updateCountersAndNav();
    renderHomeFeaturedActivities();
    renderPartnersMarquee();
    renderFaqs();
    renderActivities();
    renderTrainings();
    renderInternships();
    renderGip();
    renderLiftoff();
    renderMedia();
    renderTestimonials();
    renderPassport();
    renderCompanies();
    renderAuthProfile();
    renderEmailDrawer();
    renderNotifDrawer();
    if (ui.currentView === 'admin') {
      renderAdminView();
    }
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeAuthModal();
      closeModal();
      closeDrawers();
      closeMobileMenu();
    }
  });

  window.app = {
    navigate,
    handleHeroPrimaryCta,
    toggleMobileMenu,
    closeMobileMenu,
    openAuthModal,
    closeAuthModal,
    switchAuthMode,
    toggleRegInterest,
    toggleGonInterest,
    handleGoogleOnboardingSubmit,
    cancelGoogleOnboarding,
    handleRegister,
    handleLogin,
    handlePasswordReset,
    handleGoogleLogin,
    loginDemoStudent,
    loginDemoAdmin,
    logout,
    toggleProfileInterest,
    togglePasswordVisibility,
    handleProfilePhotoUpload,
    handleProfileUpdate,
    downloadStudentBackup,
    toggleUserPref,
    setActivityFilter,
    renderActivities,
    setTrainingFilter,
    renderTrainings,
    trackInternshipExternalClick,
    quickEnrollFromHero,
    enrollActivity,
    cancelActivity,
    setInternshipFilter,
    renderInternships,
    applyInternship,
    simulateNewInternshipPublished,
    setMediaFilter,
    renderMedia,
    submitTestimonialForm,
    nextQuote,
    prevQuote,
    goToQuote,
    toggleQuotePause,
    openPersonalQrModal,
    downloadUniversalQrImage,
    openAboutVideoModal,
    stepFacility,
    goFacility,
    toggleFacilityPause,
    claimPrivilege,
    setCompanyFilter,
    renderCompanies,
    handleAdminAddCompany,
    deleteAdminCompany,
    jumpToCompanyInternships,
    setAdminSubtab,
    setCheckinTargetType,
    setCheckinTargetId,
    startQrScanner,
    stopQrScanner,
    handleManualCheckin,
    filterAttendeesTable,
    toggleDemoAttendees,
    exportAttendeesExcel,
    exportAttendeesCsv,
    exportAdminBackup,
    updateMagDraft,
    handleMagazinePublish,
    resetMagDraft,
    selectAdminType,
    handleAdminCoverSelected,
    updateAdminDraftField,
    handleAdminPublish,
    resetAdminDraft,
    deleteAdminItem,
    approveTestimonial,
    toggleDrawer,
    closeDrawers,
    enableDesktopNotifications,
    openTicketModal,
    openIdeaModal,
    submitStartupIdea,
    openEmployerModal,
    submitEmployerForm,
    closeModal
  };

  document.addEventListener('DOMContentLoaded', () => {
    if (window.StartPointI18n && typeof window.StartPointI18n.init === 'function') {
      window.StartPointI18n.init();
    }
    window.addEventListener('startpoint:langchange', () => {
      renderAll();
    });
    bootstrap();
  });
})();
