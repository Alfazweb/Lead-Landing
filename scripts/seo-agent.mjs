import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const STATE_FILE = path.join(ROOT, 'data', 'seo-agent-state.json');
const OVERRIDES_FILE = path.join(ROOT, 'data', 'seo-overrides.json');
const REPORT_FILE = path.join(ROOT, 'data', 'seo-daily-report.md');
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const OLLAMA_URL = process.env.OLLAMA_URL || 'http://127.0.0.1:11434/api/chat';
const DOMAIN = 'https://www.growthryx.com';
const DEFAULT_INDEXNOW_KEY = '8b4e9c2a1d7f4e6b9a0c3d5e7f1a2b4c';

const ARGS = new Set(process.argv.slice(2));
const SHOULD_BUILD = ARGS.has('--build');
const SHOULD_INDEXNOW = ARGS.has('--indexnow');
const SHOULD_PUSH = ARGS.has('--push');

function loadEnvIfMissing() {
  const envPath = path.join(ROOT, '.env');
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvIfMissing();

const GROQ_MODELS = Array.from(
  new Set([process.env.GROQ_MODEL || 'qwen/qwen3.8-27b', 'qwen/qwen3.8-27b', 'openai/gpt-oss-120b', 'openai/gpt-oss-20b']),
);
const OLLAMA_MODELS = ['qwen2.5-coder:7b', 'llama3.2:latest'];

const TASKS = [
  {
    id: 'live-crawl-audit',
    title: 'Live Site Health & Crawler Probe',
    kind: 'probe',
  },
  {
    id: 'geo-faq-refresh',
    title: 'White-Hat Home FAQPage Expansion (SMB + Enterprise)',
    kind: 'faq',
    prompt:
      'Generate 1 unique, high-intent B2B FAQ item (JSON only: {"q":"...","a":"..."}) for https://www.growthryx.com/ helping small businesses or large enterprises understand 24/7 AI operating systems, 1-Day Business Kundli diagnostics, or WhatsApp/voice payment recovery. Rules: 100% factual, no invented metrics, preserve MR William / Est. 2006 / One World Trade Center NY, never mention personal names outside MR William.',
  },
  {
    id: 'bluf-geo-article',
    title: 'White-Hat BLUF GEO Journal Post Synthesis',
    kind: 'post',
    prompt:
      'Generate 1 unique white-hat B2B SEO/GEO journal article in strict JSON matching {"slug":"kebab-case-slug","title":"...","description":"...","category":"AI Operations","readTime":"5 min read","targetKeywords":["...","...","..."],"blufAnswer":"45-60 word direct answer","sections":[{"heading":"...","body":"...","bullets":["...","..."]},{"heading":"...","body":"..."}],"faqs":[{"q":"...","a":"..."}],"ctaLabel":"Book Business Kundli Workshop","ctaHref":"/workshop"}. Focus on regional enterprise/MSME AI workflows (e.g. India GST/Tally/Razorpay or US/UAE multilingual voice ops) without spammy city-swapping or fabricated case stats. Never mention personal names outside MR William.',
  },
  {
    id: 'citation-geo-brief',
    title: 'AI Search & Entity Authority Recommendations',
    kind: 'report',
    prompt:
      'List 5 concrete, white-hat GEO (ChatGPT Search, Perplexity, Google AI Overviews) improvements for www.growthryx.com targeting both small businesses and large enterprises. Keep concise markdown bullets, zero invented metrics.',
  },
];

function loadJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function saveJson(filePath, obj) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(obj, null, 2) + '\n', 'utf8');
}

function appendReport(title, body) {
  fs.mkdirSync(path.dirname(REPORT_FILE), { recursive: true });
  const header = fs.existsSync(REPORT_FILE) ? '' : '# Growthryx Autonomous SEO & GEO Report\n\n';
  fs.appendFileSync(REPORT_FILE, `${header}## ${title} (${new Date().toISOString()})\n\n${body}\n\n---\n\n`, 'utf8');
}

async function runLiveProbe() {
  const endpoints = ['/', '/workshop', '/products', '/solutions', '/blog', '/sitemap.xml', '/robots.txt', '/llms.txt'];
  const summary = [];
  for (const p of endpoints) {
    try {
      const r = await fetch(`${DOMAIN}${p}`);
      const text = await r.text();
      const hasAyur = text.toLowerCase().includes('ayurrishi');
      const hasCanonical = p.endsWith('.xml') || p.endsWith('.txt') ? true : text.includes(`https://www.growthryx.com${p}`);
      const hasSchema = p.endsWith('.xml') || p.endsWith('.txt') ? true : text.includes('application/ld+json');
      summary.push(`- \`${p}\`: HTTP ${r.status} | len=${text.length} | canonical=${hasCanonical} | schema=${hasSchema} | cleanBrand=${!hasAyur}`);
    } catch (err) {
      summary.push(`- \`${p}\`: ERROR ${String(err)}`);
    }
  }
  return summary.join('\n');
}

