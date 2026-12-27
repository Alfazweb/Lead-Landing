import { useEffect, useState } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  CreditCard,
  Globe,
  Mail,
  MessageSquare,
  PhoneCall,
  QrCode,
  RefreshCw,
  ShoppingBag,
  Users,
  Video,
  Webhook,
  Zap,
} from 'lucide-react';

type IndustryKey =
  | 'all'
  | 'ecom'
  | 'b2b'
  | 'clinics'
  | 'realestate'
  | 'edtech'
  | 'manufacturing'
  | 'local';

interface IndustryProfile {
  label: string;
  headlineNote: string;
  metric: string;
  midLabels: [string, string, string, string];
  midSubs: [string, string, string, string];
  outLabels: [string, string, string, string];
  outSubs: [string, string, string, string];
}

const INDUSTRY_PROFILES: Record<IndustryKey, IndustryProfile> = {
  all: {
    label: 'All Businesses',
    headlineNote: 'Every lead, call, payment & team update connected automatically.',
    metric: '3.1× avg. ROI',
    midLabels: ['Verified Sale', 'AI Voice Recovery', 'Event Reminders', 'Daily Brief · 9 AM'],
    midSubs: ['Invoice & net check', '24/7 smart callback', 'Auto re-join nudge', 'PDF + manager email'],
    outLabels: ['Live CRM Log', '2-Way Chat & Pay', 'Higher Show-Up', 'Owner AI Assistant'],
    outSubs: ['True ROI dashboard', 'Recovered cash flow', 'Automated follow-up', 'Instant live answers'],
  },
  ecom: {
    label: 'E-Commerce',
    headlineNote: 'Recover abandoned carts, COD failures & repeat orders on autopilot.',
    metric: '+38% checkout recovery',
    midLabels: ['Order Verified', 'Cart Recovery Call', 'COD Confirmation', 'Daily Sales Brief'],
    midSubs: ['Paid & GST synced', 'Calls dropped carts', 'Auto confirm & NDR', 'ROAS & margin PDF'],
    outLabels: ['Live Order Log', 'Pay-Link Follow-Up', 'Lower RTO Rate', 'Owner AI Assistant'],
    outSubs: ['SKU profit dashboard', '2-way chat nudges', 'Repeat buy flows', 'Ask profit by SKU'],
  },
  b2b: {
    label: 'B2B & Agencies',
    headlineNote: 'Qualify enterprise inquiries, shorten sales cycles & automate reporting.',
    metric: '2.6× faster close',
    midLabels: ['Proposal Approved', 'AI Qualifier Call', 'Demo Reminders', 'Pipeline Briefing'],
    midSubs: ['Contract & billing', 'Scores lead budget', 'No-show re-booking', '9 AM deal digest'],
    outLabels: ['Deal CRM Sync', 'Smart Follow-Up', 'Higher Show-Up', 'Owner AI Assistant'],
    outSubs: ['Rep KPI dashboard', 'Escalate hot deals', 'Auto prep notes', 'Forecast live ARR'],
  },
  clinics: {
    label: 'Clinics & Hospitals',
    headlineNote: 'Stop losing patients to missed calls, forgotten slots & slow follow-ups.',
    metric: '+44% show-up rate',
    midLabels: ['Booking Confirmed', 'Missed-Call AI', 'Slot Reminders', 'OPD Daily Report'],
    midSubs: ['Deposit verified', 'Calls back in 30s', '2-way reschedule', 'Doctor utilization'],
    outLabels: ['Patient CRM Log', 'Care Follow-Up', 'Fewer No-Shows', 'Owner AI Assistant'],
    outSubs: ['Branch comparison', 'Review requests', 'Recall campaigns', 'Live revenue view'],
  },
  realestate: {
    label: 'Real Estate',
    headlineNote: 'Turn portal & ad inquiries into verified site visits with zero lead leakage.',
    metric: '3.4× site visits',
    midLabels: ['Booking Token', 'AI Buyer Callback', 'Site Visit Push', 'Broker Briefing'],
    midSubs: ['Unit & KYC check', 'Budget & location', 'Map + reminder', 'Daily inventory'],
    outLabels: ['Property CRM', 'Broker Hand-Off', 'Higher Visit Rate', 'Owner AI Assistant'],
    outSubs: ['Project ROI view', 'Auto brochure send', 'Warm re-engage', 'Track dead stock'],
  },
  edtech: {
    label: 'Coaching & EdTech',
    headlineNote: 'Maximize webinar attendance, counselor conversion & fee collection.',
    metric: '+52% attendance',
    midLabels: ['Fee Verified', 'AI Recovery Dialer', 'Live Class Push', 'Batch Digest'],
    midSubs: ['EMI / payment sync', 'Re-engages dropouts', 'Auto re-join link', 'Enrollment report'],
    outLabels: ['Student CRM', 'Counselor Handoff', 'Higher Attendance', 'Owner AI Assistant'],
    outSubs: ['True ROAS tracking', 'Course pay links', 'Renewal alerts', 'Live cohort KPIs'],
  },
  manufacturing: {
    label: 'Manufacturing',
    headlineNote: 'Automate RFQ quotes, dealer follow-ups & daily dispatch accountability.',
    metric: '4× faster quotes',
    midLabels: ['PO Verified', 'Dealer Follow-Up', 'Dispatch Alerts', 'Plant Briefing'],
    midSubs: ['Tally / ERP sync', 'AI status callbacks', 'Invoice + tracking', '9 AM production'],
    outLabels: ['Dealer CRM Log', 'Payment Reminder', 'Zero Missed POs', 'Owner AI Assistant'],
    outSubs: ['Region sales view', 'Overdue recovery', 'SLA monitoring', 'Instant stock Q&A'],
  },
  local: {
    label: 'Local Services',
    headlineNote: 'Answer every call, book every job & collect reviews automatically.',
    metric: '96% answered calls',
    midLabels: ['Job Confirmed', 'Missed-Call Text', 'Visit Reminders', 'Daily Cash Brief'],
    midSubs: ['Advance payment', 'Instant AI callback', 'ETA + confirmation', 'Jobs & margin PDF'],
    outLabels: ['Job CRM Board', 'Estimate Follow-Up', '5-Star Reviews', 'Owner AI Assistant'],
    outSubs: ['Crew tracking', 'Auto invoice link', 'Repeat bookings', 'Daily profit view'],
  },
};

