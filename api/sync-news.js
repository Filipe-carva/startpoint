// Vercel Serverless Function: /api/sync-news
// Sincroniza notícias (Google News RSS + Bing News RSS + fontes curadas)
// e posts de Instagram (via feed JSON Behold.so / Curator.io em INSTAGRAM_FEED_URL).

const GOOGLE_NEWS_QUERIES = [
  '"START POINT" "UMinho"',
  '"START POINT" "AAUMinho"',
  '"GIP" "AAUMinho"',
  '"Liftoff" "AAUMinho"',
  '"feira de emprego" "Universidade do Minho"'
];

const CURATED_NEWS = [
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
];

function stripTags(html) {
  return String(html || '')
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeUrl(raw) {
  try {
    const u = new URL(String(raw || '').trim());
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'].forEach((k) => u.searchParams.delete(k));
    return u.toString();
  } catch {
    return String(raw || '').trim();
  }
}

function parseRssItems(xml, fallbackSource) {
  const items = [];
  const blocks = String(xml || '').match(/<item[\s\S]*?<\/item>/gi) || [];
  for (const block of blocks) {
    const get = (tag) => {
      const m = block.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i'));
      return m ? stripTags(m[1]) : '';
    };
    const title = get('title');
    const url = normalizeUrl(get('link'));
    if (!title || !url) continue;
    const desc = get('description').slice(0, 200);
    const pubDate = get('pubDate');
    const source = get('source') || fallbackSource;
    const imgMatch = block.match(/url="([^"]+\.(?:jpg|jpeg|png|webp)[^"]*)"/i);
    items.push({
      id: 'rss-' + Buffer.from(url).toString('base64url').slice(0, 20),
      type: 'press',
      title,
      url,
      image: imgMatch ? imgMatch[1] : '',
      excerpt: desc,
      source,
      publishedAt: pubDate ? new Date(pubDate).toISOString().slice(0, 10) : '',
      approved: true
    });
  }
  return items;
}

async function fetchWithTimeout(url, ms = 4500) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: { 'User-Agent': 'STARTPOINT-AAUMinho-NewsSync/1.0' }
    });
    if (!res.ok) return null;
    return res;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function fetchInstagramFeed(feedUrl) {
  if (!feedUrl) return [];
  const res = await fetchWithTimeout(feedUrl, 5000);
  if (!res) return [];
  try {
    const data = await res.json();
    const list = Array.isArray(data) ? data : (data.posts || data.data || []);
    return list.slice(0, 12).map((p, idx) => ({
      id: 'ig-' + (p.id || idx),
      type: 'instagram',
      title: stripTags(p.prunedCaption || p.caption || p.title || 'Publicação Instagram').slice(0, 100),
      url: normalizeUrl(p.permalink || p.url || 'https://www.instagram.com/startpoint.pt/'),
      image: p.mediaUrl || p.thumbnailUrl || p.image || '',
      excerpt: stripTags(p.prunedCaption || p.caption || p.description || '').slice(0, 180),
      source: p.username ? '@' + p.username.replace(/^@/, '') : '@startpoint.pt',
      publishedAt: p.timestamp ? String(p.timestamp).slice(0, 10) : '',
      approved: true
    })).filter((item) => item.url);
  } catch {
    return [];
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const secret = process.env.CRON_SECRET;
  if (secret && req.headers.authorization !== `Bearer ${secret}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const results = [...CURATED_NEWS];

  const rssTasks = [
    ...GOOGLE_NEWS_QUERIES.map(async (q) => {
      const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=pt-PT&gl=PT&ceid=PT:pt`;
      const r = await fetchWithTimeout(url);
      return r ? parseRssItems(await r.text(), 'Google News') : [];
    }),
    (async () => {
      const url = `https://www.bing.com/news/search?q=${encodeURIComponent('"START POINT" "Universidade do Minho"')}&format=rss&mkt=pt-PT`;
      const r = await fetchWithTimeout(url);
      return r ? parseRssItems(await r.text(), 'Bing News') : [];
    })()
  ];

  const [rssBatches, igItems] = await Promise.all([
    Promise.allSettled(rssTasks),
    fetchInstagramFeed(process.env.INSTAGRAM_FEED_URL || '')
  ]);

  for (const batch of rssBatches) {
    if (batch.status === 'fulfilled' && Array.isArray(batch.value)) {
      results.push(...batch.value);
    }
  }
  results.push(...igItems);

  const seen = new Set();
  const deduped = [];
  for (const item of results) {
    const key = normalizeUrl(item.url);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    deduped.push({ ...item, url: key, approved: true });
  }

  deduped.sort((a, b) => String(b.publishedAt || '').localeCompare(String(a.publishedAt || '')));

  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
  return res.status(200).json({
    ok: true,
    updatedAt: new Date().toISOString(),
    count: deduped.length,
    items: deduped
  });
};
