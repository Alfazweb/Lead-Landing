import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  FileSpreadsheet,
  Globe,
  Mail,
  MessageSquare,
  PhoneCall,
  RefreshCw,
  ShoppingBag,
  TrendingUp,
  Users,
  Video,
  Webhook,
  Zap,
} from 'lucide-react';

type PathKey = 'all' | 'direct' | 'recovery' | 'webinar' | 'briefing';

const PATH_TABS: { key: PathKey; label: string; metric: string; color: string }[] = [
  { key: 'all', label: 'Live System', metric: '8 → 6', color: '#10b981' },
  { key: 'direct', label: 'Direct Paid', metric: '0.4s verify', color: '#10b981' },
  { key: 'recovery', label: 'AI Recovery', metric: '3 AM dialer', color: '#f59e0b' },
  { key: 'webinar', label: 'Webinar + WA', metric: '+42% show-up', color: '#38bdf8' },
  { key: 'briefing', label: 'Owner AI', metric: '9 AM report', color: '#a78bfa' },
];

const SOURCES = [
  { id: 'meta', label: 'Meta Ads API', sub: 'FB & IG', icon: Globe, paths: ['direct', 'recovery', 'webinar'] },
  { id: 'google', label: 'Google & YT', sub: 'Search & Video', icon: Activity, paths: ['direct', 'recovery'] },
  { id: 'linkedin', label: 'LinkedIn Ads', sub: 'B2B Forms', icon: Users, paths: ['direct', 'briefing'] },
  { id: 'web', label: 'Web Funnels', sub: 'Forms + UTM', icon: Zap, paths: ['direct', 'recovery', 'webinar'] },
  { id: 'shop', label: 'Shopify / Woo', sub: 'Store Orders', icon: ShoppingBag, paths: ['direct', 'recovery'] },
  { id: 'pay', label: 'Razorpay / Stripe', sub: 'UPI & Cards', icon: TrendingUp, paths: ['direct', 'recovery'] },
  { id: 'call', label: 'Inbound Calls', sub: 'IVR → CRM', icon: PhoneCall, paths: ['recovery', 'briefing'] },
  { id: 'api', label: 'Custom API', sub: 'Tally · SAP', icon: Webhook, paths: ['direct', 'briefing'] },
];

const BRANCHES = [
  {
    id: 'direct',
    title: 'Direct Paid',
    sub: 'GST & net verified',
    icon: CheckCircle2,
    tone: 'emerald',
    action: '31-Col CRM Log',
    actionSub: 'True Video ROAS',
    outcome: 'Live ROAS',
    outcomeSub: 'Instant payout match',
  },
  {
    id: 'recovery',
    title: 'AI Voice Dialer',
    sub: '3 AM recovery call',
    icon: PhoneCall,
    tone: 'amber',
    action: 'WA #1 · AI Customer',
    actionSub: '2-way chat + pay link',
    outcome: 'Recovered Paid',
    outcomeSub: 'Fallback → Human team',
  },
  {
    id: 'webinar',
    title: 'WATI + Webinar',
    sub: 'Templates & Zoom',
    icon: Video,
    tone: 'sky',
    action: 'WA #2 · Auto Re-Join',
    actionSub: 'Missed? Instant nudge',
    outcome: 'Higher Show-Up',
    outcomeSub: 'Bulk conversions',
  },
  {
    id: 'briefing',
    title: 'Daily Briefing',
    sub: '9 AM auto report',
    icon: Mail,
    tone: 'violet',
    action: 'Gmail + A4 PDF',
    actionSub: 'Multi-manager send',
    outcome: 'WA #3 · Owner AI',
    outcomeSub: 'Ask "Loss kyun hua?"',
  },
] as const;

const TRACE_BY_PATH: Record<PathKey, { step: string; detail: string; stat: string }> = {
  all: {
    step: 'REAL-TIME FEEDBACK LOOP',
    detail: 'Every payment, AI call, sheet row & attendance event syncs back to Growthryx Brain in < 1 second.',
    stat: '99.98% uptime',
  },
  direct: {
    step: 'DIRECT PAID PATH',
    detail: 'Ad click → Razorpay/Stripe verified → GST logged across 31 CRM columns → True ROAS updated.',
    stat: '0.4s sync',
  },
  recovery: {
    step: 'AI RECOVERY PATH',
    detail: 'Failed checkout → AI Voice calls prospect → Sends WhatsApp pay link → Hands off to sales if exhausted.',
    stat: '3× recovery',
  },
  webinar: {
    step: 'WEBINAR + WATI PATH',
    detail: 'Registration → WATI reminder → Missed Zoom? Auto re-join nudge → Higher live attendance.',
    stat: '+42% show-up',
  },
  briefing: {
    step: 'OWNER AI BRIEFING',
    detail: '9 AM PDF lands on Gmail → Owner asks WhatsApp AI "Loss kyun hua?" → Instant root-cause reply.',
    stat: '0 spreadsheets',
  },
};