const INDUSTRY_KEYS = Object.keys(INDUSTRY_PROFILES) as IndustryKey[];

const INPUT_NODES = [
  { id: 'ads', label: 'Paid Ad Campaigns', sub: 'Social & Display', color: '#0052ff', icon: Globe, y: 42, tip: 'Captures every ad lead in <0.4s with full UTM attribution.' },
  { id: 'search', label: 'Search & Video', sub: 'High-Intent Leads', color: '#d97706', icon: Activity, y: 102, tip: 'Routes high-intent search & video inquiries immediately.' },
  { id: 'b2b', label: 'Forms & Funnels', sub: 'Direct Inquiries', color: '#7c3aed', icon: Users, y: 162, tip: 'Scores lead fit & triggers instant personalized outreach.' },
  { id: 'shop', label: 'Store & Checkout', sub: 'Carts & Orders', color: '#059669', icon: ShoppingBag, y: 222, tip: 'Detects abandoned carts & COD orders in real time.' },
  { id: 'pay', label: 'Payment Gateway', sub: 'Failed & Paid Sync', color: '#0284c7', icon: CreditCard, y: 282, tip: 'Verifies paid invoices & recovers failed transactions.' },
  { id: 'call', label: 'Inbound Calls', sub: 'IVR → Live CRM', color: '#e11d48', icon: PhoneCall, y: 342, tip: 'Logs every call & triggers AI callback for missed rings.' },
  { id: 'qr', label: 'Walk-In / QR', sub: 'Offline Leads', color: '#0f766e', icon: QrCode, y: 402, tip: 'Turns showroom & event scans into live CRM contacts.' },
  { id: 'erp', label: 'ERP / Custom API', sub: 'Webhooks & Sheets', color: '#4338ca', icon: Webhook, y: 462, tip: 'Syncs cleanly with existing software, sheets & ERPs.' },
];

