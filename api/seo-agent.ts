// Vercel Serverless Function — keeps GROQ_API_KEY private on the server (never exposed in frontend JS).
// Add GROQ_API_KEY in Vercel Project Settings -> Environment Variables.

export default async function handler(req: { method?: string; body?: { prompt?: string; taskTitle?: string } }, res: { status: (c: number) => { json: (b: unknown) => void } }) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GROQ_API_KEY in server environment variables.' });
  }

  const prompt = req.body?.prompt || 'Suggest 5 high-intent SEO actions for www.growthryx.com (custom software, AI automation, CRM, WordPress, WhatsApp AI agents).';

  try {
    const r = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
        temperature: 0.4,
        messages: [
          { role: 'system', content: 'You are a senior white-hat technical SEO strategist for Growthryx (www.growthryx.com).' },
          { role: 'user', content: prompt },
        ],
      }),
    });

    if (r.status === 429 || r.status === 402) {
      return res.status(r.status).json({
        status: 'PAUSED_CREDITS_OR_RATE_LIMIT',
        message: 'Credits or rate limit hit. Save checkpoint and resume automatically once available.',
      });
    }

    if (!r.ok) {
      return res.status(r.status).json({ error: `Groq HTTP ${r.status}` });
    }

    const data = await r.json();
    return res.status(200).json({
      status: 'OK',
      taskTitle: req.body?.taskTitle || 'SEO Strategy',
      output: data?.choices?.[0]?.message?.content?.trim() || '',
      ranAt: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(502).json({ status: 'PAUSED_NETWORK', error: String(err) });
  }
}
