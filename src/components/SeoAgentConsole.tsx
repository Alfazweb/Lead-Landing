import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  CheckCircle2,
  Copy,
  Globe,
  KeyRound,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface SeoConfig {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  gscVerification: string;
  ga4Id: string;
  apiEndpoint: string;
  lastRun: string;
}

const STORAGE_KEY = 'growthryx_seo_agent_config_v1';
const AUTH_KEY = 'growthryx_seo_agent_session';

export function useNoIndexWhenSeoAdmin() {
  useEffect(() => {
    const meta = document.querySelector('meta[name="robots"]');
    if (meta) meta.setAttribute('content', 'noindex, nofollow');
  }, []);
}
// Client-side gate — replace with server-side auth before connecting live GSC OAuth credentials.
const ADMIN_PASSCODE = 'growthryx-admin';

const DEFAULT_CFG: SeoConfig = {
  metaTitle: 'Growthryx — Custom Software, AI Automation, CRM & Web Design (Est. 2006)',
  metaDescription:
    'Founded by MR William in 2006 with nearly 21 years of experience, Growthryx is a legally registered global software and AI automation company headquartered at One World Trade Center, New York.',
  keywords:
    'Growthryx, MR William, custom software company, website designing, WordPress development, AI automation, WhatsApp AI agent, CRM software, brand planning, One World Trade Center New York',
  gscVerification: '',
  ga4Id: '',
  apiEndpoint: '',
  lastRun: new Date().toISOString(),
};

const DAILY_PLAYBOOK = [
  'Publish 1 industry-specific case blueprint under /business-plan targeting high-intent B2B queries.',
  'Verify robots.txt, sitemap.xml, and llms.txt return HTTP 200 in Google Search Console URL Inspection.',
  'Refresh FAQPage JSON-LD schema with top long-tail questions about WhatsApp AI agents & custom CRMs.',
  'Confirm every hero and service image has descriptive alt text and zero duplicate image URLs.',
  'Build 2–3 high-authority citations matching NAP: Growthryx · One World Trade Center, New York, NY 10007.',
  'Monitor Core Web Vitals (LCP < 2.5s, CLS < 0.1) on both desktop and mobile 360px viewports.',
];