const LANE_META = [
  { id: 'direct', color: '#0052ff', y: 92, midIcon: CheckCircle2, outIcon: BarChart3 },
  { id: 'recovery', color: '#d97706', y: 202, midIcon: PhoneCall, outIcon: MessageSquare },
  { id: 'events', color: '#059669', y: 312, midIcon: Video, outIcon: Zap },
  { id: 'brief', color: '#7c3aed', y: 422, midIcon: Mail, outIcon: Bot },
];

const BLUEPRINT_STORIES = [
  {
    img: '/images/growthryx-blueprint-1.jpg',
    fallback: '/images/growthryx-hq-founder.jpg',
    quote: 'Growthryx mapped our entire sales-to-payout blueprint on day one. Every lead now moves automatically.',
    name: 'Arjun Malhotra',
    role: 'Founder · Logistics',
  },
  {
    img: '/images/growthryx-blueprint-2.jpg',
    fallback: '/images/growthryx-leadership-duo.jpg',
    quote: 'Every inquiry, booking, and recovered payment across all clinics now lives on one clean dashboard.',
    name: 'Dr. Kavita Sharma',
    role: 'Director · Healthcare',
  },
  {
    img: '/images/growthryx-blueprint-3.jpg',
    fallback: '/images/growthryx-ai-warroom.jpg',
    quote: 'Having a visual roadmap made it effortless for our sales and ops teams to trust the AI rollout.',
    name: 'Rohan & Neha Kapoor',
    role: 'Co-Founders · B2B Services',
  },
  {
    img: '/images/growthryx-blueprint-4.jpg',
    fallback: '/images/growthryx-ai-warroom.jpg',
    quote: 'We literally circle dips right on the live dashboard during stand-ups and fix leaks the same hour.',
    name: 'Vikram Deshmukh',
    role: 'Operations Head · Mumbai',
  },
  {
    img: '/images/growthryx-blueprint-5.jpg',
    fallback: '/images/growthryx-leadership-duo.jpg',
    quote: 'Our leadership finally trusts every number on screen — zero late spreadsheets on Monday morning.',
    name: 'Hannah Brooks',
    role: 'Founder · London Advisory',
  },
  {
    img: '/images/growthryx-blueprint-6.jpg',
    fallback: '/images/growthryx-data-wall.jpg',
    quote: 'Seeing the funnel drop-offs live with our team cut our response times from hours to seconds.',
    name: 'Kenji Sato',
    role: 'VP Operations · Singapore',
  },
  {
    img: '/images/growthryx-blueprint-7.jpg',
    fallback: '/images/growthryx-hq-founder.jpg',
    quote: 'Best blueprint investment we made this year. Our Dubai desk scaled inquiries without adding staff.',
    name: 'Tariq Al-Mansoor',
    role: 'Managing Director · Dubai',
  },
  {
    img: '/images/growthryx-blueprint-8.jpg',
    fallback: '/images/growthryx-data-wall.jpg',
    quote: 'Our ad spend and true ROAS stay synced live so we scale winning campaigns with confidence.',
    name: 'Meera Nair',
    role: 'Head of Growth · D2C',
  },
  {
    img: '/images/growthryx-blueprint-9.jpg',
    fallback: '/images/growthryx-meeting-hall.jpg',
    quote: 'The whole team celebrates hitting targets live now instead of waiting until month-end.',
    name: 'Amara & Carlos',
    role: 'Sales Leads · Enterprise',
  },
];

