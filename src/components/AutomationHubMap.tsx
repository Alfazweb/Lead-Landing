import { useState } from 'react';
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  CreditCard,
  Megaphone,
  MessageSquare,
  PhoneCall,
  Radio,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface HubNode {
  id: string;
  label: string;
  shortDesc: string;
  category: 'inbound' | 'execution' | 'output';
  metric: string;
  status: string;
  detail: string;
  pathD: string;
  x: number;
  y: number;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number }>;
  accent: string;
}

const HUB_NODES: HubNode[] = [
  {
    id: 'meta',
    label: 'Meta & Google Ads',
    shortDesc: 'Instant lead capture',
    category: 'inbound',
    metric: '< 2 sec sync',
    status: 'Streaming',
    detail:
      'Every Facebook, Instagram, Google Ads, and website form inquiry flows straight into LeadClose AI automatically — zero CSV downloads, zero missed leads.',
    pathD: 'M 175 110 C 285 110, 315 245, 420 245',
    x: 110,
    y: 110,
    icon: Megaphone,
    accent: '#38bdf8',
  },
  {
    id: 'whatsapp',
    label: 'Customer WhatsApp AI',
    shortDesc: 'Chats & sends payment links',
    category: 'inbound',
    metric: '98% open rate',
    status: 'Active 24/7',
    detail:
      'Engages every lead within seconds on WhatsApp in 32+ global & Indian languages, answers objections naturally, books calls, and shares Razorpay links.',
    pathD: 'M 175 245 C 275 245, 325 245, 420 245',
    x: 110,
    y: 245,
    icon: MessageSquare,
    accent: '#34d399',
  },
  {
    id: 'gmeet',
    label: 'Google Meet Tracker',
    shortDesc: 'Auto link + no-show rejoin',
    category: 'inbound',
    metric: 'Auto Join-Check',
    status: 'Tracking Live',
    detail:
      'Automatically generates and sends Google Meet links on WhatsApp & email, tracks exact count of joined vs. missed attendees, and triggers AI follow-up calls & messages to bring no-shows right back into the meeting.',
    pathD: 'M 175 380 C 285 380, 315 245, 420 245',
    x: 110,
    y: 380,
    icon: Video,
    accent: '#60a5fa',
  },
  {
    id: 'razorpay',
    label: 'Razorpay Sync',
    shortDesc: 'Paid, pending & failed',
    category: 'execution',
    metric: 'Real-time hook',
    status: 'Synced',
    detail:
      'Monitors every checkout live. Paid orders trigger instant receipts & onboarding messages; failed or pending payments immediately activate AI recovery calling.',
    pathD: 'M 580 245 C 685 245, 715 110, 825 110',
    x: 890,
    y: 110,
    icon: CreditCard,
    accent: '#2dd4bf',
  },
  {
    id: 'recovery',
    label: 'AI Recovery Calling',
    shortDesc: 'Revives dead & failed leads',
    category: 'execution',
    metric: 'Auto Dial-Back',
    status: 'Calling Now',
    detail:
      'When a lead turns cold, misses a Google Meet, or fails payment, our AI Voice Agent calls politely, answers final doubts, and re-sends the active link on WhatsApp.',
    pathD: 'M 580 245 C 685 245, 725 245, 825 245',
    x: 890,
    y: 245,
    icon: PhoneCall,
    accent: '#fbbf24',
  },
  {
    id: 'owner',
    label: 'Owner & Team Alerts',
    shortDesc: 'Live WhatsApp briefings',
    category: 'output',
    metric: 'Instant Ping',
    status: 'Delivered',
    detail:
      'Founders receive live sales, recovered revenue, and Google Meet attendance updates straight on WhatsApp — while assigned team reps get real-time CRM pipeline updates.',
    pathD: 'M 580 245 C 685 245, 715 380, 825 380',
    x: 890,
    y: 380,
    icon: BellRing,
    accent: '#a78bfa',
  },
];