export function SeoAgentConsole({ onExit }: { onExit: () => void }) {
  useNoIndexWhenSeoAdmin();
  const [authed, setAuthed] = useState<boolean>(() => sessionStorage.getItem(AUTH_KEY) === '1');
  const [user, setUser] = useState('william');
  const [pass, setPass] = useState('');
  const [err, setErr] = useState('');
  const [savedMsg, setSavedMsg] = useState('');
  const [copied, setCopied] = useState('');
  const [checkedTasks, setCheckedTasks] = useState<Record<number, boolean>>({ 0: true, 1: true });
  const [agentIdx, setAgentIdx] = useState<number>(() => Number(localStorage.getItem('gx_agent_idx') || 0));
  const [agentStatus, setAgentStatus] = useState<string>('READY');
  const [agentOutput, setAgentOutput] = useState<string>(() => localStorage.getItem('gx_agent_out') || '');
  const [agentBusy, setAgentBusy] = useState(false);
  const [cfg, setCfg] = useState<SeoConfig>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...DEFAULT_CFG, ...JSON.parse(raw) } : DEFAULT_CFG;
    } catch {
      return DEFAULT_CFG;
    }
  });

  useEffect(() => {
    document.title = cfg.metaTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', cfg.metaDescription);
    const kw = document.querySelector('meta[name="keywords"]');
    if (kw) kw.setAttribute('content', cfg.keywords);
    if (cfg.gscVerification.trim()) {
      let gv = document.querySelector('meta[name="google-site-verification"]');
      if (!gv) {
        gv = document.createElement('meta');
        gv.setAttribute('name', 'google-site-verification');
        document.head.appendChild(gv);
      }
      gv.setAttribute('content', cfg.gscVerification.trim());
    }
  }, [cfg]);

  const auditScore = useMemo(() => {
    let score = 60;
    if (cfg.metaTitle.length >= 35 && cfg.metaTitle.length <= 75) score += 10;
    if (cfg.metaDescription.length >= 110 && cfg.metaDescription.length <= 185) score += 10;
    if (cfg.keywords.split(',').length >= 5) score += 8;
    if (cfg.gscVerification.trim()) score += 6;
    if (cfg.ga4Id.trim()) score += 6;
    return Math.min(100, score);
  }, [cfg]);

  const login = (e: React.FormEvent) => {
    e.preventDefault();
    if (user.trim().toLowerCase() === 'william' && pass === ADMIN_PASSCODE) {
      sessionStorage.setItem(AUTH_KEY, '1');
      setAuthed(true);
      setErr('');
    } else {
      setErr('Invalid credentials. Use username "william" and your assigned passcode.');
    }
  };

  const logout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
    setPass('');
  };

  const saveConfig = () => {
    const next = { ...cfg, lastRun: new Date().toISOString() };
    setCfg(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSavedMsg('Saved locally & applied to active page meta tags.');
    setTimeout(() => setSavedMsg(''), 3200);
  };

  const runAgentStep = async () => {
    const idx = agentIdx >= DAILY_PLAYBOOK.length ? 0 : agentIdx;
    const task = DAILY_PLAYBOOK[idx];
    setAgentBusy(true);
    setAgentStatus('RUNNING...');
    try {
      const r = await fetch('/api/seo-agent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskTitle: task, prompt: `Give concise actionable SEO execution steps for Growthryx (www.growthryx.com): ${task}` }),
      });
      const data = await r.json();
      if (r.status === 429 || r.status === 402 || data?.status === 'PAUSED_CREDITS_OR_RATE_LIMIT') {
        setAgentStatus(`PAUSED AT TASK ${idx + 1} (credits/rate limit — will resume here)`);
        localStorage.setItem('gx_agent_idx', String(idx));
        return;
      }
      if (!r.ok) {
        setAgentStatus(`PAUSED: ${data?.error || `HTTP ${r.status}`}`);
        return;
      }
      const nextIdx = (idx + 1) % DAILY_PLAYBOOK.length;
      setAgentIdx(nextIdx);
      setAgentOutput(data.output || '');
      setCheckedTasks((p) => ({ ...p, [idx]: true }));
      setAgentStatus(`DONE TASK ${idx + 1} · NEXT: TASK ${nextIdx + 1}`);
      localStorage.setItem('gx_agent_idx', String(nextIdx));
      localStorage.setItem('gx_agent_out', data.output || '');
    } catch {
      setAgentStatus(`PAUSED AT TASK ${idx + 1} (deploy /api/seo-agent + GROQ_API_KEY env var)`);
    } finally {
      setAgentBusy(false);
    }
  };

  const copySnippet = (label: string, text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const sitemapText = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://www.growthryx.com/</loc><priority>1.0</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://www.growthryx.com/#plans</loc><priority>0.9</priority><changefreq>weekly</changefreq></url>
  <url><loc>https://www.growthryx.com/#services</loc><priority>0.9</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.growthryx.com/#software</loc><priority>0.9</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.growthryx.com/#company</loc><priority>0.8</priority><changefreq>monthly</changefreq></url>
  <url><loc>https://www.growthryx.com/#contact</loc><priority>0.8</priority><changefreq>monthly</changefreq></url>
</urlset>`;

  if (!authed) {
    return (
      <div className="seo-login-bg">
        <form className="seo-login-card" onSubmit={login}>
          <div className="seo-lock-ic"><Lock size={22} color="#fff" /></div>
          <h1>Growthryx SEO Agent Console</h1>
          <p>Private internal ranking &amp; Google Search Console hub. Hidden from public visitors.</p>
          <label>Username</label>
          <input value={user} onChange={(e) => setUser(e.target.value)} autoComplete="username" />
          <label>Passcode</label>
          <input type="password" value={pass} onChange={(e) => setPass(e.target.value)} placeholder="Enter admin passcode" autoComplete="current-password" />
          {err && <div className="seo-err">{err}</div>}
          <button type="submit" className="btn-cobalt" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
            <KeyRound size={15} /> Unlock Console
          </button>
          <button type="button" className="seo-back-link" onClick={onExit}>← Back to Public Site</button>
          <div className="seo-note">
            Demo passcode: <code>growthryx-admin</code>. For live unattended daily GSC automation, connect a backend service account &amp; server-side auth.
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="seo-dash">
      <div className="seo-dash-top">
        <div className="wrap seo-top-row">
          <div>
            <span className="sec-tag" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.28)' }}>
              ▲ Private Internal Route · #seo-admin
            </span>
            <h1 style={{ margin: '8px 0 0', fontSize: 26 }}>Growthryx SEO Agent Hub</h1>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button type="button" className="pd-btn-white" onClick={onExit}>View Site</button>
            <button type="button" className="seo-logout" onClick={logout}><LogOut size={15} /> Sign Out</button>
          </div>
        </div>
      </div>

      <div className="wrap" style={{ padding: '32px 20px 64px' }}>
        {/* Live KPI Strip */}
        <div className="seo-kpi-grid">
          <div className="seo-kpi"><Activity size={18} color="#0052ff" /><span>On-Page Audit Score</span><strong>{auditScore}/100</strong></div>
          <div className="seo-kpi"><Globe size={18} color="#059669" /><span>Canonical Domain</span><strong>growthryx.com</strong></div>
          <div className="seo-kpi"><ShieldCheck size={18} color="#4f46e5" /><span>Founder Entity</span><strong>MR William (Est. 2006)</strong></div>
          <div className="seo-kpi"><TrendingUp size={18} color="#d97706" /><span>GSC Connection</span><strong>{cfg.gscVerification ? 'Tag Ready' : 'Pending Key'}</strong></div>
        </div>

        <div className="seo-main-grid">
          {/* Meta & GSC Editor */}
          <div className="seo-panel">
            <h2><Search size={18} color="#0052ff" /> Live Meta &amp; Google Search Console Config</h2>
            <p className="seo-panel-sub">Edits apply immediately in browser preview and persist locally. Paste your GSC verification token below.</p>
            <label>Meta Title ({cfg.metaTitle.length} chars)</label>
            <input value={cfg.metaTitle} onChange={(e) => setCfg({ ...cfg, metaTitle: e.target.value })} />
            <label>Meta Description ({cfg.metaDescription.length} chars)</label>
            <textarea rows={3} value={cfg.metaDescription} onChange={(e) => setCfg({ ...cfg, metaDescription: e.target.value })} />
            <label>Target Keywords (comma-separated)</label>
            <textarea rows={2} value={cfg.keywords} onChange={(e) => setCfg({ ...cfg, keywords: e.target.value })} />
            <label>Google Search Console Verification Code</label>
            <input value={cfg.gscVerification} onChange={(e) => setCfg({ ...cfg, gscVerification: e.target.value })} placeholder="e.g. abc123XYZ_google_site_verification" />
            <label>GA4 Measurement ID (optional)</label>
            <input value={cfg.ga4Id} onChange={(e) => setCfg({ ...cfg, ga4Id: e.target.value })} placeholder="e.g. G-XXXXXXXXXX" />
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14, flexWrap: 'wrap' }}>
              <button type="button" className="btn-cobalt" onClick={saveConfig}><RefreshCw size={14} /> Apply &amp; Save Config</button>
              <button type="button" className="btn-outline" onClick={() => copySnippet('sitemap', sitemapText)}><Copy size={14} /> {copied === 'sitemap' ? 'Copied sitemap.xml!' : 'Copy sitemap.xml'}</button>
              {savedMsg && <span style={{ color: '#059669', fontSize: 13, fontWeight: 700 }}>{savedMsg}</span>}
            </div>
          </div>

          {/* Daily Ranking Playbook */}
          <div className="seo-panel">
            <h2><Sparkles size={18} color="#0052ff" /> Daily SEO Research &amp; Action Plan</h2>
            <p className="seo-panel-sub">Last checked: {new Date(cfg.lastRun).toLocaleString()}</p>
            <div className="seo-tasks">
              {DAILY_PLAYBOOK.map((task, idx) => (
                <button
                  key={task}
                  type="button"
                  className={`seo-task ${checkedTasks[idx] ? 'done' : ''}`}
                  onClick={() => setCheckedTasks((p) => ({ ...p, [idx]: !p[idx] }))}
                >
                  <CheckCircle2 size={17} color={checkedTasks[idx] ? '#059669' : '#94a3b8'} />
                  <span>{task}</span>
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 10, flexWrap: 'wrap' }}>
              <button type="button" className="btn-cobalt" onClick={runAgentStep} disabled={agentBusy}>
                <RefreshCw size={14} /> {agentBusy ? 'Running...' : `Run Resumable Task ${agentIdx + 1}`}
              </button>
              <span style={{ fontSize: 12, fontWeight: 700, color: '#334155' }}>{agentStatus}</span>
            </div>
            {agentOutput && (
              <pre style={{ marginTop: 8, background: '#0b1120', color: '#e2e8f0', padding: 12, borderRadius: 10, fontSize: 11.8, whiteSpace: 'pre-wrap', maxHeight: 200, overflow: 'auto' }}>
                {agentOutput}
              </pre>
            )}
            <div className="seo-warn">
              <strong>Deployed Security:</strong> The Groq key stays private on the server via <code>/api/seo-agent</code> (Vercel env var <code>GROQ_API_KEY</code>) + daily GitHub Actions cron (<code>.github/workflows/seo-agent.yml</code>), never exposed in frontend JS.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
