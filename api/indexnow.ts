// Vercel Serverless Function — Submits updated URLs to IndexNow (Bing / ChatGPT Search / Yandex / Naver).

const DEFAULT_KEY = '8b4e9c2a1d7f4e6b9a0c3d5e7f1a2b4c';
const HOST = 'www.growthryx.com';

interface ReqLike {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: { urls?: string[] };
}

interface ResLike {
  status: (code: number) => { json: (body: unknown) => void };
}

function isAuthorized(req: ReqLike): boolean {
  const secret = process.env.SEO_AGENT_SECRET;
  if (!secret) return true;
  const raw = req.headers?.authorization || req.headers?.Authorization;
  const header = Array.isArray(raw) ? raw[0] : raw || '';
  return header === `Bearer ${secret}`;
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isAuthorized(req)) {
    return res.status(401).json({ error: 'Unauthorized: missing or invalid Bearer token.' });
  }

  const key = process.env.INDEXNOW_KEY || DEFAULT_KEY;
  const urlList =
    Array.isArray(req.body?.urls) && req.body.urls.length > 0
      ? req.body.urls.slice(0, 500)
      : [
          `https://${HOST}/`,
          `https://${HOST}/workshop`,
          `https://${HOST}/products`,
          `https://${HOST}/solutions`,
          `https://${HOST}/blog`,
          `https://${HOST}/blog/custom-ai-operating-system-for-business`,
        ];

  try {
    const r = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: HOST,
        key,
        keyLocation: `https://${HOST}/${key}.txt`,
        urlList,
      }),
    });

    const text = await r.text();
    return res.status(r.ok || r.status === 202 ? 200 : r.status).json({
      status: r.ok || r.status === 202 ? 'SUBMITTED' : 'INDEXNOW_ERROR',
      httpStatus: r.status,
      submittedCount: urlList.length,
      response: text.slice(0, 200),
      ranAt: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(502).json({ status: 'NETWORK_ERROR', error: String(err) });
  }
}