export function GrowthryxRoadmapSection({
  onBookRoadmap,
}: {
  onBookRoadmap: (interest?: string) => void;
}) {
  const [industry, setIndustry] = useState<IndustryKey>('all');
  const [inspector, setInspector] = useState<string>(
    'Click any business type above or any node in the map to inspect how Growthryx automates it.'
  );
  const [routedCount, setRoutedCount] = useState(1428);
  const [bpIdx, setBpIdx] = useState(3); // Start on annotated portal photo!
  const [bpPausedUntil, setBpPausedUntil] = useState(0);
  const [mobZoom, setMobZoom] = useState(false);

  const profile = INDUSTRY_PROFILES[industry];

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoutedCount((c) => c + Math.floor(Math.random() * 3) + 1);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < bpPausedUntil) return;
      setBpIdx((prev) => (prev + 1) % BLUEPRINT_STORIES.length);
    }, 3400);
    return () => window.clearInterval(id);
  }, [bpPausedUntil]);

  const jumpBp = (i: number) => {
    setBpPausedUntil(Date.now() + 7000);
    setBpIdx((i + BLUEPRINT_STORIES.length) % BLUEPRINT_STORIES.length);
  };

  return (
    <section id="roadmap" className="rm2-section">
      <div className="wrap">
        <div className="rm2-head">
          <div>
            <span className="sec-tag">▲ Universal AI Business Map</span>
            <h2 className="sec-h2">Your complete growth blueprint.</h2>
            <p className="rm2-sub">{profile.headlineNote}</p>
          </div>

          <div className="rm2-roi-badge">
            <span className="rm2-roi-ico">
              <Zap size={18} strokeWidth={2.4} />
            </span>
            <div>
              <small>{profile.label}</small>
              <strong>{profile.metric}</strong>
            </div>
          </div>
        </div>

        {/* 8-Industry Dynamic Switcher */}
        <div className="rm2-tabs" role="tablist" aria-label="Choose your business category">
          {INDUSTRY_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={industry === key}
              className={`rm2-tab ${industry === key ? 'active' : ''}`}
              onClick={() => {
                setIndustry(key);
                setInspector(
                  `${INDUSTRY_PROFILES[key].label}: ${INDUSTRY_PROFILES[key].headlineNote} (${INDUSTRY_PROFILES[key].metric})`
                );
              }}
            >
              {INDUSTRY_PROFILES[key].label}
            </button>
          ))}
        </div>

        {/* LIGHT DOT-GRID CANVAS WITH LIVE FLOWING CURRENT + TRAVELLING ORBS */}
        <div className="rm2-canvas">
          <div className="rm2-mob-toolbar">
            <span className="rm2-mob-live-txt">● Live Animated Map</span>
            <button
              type="button"
              className="rm2-mob-zoom-btn"
              onClick={() => setMobZoom((z) => !z)}
            >
              {mobZoom ? 'Fit Full Map' : 'Zoom & Pan'}
            </button>
          </div>
          <div className={`rm2-scroll-shell ${mobZoom ? 'zoomed' : 'fit'}`}>
            <div className="rm2-stage-desktop rm2-stage-tall">
            <svg
              className="rm2-wires"
              viewBox="0 0 1180 510"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* Input wires + glowing travelling pulse orbs */}
              {INPUT_NODES.map((n, idx) => {
                const pathId = `in-wire-${n.id}`;
                const d = `M 232 ${n.y} C 330 ${n.y}, 345 255, 424 255`;
                return (
                  <g key={n.id}>
                    <path id={pathId} d={d} fill="none" stroke="#dbe3ef" strokeWidth="2.2" />
                    <path
                      d={d}
                      fill="none"
                      stroke={n.color}
                      strokeWidth="2.4"
                      strokeDasharray="6 9"
                      className="rm2-flow-line"
                      style={{ animationDelay: `${idx * 0.14}s` }}
                    />
                    <circle r="4.2" fill={n.color}>
                      <animateMotion dur={`${2.4 + (idx % 3) * 0.45}s`} repeatCount="indefinite" begin={`${idx * 0.25}s`}>
                        <mpath href={`#${pathId}`} />
                      </animateMotion>
                    </circle>
                  </g>
                );
              })}

              {/* Output wires + glowing travelling pulse orbs */}
              {LANE_META.map((l, idx) => {
                const d1 = `M 616 255 C 685 255, 695 ${l.y}, 742 ${l.y}`;
                const d2 = `M 944 ${l.y} L 992 ${l.y}`;
                const p1 = `out-wire-a-${l.id}`;
                const p2 = `out-wire-b-${l.id}`;
                return (
                  <g key={l.id}>
                    <path id={p1} d={d1} fill="none" stroke="#dbe3ef" strokeWidth="2.4" />
                    <path
                      d={d1}
                      fill="none"
                      stroke={l.color}
                      strokeWidth="2.8"
                      strokeDasharray="8 9"
                      className="rm2-flow-line"
                      style={{ animationDelay: `${idx * 0.2}s` }}
                    />
                    <circle r="4.6" fill={l.color}>
                      <animateMotion dur="2.1s" repeatCount="indefinite" begin={`${idx * 0.35}s`}>
                        <mpath href={`#${p1}`} />
                      </animateMotion>
                    </circle>

                    <path id={p2} d={d2} fill="none" stroke="#dbe3ef" strokeWidth="2.4" />
                    <path
                      d={d2}
                      fill="none"
                      stroke={l.color}
                      strokeWidth="2.8"
                      strokeDasharray="6 8"
                      className="rm2-flow-line"
                    />
                    <circle r="4" fill={l.color}>
                      <animateMotion dur="1.3s" repeatCount="indefinite" begin={`${idx * 0.25}s`}>
                        <mpath href={`#${p2}`} />
                      </animateMotion>
                    </circle>
                  </g>
                );
              })}

              {/* Animated Return Feedback Loop */}
              <path
                id="rm2-loop-wire"
                d="M 1086 458 L 1086 488 Q 1086 496 1076 496 L 528 496 Q 520 496 520 486 L 520 342"
                fill="none"
                stroke="#10b981"
                strokeWidth="2.4"
                strokeDasharray="8 8"
                className="rm2-flow-line-rev"
              />
              <circle r="4.5" fill="#10b981">
                <animateMotion dur="4.2s" repeatCount="indefinite">
                  <mpath href="#rm2-loop-wire" />
                </animateMotion>
              </circle>
            </svg>

            {/* Left Column: 8 Universal Inputs */}
            <div className="rm2-inputs-col">
              {INPUT_NODES.map((n) => {
                const Icon = n.icon;
                return (
                  <button
                    key={n.id}
                    type="button"
                    className="rm2-node rm2-node-compact"
                    style={{ top: `${(n.y / 510) * 100}%` }}
                    onClick={() => setInspector(`${n.label}: ${n.tip}`)}
                  >
                    <span className="rm2-ico rm2-ico-sm" style={{ background: n.color }}>
                      <Icon size={14} color="#fff" strokeWidth={2.2} />
                    </span>
                    <div>
                      <strong>{n.label}</strong>
                      <small>{n.sub}</small>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Center: Pulsing Growthryx AI Brain + Live Counter */}
            <div className="rm2-brain-core">
              <div className="rm2-ring r1" />
              <div className="rm2-ring r2" />
              <div className="rm2-brain-card">
                <div className="rm2-brain-logo">
                  <img src="/global-ai-ayurrishi-logo.jpg" alt="Growthryx Brain" />
                </div>
                <strong>GROWTHRYX</strong>
                <span>AI Routing Brain</span>
                <div className="rm2-live-chip">
                  <span className="rm2-pulse-dot" /> 0.4s LIVE
                </div>
                <div className="rm2-brain-counter">
                  <b>{routedCount.toLocaleString('en-IN')}</b> routed today
                </div>
              </div>
            </div>

            {/* Right Columns: Dynamic Industry-Adapted Lanes */}
            <div className="rm2-outputs-col">
              {LANE_META.map((l, i) => {
                const MidIcon = l.midIcon;
                const OutIcon = l.outIcon;
                return (
                  <div
                    key={l.id}
                    className="rm2-lane-pair lit"
                    style={{ top: `${(l.y / 510) * 100}%` }}
                  >
                    <button
                      type="button"
                      className="rm2-node rm2-node-mid"
                      style={{ borderColor: `${l.color}55` }}
                      onClick={() =>
                        setInspector(
                          `${profile.midLabels[i]} (${profile.label}): ${profile.midSubs[i]} — fully automated inside Growthryx.`
                        )
                      }
                    >
                      <span className="rm2-ico" style={{ background: l.color }}>
                        <MidIcon size={15} color="#fff" strokeWidth={2.2} />
                      </span>
                      <div>
                        <strong>{profile.midLabels[i]}</strong>
                        <small>{profile.midSubs[i]}</small>
                      </div>
                    </button>

                    <button
                      type="button"
                      className="rm2-node rm2-node-out"
                      style={{ borderColor: `${l.color}66` }}
                      onClick={() =>
                        setInspector(
                          `${profile.outLabels[i]} (${profile.label}): ${profile.outSubs[i]} — live synced to founder view.`
                        )
                      }
                    >
                      <span className="rm2-ico" style={{ background: l.color }}>
                        <OutIcon size={15} color="#fff" strokeWidth={2.2} />
                      </span>
                      <div>
                        <strong>{profile.outLabels[i]}</strong>
                        <small>{profile.outSubs[i]}</small>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
          </div>

          {/* Live Inspector + CTA Footer */}
          <div className="rm2-footer-bar">
            <span className="rm2-loop-note">
              <RefreshCw size={14} className="rm2-spin" /> {inspector}
            </span>
            <button
              type="button"
              className="btn-cobalt"
              style={{ padding: '11px 22px', fontSize: 14, whiteSpace: 'nowrap' }}
              onClick={() => onBookRoadmap(`Custom ${profile.label} Blueprint`)}
            >
              Build My {profile.label === 'All Businesses' ? 'Custom' : profile.label} Map{' '}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* 9-Image Auto-Moving Center-Zoom Blueprint Carousel */}
        <div className="bp-trust-head">
          <span className="sec-tag">▲ Delivered Client Blueprints</span>
          <h3>Founders running on Growthryx architecture</h3>
        </div>

        <div className="bp-carousel-shell">
          <div className="bp-carousel-viewport">
            {BLUEPRINT_STORIES.map((story, idx) => {
              const total = BLUEPRINT_STORIES.length;
              let rel = idx - bpIdx;
              if (rel > total / 2) rel -= total;
              if (rel < -total / 2) rel += total;
              const slotClass =
                rel === 0
                  ? 'bp-center'
                  : rel === -1
                  ? 'bp-left-1'
                  : rel === 1
                  ? 'bp-right-1'
                  : rel === -2
                  ? 'bp-left-2'
                  : rel === 2
                  ? 'bp-right-2'
                  : 'bp-hidden';
              return (
                <article
                  key={story.name}
                  className={`bp-slide ${slotClass}`}
                  onClick={() => jumpBp(idx)}
                >
                  <div className="bp-img-wrap">
                    <img
                      src={story.img}
                      alt={`${story.name} — Growthryx`}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = story.fallback;
                      }}
                    />
                    <span className="bp-badge">★ Verified Client</span>
                  </div>
                  <div className="bp-body">
                    <p>“{story.quote}”</p>
                    <footer>
                      <strong>{story.name}</strong>
                      <span>{story.role}</span>
                    </footer>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="bp-dots" role="tablist" aria-label="Blueprint slides">
            {BLUEPRINT_STORIES.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={bpIdx === idx}
                aria-label={`View ${s.name}`}
                className={`bp-dot ${bpIdx === idx ? 'active' : ''}`}
                onClick={() => jumpBp(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
