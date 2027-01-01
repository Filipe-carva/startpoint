// Camada de servicos Firebase + Fallback local: START POINT 2.0 (AAUMinho)
// Compativel com file://, http://localhost e https://
(function initFirebaseServiceModule(global) {
  'use strict';

  const SDK_VERSION = '11.0.2';
  const SDK_BASE = `https://www.gstatic.com/firebasejs/${SDK_VERSION}`;

  const STORAGE_KEYS = {
    db: 'startpoint_db_v5',
    session: 'startpoint_session_v4',
    accounts: 'startpoint_accounts_v4',
    emailOutbox: 'startpoint_email_outbox_v4'
  };

  const LOCAL_MAX_IMAGE_BYTES = 5 * 1024 * 1024;
  const LOCAL_MAX_MEDIA_BYTES = 25 * 1024 * 1024;
  const LOCAL_DATAURL_IMAGE_LIMIT = 1.5 * 1024 * 1024;

  const FIREBASE_LIMITS = {
    image: 5 * 1024 * 1024,
    pdf: 20 * 1024 * 1024,
    audio: 50 * 1024 * 1024,
    video: 150 * 1024 * 1024
  };

  const COLLECTION_MAP = {
    activities: 'activities',
    trainings: 'trainings',
    internships: 'internships',
    media: 'media',
    testimonials: 'testimonials',
    gip_activities: 'gip_activities',
    liftoff_activities: 'liftoff_activities',
    submissions: 'submissions',
    startup_submissions: 'submissions',
    employer_submissions: 'submissions',
    applications: 'applications',
    registrations: 'registrations',
    checkins: 'checkins',
    companies: 'companies'
  };

  const DEMO_CREDENTIALS = {
    student: {
      uid: 'demo-student-a104582',
      name: 'Inês Ribeiro',
      age: 21,
      studentNumber: 'A104582',
      email: 'a104582@alunos.uminho.pt',
      passwordSalt: 'sp2-demo-stu',
      // passwordHash computado em runtime para evitar string de palavra-passe em claro
      course: 'Engenharia Informática',
      interests: ['software-ai', 'empreendedorismo'],
      prefEmail: true,
      prefPc: true,
      points: 20,
      enrolledActivities: [],
      appliedInternships: [],
      visitedStands: [],
      checkedInActivities: [],
      claimedPrivileges: [],
      completedMilestones: ['m-profile'],
      isAdmin: false,
      role: 'student',
      acceptedLegal: true,
      legalVersion: global.STARTPOINT_LEGAL_VERSION || '2026-12-28',
      isDemoAccount: true
    },
    admin: {
      uid: 'demo-admin-aaum',
      name: 'Administração AAUMinho',
      age: 24,
      studentNumber: 'ADMIN-AAUM',
      email: 'admin@aaum.pt',
      passwordSalt: 'sp2-demo-adm',
      course: 'AAUMinho: Carreiras e Empreendedorismo',
      interests: ['empreendedorismo', 'gestao-estrategia'],
      prefEmail: true,
      prefPc: false,
      points: 20,
      enrolledActivities: [],
      appliedInternships: [],
      visitedStands: [],
      checkedInActivities: [],
      claimedPrivileges: [],
      completedMilestones: ['m-profile'],
      isAdmin: true,
      role: 'admin',
      acceptedLegal: true,
      legalVersion: global.STARTPOINT_LEGAL_VERSION || '2026-12-28',
      isDemoAccount: true
    }
  };

  const state = {
    mode: 'local',
    initialized: false,
    initPromise: null,
    app: null,
    auth: null,
    db: null,
    storage: null,
    sdk: null,
    currentUser: null
  };

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function safeId(prefix) {
    const rand = Math.random().toString(36).slice(2, 8);
    return `${prefix}-${Date.now().toString(36)}-${rand}`;
  }

  function normalizeEmail(value) {
    return String(value || '').trim().toLowerCase();
  }

  function getAdminAllowlist() {
    const data = global.STARTPOINT_DATA || {};
    const list = Array.isArray(data.adminAllowlist) ? data.adminAllowlist : [];
    return list.map(normalizeEmail);
  }

  function isAdminEmail(email) {
    const norm = normalizeEmail(email);
    if (!norm) return false;
    return getAdminAllowlist().includes(norm);
  }

  function fallbackHash(str) {
    let h1 = 0xdeadbeef ^ str.length;
    let h2 = 0x41c6ce57 ^ str.length;
    for (let i = 0; i < str.length; i += 1) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, '0') + (h1 >>> 0).toString(16).padStart(8, '0');
  }

  async function hashPassword(password, salt) {
    const input = `${salt}::${String(password || '')}`;
    if (global.crypto && global.crypto.subtle && typeof TextEncoder !== 'undefined') {
      try {
        const bytes = new TextEncoder().encode(input);
        const digest = await global.crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, '0'))
          .join('');
      } catch (_err) {
        return `fb_${fallbackHash(input)}`;
      }
    }
    return `fb_${fallbackHash(input)}`;
  }

  function sanitizePhotoUrl(raw) {
    const trimmed = String(raw === undefined || raw === null ? '' : raw).trim();
    if (!trimmed) return '';
    if (trimmed.length <= 2048 && /^https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?([/?#][^\s]*)?$/.test(trimmed)) {
      return trimmed;
    }
    if (trimmed.length <= 65000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
      return trimmed;
    }
    return '';
  }

  function sanitizeUserProfile(profile) {
    if (!profile) return null;
    const copy = clone(profile);
    delete copy.passwordHash;
    delete copy.passwordSalt;
    delete copy.password;
    copy.photoUrl = sanitizePhotoUrl(copy.photoUrl || '');
    return copy;
  }

  function readStorage(key, fallback) {
    try {
      const raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (_err) {
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function seedLocalDb() {
    const src = global.STARTPOINT_DATA || {};
    const db = {
      activities: clone(src.activities || []),
      trainings: clone(src.trainings || []),
      internships: clone(src.internships || []),
      media: clone(src.mediaItems || []),
      testimonials: clone(src.testimonials || []),
      gip_activities: clone((src.gip && src.gip.activities) || []),
      liftoff_activities: clone((src.liftoff && src.liftoff.activities) || []),
      submissions: [],
      applications: [],
      registrations: [],
      checkins: [],
      companies: clone(src.companies || [])
    };
    writeStorage(STORAGE_KEYS.db, db);
    return db;
  }

  function getLocalDb() {
    const existing = readStorage(STORAGE_KEYS.db, null);
    if (!existing || typeof existing !== 'object') {
      return seedLocalDb();
    }
    const src = global.STARTPOINT_DATA || {};
    let dirty = false;
    const defaults = {
      activities: src.activities || [],
      trainings: src.trainings || [],
      internships: src.internships || [],
      media: src.mediaItems || [],
      testimonials: src.testimonials || [],
      gip_activities: (src.gip && src.gip.activities) || [],
      liftoff_activities: (src.liftoff && src.liftoff.activities) || [],
      submissions: [],
      applications: [],
      registrations: [],
      checkins: [],
      companies: src.companies || []
    };
    Object.keys(defaults).forEach((k) => {
      if (!Array.isArray(existing[k])) {
        existing[k] = clone(defaults[k]);
        dirty = true;
      }
    });
    if (dirty) writeStorage(STORAGE_KEYS.db, existing);
    return existing;
  }

  async function ensureDemoAccountsSeeded() {
    const accounts = readStorage(STORAGE_KEYS.accounts, []);
    const list = Array.isArray(accounts) ? accounts : [];
    let dirty = false;

    const studentHash = await hashPassword('startpoint2026', DEMO_CREDENTIALS.student.passwordSalt);
    if (!list.some((a) => normalizeEmail(a.email) === DEMO_CREDENTIALS.student.email)) {
      list.push({
        ...clone(DEMO_CREDENTIALS.student),
        passwordHash: studentHash,
        createdAt: new Date().toISOString()
      });
      dirty = true;
    }

    const adminHash = await hashPassword('admin2026', DEMO_CREDENTIALS.admin.passwordSalt);
    if (!list.some((a) => normalizeEmail(a.email) === DEMO_CREDENTIALS.admin.email)) {
      list.push({
        ...clone(DEMO_CREDENTIALS.admin),
        passwordHash: adminHash,
        createdAt: new Date().toISOString()
      });
      dirty = true;
    }

    if (dirty) {
      writeStorage(STORAGE_KEYS.accounts, list);
    }
    return list;
  }

  function clampString(val, maxLen) {
    return String(val === undefined || val === null ? '' : val).trim().slice(0, maxLen);
  }

  function clampInt(val, minVal, maxVal) {
    const n = parseInt(val, 10);
    if (!Number.isFinite(n)) return null;
    if (n < minVal) return minVal;
    if (n > maxVal) return maxVal;
    return n;
  }

  function isValidEmailFormat(email) {
    return typeof email === 'string' &&
      email.length >= 5 &&
      email.length <= 160 &&
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
  }

  function sanitizeHttpUrl(raw) {
    const trimmed = clampString(raw, 2048);
    if (!trimmed) return '';
    if (/^https?:\/\/[A-Za-z0-9.-]+(:[0-9]+)?([/?#][^\s]*)?$/.test(trimmed)) {
      return trimmed;
    }
    return '';
  }

  function cleanStringList(list, maxItems, maxItemLen) {
    if (!Array.isArray(list)) return [];
    return list
      .map((item) => clampString(item, maxItemLen))
      .filter((item) => item.length > 0)
      .slice(0, maxItems);
  }

  function sanitizeFirestoreItem(colName, raw, isUpdate) {
    const src = raw && typeof raw === 'object' ? raw : {};
    const out = {};

    if (colName === 'companies') {
      if (!isUpdate || Object.prototype.hasOwnProperty.call(src, 'name')) {
        out.name = clampString(src.name, 150) || 'Empresa';
      }
      const strFields = { id: 100, city: 80, tier: 80, sector: 150, badge: 8 };
      Object.entries(strFields).forEach(([key, maxLen]) => {
        if (Object.prototype.hasOwnProperty.call(src, key) && src[key] !== undefined && src[key] !== null) {
          const val = clampString(src[key], maxLen);
          if (key === 'id' ? val.length >= 1 : true) out[key] = val;
        }
      });
      if (Object.prototype.hasOwnProperty.call(src, 'openRoles')) {
        const roles = clampInt(src.openRoles, 0, 1000);
        if (roles !== null) out.openRoles = roles;
      }
      ['logo', 'website'].forEach((key) => {
        if (Object.prototype.hasOwnProperty.call(src, key) && src[key] !== undefined && src[key] !== null) {
          out[key] = sanitizeHttpUrl(src[key]);
        }
      });
      if (Object.prototype.hasOwnProperty.call(src, 'active')) {
        out.active = Boolean(src.active);
      }
      return out;
    }

    if (colName === 'activities' || colName === 'trainings' || colName === 'gip_activities' || colName === 'liftoff_activities') {
      if (!isUpdate || Object.prototype.hasOwnProperty.call(src, 'title')) {
        out.title = clampString(src.title, 200);
      }
      const strFields = {
        id: 100,
        category: 80,
        scope: 40,
        city: 80,
        date: 80,
        time: 80,
        location: 200,
        highlight: 200,
        speaker: 200,
        description: 2000
      };
      Object.keys(strFields).forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k) && src[k] !== undefined && src[k] !== null) {
          out[k] = clampString(src[k], strFields[k]);
        }
      });
      if (Object.prototype.hasOwnProperty.call(src, 'image')) {
        out.image = sanitizeHttpUrl(src.image);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'imageUrl')) {
        out.imageUrl = sanitizeHttpUrl(src.imageUrl);
      } else if (Object.prototype.hasOwnProperty.call(src, 'coverUrl') || Object.prototype.hasOwnProperty.call(src, 'cover')) {
        out.imageUrl = sanitizeHttpUrl(src.coverUrl || src.cover);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'url')) {
        out.url = sanitizeHttpUrl(src.url);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'registrationUrl')) {
        out.registrationUrl = sanitizeHttpUrl(src.registrationUrl);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'spotsTotal')) {
        const total = clampInt(src.spotsTotal, 0, 100000);
        if (total !== null) out.spotsTotal = total;
      }
      if (Object.prototype.hasOwnProperty.call(src, 'spotsTaken')) {
        const taken = clampInt(src.spotsTaken, 0, 100000);
        if (taken !== null) out.spotsTaken = taken;
      }
      if (out.spotsTotal !== undefined && out.spotsTaken !== undefined && out.spotsTaken > out.spotsTotal) {
        out.spotsTaken = out.spotsTotal;
      }
      if (Object.prototype.hasOwnProperty.call(src, 'areas')) {
        out.areas = cleanStringList(src.areas, 15, 60);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'order')) {
        const ord = clampInt(src.order, 0, 10000);
        if (ord !== null) out.order = ord;
      }
      if (Object.prototype.hasOwnProperty.call(src, 'active')) {
        out.active = Boolean(src.active);
      }
      return out;
    }

    if (colName === 'internships') {
      const strFields = {
        id: 100,
        title: 200,
        role: 200,
        company: 150,
        tier: 80,
        city: 80,
        modality: 80,
        type: 100,
        stipend: 100,
        postedAt: 80,
        description: 2000
      };
      Object.keys(strFields).forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k) && src[k] !== undefined && src[k] !== null) {
          out[k] = clampString(src[k], strFields[k]);
        }
      });
      ['applyUrl', 'url', 'imageUrl', 'logoUrl'].forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k)) {
          out[k] = sanitizeHttpUrl(src[k]);
        }
      });
      if (Object.prototype.hasOwnProperty.call(src, 'areas')) {
        out.areas = cleanStringList(src.areas, 15, 60);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'recommendedCourses')) {
        out.recommendedCourses = cleanStringList(src.recommendedCourses, 15, 120);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'tags')) {
        out.tags = cleanStringList(src.tags, 15, 60);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'order')) {
        const ord = clampInt(src.order, 0, 10000);
        if (ord !== null) out.order = ord;
      }
      if (Object.prototype.hasOwnProperty.call(src, 'active')) {
        out.active = Boolean(src.active);
      }
      return out;
    }

    if (colName === 'media') {
      if (!isUpdate || Object.prototype.hasOwnProperty.call(src, 'title')) {
        out.title = clampString(src.title, 200);
      }
      const strFields = {
        id: 100,
        description: 2000,
        caption: 500,
        type: 50,
        category: 80,
        date: 80,
        alt: 200
      };
      Object.keys(strFields).forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k) && src[k] !== undefined && src[k] !== null) {
          out[k] = clampString(src[k], strFields[k]);
        }
      });
      ['url', 'imageUrl', 'thumbnailUrl', 'videoUrl'].forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k)) {
          out[k] = sanitizeHttpUrl(src[k]);
        }
      });
      if (!Object.prototype.hasOwnProperty.call(out, 'imageUrl')) {
        if (Object.prototype.hasOwnProperty.call(src, 'coverUrl') || Object.prototype.hasOwnProperty.call(src, 'cover')) {
          out.imageUrl = sanitizeHttpUrl(src.coverUrl || src.cover);
        }
      }
      if (Object.prototype.hasOwnProperty.call(src, 'order')) {
        const ord = clampInt(src.order, 0, 10000);
        if (ord !== null) out.order = ord;
      }
      if (Object.prototype.hasOwnProperty.call(src, 'active')) {
        out.active = Boolean(src.active);
      }
      return out;
    }

    if (colName === 'testimonials') {
      const strFields = {
        quote: 600,
        author: 100,
        role: 100,
        course: 120,
        company: 120
      };
      if (!isUpdate && Object.prototype.hasOwnProperty.call(src, 'authorUid')) {
        out.authorUid = clampString(src.authorUid, 128);
      }
      Object.keys(strFields).forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k) && src[k] !== undefined && src[k] !== null) {
          out[k] = clampString(src[k], strFields[k]);
        }
      });
      if (Object.prototype.hasOwnProperty.call(src, 'approved')) {
        out.approved = Boolean(src.approved);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'verified')) {
        out.verified = Boolean(src.verified);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'year')) {
        const y = clampInt(src.year, 1970, 2100);
        if (y !== null) out.year = y;
      }
      if (Object.prototype.hasOwnProperty.call(src, 'avatarUrl')) {
        out.avatarUrl = sanitizeHttpUrl(src.avatarUrl);
      }
      return out;
    }

    if (colName === 'submissions') {
      const strFields = {
        title: 200,
        program: 150,
        description: 2000,
        name: 120,
        studentNumber: 30,
        course: 120,
        company: 150,
        contact: 120,
        modality: 150,
        interest: 150,
        message: 2000,
        phone: 40,
        adminNotes: 1000
      };
      Object.keys(strFields).forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k) && src[k] !== undefined && src[k] !== null) {
          out[k] = clampString(src[k], strFields[k]);
        }
      });
      if (Object.prototype.hasOwnProperty.call(src, 'website')) {
        out.website = sanitizeHttpUrl(src.website);
      }
      if (Object.prototype.hasOwnProperty.call(src, 'status')) {
        const valid = ['new', 'pending', 'reviewed', 'accepted', 'archived'];
        if (valid.includes(src.status)) out.status = src.status;
      }
      return out;
    }

    return clone(src);
  }

  function resolveCollection(name) {
    const key = String(name || '').trim();
    const mapped = COLLECTION_MAP[key];
    if (!mapped) {
      throw new Error(`Coleção desconhecida: ${key}`);
    }
    return mapped;
  }

  function canUseFirebaseRuntime() {
    if (typeof global.isFirebaseConfigured !== 'function') return false;
    if (!global.isFirebaseConfigured()) return false;
    if (!global.location || global.location.protocol === 'file:') return false;
    return true;
  }

  async function loadFirebaseModules() {
    const [appMod, authMod, fsMod, storageMod] = await Promise.all([
      import(`${SDK_BASE}/firebase-app.js`),
      import(`${SDK_BASE}/firebase-auth.js`),
      import(`${SDK_BASE}/firebase-firestore.js`),
      import(`${SDK_BASE}/firebase-storage.js`)
    ]);
    return { appMod, authMod, fsMod, storageMod };
  }

  async function buildFirebaseUserProfile(fbUser) {
    if (!fbUser) return null;
    const { fsMod } = state.sdk;
    const userRef = fsMod.doc(state.db, 'users', fbUser.uid);
    let data = {};
    try {
      const snap = await fsMod.getDoc(userRef);
      if (snap.exists()) data = snap.data() || {};
    } catch (_err) {
      data = {};
    }

    let isAdmin = false;
    try {
      isAdmin = await checkAdminRole({ uid: fbUser.uid, email: fbUser.email });
    } catch (_err) {
      isAdmin = false;
    }

    return sanitizeUserProfile({
      uid: fbUser.uid,
      name: data.name || fbUser.displayName || (fbUser.email ? fbUser.email.split('@')[0] : 'Estudante'),
      age: data.age || null,
      studentNumber: data.studentNumber || '',
      email: fbUser.email || data.email || '',
      course: data.course || '',
      interests: Array.isArray(data.interests) ? data.interests : [],
      prefEmail: data.prefEmail !== undefined ? Boolean(data.prefEmail) : true,
      prefPc: data.prefPc !== undefined ? Boolean(data.prefPc) : true,
      acceptedLegal: Boolean(data.acceptedLegal),
      legalVersion: data.legalVersion || (global.STARTPOINT_LEGAL_VERSION || '2026-12-28'),
      photoUrl: sanitizePhotoUrl(data.photoUrl || ''),
      points: Number.isFinite(Number(data.points)) ? Number(data.points) : 0,
      enrolledActivities: Array.isArray(data.enrolledActivities) ? data.enrolledActivities : [],
      appliedInternships: Array.isArray(data.appliedInternships) ? data.appliedInternships : [],
      visitedStands: Array.isArray(data.visitedStands) ? data.visitedStands : [],
      checkedInActivities: Array.isArray(data.checkedInActivities) ? data.checkedInActivities : [],
      claimedPrivileges: Array.isArray(data.claimedPrivileges) ? data.claimedPrivileges : [],
      completedMilestones: Array.isArray(data.completedMilestones) ? data.completedMilestones : [],
      isAdmin,
      role: isAdmin ? 'admin' : 'student',
      provider: (fbUser.providerData && fbUser.providerData[0] && fbUser.providerData[0].providerId) || 'password'
    });
  }

  async function waitForAuthState(authMod, auth) {
    return new Promise((resolve) => {
      const unsub = authMod.onAuthStateChanged(
        auth,
        (user) => {
          unsub();
          resolve(user || null);
        },
        () => {
          unsub();
          resolve(null);
        }
      );
    });
  }

  async function init() {
    if (state.initialized) {
      return { mode: state.mode, user: state.currentUser };
    }
    if (state.initPromise) {
      return state.initPromise;
    }

    state.initPromise = (async () => {
      if (canUseFirebaseRuntime()) {
        try {
          const sdk = await loadFirebaseModules();
          const existingApps = sdk.appMod.getApps();
          const app = existingApps.length > 0
            ? existingApps[0]
            : sdk.appMod.initializeApp(global.FIREBASE_CONFIG);

          state.sdk = sdk;
          state.app = app;
          state.auth = sdk.authMod.getAuth(app);
          state.db = sdk.fsMod.getFirestore(app);
          state.storage = sdk.storageMod.getStorage(app);
          state.mode = 'firebase';

          const fbUser = await waitForAuthState(sdk.authMod, state.auth);
          state.currentUser = fbUser ? await buildFirebaseUserProfile(fbUser) : null;
          state.initialized = true;
          return { mode: state.mode, user: state.currentUser };
        } catch (err) {
          console.warn('START POINT: falha ao inicializar Firebase, a usar modo local.', err);
        }
      }

      // Modo local de pre-visualizacao
      state.mode = 'local';
      getLocalDb();
      await ensureDemoAccountsSeeded();
      const savedSession = readStorage(STORAGE_KEYS.session, null);
      if (savedSession && savedSession.uid) {
        const accounts = readStorage(STORAGE_KEYS.accounts, []);
        const found = Array.isArray(accounts)
          ? accounts.find((a) => a.uid === savedSession.uid)
          : null;
        if (found) {
          const verifiedAdmin = Boolean(found.isAdmin) && isAdminEmail(found.email);
          state.currentUser = sanitizeUserProfile({
            ...found,
            isAdmin: verifiedAdmin,
            role: verifiedAdmin ? 'admin' : 'student'
          });
          writeStorage(STORAGE_KEYS.session, state.currentUser);
        } else {
          state.currentUser = null;
          try {
            global.localStorage.removeItem(STORAGE_KEYS.session);
          } catch (_err) {
            // ignorar
          }
        }
      }
      state.initialized = true;
      return { mode: state.mode, user: state.currentUser };
    })();

    return state.initPromise;
  }

  function getMode() {
    return state.mode;
  }

  async function checkAdminRole(user) {
    if (!user) return false;
    if (state.mode === 'firebase' && state.db && state.sdk) {
      const uid = user.uid || (state.auth && state.auth.currentUser && state.auth.currentUser.uid);
      if (!uid) return false;
      try {
        if (state.auth && state.auth.currentUser && state.auth.currentUser.uid === uid) {
          const tokenResult = await state.auth.currentUser.getIdTokenResult();
          if (tokenResult && tokenResult.claims && tokenResult.claims.admin === true) {
            return true;
          }
        }
      } catch (_err) {
        // continuar para verificacao Firestore
      }
      try {
        const { fsMod } = state.sdk;
        const adminDoc = await fsMod.getDoc(fsMod.doc(state.db, 'admins', uid));
        return adminDoc.exists();
      } catch (_err) {
        return false;
      }
    }
    return isAdminEmail(user.email) && Boolean(user.isAdmin !== false);
  }

  async function registerStudent(payload) {
    await init();
    const name = String(payload && payload.name || '').trim();
    const ageRaw = payload && payload.age !== undefined && payload.age !== null && String(payload.age).trim() !== ''
      ? Number(payload.age)
      : NaN;
    const photoUrl = sanitizePhotoUrl(payload && payload.photoUrl || '');
    const studentNumber = String(payload && payload.studentNumber || '').trim().toUpperCase();
    const email = normalizeEmail(payload && payload.email);
    const password = String(payload && payload.password || '');
    const course = String(payload && payload.course || '').trim();
    const interests = Array.isArray(payload && payload.interests) ? payload.interests.slice(0, 12) : [];
    const prefEmail = Boolean(payload && payload.prefEmail !== undefined ? payload.prefEmail : true);
    const prefPc = Boolean(payload && payload.prefPc !== undefined ? payload.prefPc : true);
    const acceptedLegal = Boolean(payload && payload.acceptedLegal);

    if (!name || name.length < 2) {
      throw new Error('Indica o teu nome completo.');
    }
    if (!Number.isInteger(ageRaw) || ageRaw < 17 || ageRaw > 100) {
      throw new Error('A idade deve ser igual ou superior a 17 anos.');
    }
    if (!email || !email.includes('@')) {
      throw new Error('Indica um endereço de email válido.');
    }
    if (password.length < 6) {
      throw new Error('A palavra-passe deve ter pelo menos 6 caracteres.');
    }
    if (!acceptedLegal) {
      throw new Error('É necessário aceitar os Termos e Condições e a Política de Privacidade.');
    }

    const legalVersion = global.STARTPOINT_LEGAL_VERSION || '2026-12-28';

    if (state.mode === 'firebase') {
      const { authMod, fsMod } = state.sdk;
      const safeName = clampString(name, 120);
      const safeAge = ageRaw;
      const safeStudentNumber = clampString(studentNumber || 'UM-ESTUDANTE', 30);
      const safeCourse = clampString(course || 'Universidade do Minho', 120);
      const cleanedInterests = cleanStringList(interests, 15, 60);
      const safeInterests = cleanedInterests.length > 0 ? cleanedInterests : ['empreendedorismo'];

      if (safeName.length < 2) {
        throw new Error('Indica o teu nome completo.');
      }
      if (!isValidEmailFormat(email)) {
        throw new Error('Indica um endereço de email válido.');
      }

      const cred = await authMod.createUserWithEmailAndPassword(state.auth, email, password);
      if (authMod.updateProfile) {
        await authMod.updateProfile(cred.user, { displayName: safeName });
      }
      const profileDoc = {
        uid: cred.user.uid,
        name: safeName,
        age: safeAge,
        studentNumber: safeStudentNumber.length >= 2 ? safeStudentNumber : 'UM-ESTUDANTE',
        email,
        course: safeCourse.length >= 2 ? safeCourse : 'Universidade do Minho',
        interests: safeInterests,
        prefEmail,
        prefPc,
        photoUrl,
        acceptedLegal: true,
        acceptedLegalAt: fsMod.serverTimestamp(),
        createdAt: fsMod.serverTimestamp(),
        updatedAt: fsMod.serverTimestamp(),
        points: 20,
        enrolledActivities: [],
        appliedInternships: [],
        visitedStands: [],
        checkedInActivities: [],
        claimedPrivileges: [],
        completedMilestones: ['m-profile']
      };
      await fsMod.setDoc(fsMod.doc(state.db, 'users', cred.user.uid), profileDoc);
      const userProfile = await buildFirebaseUserProfile(cred.user);
      state.currentUser = userProfile;
      return userProfile;
    }

    const accounts = await ensureDemoAccountsSeeded();
    if (accounts.some((a) => normalizeEmail(a.email) === email)) {
      throw new Error('Já existe uma conta registada com este email.');
    }
    if (studentNumber && accounts.some((a) => String(a.studentNumber || '').toUpperCase() === studentNumber)) {
      throw new Error('Já existe uma conta registada com este número de aluno.');
    }

    const salt = safeId('salt');
    const passwordHash = await hashPassword(password, salt);
    // Registo de estudante atribui sempre isAdmin: false
    const newAccount = {
      uid: safeId('usr'),
      name,
      age: ageRaw,
      studentNumber,
      email,
      course,
      interests,
      prefEmail,
      prefPc,
      photoUrl,
      acceptedLegal: true,
      legalVersion,
      points: 20,
      enrolledActivities: [],
      appliedInternships: [],
      visitedStands: [],
      checkedInActivities: [],
      claimedPrivileges: [],
      completedMilestones: ['m-profile'],
      isAdmin: false,
      role: 'student',
      passwordSalt: salt,
      passwordHash,
      createdAt: new Date().toISOString()
    };

    accounts.push(newAccount);
    writeStorage(STORAGE_KEYS.accounts, accounts);
    const publicProfile = sanitizeUserProfile(newAccount);
    state.currentUser = publicProfile;
    writeStorage(STORAGE_KEYS.session, publicProfile);
    return publicProfile;
  }

  async function login({ identifier, password }) {
    await init();
    const idClean = String(identifier || '').trim();
    const idLower = normalizeEmail(idClean);
    const idUpper = idClean.toUpperCase();
    const pwd = String(password || '');

    if (!idClean || !pwd) {
      throw new Error('Preenche o email (ou número de aluno) e a palavra-passe.');
    }

    if (state.mode === 'firebase') {
      const { authMod } = state.sdk;
      if (!idLower.includes('@')) {
        throw new Error('No modo Firebase, inicia sessão com o teu endereço de email.');
      }
      const cred = await authMod.signInWithEmailAndPassword(state.auth, idLower, pwd);
      const userProfile = await buildFirebaseUserProfile(cred.user);
      state.currentUser = userProfile;
      return userProfile;
    }

    const accounts = await ensureDemoAccountsSeeded();
    const found = accounts.find((a) => {
      const matchEmail = normalizeEmail(a.email) === idLower;
      const matchNumber = a.studentNumber && String(a.studentNumber).toUpperCase() === idUpper;
      return matchEmail || matchNumber;
    });

    if (!found) {
      throw new Error('Conta não encontrada. Verifica os dados ou cria uma nova conta.');
    }

    const computedHash = await hashPassword(pwd, found.passwordSalt || '');
    if (computedHash !== found.passwordHash) {
      throw new Error('Palavra-passe incorreta.');
    }

    const verifiedAdmin = Boolean(found.isAdmin) && isAdminEmail(found.email);
    const publicProfile = sanitizeUserProfile({
      ...found,
      isAdmin: verifiedAdmin,
      role: verifiedAdmin ? 'admin' : 'student'
    });
    state.currentUser = publicProfile;
    writeStorage(STORAGE_KEYS.session, publicProfile);
    return publicProfile;
  }

  async function loginWithGoogle() {
    await init();
    if (state.mode !== 'firebase') {
      throw new Error('O início de sessão com Google requer a ligação ao Firebase. Atualmente a plataforma está em modo local de pré-visualização.');
    }
    const { authMod, fsMod } = state.sdk;
    const provider = new authMod.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    const cred = await authMod.signInWithPopup(state.auth, provider);
    const userRef = fsMod.doc(state.db, 'users', cred.user.uid);
    const existing = await fsMod.getDoc(userRef);
    if (!existing.exists()) {
      // Nao cria perfil nem aceita termos automaticamente (conformidade RGPD)
      state.currentUser = null;
      return {
        needsOnboarding: true,
        uid: cred.user.uid,
        email: normalizeEmail(cred.user.email || ''),
        name: String(cred.user.displayName || '').trim(),
        provider: 'google.com'
      };
    }
    const userProfile = await buildFirebaseUserProfile(cred.user);
    state.currentUser = userProfile;
    return { ...userProfile, needsOnboarding: false };
  }

  async function completeGoogleOnboarding(payload) {
    await init();
    if (state.mode !== 'firebase') {
      throw new Error('A conclusão de perfil Google requer o modo Firebase.');
    }
    const fbUser = state.auth && state.auth.currentUser;
    if (!fbUser) {
      throw new Error('Sessão Google expirada. Volta a iniciar sessão com Google.');
    }

    const src = payload && typeof payload === 'object' ? payload : {};
    const safeName = clampString(src.name || fbUser.displayName || '', 120);
    const rawAge = src.age !== undefined && src.age !== null && String(src.age).trim() !== ''
      ? Number(src.age)
      : NaN;
    const safeStudentNumber = clampString(String(src.studentNumber || '').toUpperCase(), 30);
    const safeCourse = clampString(src.course || '', 120);
    const safeInterests = cleanStringList(src.interests, 15, 60);
    const email = normalizeEmail(fbUser.email || src.email || '');
    const acceptedLegal = src.acceptedLegal === true;

    if (!acceptedLegal) {
      throw new Error('É necessário ler e aceitar os Termos e Condições e a Política de Privacidade (RGPD).');
    }
    if (safeName.length < 2) {
      throw new Error('Indica o teu nome completo.');
    }
    if (!Number.isInteger(rawAge) || rawAge < 17 || rawAge > 100) {
      throw new Error('A idade deve ser igual ou superior a 17 anos.');
    }
    if (safeStudentNumber.length < 2) {
      throw new Error('Indica o teu número de aluno ou identificação académica.');
    }
    if (safeCourse.length < 2) {
      throw new Error('Seleciona o teu curso.');
    }
    if (safeInterests.length < 1) {
      throw new Error('Seleciona pelo menos uma área de interesse.');
    }
    if (!isValidEmailFormat(email)) {
      throw new Error('O endereço de email associado à conta Google não é válido.');
    }

    const { fsMod } = state.sdk;
    const profileDoc = {
      uid: fbUser.uid,
      name: safeName,
      age: rawAge,
      studentNumber: safeStudentNumber,
      email,
      course: safeCourse,
      interests: safeInterests,
      prefEmail: src.prefEmail !== undefined ? Boolean(src.prefEmail) : true,
      prefPc: src.prefPc !== undefined ? Boolean(src.prefPc) : true,
      photoUrl: sanitizePhotoUrl(src.photoUrl || ''),
      acceptedLegal: true,
      acceptedLegalAt: fsMod.serverTimestamp(),
      createdAt: fsMod.serverTimestamp(),
      updatedAt: fsMod.serverTimestamp(),
      points: 20,
      enrolledActivities: [],
      appliedInternships: [],
      visitedStands: [],
      checkedInActivities: [],
      claimedPrivileges: [],
      completedMilestones: ['m-profile']
    };

    await fsMod.setDoc(fsMod.doc(state.db, 'users', fbUser.uid), profileDoc);
    const userProfile = await buildFirebaseUserProfile(fbUser);
    state.currentUser = userProfile;
    return { ...userProfile, needsOnboarding: false };
  }

  async function cancelGoogleOnboarding() {
    await logout();
  }

  async function sendPasswordReset(email) {
    await init();
    const targetEmail = String(email || '').trim().toLowerCase();
    if (!targetEmail || !targetEmail.includes('@')) {
      throw new Error('Indica um email válido para recuperar a palavra-passe.');
    }
    if (state.mode === 'firebase' && state.auth && state.sdk && typeof state.sdk.authMod.sendPasswordResetEmail === 'function') {
      await state.sdk.authMod.sendPasswordResetEmail(state.auth, targetEmail);
      return { sent: true, mode: 'firebase', email: targetEmail };
    }
    return { sent: false, mode: 'local', email: targetEmail };
  }

  async function logout() {
    await init();
    if (state.mode === 'firebase' && state.auth && state.sdk) {
      await state.sdk.authMod.signOut(state.auth);
    }
    state.currentUser = null;
    try {
      global.localStorage.removeItem(STORAGE_KEYS.session);
    } catch (_err) {
      // ignorar
    }
  }

  async function updateUserProfile(uid, partial) {
    await init();
    const targetUid = uid || (state.currentUser && state.currentUser.uid);
    if (!targetUid) {
      throw new Error('Sessão inválida para atualização de perfil.');
    }

    const isFirebaseNonAdmin = state.mode === 'firebase' && !(state.currentUser && state.currentUser.isAdmin === true);
    const allowedFields = [
      'name',
      'age',
      'studentNumber',
      'course',
      'interests',
      'prefEmail',
      'prefPc',
      'photoUrl',
      'acceptedLegal',
      'enrolledActivities',
      'appliedInternships',
      'claimedPrivileges',
      'completedMilestones'
    ];
    if (!isFirebaseNonAdmin) {
      allowedFields.push('points', 'visitedStands', 'checkedInActivities');
    }
    const cleanUpdate = {};
    allowedFields.forEach((field) => {
      if (partial && Object.prototype.hasOwnProperty.call(partial, field)) {
        cleanUpdate[field] = partial[field];
      }
    });

    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'age')) {
      const parsedAge = Number(cleanUpdate.age);
      if (!Number.isInteger(parsedAge) || parsedAge < 17 || parsedAge > 100) {
        throw new Error('A idade deve ser igual ou superior a 17 anos.');
      }
      cleanUpdate.age = parsedAge;
    }
    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'photoUrl')) {
      const rawPhoto = String(cleanUpdate.photoUrl || '').trim();
      const safePhoto = sanitizePhotoUrl(rawPhoto);
      if (rawPhoto && !safePhoto) {
        throw new Error('Formato de fotografia inválido ou demasiado grande (máximo 65 KB).');
      }
      cleanUpdate.photoUrl = safePhoto;
    }
    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'points')) {
      const parsedPts = clampInt(cleanUpdate.points, 0, 1000000);
      if (parsedPts !== null) cleanUpdate.points = parsedPts;
      else delete cleanUpdate.points;
    }
    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'enrolledActivities')) {
      cleanUpdate.enrolledActivities = cleanStringList(cleanUpdate.enrolledActivities, 100, 100);
    }
    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'appliedInternships')) {
      cleanUpdate.appliedInternships = cleanStringList(cleanUpdate.appliedInternships, 100, 100);
    }
    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'visitedStands')) {
      cleanUpdate.visitedStands = cleanStringList(cleanUpdate.visitedStands, 100, 100);
    }
    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'checkedInActivities')) {
      cleanUpdate.checkedInActivities = cleanStringList(cleanUpdate.checkedInActivities, 100, 100);
    }
    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'claimedPrivileges')) {
      cleanUpdate.claimedPrivileges = cleanStringList(cleanUpdate.claimedPrivileges, 50, 100);
    }
    if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'completedMilestones')) {
      cleanUpdate.completedMilestones = cleanStringList(cleanUpdate.completedMilestones, 20, 100);
    }

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'name')) {
        cleanUpdate.name = clampString(cleanUpdate.name, 120);
      }
      if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'studentNumber')) {
        const sn = clampString(cleanUpdate.studentNumber, 30);
        if (sn.length >= 2) cleanUpdate.studentNumber = sn;
        else delete cleanUpdate.studentNumber;
      }
      if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'course')) {
        const c = clampString(cleanUpdate.course, 120);
        if (c.length >= 2) cleanUpdate.course = c;
        else delete cleanUpdate.course;
      }
      if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'interests')) {
        const list = cleanStringList(cleanUpdate.interests, 15, 60);
        if (list.length >= 1) cleanUpdate.interests = list;
        else delete cleanUpdate.interests;
      }
      if (Object.prototype.hasOwnProperty.call(cleanUpdate, 'acceptedLegal')) {
        cleanUpdate.acceptedLegal = true;
      }
      await fsMod.setDoc(
        fsMod.doc(state.db, 'users', targetUid),
        { ...cleanUpdate, updatedAt: fsMod.serverTimestamp() },
        { merge: true }
      );
      const updated = await buildFirebaseUserProfile(state.auth.currentUser);
      state.currentUser = updated;
      return updated;
    }

    const accounts = readStorage(STORAGE_KEYS.accounts, []);
    const idx = Array.isArray(accounts) ? accounts.findIndex((a) => a.uid === targetUid) : -1;
    if (idx === -1) {
      throw new Error('Utilizador não encontrado.');
    }
    accounts[idx] = { ...accounts[idx], ...cleanUpdate, updatedAt: new Date().toISOString() };
    writeStorage(STORAGE_KEYS.accounts, accounts);
    const verifiedAdmin = Boolean(accounts[idx].isAdmin) && isAdminEmail(accounts[idx].email);
    const publicProfile = sanitizeUserProfile({
      ...accounts[idx],
      isAdmin: verifiedAdmin,
      role: verifiedAdmin ? 'admin' : 'student'
    });
    if (state.currentUser && state.currentUser.uid === targetUid) {
      state.currentUser = publicProfile;
      writeStorage(STORAGE_KEYS.session, publicProfile);
    }
    return publicProfile;
  }

  async function requireAdmin(adminUser) {
    const candidate = adminUser || state.currentUser;
    if (!candidate || candidate.isAdmin !== true) {
      throw new Error('Acesso reservado a administradores autorizados da AAUMinho.');
    }
    const confirmed = await checkAdminRole(candidate);
    if (!confirmed) {
      throw new Error('Permissões de administração não confirmadas.');
    }
    return candidate;
  }

  function normalizeFirestoreDoc(docSnap) {
    const data = docSnap.data() || {};
    const item = { id: docSnap.id, ...data };
    if (item.createdAt && typeof item.createdAt.toDate === 'function') {
      item.createdAt = item.createdAt.toDate().toISOString();
    }
    if (item.updatedAt && typeof item.updatedAt.toDate === 'function') {
      item.updatedAt = item.updatedAt.toDate().toISOString();
    }
    return item;
  }

  function hydrateTestimonials(rows) {
    if (!Array.isArray(rows)) return [];
    const src = global.STARTPOINT_DATA || {};
    const seeds = Array.isArray(src.testimonials) ? src.testimonials : [];
    const byId = new Map();
    const byAuthor = new Map();
    seeds.forEach((seed) => {
      if (!seed || !seed.avatar) return;
      if (seed.id) byId.set(String(seed.id), seed);
      if (seed.author) {
        const key = String(seed.author).trim().toLowerCase();
        if (!byAuthor.has(key)) byAuthor.set(key, seed);
      }
    });

    return rows.map((row) => {
      if (!row || typeof row !== 'object') return row;
      const seed = (row.id && byId.get(String(row.id)))
        || (row.author && byAuthor.get(String(row.author).trim().toLowerCase()))
        || null;
      if (seed) {
        return {
          ...row,
          avatar: seed.avatar,
          avatarKind: seed.avatarKind || 'institution'
        };
      }
      return row;
    });
  }

  // Conteudo base de js/data.js que pode ser alterado ou ocultado a partir do Estudio Admin.
  function getSeedRows(colName) {
    const src = global.STARTPOINT_DATA || {};
    if (colName === 'companies') return src.companies || [];
    if (colName === 'testimonials') return src.testimonials || [];
    if (colName === 'gip_activities') return (src.gip && src.gip.activities) || [];
    if (colName === 'liftoff_activities') return (src.liftoff && src.liftoff.activities) || [];
    return [];
  }

  function findSeed(colName, id) {
    if (colName === 'testimonials') return null;
    return getSeedRows(colName).find((row) => row && String(row.id) === String(id)) || null;
  }

  // Junta o conteudo base com a base de dados: um documento com o mesmo id substitui o item base
  // e active === false oculta-o. As imagens locais do item base mantem-se se nao houver outra.
  function mergeWithSeeds(colName, rows) {
    const byId = new Map(rows.map((row) => [String(row.id), row]));
    const seeds = getSeedRows(colName);
    const seedIds = new Set(seeds.map((seed) => String(seed.id)));
    const merged = seeds.map((seed) => {
      const row = byId.get(String(seed.id));
      if (!row) return clone(seed);
      const out = { ...row };
      if (!out.logo && seed.logo) out.logo = seed.logo;
      if (!out.image && !out.imageUrl && seed.image) out.image = seed.image;
      return out;
    });
    return rows
      .filter((row) => !seedIds.has(String(row.id)))
      .concat(merged)
      .filter((row) => row.active !== false);
  }

  async function getCollection(name) {
    await init();
    const colName = resolveCollection(name);

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      let snap;
      if (colName === 'testimonials') {
        const viewerIsAdmin = Boolean(state.currentUser && state.currentUser.isAdmin === true);
        if (viewerIsAdmin) {
          snap = await fsMod.getDocs(fsMod.collection(state.db, colName));
        } else {
          const publicQuery = fsMod.query(
            fsMod.collection(state.db, colName),
            fsMod.where('approved', '==', true)
          );
          snap = await fsMod.getDocs(publicQuery);
        }
      } else {
        snap = await fsMod.getDocs(fsMod.collection(state.db, colName));
      }
      const rows = mergeWithSeeds(colName, snap.docs.map(normalizeFirestoreDoc));
      if (colName === 'testimonials') return hydrateTestimonials(rows);
      if (colName === 'submissions' && name !== 'submissions') {
        return rows.filter((r) => r.formType === name);
      }
      return rows;
    }

    const db = getLocalDb();
    const rows = clone(db[colName] || []);
    if (colName === 'testimonials') return hydrateTestimonials(rows);
    if (colName === 'submissions' && name !== 'submissions') {
      return rows.filter((r) => r.formType === name);
    }
    return rows;
  }

  async function createItem(collectionName, item, adminUser) {
    await init();
    const verifiedAdmin = await requireAdmin(adminUser);
    const colName = resolveCollection(collectionName);
    const nowIso = new Date().toISOString();

    const record = {
      ...clone(item || {}),
      createdAt: (item && item.createdAt) || nowIso,
      updatedAt: nowIso,
      createdBy: verifiedAdmin.uid || verifiedAdmin.email || 'admin'
    };

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      const id = record.id ? clampString(record.id, 100) : safeId(colName.slice(0, 3));
      const payload = sanitizeFirestoreItem(colName, { ...record, id }, false);
      if (colName !== 'submissions') {
        delete payload.createdBy;
      }
      payload.createdAt = fsMod.serverTimestamp();
      payload.updatedAt = fsMod.serverTimestamp();
      await fsMod.setDoc(fsMod.doc(state.db, colName, id), payload);
      return { ...payload, id, createdAt: nowIso, updatedAt: nowIso };
    }

    const db = getLocalDb();
    const id = record.id ? String(record.id) : safeId(colName.slice(0, 3));
    const saved = { ...record, id };
    if (!Array.isArray(db[colName])) db[colName] = [];
    db[colName].unshift(saved);
    writeStorage(STORAGE_KEYS.db, db);
    return clone(saved);
  }

  async function updateItem(collectionName, id, partial, adminUser) {
    await init();
    await requireAdmin(adminUser);
    const colName = resolveCollection(collectionName);
    const targetId = String(id || '').trim();
    if (!targetId) throw new Error('Identificador de registo em falta.');

    const patch = { ...clone(partial || {}), updatedAt: new Date().toISOString() };
    delete patch.id;

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      const ref = fsMod.doc(state.db, colName, targetId);
      const seed = findSeed(colName, targetId);
      if (seed) {
        const current = await fsMod.getDoc(ref);
        if (!current.exists()) {
          const full = sanitizeFirestoreItem(colName, { ...clone(seed), ...patch, id: targetId }, false);
          full.createdAt = fsMod.serverTimestamp();
          full.updatedAt = fsMod.serverTimestamp();
          await fsMod.setDoc(ref, full);
          const saved = normalizeFirestoreDoc(await fsMod.getDoc(ref));
          return mergeWithSeeds(colName, [saved]).find((row) => String(row.id) === targetId) || saved;
        }
      }
      const fsPatch = sanitizeFirestoreItem(colName, patch, true);
      delete fsPatch.createdAt;
      delete fsPatch.createdBy;
      delete fsPatch.authorUid;
      if (colName === 'submissions') {
        delete fsPatch.type;
        delete fsPatch.email;
      }
      await fsMod.updateDoc(ref, { ...fsPatch, updatedAt: fsMod.serverTimestamp() });
      const snap = await fsMod.getDoc(ref);
      if (!snap.exists()) return { id: targetId, ...fsPatch };
      const row = normalizeFirestoreDoc(snap);
      return seed ? (mergeWithSeeds(colName, [row]).find((r) => String(r.id) === targetId) || row) : row;
    }

    const db = getLocalDb();
    const list = db[colName] || [];
    const idx = list.findIndex((entry) => String(entry.id) === targetId);
    if (idx === -1) {
      throw new Error('Registo não encontrado para atualização.');
    }
    list[idx] = { ...list[idx], ...patch };
    db[colName] = list;
    writeStorage(STORAGE_KEYS.db, db);
    return clone(list[idx]);
  }

  async function deleteItem(collectionName, id, adminUser) {
    await init();
    await requireAdmin(adminUser);
    const colName = resolveCollection(collectionName);
    const targetId = String(id || '').trim();
    if (!targetId) throw new Error('Identificador de registo em falta.');

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      if (findSeed(colName, targetId)) {
        await updateItem(collectionName, targetId, { active: false }, adminUser);
        return;
      }
      await fsMod.deleteDoc(fsMod.doc(state.db, colName, targetId));
      return;
    }

    const db = getLocalDb();
    const list = db[colName] || [];
    db[colName] = list.filter((entry) => String(entry.id) !== targetId);
    writeStorage(STORAGE_KEYS.db, db);
  }

  async function submitCommunityTestimonial(entry, user) {
    await init();
    const quote = String(entry && entry.quote || '').trim();
    const category = String(entry && entry.category || 'START POINT').trim();
    const author = String(
      (entry && entry.author) || (user && user.name) || 'Comunidade UMinho'
    ).trim();
    const role = String(
      (entry && entry.role) || (user && user.course) || 'Estudante'
    ).trim();

    if (quote.length < 15) {
      throw new Error('Escreve um comentário com pelo menos 15 caracteres.');
    }
    if (quote.length > 600) {
      throw new Error('O comentário não pode ultrapassar 600 caracteres.');
    }

    const nowIso = new Date().toISOString();
    const yearInt = new Date().getFullYear();

    if (state.mode === 'firebase') {
      const fbUser = state.auth && state.auth.currentUser;
      if (!fbUser) {
        throw new Error('Inicia sessão para enviar um comentário para moderação.');
      }
      const { fsMod } = state.sdk;
      const id = safeId('test');
      const fsItem = {
        authorUid: fbUser.uid,
        quote: clampString(quote, 600),
        author: clampString(author.length >= 2 ? author : 'Comunidade UMinho', 100),
        role: clampString(role, 100),
        year: yearInt,
        approved: false,
        verified: false,
        createdAt: fsMod.serverTimestamp()
      };
      await fsMod.setDoc(fsMod.doc(state.db, 'testimonials', id), fsItem);
      return {
        id,
        ...fsItem,
        source: 'Submissão da comunidade',
        category,
        createdAt: nowIso
      };
    }

    const item = {
      id: safeId('test'),
      quote,
      author,
      role,
      source: 'Submissão da comunidade',
      category,
      approved: false,
      verified: false,
      year: yearInt,
      submittedBy: (user && user.uid) || 'guest',
      createdAt: nowIso
    };

    const db = getLocalDb();
    db.testimonials.unshift(item);
    writeStorage(STORAGE_KEYS.db, db);
    return clone(item);
  }

  async function submitForm(collectionName, payload) {
    await init();
    const colName = resolveCollection(collectionName);
    const id = safeId('sub');
    const nowIso = new Date().toISOString();
    const src = payload && typeof payload === 'object' ? payload : {};

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      let type = src.type;
      if (type !== 'startup_idea' && type !== 'employer_inquiry') {
        if (collectionName === 'startup_submissions') type = 'startup_idea';
        else if (collectionName === 'employer_submissions') type = 'employer_inquiry';
        else if (src.company && src.contact) type = 'employer_inquiry';
        else type = 'startup_idea';
      }

      const email = normalizeEmail(src.email || src.userEmail || (state.currentUser && state.currentUser.email) || '');
      if (!isValidEmailFormat(email)) {
        throw new Error('Indica um endereço de email válido.');
      }

      const docPayload = {
        type,
        email,
        status: 'new',
        createdAt: fsMod.serverTimestamp()
      };

      if (type === 'startup_idea') {
        const title = clampString(src.title, 200);
        const description = clampString(src.description || src.message, 2000);
        if (title.length < 2) throw new Error('Indica um título válido para o projeto.');
        if (description.length < 10) throw new Error('Descreve a ideia com pelo menos 10 caracteres.');
        docPayload.title = title;
        docPayload.description = description;
      } else {
        const company = clampString(src.company, 150);
        const contact = clampString(src.contact, 120);
        if (company.length < 2) throw new Error('Indica o nome da empresa ou entidade.');
        if (contact.length < 2) throw new Error('Indica o nome da pessoa de contacto.');
        docPayload.company = company;
        docPayload.contact = contact;
      }

      const optStr = {
        program: [src.program, 150],
        name: [src.name, 120],
        studentNumber: [src.studentNumber, 30],
        course: [src.course, 120],
        modality: [src.modality || src.mode, 150],
        interest: [src.interest, 150],
        message: [src.message, 2000],
        phone: [src.phone, 40]
      };
      Object.keys(optStr).forEach((k) => {
        const val = optStr[k][0];
        if (val !== undefined && val !== null && String(val).trim().length > 0) {
          docPayload[k] = clampString(val, optStr[k][1]);
        }
      });
      if (src.website !== undefined && src.website !== null) {
        const web = sanitizeHttpUrl(src.website);
        if (web) docPayload.website = web;
      }
      if (state.auth && state.auth.currentUser && state.auth.currentUser.uid) {
        docPayload.authorUid = state.auth.currentUser.uid;
      }

      await fsMod.setDoc(fsMod.doc(state.db, colName, id), docPayload);
      return { ok: true, id };
    }

    const record = {
      id,
      formType: collectionName,
      ...clone(src),
      status: 'new',
      createdAt: nowIso
    };

    const db = getLocalDb();
    if (!Array.isArray(db.submissions)) db.submissions = [];
    db.submissions.unshift(record);
    writeStorage(STORAGE_KEYS.db, db);
    return { ok: true, id };
  }

  function classifyFileKind(file) {
    const mime = String((file && file.type) || '').toLowerCase();
    const name = String((file && file.name) || '').toLowerCase();
    if (mime === 'image/jpeg' || mime === 'image/png' || mime === 'image/webp' || mime === 'image/avif' || /\.(jpg|jpeg|png|webp|avif)$/.test(name)) {
      return 'image';
    }
    if (mime === 'application/pdf' || name.endsWith('.pdf')) return 'pdf';
    if (mime.startsWith('audio/') || /\.(mp3|wav|ogg|m4a|aac)$/.test(name)) return 'audio';
    if (mime.startsWith('video/') || /\.(mp4|webm|mov)$/.test(name)) return 'video';
    return 'unknown';
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Não foi possível ler o ficheiro selecionado.'));
      reader.readAsDataURL(file);
    });
  }

  function reportProgressTicks(onProgress) {
    if (typeof onProgress !== 'function') return Promise.resolve();
    const steps = [15, 42, 74, 92, 100];
    return steps.reduce(
      (chain, pct) => chain.then(() => new Promise((res) => {
        setTimeout(() => {
          onProgress(pct);
          res();
        }, 70);
      })),
      Promise.resolve()
    );
  }

  async function uploadMediaFile(file, folder, onProgress) {
    await init();
    if (!file) {
      throw new Error('Seleciona um ficheiro válido para carregamento.');
    }

    const kind = classifyFileKind(file);
    if (kind === 'unknown') {
      throw new Error('Formato não suportado. Usa imagem (JPG, PNG, WEBP), PDF, áudio (MP3, WAV, M4A) ou vídeo (MP4, WEBM).');
    }

    const safeFolder = String(folder || 'media').replace(/[^a-zA-Z0-9_-]/g, '') || 'media';
    const cleanName = String(file.name || 'ficheiro')
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .slice(0, 80);
    const storagePath = `${safeFolder}/${Date.now()}_${cleanName}`;

    if (state.mode === 'firebase') {
      const limit = FIREBASE_LIMITS[kind] || FIREBASE_LIMITS.pdf;
      if (file.size > limit) {
        throw new Error(`O ficheiro excede o limite máximo permitido (${Math.round(limit / (1024 * 1024))} MB).`);
      }
      const { storageMod } = state.sdk;
      const storageRef = storageMod.ref(state.storage, storagePath);
      const task = storageMod.uploadBytesResumable(storageRef, file, {
        contentType: file.type || undefined
      });

      const downloadUrl = await new Promise((resolve, reject) => {
        task.on(
          'state_changed',
          (snapshot) => {
            if (typeof onProgress === 'function' && snapshot.totalBytes > 0) {
              onProgress(Math.round((snapshot.bytesTransferred / snapshot.totalBytes) * 100));
            }
          },
          (err) => reject(err),
          async () => {
            try {
              const url = await storageMod.getDownloadURL(task.snapshot.ref);
              resolve(url);
            } catch (err) {
              reject(err);
            }
          }
        );
      });

      return {
        url: downloadUrl,
        storagePath,
        mimeType: file.type || '',
        size: file.size || 0,
        isLocalPreview: false
      };
    }

    // Modo local de pre-visualizacao
    const localLimit = kind === 'image' ? LOCAL_MAX_IMAGE_BYTES : LOCAL_MAX_MEDIA_BYTES;
    if (file.size > localLimit) {
      throw new Error(`No modo local, o limite é ${Math.round(localLimit / (1024 * 1024))} MB para este tipo de ficheiro.`);
    }

    await reportProgressTicks(onProgress);

    let url = '';
    let isLocalPreview = true;
    if (kind === 'image' && file.size <= LOCAL_DATAURL_IMAGE_LIMIT) {
      url = await readFileAsDataUrl(file);
      isLocalPreview = false;
    } else if (global.URL && typeof global.URL.createObjectURL === 'function') {
      url = global.URL.createObjectURL(file);
      isLocalPreview = true;
    } else {
      url = await readFileAsDataUrl(file);
      isLocalPreview = false;
    }

    return {
      url,
      storagePath,
      mimeType: file.type || '',
      size: file.size || 0,
      isLocalPreview
    };
  }

  function parseEmbedUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) {
      return { kind: 'link', embedUrl: '', originalUrl: '' };
    }

    let parsed;
    try {
      parsed = new URL(trimmed);
    } catch (_err) {
      return { kind: 'link', embedUrl: '', originalUrl: '' };
    }

    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { kind: 'link', embedUrl: '', originalUrl: '' };
    }

    const host = parsed.hostname.toLowerCase();
    const path = parsed.pathname;
    const originalUrl = parsed.toString();

    // YouTube
    if (host.includes('youtube.com') || host === 'youtu.be') {
      let videoId = '';
      if (host === 'youtu.be') {
        videoId = path.replace(/^\/+/, '').split('/')[0];
      } else if (path.startsWith('/embed/')) {
        videoId = path.replace('/embed/', '').split('/')[0];
      } else if (path.startsWith('/shorts/')) {
        videoId = path.replace('/shorts/', '').split('/')[0];
      } else {
        videoId = parsed.searchParams.get('v') || '';
      }
      videoId = videoId.replace(/[^a-zA-Z0-9_-]/g, '');
      if (videoId) {
        return {
          kind: 'youtube',
          embedUrl: `https://www.youtube-nocookie.com/embed/${videoId}`,
          originalUrl
        };
      }
    }

    // Vimeo
    if (host.includes('vimeo.com')) {
      const match = path.match(/\/(?:video\/)?(\d+)/);
      if (match && match[1]) {
        return {
          kind: 'vimeo',
          embedUrl: `https://player.vimeo.com/video/${match[1]}`,
          originalUrl
        };
      }
    }

    // Spotify
    if (host === 'open.spotify.com') {
      const cleanPath = path.replace(/^\/intl-[a-z]{2}\//, '/');
      if (/^\/(episode|show|track|playlist)\/[a-zA-Z0-9]+/.test(cleanPath)) {
        const embedPath = cleanPath.startsWith('/embed/') ? cleanPath : `/embed${cleanPath}`;
        return {
          kind: 'spotify',
          embedUrl: `https://open.spotify.com${embedPath}`,
          originalUrl
        };
      }
    }

    // Google Drive (/file/d/<ID>/view, /file/d/<ID>/preview, open?id=<ID>, uc?id=<ID>)
    if (host === 'drive.google.com') {
      const fileMatch = path.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
      const idParam = parsed.searchParams.get('id') || '';
      const rawDriveId = (fileMatch && fileMatch[1]) || idParam;
      const driveId = String(rawDriveId || '').replace(/[^a-zA-Z0-9_-]/g, '');
      if (driveId) {
        return {
          kind: 'gdrive',
          embedUrl: `https://drive.google.com/file/d/${driveId}/preview`,
          originalUrl
        };
      }
    }

    const lowerPath = path.toLowerCase();
    if (lowerPath.endsWith('.pdf')) {
      return { kind: 'pdf', embedUrl: originalUrl, originalUrl };
    }
    if (/\.(mp4|webm|ogg|mov)$/.test(lowerPath)) {
      return { kind: 'video', embedUrl: originalUrl, originalUrl };
    }
    if (/\.(mp3|wav|m4a|aac|oga)$/.test(lowerPath)) {
      return { kind: 'audio', embedUrl: originalUrl, originalUrl };
    }

    return { kind: 'link', embedUrl: originalUrl, originalUrl };
  }

  async function submitApplication(payload, user) {
    await init();
    const actor = user || state.currentUser;
    const src = payload && typeof payload === 'object' ? payload : {};
    const internshipId = clampString(src.internshipId || src.id || '', 100);
    if (!internshipId) {
      throw new Error('Identificador da vaga de estágio em falta.');
    }

    const nowIso = new Date().toISOString();
    if (state.mode === 'firebase') {
      const fbUser = state.auth && state.auth.currentUser;
      if (!fbUser) {
        throw new Error('Inicia sessão para submeter uma candidatura a estágio.');
      }
      const uid = fbUser.uid;
      const studentEmail = normalizeEmail(src.studentEmail || (actor && actor.email) || fbUser.email || '');
      if (!isValidEmailFormat(studentEmail)) {
        throw new Error('Indica um email válido para submeter a candidatura.');
      }
      const rawStudentName = clampString(src.studentName || (actor && actor.name) || fbUser.displayName || '', 120);
      const rawStudentNumber = clampString(src.studentNumber || (actor && actor.studentNumber) || '', 30);
      const rawCourse = clampString(src.course || (actor && actor.course) || '', 120);
      const studentName = rawStudentName.length >= 2 ? rawStudentName : 'Estudante';
      const studentNumber = rawStudentNumber.length >= 2 ? rawStudentNumber : 'N/A';
      const course = rawCourse.length >= 2 ? rawCourse : 'Universidade do Minho';
      const cleanInternshipId = internshipId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100);
      const safeDocId = `${uid}_${cleanInternshipId}`.slice(0, 140);
      const { fsMod } = state.sdk;
      const record = {
        applicantUid: uid,
        internshipId: cleanInternshipId,
        company: clampString(src.company || 'Entidade Parceira', 150) || 'Entidade Parceira',
        role: clampString(src.role || src.title || 'Estágio', 200) || 'Estágio',
        studentName,
        studentNumber,
        studentEmail,
        course,
        interests: cleanStringList(src.interests || (actor && actor.interests) || [], 15, 60),
        city: clampString(src.city || '', 80),
        modality: clampString(src.modality || '', 80),
        stipend: clampString(src.stipend || '', 100),
        status: 'submitted',
        createdAt: fsMod.serverTimestamp()
      };
      await fsMod.setDoc(fsMod.doc(state.db, 'applications', safeDocId), record);
      return { ok: true, id: safeDocId, ...record, createdAt: nowIso };
    }

    if (!actor || !actor.uid) {
      throw new Error('Inicia sessão para submeter uma candidatura a estágio.');
    }
    const safeDocId = `${actor.uid}_${internshipId}`.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 140);
    const localRecord = {
      id: safeDocId,
      applicantUid: actor.uid,
      internshipId,
      company: clampString(src.company || 'Entidade Parceira', 150),
      role: clampString(src.role || src.title || 'Estágio', 200),
      studentName: clampString(src.studentName || actor.name || 'Estudante', 120),
      studentNumber: clampString(src.studentNumber || actor.studentNumber || '', 30),
      studentEmail: normalizeEmail(src.studentEmail || actor.email || ''),
      course: clampString(src.course || actor.course || '', 120),
      interests: cleanStringList(src.interests || actor.interests || [], 15, 60),
      city: clampString(src.city || '', 80),
      modality: clampString(src.modality || '', 80),
      stipend: clampString(src.stipend || '', 100),
      status: 'submitted',
      createdAt: nowIso
    };
    const db = getLocalDb();
    if (!Array.isArray(db.applications)) db.applications = [];
    const existingIdx = db.applications.findIndex((a) => a.id === safeDocId);
    if (existingIdx >= 0) db.applications[existingIdx] = localRecord;
    else db.applications.unshift(localRecord);
    writeStorage(STORAGE_KEYS.db, db);
    return { ok: true, ...clone(localRecord) };
  }

  async function getApplications(user) {
    await init();
    const actor = user || state.currentUser;
    if (!actor || !actor.uid) return [];

    if (state.mode === 'firebase') {
      const fbUser = state.auth && state.auth.currentUser;
      if (!fbUser) return [];
      const { fsMod } = state.sdk;
      const isAdm = Boolean(actor.isAdmin === true) && await checkAdminRole(actor);
      let snap;
      if (isAdm) {
        snap = await fsMod.getDocs(fsMod.collection(state.db, 'applications'));
      } else {
        const ownQuery = fsMod.query(
          fsMod.collection(state.db, 'applications'),
          fsMod.where('applicantUid', '==', fbUser.uid)
        );
        snap = await fsMod.getDocs(ownQuery);
      }
      const rows = snap.docs.map(normalizeFirestoreDoc);
      rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
      return rows;
    }

    const db = getLocalDb();
    const rows = Array.isArray(db.applications) ? clone(db.applications) : [];
    const filtered = actor.isAdmin === true
      ? rows
      : rows.filter((item) => item.applicantUid === actor.uid);
    filtered.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return filtered;
  }

  async function registerActivity(activity, user, ticketCode) {
    await init();
    const actor = user || state.currentUser;
    const act = activity && typeof activity === 'object' ? activity : { id: activity };
    const activityId = clampString(act.id || act.activityId || '', 100);
    if (!activityId) {
      throw new Error('Identificador de atividade em falta.');
    }

    const nowIso = new Date().toISOString();
    const cleanActivityId = activityId.replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100);
    if (!cleanActivityId) {
      throw new Error('Identificador de atividade inválido.');
    }

    if (state.mode === 'firebase') {
      const fbUser = state.auth && state.auth.currentUser;
      if (!fbUser) {
        throw new Error('Inicia sessão para confirmar a inscrição na atividade.');
      }
      const uid = fbUser.uid;
      const studentEmail = normalizeEmail((actor && actor.email) || fbUser.email || '');
      if (!isValidEmailFormat(studentEmail)) {
        throw new Error('Email inválido para registar a inscrição.');
      }
      const rawName = clampString((actor && actor.name) || fbUser.displayName || '', 120);
      const rawNumber = clampString((actor && actor.studentNumber) || '', 30);
      const studentName = rawName.length >= 2 ? rawName : 'Estudante';
      const studentNumber = rawNumber.length >= 2 ? rawNumber : 'N/A';
      const docId = `${uid}_${cleanActivityId}`;
      const rawCode = clampString(
        ticketCode || `SP-${String((actor && actor.studentNumber) || uid.slice(0, 6)).toUpperCase()}`,
        80
      );
      const safeCode = rawCode.length >= 2 ? rawCode : 'SP-PASS';
      const { fsMod } = state.sdk;
      // Sem campo status: alinhado com a allowlist exata isValidRegistration de firestore.rules
      const record = {
        uid,
        activityId: cleanActivityId,
        activityTitle: clampString(act.title || act.activityTitle || 'Atividade START POINT', 200) || 'Atividade START POINT',
        city: clampString(act.city || '', 80),
        date: clampString(act.date || '', 80),
        location: clampString(act.location || '', 200),
        studentName,
        studentNumber,
        studentEmail,
        ticketCode: safeCode,
        createdAt: fsMod.serverTimestamp()
      };
      await fsMod.setDoc(fsMod.doc(state.db, 'registrations', docId), record);
      return { ok: true, id: docId, ...record, createdAt: nowIso };
    }

    if (!actor || !actor.uid) {
      throw new Error('Inicia sessão para confirmar a inscrição na atividade.');
    }
    const docId = `${actor.uid}_${cleanActivityId}`;
    const localRecord = {
      id: docId,
      uid: actor.uid,
      activityId: cleanActivityId,
      activityTitle: clampString(act.title || act.activityTitle || 'Atividade START POINT', 200),
      city: clampString(act.city || '', 80),
      date: clampString(act.date || '', 80),
      location: clampString(act.location || '', 200),
      studentName: clampString(actor.name || 'Estudante', 120),
      studentNumber: clampString(actor.studentNumber || 'N/A', 30),
      studentEmail: normalizeEmail(actor.email || ''),
      ticketCode: clampString(ticketCode || `SP-${String(actor.studentNumber || actor.uid.slice(0, 6)).toUpperCase()}`, 80),
      createdAt: nowIso
    };
    const db = getLocalDb();
    if (!Array.isArray(db.registrations)) db.registrations = [];
    const existingIdx = db.registrations.findIndex((r) => r.id === docId);
    if (existingIdx >= 0) db.registrations[existingIdx] = localRecord;
    else db.registrations.unshift(localRecord);
    writeStorage(STORAGE_KEYS.db, db);
    return { ok: true, ...clone(localRecord) };
  }

  async function cancelActivityRegistration(activityId, user) {
    await init();
    const actor = user || state.currentUser;
    const cleanActId = clampString(activityId, 100).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100);
    if (!cleanActId) {
      throw new Error('Identificador de atividade em falta.');
    }

    if (state.mode === 'firebase') {
      const fbUser = state.auth && state.auth.currentUser;
      if (!fbUser) {
        throw new Error('Inicia sessão para cancelar a inscrição.');
      }
      const docId = `${fbUser.uid}_${cleanActId}`;
      const { fsMod } = state.sdk;
      await fsMod.deleteDoc(fsMod.doc(state.db, 'registrations', docId));
      return { ok: true, id: docId };
    }

    if (!actor || !actor.uid) {
      throw new Error('Inicia sessão para cancelar a inscrição.');
    }
    const docId = `${actor.uid}_${cleanActId}`;
    const db = getLocalDb();
    if (Array.isArray(db.registrations)) {
      db.registrations = db.registrations.filter((r) => r.id !== docId);
      writeStorage(STORAGE_KEYS.db, db);
    }
    return { ok: true, id: docId };
  }

  async function queueEmail({ to, type, vars }) {
    await init();
    const recipient = normalizeEmail(to || (vars && (vars.email || vars.to)) || (state.currentUser && state.currentUser.email) || '');
    const mergedVars = {
      ...(vars && typeof vars === 'object' ? vars : {}),
      email: recipient
    };

    let rendered;
    if (global.StartPointEmailTemplates && typeof global.StartPointEmailTemplates.render === 'function') {
      rendered = global.StartPointEmailTemplates.render(type, mergedVars);
    } else {
      const fallbackSubject = `START POINT: ${String(type || 'notificação')}`;
      const fallbackText = `Olá ${mergedVars.name || 'Estudante'},\n\nRecebeste uma notificação da START POINT 2.0 (AAUMinho).`;
      rendered = {
        type: String(type || 'welcome'),
        subject: fallbackSubject,
        html: `<p>${fallbackText.replace(/\n/g, '<br/>')}</p>`,
        text: fallbackText,
        mailtoUrl: `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(fallbackSubject)}&body=${encodeURIComponent(fallbackText)}`
      };
    }

    let id = safeId('mail');
    const createdAt = new Date().toISOString();
    let sentViaApi = false;
    let queuedInFirestore = false;
    let errorCode = null;

    if (state.mode === 'firebase' && global.location && global.location.protocol !== 'file:' && state.auth && state.auth.currentUser && recipient && isValidEmailFormat(recipient)) {
      try {
        const idToken = await state.auth.currentUser.getIdToken();
        const apiRes = await fetch('/api/send-email', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${idToken}`
          },
          body: JSON.stringify({
            to: recipient,
            subject: rendered.subject,
            html: rendered.html,
            text: rendered.text
          })
        });
        const apiData = await apiRes.json().catch(() => ({}));
        if (apiRes.ok && apiData && apiData.ok === true) {
          sentViaApi = true;
          if (apiData.id) id = String(apiData.id);
        } else {
          errorCode = (apiData && apiData.errorCode) || `api-http-${apiRes.status}`;
        }
      } catch (_err) {
        sentViaApi = false;
        errorCode = 'api-unreachable';
      }
    }

    if (!sentViaApi && state.mode === 'firebase' && state.db && state.sdk && recipient && isValidEmailFormat(recipient)) {
      try {
        const { fsMod } = state.sdk;
        const mailPayload = {
          to: recipient,
          templateType: rendered.type,
          message: {
            subject: rendered.subject,
            html: rendered.html,
            text: rendered.text
          },
          createdAt: fsMod.serverTimestamp()
        };
        if (state.auth && state.auth.currentUser && state.auth.currentUser.uid) {
          mailPayload.authorUid = state.auth.currentUser.uid;
        }
        const docRef = await fsMod.addDoc(fsMod.collection(state.db, 'mail'), mailPayload);
        if (docRef && docRef.id) id = docRef.id;
        queuedInFirestore = true;
        errorCode = null;
      } catch (err) {
        queuedInFirestore = false;
        errorCode = (err && err.code) || errorCode || 'write-failed';
      }
    }

    const record = {
      id,
      to: recipient,
      type: rendered.type,
      subject: rendered.subject,
      html: rendered.html,
      text: rendered.text,
      mailtoUrl: rendered.mailtoUrl,
      sentViaApi,
      queuedInFirestore,
      errorCode,
      createdAt
    };

    const existing = readStorage(STORAGE_KEYS.emailOutbox, []);
    const list = Array.isArray(existing) ? existing : [];
    list.unshift(record);
    writeStorage(STORAGE_KEYS.emailOutbox, list.slice(0, 30));

    return record;
  }

  async function getAllUsers(adminUser) {
    await init();
    await requireAdmin(adminUser);

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      const snap = await fsMod.getDocs(fsMod.collection(state.db, 'users'));
      const rows = snap.docs.map((d) => sanitizeUserProfile(normalizeFirestoreDoc(d)));
      rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
      return rows;
    }

    const accounts = await ensureDemoAccountsSeeded();
    const rows = accounts.map((a) => sanitizeUserProfile(a));
    rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return rows;
  }

  async function getAllRegistrations(adminUser) {
    await init();
    await requireAdmin(adminUser);

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      const snap = await fsMod.getDocs(fsMod.collection(state.db, 'registrations'));
      const rows = snap.docs.map(normalizeFirestoreDoc);
      rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
      return rows;
    }

    const db = getLocalDb();
    const rows = Array.isArray(db.registrations) ? clone(db.registrations) : [];
    rows.sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
    return rows;
  }

  async function getAllCheckins(adminUser) {
    await init();
    await requireAdmin(adminUser);

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      const snap = await fsMod.getDocs(fsMod.collection(state.db, 'checkins'));
      const rows = snap.docs.map((d) => {
        const docData = normalizeFirestoreDoc(d);
        if (docData.checkedInAt && typeof docData.checkedInAt.toDate === 'function') {
          docData.checkedInAt = docData.checkedInAt.toDate().toISOString();
        }
        return docData;
      });
      rows.sort((a, b) => String(b.checkedInAt || '').localeCompare(String(a.checkedInAt || '')));
      return rows;
    }

    const db = getLocalDb();
    const rows = Array.isArray(db.checkins) ? clone(db.checkins) : [];
    rows.sort((a, b) => String(b.checkedInAt || '').localeCompare(String(a.checkedInAt || '')));
    return rows;
  }

  async function admitStudentCheckin(params, adminUser) {
    await init();
    const verifiedAdmin = await requireAdmin(adminUser);
    const src = params && typeof params === 'object' ? params : {};
    const targetUid = clampString(src.studentUid || '', 128);
    const targetNumber = clampString(String(src.studentNumber || '').toUpperCase(), 30);
    const cleanTargetType = src.targetType === 'stand' ? 'stand' : 'activity';
    const cleanTargetId = clampString(src.targetId || '', 100).replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 100);
    const cleanTargetTitle = clampString(src.targetTitle || cleanTargetId || 'Check-in START POINT', 200);
    const defaultPts = cleanTargetType === 'stand' ? 30 : 50;
    const pointsAwarded = clampInt(src.points !== undefined ? src.points : defaultPts, 0, 500);

    if (!targetUid && !targetNumber) {
      throw new Error('Indica o código QR ou o número de aluno do estudante.');
    }
    if (!cleanTargetId) {
      throw new Error('Seleciona a atividade ou o stand para validar a presença.');
    }

    const nowIso = new Date().toISOString();
    const adminActor = clampString(verifiedAdmin.uid || verifiedAdmin.email || 'admin', 128);

    if (state.mode === 'firebase') {
      const { fsMod } = state.sdk;
      let student = null;
      if (targetUid) {
        const snap = await fsMod.getDoc(fsMod.doc(state.db, 'users', targetUid));
        if (snap.exists()) student = sanitizeUserProfile(normalizeFirestoreDoc(snap));
      }
      if (!student && targetNumber) {
        const q = fsMod.query(
          fsMod.collection(state.db, 'users'),
          fsMod.where('studentNumber', '==', targetNumber)
        );
        const snap = await fsMod.getDocs(q);
        if (!snap.empty) student = sanitizeUserProfile(normalizeFirestoreDoc(snap.docs[0]));
      }
      if (!student || !student.uid) {
        throw new Error('Estudante não encontrado na plataforma. Verifica o número de aluno ou código QR.');
      }

      const docId = `${student.uid}_${cleanTargetId}`;
      const checkinRef = fsMod.doc(state.db, 'checkins', docId);
      const existingCheckin = await fsMod.getDoc(checkinRef);
      if (existingCheckin.exists()) {
        const existingData = normalizeFirestoreDoc(existingCheckin);
        if (existingData.checkedInAt && typeof existingData.checkedInAt.toDate === 'function') {
          existingData.checkedInAt = existingData.checkedInAt.toDate().toISOString();
        }
        return {
          ok: true,
          alreadyCheckedIn: true,
          student,
          checkin: existingData,
          pointsAwarded: 0,
          newTotalPoints: Number.isFinite(Number(student.points)) ? Number(student.points) : 0
        };
      }

      const safeStudentName = clampString(student.name || 'Estudante', 120);
      const safeStudentNumber = clampString(student.studentNumber || targetNumber || 'N/A', 30);
      const safeCourse = clampString(student.course || 'Universidade do Minho', 120);
      const checkinDoc = {
        studentUid: student.uid,
        studentNumber: safeStudentNumber.length >= 2 ? safeStudentNumber : 'N/A',
        studentName: safeStudentName.length >= 2 ? safeStudentName : 'Estudante',
        studentEmail: normalizeEmail(student.email || ''),
        course: safeCourse.length >= 2 ? safeCourse : 'Universidade do Minho',
        targetType: cleanTargetType,
        targetId: cleanTargetId,
        targetTitle: cleanTargetTitle,
        pointsAwarded,
        checkedInBy: adminActor,
        checkedInAt: fsMod.serverTimestamp()
      };
      await fsMod.setDoc(checkinRef, checkinDoc);

      if (cleanTargetType === 'activity') {
        try {
          const regRef = fsMod.doc(state.db, 'registrations', docId);
          const regSnap = await fsMod.getDoc(regRef);
          if (regSnap.exists()) {
            await fsMod.updateDoc(regRef, {
              checkedIn: true,
              checkedInAt: fsMod.serverTimestamp(),
              checkedInBy: adminActor
            });
          }
        } catch (_err) {
          // estudante pode fazer check-in sem pre-inscricao registada
        }
      }

      const currentPts = Number.isFinite(Number(student.points)) ? Number(student.points) : 0;
      const newTotalPoints = currentPts + pointsAwarded;
      const nextCheckedIn = Array.isArray(student.checkedInActivities) ? [...student.checkedInActivities] : [];
      const nextStands = Array.isArray(student.visitedStands) ? [...student.visitedStands] : [];
      const nextMilestones = Array.isArray(student.completedMilestones) ? [...student.completedMilestones] : [];

      if (cleanTargetType === 'activity' && !nextCheckedIn.includes(cleanTargetId)) {
        nextCheckedIn.push(cleanTargetId);
      }
      if (cleanTargetType === 'stand' && !nextStands.includes(cleanTargetId)) {
        nextStands.push(cleanTargetId);
      }
      const milestoneId = cleanTargetType === 'stand' ? 'm-stand' : 'm-activity';
      if (!nextMilestones.includes(milestoneId)) {
        nextMilestones.push(milestoneId);
      }

      await fsMod.setDoc(
        fsMod.doc(state.db, 'users', student.uid),
        {
          points: newTotalPoints,
          checkedInActivities: cleanStringList(nextCheckedIn, 100, 100),
          visitedStands: cleanStringList(nextStands, 100, 100),
          completedMilestones: cleanStringList(nextMilestones, 20, 100),
          updatedAt: fsMod.serverTimestamp()
        },
        { merge: true }
      );

      const updatedStudent = {
        ...student,
        photoUrl: sanitizePhotoUrl(student.photoUrl || ''),
        enrolledActivities: Array.isArray(student.enrolledActivities) ? student.enrolledActivities : [],
        points: newTotalPoints,
        checkedInActivities: nextCheckedIn,
        visitedStands: nextStands,
        completedMilestones: nextMilestones
      };
      if (state.currentUser && state.currentUser.uid === student.uid) {
        state.currentUser = updatedStudent;
      }

      return {
        ok: true,
        alreadyCheckedIn: false,
        student: updatedStudent,
        checkin: { id: docId, ...checkinDoc, checkedInAt: nowIso },
        pointsAwarded,
        newTotalPoints
      };
    }

    // Modo local
    const accounts = await ensureDemoAccountsSeeded();
    const idx = accounts.findIndex((a) => {
      if (targetUid && a.uid === targetUid) return true;
      if (targetNumber && String(a.studentNumber || '').toUpperCase() === targetNumber) return true;
      return false;
    });
    if (idx === -1) {
      throw new Error('Estudante não encontrado na plataforma. Verifica o número de aluno ou código QR.');
    }

    const account = accounts[idx];
    const docId = `${account.uid}_${cleanTargetId}`;
    const db = getLocalDb();
    if (!Array.isArray(db.checkins)) db.checkins = [];
    const existing = db.checkins.find((c) => c.id === docId);
    if (existing) {
      return {
        ok: true,
        alreadyCheckedIn: true,
        student: sanitizeUserProfile(account),
        checkin: clone(existing),
        pointsAwarded: 0,
        newTotalPoints: Number.isFinite(Number(account.points)) ? Number(account.points) : 0
      };
    }

    const checkinRecord = {
      id: docId,
      studentUid: account.uid,
      studentNumber: String(account.studentNumber || targetNumber || 'N/A').toUpperCase(),
      studentName: String(account.name || 'Estudante'),
      studentEmail: normalizeEmail(account.email || ''),
      course: String(account.course || 'Universidade do Minho'),
      targetType: cleanTargetType,
      targetId: cleanTargetId,
      targetTitle: cleanTargetTitle,
      pointsAwarded,
      checkedInBy: adminActor,
      checkedInAt: nowIso
    };
    db.checkins.unshift(checkinRecord);

    if (cleanTargetType === 'activity' && Array.isArray(db.registrations)) {
      const regIdx = db.registrations.findIndex((r) => r.id === docId);
      if (regIdx >= 0) {
        db.registrations[regIdx] = {
          ...db.registrations[regIdx],
          checkedIn: true,
          checkedInAt: nowIso,
          checkedInBy: adminActor
        };
      }
    }
    writeStorage(STORAGE_KEYS.db, db);

    const currentPts = Number.isFinite(Number(account.points)) ? Number(account.points) : 0;
    const newTotalPoints = currentPts + pointsAwarded;
    const nextCheckedIn = Array.isArray(account.checkedInActivities) ? [...account.checkedInActivities] : [];
    const nextStands = Array.isArray(account.visitedStands) ? [...account.visitedStands] : [];
    const nextMilestones = Array.isArray(account.completedMilestones) ? [...account.completedMilestones] : [];

    if (cleanTargetType === 'activity' && !nextCheckedIn.includes(cleanTargetId)) {
      nextCheckedIn.push(cleanTargetId);
    }
    if (cleanTargetType === 'stand' && !nextStands.includes(cleanTargetId)) {
      nextStands.push(cleanTargetId);
    }
    const milestoneId = cleanTargetType === 'stand' ? 'm-stand' : 'm-activity';
    if (!nextMilestones.includes(milestoneId)) {
      nextMilestones.push(milestoneId);
    }

    accounts[idx] = {
      ...account,
      points: newTotalPoints,
      checkedInActivities: nextCheckedIn,
      visitedStands: nextStands,
      completedMilestones: nextMilestones,
      updatedAt: nowIso
    };
    writeStorage(STORAGE_KEYS.accounts, accounts);
    const updatedStudent = sanitizeUserProfile(accounts[idx]);
    if (state.currentUser && state.currentUser.uid === account.uid) {
      state.currentUser = updatedStudent;
      writeStorage(STORAGE_KEYS.session, updatedStudent);
    }

    return {
      ok: true,
      alreadyCheckedIn: false,
      student: updatedStudent,
      checkin: clone(checkinRecord),
      pointsAwarded,
      newTotalPoints
    };
  }

  async function exportFullBackup(adminUser) {
    await init();
    const verifiedAdmin = await requireAdmin(adminUser);
    const results = await Promise.allSettled([
      getAllUsers(verifiedAdmin),
      getAllRegistrations(verifiedAdmin),
      getAllCheckins(verifiedAdmin),
      getApplications(verifiedAdmin),
      getCollection('activities'),
      getCollection('trainings'),
      getCollection('gip_activities'),
      getCollection('liftoff_activities'),
      getCollection('media'),
      getCollection('testimonials')
    ]);
    const val = (idx) => (results[idx] && results[idx].status === 'fulfilled' && Array.isArray(results[idx].value) ? results[idx].value : []);
    return {
      exportedAt: new Date().toISOString(),
      mode: state.mode,
      exportedBy: verifiedAdmin.email || verifiedAdmin.uid || 'admin',
      users: val(0),
      registrations: val(1),
      checkins: val(2),
      applications: val(3),
      activities: val(4),
      trainings: val(5),
      gip_activities: val(6),
      liftoff_activities: val(7),
      media: val(8),
      testimonials: val(9)
    };
  }

  global.FirebaseService = {
    init,
    getMode,
    isAdminEmail,
    checkAdminRole,
    registerStudent,
    login,
    loginWithGoogle,
    completeGoogleOnboarding,
    cancelGoogleOnboarding,
    sendPasswordReset,
    logout,
    updateUserProfile,
    getCollection,
    createItem,
    updateItem,
    deleteItem,
    submitCommunityTestimonial,
    submitForm,
    submitApplication,
    getApplications,
    registerActivity,
    cancelActivityRegistration,
    getAllUsers,
    getAllRegistrations,
    getAllCheckins,
    admitStudentCheckin,
    exportFullBackup,
    uploadMediaFile,
    parseEmbedUrl,
    queueEmail
  };
})(window);