async function askAiWithWaterfall(prompt, jsonMode = false) {
  const apiKey = process.env.GROQ_API_KEY;
  if (apiKey) {
    for (const model of GROQ_MODELS) {
      try {
        const res = await fetch(GROQ_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            model,
            temperature: 0.35,
            max_tokens: 1800,
            ...(jsonMode && model === 'qwen/qwen3.8-27b' ? { response_format: { type: 'json_object' } } : {}),
            messages: [
              {
                role: 'system',
                content:
                  'You are Growthryx autonomous white-hat SEO & GEO engineer. Preserve MR William (Est. 2006, One World Trade Center, NY). Never invent metrics or leak private names.',
              },
              { role: 'user', content: prompt },
            ],
          }),
        });

        if (res.status === 404 || res.status === 429 || res.status >= 500) {
          continue;
        }
        if (res.ok) {
          const data = await res.json();
          const content = data?.choices?.[0]?.message?.content?.trim();
          if (content) return { provider: 'groq', model, content };
        }
      } catch {
        // fall through to next Groq model or Ollama
      }
    }
  }

  // Zero-cloud-token local Ollama fallback
  for (const model of OLLAMA_MODELS) {
    try {
      const res = await fetch(OLLAMA_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model,
          stream: false,
          messages: [
            {
              role: 'system',
              content: 'You are Growthryx white-hat SEO & GEO strategist. Output strictly what is asked.',
            },
            { role: 'user', content: prompt },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const content = data?.message?.content?.trim();
        if (content) return { provider: 'ollama', model, content };
      }
    } catch {
      // Ollama offline or model missing
    }
  }

  throw new Error('All Groq and local Ollama models failed or rate-limited.');
}

function extractJsonObject(text) {
  const cleaned = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const start = cleaned.indexOf('{');
  const end = cleaned.lastIndexOf('}');
  if (start === -1 || end === -1 || end <= start) return null;
  return JSON.parse(cleaned.slice(start, end + 1));
}

function truncateAtWord(text, maxLen = 158) {
  const s = String(text || '').trim();
  if (s.length <= maxLen) return s;
  const cut = s.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\-\s]+$/, '') + '.';
}

function isWhiteHatSafe(text) {
  const low = text.toLowerCase();
  if (low.includes('alfaz') || low.includes('ayurrishi')) return false;
  return true;
}

async function pingIndexNow(urls) {
  const key = process.env.INDEXNOW_KEY || DEFAULT_INDEXNOW_KEY;
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({
      host: 'www.growthryx.com',
      key,
      keyLocation: `${DOMAIN}/${key}.txt`,
      urlList: urls,
    }),
  });
  return res.status;
}