export function GrowthryxFlowMap({ onOpenInquiry }: { onOpenInquiry: (interest?: string) => void }) {
  const [activePath, setActivePath] = useState<PathKey>('all');
  const [selectedNote, setSelectedNote] = useState<string>('Click any filter or node to inspect live execution.');
  const trace = TRACE_BY_PATH[activePath];

  const isSourceLit = (paths: string[]) => activePath === 'all' || paths.includes(activePath);
  const isBranchLit = (id: string) => activePath === 'all' || activePath === id;

  return (
    <section id="gx-architecture" className="gx2-flow-section">
      <div className="container">
        <div className="gx2-flow-head">
          <div>
            <span className="gx2-mono-tag">01 // LIVE SYSTEM ARCHITECTURE</span>
            <h2 className="gx2-section-h2">
              One brain. <em>Zero leaks.</em>
            </h2>
          </div>

          <div className="gx2-path-tabs" role="tablist" aria-label="Automation paths">
            {PATH_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={activePath === tab.key}
                className={`gx2-path-tab ${activePath === tab.key ? 'active' : ''}`}
                style={
                  activePath === tab.key
                    ? { borderColor: tab.color, color: tab.color }
                    : undefined
                }
                onClick={() => {
                  setActivePath(tab.key);
                  setSelectedNote(TRACE_BY_PATH[tab.key].detail);
                }}
              >
                <span>{tab.label}</span>
                <small>{tab.metric}</small>
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Architectural Pipeline Board */}
        <div className="gx2-board">
          <div className="gx2-board-grid">
            {/* Column 1: Sources */}
            <div className="gx2-col">
              <div className="gx2-col-label">01 · SOURCES</div>
              <div className="gx2-source-stack">
                {SOURCES.map((s) => {
                  const Icon = s.icon;
                  const lit = isSourceLit(s.paths);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      className={`gx2-node gx2-node-sm ${lit ? 'lit' : 'dim'}`}
                      onClick={() =>
                        setSelectedNote(`${s.label} (${s.sub}) streams directly into Growthryx Brain via webhook.`)
                      }
                    >
                      <span className="gx2-node-icon">
                        <Icon size={14} />
                      </span>
                      <span className="gx2-node-copy">
                        <strong>{s.label}</strong>
                        <small>{s.sub}</small>
                      </span>
                      <span className={`gx2-dot ${lit ? 'on' : ''}`} />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Column 2: Growthryx Core Brain */}
            <div className="gx2-col gx2-col-brain">
              <div className="gx2-col-label">02 · CORE BRAIN</div>
              <button
                type="button"
                className="gx2-brain-core"
                onClick={() => {
                  setActivePath('all');
                  setSelectedNote(TRACE_BY_PATH.all.detail);
                }}
              >
                <span className="gx2-brain-pulse" />
                <div className="gx2-brain-icon">
                  <Cpu size={26} />
                </div>
                <strong>Growthryx Brain</strong>
                <span>Live Routing Engine</span>
                <div className="gx2-brain-stats">
                  <div>
                    <small>LATENCY</small>
                    <b>&lt; 400ms</b>
                  </div>
                  <div>
                    <small>PATHS</small>
                    <b>4 LIVE</b>
                  </div>
                </div>
              </button>
              <div className="gx2-loop-pill">
                <RefreshCw size={12} /> Auto-syncs back
              </div>
            </div>

            {/* Columns 3-5: 4 Automated Execution Lanes */}
            <div className="gx2-col gx2-col-lanes">
              <div className="gx2-lane-headers">
                <span>03 · BRANCHES</span>
                <span>04 · SMART ACTION</span>
                <span>05 · OUTCOME</span>
              </div>

              <div className="gx2-lanes-stack">
                {BRANCHES.map((b) => {
                  const Icon = b.icon;
                  const lit = isBranchLit(b.id);
                  return (
                    <div
                      key={b.id}
                      className={`gx2-lane gx2-tone-${b.tone} ${lit ? 'lit' : 'dim'}`}
                      onClick={() => {
                        setActivePath(b.id);
                        setSelectedNote(TRACE_BY_PATH[b.id].detail);
                      }}
                    >
                      <div className="gx2-lane-cell">
                        <span className="gx2-node-icon">
                          <Icon size={15} />
                        </span>
                        <span className="gx2-node-copy">
                          <strong>{b.title}</strong>
                          <small>{b.sub}</small>
                        </span>
                      </div>

                      <ArrowRight size={14} className="gx2-lane-arrow" />

                      <div className="gx2-lane-cell">
                        <span className="gx2-node-icon">
                          {b.id === 'briefing' ? (
                            <Bot size={15} />
                          ) : b.id === 'recovery' ? (
                            <MessageSquare size={15} />
                          ) : (
                            <FileSpreadsheet size={15} />
                          )}
                        </span>
                        <span className="gx2-node-copy">
                          <strong>{b.action}</strong>
                          <small>{b.actionSub}</small>
                        </span>
                      </div>

                      <ArrowRight size={14} className="gx2-lane-arrow" />

                      <div className="gx2-lane-cell gx2-lane-outcome">
                        <span className="gx2-node-copy">
                          <strong>{b.outcome}</strong>
                          <small>{b.outcomeSub}</small>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Live Feedback Bar */}
          <div className="gx2-trace-bar">
            <div className="gx2-trace-left">
              <span className="gx2-trace-badge">
                <span className="gx2-live-dot" />
                {trace.step}
              </span>
              <span className="gx2-trace-text">{selectedNote}</span>
            </div>
            <div className="gx2-trace-right">
              <span className="gx2-trace-stat">{trace.stat}</span>
              <button
                type="button"
                className="gx2-btn-mint"
                onClick={() => onOpenInquiry('Growthryx Brain Architecture')}
              >
                Deploy This Flow <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
