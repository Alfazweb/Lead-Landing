import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface GoalOption {
  id: string;
  label: string;
  shortDesc: string;
  recommendedSlug: string;
  impactLine: string;
  autoSteps: string[];
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'ads-payments',
    label: 'Close More Meta / Ad Leads',
    shortDesc: 'Meta + WhatsApp + Razorpay + Recovery Calling',
    recommendedSlug: 'leadclose-ai',
    impactLine: 'Turns ad inquiries into tracked Razorpay payments with AI dead-lead recovery calls.',
    autoSteps: [
      'Meta Ads capture into pipeline in under 2 seconds',
      'AI Customer WhatsApp chats & sends Razorpay links',
      'AI calls dead or failed-payment leads automatically',
    ],
  },
  {
    id: 'meet-noshows',
    label: 'Automate Google Meet & No-Shows',
    shortDesc: 'Auto Meet link, live join check & AI rejoin',
    recommendedSlug: 'leadclose-ai',
    impactLine: 'Stops lost demos & webinars by tracking who joined and auto-calling missed leads.',
    autoSteps: [
      'Sends Google Meet invite on WhatsApp & email',
      'Tracks exact Joined vs. Missed attendee count live',
      'AI calls & nudges no-shows to rejoin automatically',
    ],
  },
  {
    id: 'voice-support',
    label: '24/7 AI Calls & WhatsApp Desk',
    shortDesc: '32+ global & Indian languages, <10s reply',
    recommendedSlug: 'voxdesk-ai',
    impactLine: 'Zero missed calls across inbound voice, WhatsApp, and email day or night.',
    autoSteps: [
      'Answers calls naturally in customer’s language',
      'Books meetings & shares WhatsApp confirmations',
      'Logs full summaries cleanly into CRM',
    ],
  },
  {
    id: 'team-tasks',
    label: 'Track Staff Daily Execution',
    shortDesc: 'Attendance, geo-location & AI reminder calls',
    recommendedSlug: 'opstrack-ai',
    impactLine: 'Replaces manual WhatsApp chasing with calm role-based accountability.',
    autoSteps: [
      'Daily/weekly/monthly SOP checklists & check-ins',
      'AI calls employees automatically on overdue tasks',
      'Live delay & completion pings to managers on WhatsApp',
    ],
  },
  {
    id: 'crm-sales',
    label: 'Filter High-Intent Leads for Sales',
    shortDesc: 'AI qualifies thousands; reps only close',
    recommendedSlug: 'dealflow-crm',
    impactLine: 'Saves sales team hours by routing only verified hot buyers with full notes.',
    autoSteps: [
      'First-level AI qualification & scoring across ads',
      'Automatic routing by city, language, or rep load',
      'Complete call + WhatsApp history on one card',
    ],
  },
  {
    id: 'erp-full',
    label: 'Unify All 5 Departments & ERP',
    shortDesc: 'SAP, Tally, Zoho & Salesforce sync',
    recommendedSlug: 'coresync-os',
    impactLine: 'Connects Marketing, Sales, Production, Ops & HR into one executive system.',
    autoSteps: [
      'Bi-directional ERP/accounting sync without coding',
      'Automated cross-department order milestones',
      'Exception-only executive alerts on WhatsApp',
    ],
  },
];

const TEAM_SIZES = ['1–10 team', '11–50 team', '51–200 team', '200+ enterprise'] as const;

interface SolutionFinderProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
}

export function SolutionFinder({ onNavigate, onOpenInquiry }: SolutionFinderProps) {
  const [selectedGoalId, setSelectedGoalId] = useState(GOAL_OPTIONS[0].id);
  const [teamSize, setTeamSize] = useState<string>(TEAM_SIZES[1]);

  const goal = GOAL_OPTIONS.find((g) => g.id === selectedGoalId) || GOAL_OPTIONS[0];
  const product =
    SITE_CONFIG.products.find((p) => p.slug === goal.recommendedSlug) || SITE_CONFIG.products[0];

  return (
    <section className="finder-section" id="solution-finder">
      <div className="container">
        <div className="finder-head">
          <span className="eco-trust-eyebrow">
            <Compass size={14} />
            10-SECOND SMART MATCH
          </span>
          <h2>Tell us what you want to automate — Global AI picks your exact stack</h2>
          <p>
            Built so any founder or manager worldwide can immediately see the right system for
            their company without wading through technical jargon.
          </p>
        </div>

        <div className="finder-shell">
          <div className="finder-left">
            <div className="finder-step-label">1. Select your #1 business priority</div>
            <div className="finder-goals-grid">
              {GOAL_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedGoalId(opt.id)}
                  className={`finder-goal-btn ${selectedGoalId === opt.id ? 'active' : ''}`}
                >
                  <strong>{opt.label}</strong>
                  <span>{opt.shortDesc}</span>
                </button>
              ))}
            </div>

            <div className="finder-step-label" style={{ marginTop: 20 }}>
              2. Your team size
            </div>
            <div className="finder-size-row">
              {TEAM_SIZES.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setTeamSize(sz)}
                  className={`finder-size-pill ${teamSize === sz ? 'active' : ''}`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="finder-result-card" key={`${goal.id}-${teamSize}`}>
            <span className="finder-rec-badge">
              <Sparkles size={12} /> RECOMMENDED FOR {teamSize.toUpperCase()}
            </span>
            <h3>{product.name}</h3>
            <p className="finder-rec-desc">{goal.impactLine}</p>

            <div className="finder-steps-list">
              {goal.autoSteps.map((st) => (
                <div key={st} className="finder-step-item">
                  <CheckCircle2 size={16} color="#08e3cc" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{st}</span>
                </div>
              ))}
            </div>

            <div className="finder-result-actions">
              <button
                type="button"
                className="btn btn-pill-white btn-sm"
                onClick={() => onOpenInquiry(`${product.name} (${teamSize})`)}
              >
                Get Custom Walkthrough <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="btn btn-pill-glass btn-sm"
                onClick={() => onNavigate(`/products/${product.slug}`)}
              >
                Read {product.name} Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
