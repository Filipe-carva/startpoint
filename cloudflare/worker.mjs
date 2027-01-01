// Entrada do site no Cloudflare Workers.
// Os ficheiros do site sao servidos diretamente; aqui so chegam /api/* e enderecos que nao existem.
// As variaveis (RESEND_API_KEY, MAIL_FROM, ...) ficam em process.env atraves de nodejs_compat.
import sendEmail from '../api/send-email.js';

// Adapta o pedido do Cloudflare ao formato (req, res) usado por api/send-email.js.
async function runHandler(handler, request) {
  const headers = new Headers();
  let status = 200;
  let payload = '';
  const req = {
    method: request.method,
    headers: Object.fromEntries(request.headers),
    body: request.method === 'POST' ? await request.text() : ''
  };
  const res = {
    setHeader(name, value) { headers.set(name, value); },
    status(code) { status = code; return res; },
    json(data) {
      headers.set('Content-Type', 'application/json; charset=utf-8');
      payload = JSON.stringify(data);
      return res;
    }
  };
  await handler(req, res);
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(payload, { status, headers });
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/send-email') return runHandler(sendEmail, request);
    return env.ASSETS.fetch(request);
  }
};
