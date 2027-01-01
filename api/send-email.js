'use strict';

const EMAIL_IMAGES = require('./_email-images');

const DEFAULT_FIREBASE_API_KEY = 'AIzaSyAjb3sOsOV7zJmcqW77iJpELMbO9avdHnM';
const DEFAULT_FIREBASE_PROJECT_ID = 'aauminho-c0262';
const DEFAULT_MAIL_FROM = 'START POINT AAUMinho <onboarding@resend.dev>';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function sendJson(res, status, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(status).json(payload);
  }
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    return JSON.parse(req.body);
  }
  return {};
}

// Troca as imagens da assinatura (/assets/email/*.png) por anexos embutidos,
// para aparecerem mesmo quando o programa de email bloqueia imagens externas.
function embedSignatureImages(html) {
  const used = new Set();
  const out = html.replace(/src="https?:\/\/[^"\s]+\/assets\/email\/([a-z]+)\.png"/g, (match, name) => {
    if (!Object.prototype.hasOwnProperty.call(EMAIL_IMAGES, name)) return match;
    used.add(name);
    return `src="cid:startpoint-${name}"`;
  });
  const attachments = Array.from(used).map((name) => ({
    filename: `startpoint-${name}.png`,
    content: EMAIL_IMAGES[name],
    content_type: 'image/png',
    content_id: `startpoint-${name}`
  }));
  return { html: out, attachments };
}

function extractBearerToken(req) {
  const header = (req.headers && (req.headers.authorization || req.headers.Authorization)) || '';
  if (typeof header !== 'string') return '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match ? match[1].trim() : '';
}

function hasAdminClaim(verifiedUser) {
  const raw = verifiedUser && verifiedUser.customAttributes;
  if (!raw || typeof raw !== 'string') return false;
  try {
    const claims = JSON.parse(raw);
    return claims.admin === true || claims.role === 'admin';
  } catch (_err) {
    return false;
  }
}

async function isAdminUser(verifiedUser, idToken, projectId) {
  if (hasAdminClaim(verifiedUser)) return true;
  if (!verifiedUser || !verifiedUser.localId) return false;
  const uid = encodeURIComponent(verifiedUser.localId);
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/admins/${uid}`;
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${idToken}`
      }
    });
    return res.status === 200;
  } catch (_err) {
    return false;
  }
}

async function verifyFirebaseToken(idToken, apiKey) {
  const url = `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ idToken })
  });
  if (!res.ok) return null;
  const data = await res.json();
  if (!data || !Array.isArray(data.users) || !data.users[0]) return null;
  return data.users[0];
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, {
      ok: false,
      errorCode: 'method-not-allowed',
      message: 'Apenas pedidos POST são permitidos.'
    });
  }

  const idToken = extractBearerToken(req);
  if (!idToken) {
    return sendJson(res, 401, {
      ok: false,
      errorCode: 'missing-auth-token',
      message: 'Autenticação obrigatória para enviar emails.'
    });
  }

  const apiKey = process.env.FIREBASE_API_KEY || DEFAULT_FIREBASE_API_KEY;
  const projectId = process.env.FIREBASE_PROJECT_ID || DEFAULT_FIREBASE_PROJECT_ID;

  let verifiedUser = null;
  try {
    verifiedUser = await verifyFirebaseToken(idToken, apiKey);
  } catch (_err) {
    return sendJson(res, 502, {
      ok: false,
      errorCode: 'auth-verification-failed',
      message: 'Não foi possível validar a sessão junto do Firebase.'
    });
  }

  if (!verifiedUser || !verifiedUser.email) {
    return sendJson(res, 401, {
      ok: false,
      errorCode: 'invalid-auth-token',
      message: 'Token de autenticação inválido ou expirado.'
    });
  }

  let body;
  try {
    body = parseBody(req);
  } catch (_err) {
    return sendJson(res, 400, {
      ok: false,
      errorCode: 'invalid-json',
      message: 'O corpo do pedido não é JSON válido.'
    });
  }

  const rawTo = typeof body.to === 'string' ? body.to.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const text = body.text === undefined ? '' : body.text;
  const html = body.html === undefined ? '' : body.html;

  if (!rawTo || rawTo.length < 5 || rawTo.length > 160 || !EMAIL_RE.test(rawTo)) {
    return sendJson(res, 400, {
      ok: false,
      errorCode: 'invalid-recipient',
      message: 'Endereço de email de destino inválido.'
    });
  }

  if (subject.length < 2 || subject.length > 200 || /[\r\n]/.test(subject)) {
    return sendJson(res, 400, {
      ok: false,
      errorCode: 'invalid-subject',
      message: 'O assunto deve ter entre 2 e 200 caracteres.'
    });
  }

  if (typeof text !== 'string' || text.length > 5000) {
    return sendJson(res, 400, {
      ok: false,
      errorCode: 'invalid-text',
      message: 'O conteúdo em texto excede o limite de 5000 caracteres.'
    });
  }

  if (typeof html !== 'string' || html.length > 30000) {
    return sendJson(res, 400, {
      ok: false,
      errorCode: 'invalid-html',
      message: 'O conteúdo em HTML excede o limite de 30000 caracteres.'
    });
  }

  if (!text.trim() && !html.trim()) {
    return sendJson(res, 400, {
      ok: false,
      errorCode: 'empty-content',
      message: 'Indica pelo menos conteúdo em texto ou HTML.'
    });
  }

  const normalizedTo = rawTo.toLowerCase();
  const verifiedEmail = String(verifiedUser.email).trim().toLowerCase();

  if (normalizedTo !== verifiedEmail) {
    const allowedAdmin = await isAdminUser(verifiedUser, idToken, projectId);
    if (!allowedAdmin) {
      return sendJson(res, 403, {
        ok: false,
        errorCode: 'forbidden-recipient',
        message: 'Apenas administradores podem enviar emails para outros destinatários.'
      });
    }
  }

  const resendApiKey = String(process.env.RESEND_API_KEY || '').trim();
  if (!resendApiKey) {
    return sendJson(res, 503, {
      ok: false,
      errorCode: 'email-provider-not-configured',
      message: 'Configura RESEND_API_KEY nas variáveis de ambiente do alojamento.'
    });
  }

  const from = String(process.env.MAIL_FROM || DEFAULT_MAIL_FROM).trim();
  const emailPayload = {
    from,
    to: [normalizedTo],
    subject
  };
  if (html) {
    const embedded = embedSignatureImages(html);
    emailPayload.html = embedded.html;
    if (embedded.attachments.length) emailPayload.attachments = embedded.attachments;
  }
  if (text) emailPayload.text = text;

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(emailPayload)
    });

    const data = await resendRes.json().catch(() => ({}));
    if (!resendRes.ok) {
      return sendJson(res, 502, {
        ok: false,
        errorCode: 'email-provider-error',
        message: (data && data.message) || 'Falha ao enviar email através do Resend.'
      });
    }

    return sendJson(res, 200, {
      ok: true,
      provider: 'resend',
      id: data.id || null
    });
  } catch (_err) {
    return sendJson(res, 502, {
      ok: false,
      errorCode: 'email-network-error',
      message: 'Erro de rede ao contactar o serviço de email.'
    });
  }
};