const LIVE_FEED_EVENTS = [
  {
    step: '01',
    title: 'Lead Captured from Meta Ad',
    meta: 'Auto-synced to LeadClose AI • 1.8s',
    tag: 'INBOUND',
  },
  {
    step: '02',
    title: 'Google Meet Link Sent Automatically',
    meta: 'Delivered on WhatsApp + Email Reminder',
    tag: 'AUTO MEET',
  },
  {
    step: '03',
    title: 'Attendance Tracked: 24 Joined • 6 Missed',
    meta: 'AI detects no-shows inside live room',
    tag: 'TRACKING',
  },
  {
    step: '04',
    title: 'AI Calls Missed Leads to Rejoin',
    meta: '4 of 6 prospects rejoined within 5 min',
    tag: 'AI RECOVERY',
  },
  {
    step: '05',
    title: 'Razorpay Payment Link & Recovery Call',
    meta: 'Failed checkout auto-dialed & recovered',
    tag: 'PAYMENT',
  },
  {
    step: '06',
    title: 'Owner & Team Updated Instantly',
    meta: 'Founder WhatsApp summary + CRM synced',
    tag: 'LIVE REPORT',
  },
];

interface AutomationHubMapProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
}

export function AutomationHubMap({ onNavigate, onOpenInquiry }: AutomationHubMapProps) {
  const [selectedId, setSelectedId] = useState<string>('gmeet');
  const activeNode = HUB_NODES.find((n) => n.id === selectedId) || HUB_NODES[2];
  const ActiveIcon = activeNode.icon;

  return (
    <section className="hub-map-section">
      <div className="container">
        <div className="hub-map-header">
          <span className="hero-eyebrow-pill" style={{ marginBottom: 14 }}>
            <Radio size={13} />
            <span>LIVE AUTONOMOUS AI NERVE CENTER</span>
          </span>
          <h2>
            Watch <span className="royal-hero-cyan">LeadClose AI</span> Run Every Step Automatically
          </h2>
          <p>
            From Meta Ad click to Google Meet link tracking, no-show AI calling recovery, Razorpay
            payment closing, and live Owner &amp; Team WhatsApp updates — light-speed automation
            connected around one central brain.
          </p>
        </div>

        {/* Interactive Animated Circuit Map */}
        <div className="hub-canvas-shell">
          <svg
            className="hub-circuit-svg"
            viewBox="0 0 1000 490"
            preserveAspectRatio="xMidYMid meet"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(8, 227, 204, 0.34)" />
                <stop offset="55%" stopColor="rgba(2, 42, 192, 0.22)" />
                <stop offset="100%" stopColor="rgba(2, 42, 192, 0)" />
              </radialGradient>
              <filter id="beamGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Subtle grid rings */}
            <circle cx="500" cy="245" r="195" fill="none" stroke="rgba(127,209,255,0.08)" strokeDasharray="4 8" />
            <circle cx="500" cy="245" r="140" fill="none" stroke="rgba(8,227,204,0.12)" strokeDasharray="3 6" />
            <circle cx="500" cy="245" r="165" fill="url(#hubGlow)" />

            {/* Energy Lines & Moving Light Pulses */}
            {HUB_NODES.map((node, idx) => {
              const isActive = node.id === selectedId;
              return (
                <g key={node.id}>
                  <path
                    d={node.pathD}
                    fill="none"
                    stroke={isActive ? node.accent : 'rgba(127, 209, 255, 0.26)'}
                    strokeWidth={isActive ? 2.6 : 1.7}
                  />
                  <path
                    d={node.pathD}
                    fill="none"
                    stroke={isActive ? '#ffffff' : node.accent}
                    strokeWidth={isActive ? 3.2 : 2.2}
                    strokeLinecap="round"
                    strokeDasharray="24 220"
                    filter="url(#beamGlow)"
                    className={`hub-beam ${node.category === 'inbound' ? 'flow-forward' : 'flow-out'}`}
                    style={{ animationDelay: `${idx * 0.45}s` }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Left Column Nodes */}
          <div className="hub-col hub-col-left">
            {HUB_NODES.slice(0, 3).map((node) => {
              const Icon = node.icon;
              const active = node.id === selectedId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`hub-node-card ${active ? 'active' : ''}`}
                  style={{ '--node-accent': node.accent } as React.CSSProperties}
                >
                  <span className="hub-node-icon" style={{ color: node.accent }}>
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <div className="hub-node-text">
                    <strong>{node.label}</strong>
                    <span>{node.shortDesc}</span>
                  </div>
                  <span className="hub-live-dot" style={{ background: node.accent }} />
                </button>
              );
            })}
          </div>

          {/* Center Core: LeadClose AI */}
          <div className="hub-core-wrap">
            <div className="hub-core-ring ring-outer" />
            <div className="hub-core-ring ring-inner" />
            <div className="hub-core-card">
              <div className="hub-core-badge">
                <Sparkles size={12} /> GLOBAL AI CORE
              </div>
              <div className="hub-core-title">LeadClose AI</div>
              <div className="hub-core-sub">
                Live Brain • Syncing Ads, Meet, WhatsApp, Voice &amp; Payments
              </div>
              <div className="hub-core-status">
                <span className="hub-pulse-green" /> All 6 Automations Running
              </div>
            </div>
          </div>

          {/* Right Column Nodes */}
          <div className="hub-col hub-col-right">
            {HUB_NODES.slice(3, 6).map((node) => {
              const Icon = node.icon;
              const active = node.id === selectedId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedId(node.id)}
                  className={`hub-node-card ${active ? 'active' : ''}`}
                  style={{ '--node-accent': node.accent } as React.CSSProperties}
                >
                  <span className="hub-node-icon" style={{ color: node.accent }}>
                    <Icon size={18} strokeWidth={2} />
                  </span>
                  <div className="hub-node-text">
                    <strong>{node.label}</strong>
                    <span>{node.shortDesc}</span>
                  </div>
                  <span className="hub-live-dot" style={{ background: node.accent }} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Node Live Inspector Bar */}
        <div className="hub-inspector-bar" key={activeNode.id}>
          <div className="hub-inspector-left">
            <span className="hub-inspector-icon" style={{ color: activeNode.accent }}>
              <ActiveIcon size={22} />
            </span>
            <div>
              <div className="hub-inspector-meta">
                <span>{activeNode.status}</span>
                <span>•</span>
                <span style={{ color: activeNode.accent }}>{activeNode.metric}</span>
              </div>
              <h3>{activeNode.label}</h3>
              <p>{activeNode.detail}</p>
            </div>
          </div>
          <div className="hub-inspector-actions">
            <button
              type="button"
              className="btn btn-pill-white btn-sm"
              onClick={() => onNavigate('/products/leadclose-ai')}
            >
              Open LeadClose AI <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="btn btn-pill-glass btn-sm"
              onClick={() => onOpenInquiry('LeadClose AI')}
            >
              See Live Demo
            </button>
          </div>
        </div>

        {/* Hands-Free Automatic Journey Timeline (Including Google Meet Tracking) */}
        <div className="hub-timeline-wrap">
          <div className="hub-timeline-head">
            <div>
              <span className="section-eyebrow-cyan">ZERO MANUAL CHASING • HANDS-FREE FLOW</span>
              <h3>Google Meet Tracking, AI Calling &amp; Owner Updates — All Running Without You</h3>
            </div>
            <div className="hub-meet-stat">
              <Users size={16} color="#08e3cc" />
              <span>Tracks Joined vs. Missed • Auto Re-Calls No-Shows</span>
            </div>
          </div>

          <div className="hub-timeline-grid">
            {LIVE_FEED_EVENTS.map((ev) => (
              <div key={ev.step} className="hub-timeline-card">
                <div className="hub-timeline-card-top">
                  <span className="hub-step-num">{ev.step}</span>
                  <span className="hub-step-tag">{ev.tag}</span>
                </div>
                <div className="hub-step-title">
                  <CheckCircle2 size={15} color="#08e3cc" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{ev.title}</span>
                </div>
                <div className="hub-step-meta">{ev.meta}</div>
              </div>
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 26, fontSize: 13.5, color: 'rgba(255,255,255,0.75)' }}>
            Connected seamlessly across {SITE_CONFIG.brand.name}’s 5-product suite — zero coding required.
          </div>
        </div>
      </div>
    </section>
  );
}
