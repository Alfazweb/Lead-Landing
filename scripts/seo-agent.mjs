import fs from 'node:fs';
import path from 'node:path';

const STATE_FILE = path.resolve('data/seo-agent-state.json');
const REPORT_FILE = path.resolve('data/seo-daily-report.md');
const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';
const MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
const API_KEY = process.env.GROQ_API_KEY;

const DEFAULT_TASKS = [
  {
    id: 'keywords-core',
    title: 'High-Intent Keyword Map',
    prompt: 'Create 10 high-intent commercial SEO keywords for Growthryx (custom software, AI automation, CRM, WordPress, website design, WhatsApp AI agents, One World Trade Center New York HQ). Output concise markdown bullets.',
  },
  {
    id: 'meta-refresh',
    title: 'Meta Title & Description Optimization',
    prompt: 'Write 3 high-CTR meta title (<=60 chars) and meta description (<=155 chars) options for www.growthryx.com targeting US & global B2B founders.',
  },
  {
    id: 'faq-schema',
    title: 'FAQ Schema Content Ideas',
    prompt: 'Generate 6 crisp FAQ Q&As tailored for Google FAQPage rich results covering custom CRM development, AI voice recovery, WhatsApp Business API agents, and WordPress websites.',
  },
  {
    id: 'blueprint-topics',
    title: 'New Business Plan SEO Pages',
    prompt: 'Suggest 5 new industry-specific AI automation blueprint pages to add to Growthryx Business Plans for long-tail organic traffic.',
  },
  {
    id: 'local-nyc-seo',
    title: 'One World Trade Center Local Authority Checklist',
    prompt: 'List 6 concrete white-hat local SEO & E-E-A-T trust actions for a software company headquartered at One World Trade Center, New York founded in 2006 by MR William.',
  },
  {
    id: 'internal-links',
    title: 'Internal Linking & Conversion Audit',
    prompt: 'Outline a simple internal linking plan connecting Home, 10 Business Plans, 5 Products, Services, Results, and Contact pages for maximum Google crawlability.',
  },
];

function loadState() {
  if (fs.existsSync(STATE_FILE)) {
    return JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
  }
  return {
    status: 'READY',
    currentIndex: 0,
    completed: [],
    lastRunAt: null,
    lastError: null,
    queue: DEFAULT_TASKS,
  };
}

function saveState(state) {
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true });
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

function appendReport(taskTitle, content) {
  fs.mkdirSync(path.dirname(REPORT_FILE), { recursive: true });
  const header = fs.existsSync(REPORT_FILE) ? '' : '# Growthryx Daily SEO Agent Report\n\n';
  const entry = `${header}## ${taskTitle} (${new Date().toISOString()})\n\n${content}\n\n---\n\n`;
  fs.appendFileSync(REPORT_FILE, entry);
}

async function run() {
  if (!API_KEY) {
    console.error('Missing GROQ_API_KEY in environment (.env). Aborting safely.');
    process.exit(1);
  }

  const state = loadState();
  if (state.currentIndex >= state.queue.length) {
    console.log('All tasks in current cycle complete. Resetting queue for next daily cycle.');
    state.currentIndex = 0;
    state.status = 'CYCLE_RESET';
    saveState(state);
  }

  while (state.currentIndex < state.queue.length) {
    const task = state.queue[state.currentIndex];
    console.log(`[${state.currentIndex + 1}/${state.queue.length}] Running: ${task.title}`);

    let res;
    try {
      res = await fetch(GROQ_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: MODEL,
          temperature: 0.4,
          messages: [
            { role: 'system', content: 'You are a senior white-hat technical SEO strategist for Growthryx (www.growthryx.com).' },
            { role: 'user', content: task.prompt },
          ],
        }),
      });
    } catch (err) {
      state.status = 'PAUSED_NETWORK';
      state.lastError = String(err);
      state.lastRunAt = new Date().toISOString();
      saveState(state);
      console.log('Network error — checkpoint saved. Will resume automatically on next run.');
      return;
    }

    if (res.status === 429 || res.status === 402) {
      state.status = 'PAUSED_CREDITS_OR_RATE_LIMIT';
      state.lastError = `HTTP ${res.status} — paused cleanly at task "${task.title}"`;
      state.lastRunAt = new Date().toISOString();
      saveState(state);
      console.log(`Credits/rate limit reached (HTTP ${res.status}). Progress saved at task ${state.currentIndex + 1}. Will resume here when credits return.`);
      return;
    }

    if (!res.ok) {
      const body = await res.text();
      state.status = 'PAUSED_ERROR';
      state.lastError = `HTTP ${res.status}: ${body.slice(0, 240)}`;
      state.lastRunAt = new Date().toISOString();
      saveState(state);
      console.error(`Groq API error HTTP ${res.status}. Checkpoint saved.`);
      return;
    }

    const data = await res.json();
    const output = data?.choices?.[0]?.message?.content?.trim() || '';
    if (output) {
      appendReport(task.title, output);
    }

    state.completed.push({ id: task.id, title: task.title, completedAt: new Date().toISOString() });
    state.currentIndex += 1;
    state.status = state.currentIndex >= state.queue.length ? 'COMPLETED_CYCLE' : 'RUNNING';
    state.lastError = null;
    state.lastRunAt = new Date().toISOString();
    saveState(state);
  }

  console.log('Daily SEO cycle finished. Report saved to data/seo-daily-report.md');
}

run();
