// Vercel Serverless Function — keeps GROQ_API_KEY private on the server.
// Uses active Groq models (qwen/qwen3.8-27b primary, openai/gpt-oss-120b fallback).

const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

interface ReqLike {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
  body?: { prompt?: string; taskTitle?: string; action?: string };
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

async function callGroqWithFallback(apiKey: string, prompt: string) {
  const models = Array.from(
    new Set([process.env.GROQ_MODEL || 'qwen/qwen3.8-27b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-120b', 'openai/gpt-oss-20b']),
  );

  let lastStatus = 500;
  let lastError = 'Unknown Groq error';

  for (const model of models) {
    const r = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.35,
        max_tokens: 1800,
        messages: [
          {
            role: 'system',
            content:
              'You are a white-hat technical SEO and GEO strategist for Growthryx (https://www.growthryx.com/). Never invent metrics, case studies, or personal founder names; preserve MR William (Est. 2006, One World Trade Center, NY).',
          },
          { role: 'user', content: prompt },
        ],
      }),
    });

    if (r.status === 404 || r.status === 429 || r.status >= 500) {
      lastStatus = r.status;
      lastError = await r.text();
      continue;
    }

    if (!r.ok) {
      return { ok: false as const, status: r.status, error: await r.text(), model };
    }

    const data = await r.json();
    const content = data?.choices?.[0]?.message?.content?.trim() || '';
    return { ok: true as const, status: 200, output: content, model };
  }

  return { ok: false as const, status: lastStatus, error: lastError.slice(0, 300), model: models[0] };
}

export default async function handler(req: ReqLike, res: ResLike) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isAuthorized(req)) {
    return res.status(401).json({ error: 'Unauthorized: missing or invalid Bearer token.' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GROQ_API_KEY in server environment variables.' });
  }

  const prompt =
    req.body?.prompt ||
    'Audit www.growthryx.com for white-hat Google SEO and AI Search (GEO) improvements covering both small businesses and large enterprises.';

  try {
    const result = await callGroqWithFallback(apiKey, prompt);
    if (!result.ok) {
      if (result.status === 429 || result.status === 402) {
        return res.status(result.status).json({
          status: 'PAUSED_CREDITS_OR_RATE_LIMIT',
          message: 'Credits or rate limit hit. Save checkpoint and resume automatically once available.',
          modelTried: result.model,
        });
      }
      return res.status(result.status).json({ error: `Groq HTTP ${result.status}: ${result.error}` });
    }

    return res.status(200).json({
      status: 'OK',
      model: result.model,
      taskTitle: req.body?.taskTitle || 'SEO & GEO Strategy',
      output: result.output,
      ranAt: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(502).json({ status: 'PAUSED_NETWORK', error: String(err) });
  }
}