async function main() {
  const state = loadJson(STATE_FILE, {
    status: 'READY',
    currentIndex: 0,
    completed: [],
    lastRunAt: null,
    lastError: null,
  });

  const overrides = loadJson(OVERRIDES_FILE, {
    updatedAt: new Date().toISOString(),
    gscVerification: '',
    bingVerification: '',
    extraHomeFaqs: [],
    routeMetaOverrides: {},
    dynamicPosts: [],
    lastCycle: { status: 'READY', modelUsed: '', notes: [] },
  });

  if (state.currentIndex >= TASKS.length) {
    state.currentIndex = 0;
  }

  let overridesChanged = false;
  const changedUrls = [`${DOMAIN}/`, `${DOMAIN}/blog`];

  while (state.currentIndex < TASKS.length) {
    const task = TASKS[state.currentIndex];
    console.log(`[${state.currentIndex + 1}/${TASKS.length}] ${task.title}`);

    if (task.kind === 'probe') {
      const probeReport = await runLiveProbe();
      appendReport(task.title, probeReport);
      state.completed.push({ id: task.id, completedAt: new Date().toISOString(), model: 'http-probe' });
      state.currentIndex += 1;
      saveJson(STATE_FILE, state);
      continue;
    }

    let aiRes;
    try {
      aiRes = await askAiWithWaterfall(task.prompt, task.kind === 'faq' || task.kind === 'post');
    } catch (err) {
      state.status = 'PAUSED_RETRY';
      state.lastError = String(err);
      state.lastRunAt = new Date().toISOString();
      saveJson(STATE_FILE, state);
      console.error('Saved checkpoint cleanly:', state.lastError);
      return;
    }

    if (!isWhiteHatSafe(aiRes.content)) {
      console.warn(`Skipped task ${task.id} output due to white-hat privacy filter.`);
      state.currentIndex += 1;
      saveJson(STATE_FILE, state);
      continue;
    }

    if (task.kind === 'faq') {
      try {
        const parsed = extractJsonObject(aiRes.content);
        if (parsed?.q && parsed?.a && overrides.extraHomeFaqs.length < 12) {
          const dup = overrides.extraHomeFaqs.some((f) => f.q.toLowerCase() === parsed.q.toLowerCase());
          if (!dup) {
            overrides.extraHomeFaqs.push({ q: String(parsed.q).trim(), a: String(parsed.a).trim() });
            overridesChanged = true;
          }
        }
        appendReport(task.title, `Model: \`${aiRes.provider}:${aiRes.model}\`\n\n\`\`\`json\n${JSON.stringify(parsed, null, 2)}\n\`\`\``);
      } catch {
        appendReport(task.title, `Model: \`${aiRes.provider}:${aiRes.model}\` (raw)\n\n${aiRes.content}`);
      }
    } else if (task.kind === 'post') {
      try {
        const parsed = extractJsonObject(aiRes.content);
        const today = new Date().toISOString().slice(0, 10);
        const addedToday = overrides.dynamicPosts.filter((p) => p.publishedAt === today).length;
        if (
          parsed?.slug &&
          parsed?.title &&
          parsed?.blufAnswer &&
          Array.isArray(parsed?.sections) &&
          parsed.sections.length >= 2 &&
          overrides.dynamicPosts.length < 24 &&
          addedToday < 2
        ) {
          const cleanSlug = String(parsed.slug)
            .toLowerCase()
            .replace(/[^a-z0-9-]+/g, '-')
            .replace(/(^-|-$)/g, '');
          const exists = overrides.dynamicPosts.some((p) => p.slug === cleanSlug);
          if (cleanSlug && !exists) {
            overrides.dynamicPosts.push({
              slug: cleanSlug,
              title: String(parsed.title).trim(),
              description: truncateAtWord(parsed.description || parsed.blufAnswer, 158),
              category: String(parsed.category || 'AI Operations').trim(),
              readTime: String(parsed.readTime || '5 min read').trim(),
              publishedAt: today,
              updatedAt: today,
              targetKeywords: Array.isArray(parsed.targetKeywords) ? parsed.targetKeywords.slice(0, 5) : ['custom AI OS'],
              blufAnswer: String(parsed.blufAnswer).trim(),
              sections: parsed.sections,
              faqs: Array.isArray(parsed.faqs) ? parsed.faqs : [],
              ctaLabel: String(parsed.ctaLabel || 'Book Business Kundli Workshop'),
              ctaHref: String(parsed.ctaHref || '/workshop'),
            });
            changedUrls.push(`${DOMAIN}/blog/${cleanSlug}`);
            overridesChanged = true;
          }
        }
        appendReport(task.title, `Model: \`${aiRes.provider}:${aiRes.model}\`\n\nSlug added/checked cleanly.`);
      } catch {
        appendReport(task.title, `Model: \`${aiRes.provider}:${aiRes.model}\` (unparsed)\n\n${aiRes.content}`);
      }
    } else {
      appendReport(task.title, `Model: \`${aiRes.provider}:${aiRes.model}\`\n\n${aiRes.content}`);
    }

    overrides.lastCycle = {
      status: 'OK',
      modelUsed: `${aiRes.provider}:${aiRes.model}`,
      notes: [`Last task: ${task.title}`],
    };

    state.completed.push({ id: task.id, completedAt: new Date().toISOString(), model: `${aiRes.provider}:${aiRes.model}` });
    state.currentIndex += 1;
    state.status = state.currentIndex >= TASKS.length ? 'COMPLETED_CYCLE' : 'RUNNING';
    state.lastError = null;
    state.lastRunAt = new Date().toISOString();
    saveJson(STATE_FILE, state);
  }

  if (overridesChanged) {
    overrides.updatedAt = new Date().toISOString();
    saveJson(OVERRIDES_FILE, overrides);
    console.log('Updated data/seo-overrides.json cleanly.');
  }

  if (SHOULD_BUILD) {
    console.log('Running build validation gate (`npm run build`)...');
    execSync('npm run build', { cwd: ROOT, stdio: 'inherit' });
  }

  if (SHOULD_INDEXNOW) {
    const status = await pingIndexNow(changedUrls);
    console.log(`IndexNow submission HTTP ${status} for ${changedUrls.length} URL(s).`);
  }

  if (SHOULD_PUSH && overridesChanged) {
    console.log('Push flag requested — remember to ensure gh auth user is Alfazweb before pushing.');
  }

  console.log('Autonomous SEO/GEO cycle complete.');
}

main();
