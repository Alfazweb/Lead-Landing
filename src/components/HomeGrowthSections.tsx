import { useState } from 'react';
import { ArrowRight, CheckCircle2, Globe2, Lock, ShieldCheck, Sparkles } from 'lucide-react';
import { GrowthChartSection } from './GrowthChartSection';
import { BookingWidget } from './BookingWidget';

interface HomeGrowthSectionsProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
}

const PARTNERS = [
  'STRIPE',
  'GOOGLE CLOUD',
  'SALESFORCE',
  'RAZORPAY',
  'HUBSPOT',
  'AWS',
  'META',
  'SAP',
];

const AI_PILLARS = [
  {
    key: 'revenue',
    label: 'Autonomous Revenue',
    title: 'Capture, qualify, and recover revenue around the clock.',
    desc: 'Every inbound signal — ad click, call, form, or checkout drop-off — is routed by Growthryx AI to the exact next action that closes cash.',
    points: [
      'Sub-second multi-channel lead capture & scoring',
      'AI voice & messaging recovery for stalled opportunities',
      'Verified payment reconciliation & executive attribution',
    ],
    metricLabel: 'RECOVERY EFFICIENCY',
    metricVal: '94.2%',
  },
  {
    key: 'ops',
    label: 'Predictive Operations',
    title: 'Spot execution bottlenecks before they hit margin.',
    desc: 'Live SLAs, cross-team handoffs, and automated anomaly alerts keep every department aligned without endless status meetings.',
    points: [
      'Automated daily briefs for founders & VP leads',
      'Real-time SLA monitoring across fulfillment & sales',
      'Zero-friction sync with CRM, ERP, and BI tools',
    ],
    metricLabel: 'HOURS SAVED / WEEK',
    metricVal: '18.5 hrs',
  },
  {
    key: 'copilot',
    label: 'Executive Co-Pilot',
    title: 'Ask any business question. Get board-grade answers.',
    desc: 'Query live revenue, churn risk, ad performance, or team output in plain language — backed by audited company data.',
    points: [
      'Natural-language SQL & revenue diagnostics',
      'Instant PDF board decks & investor snapshots',
      'Role-based access with full audit trails',
    ],
    metricLabel: 'REPORT GENERATION',
    metricVal: '4.2 sec',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Growthryx gave our leadership team a single source of truth for revenue forecasting and AI execution. Board meetings went from debates to decisions.',
    name: 'Siddharth Rao',
    role: 'Chief Executive Officer, Meridian Logistics',
  },
  {
    quote:
      'Within one quarter, we recovered stalled enterprise deals we didn’t even realize were slipping through the cracks. The ROI was unmistakable.',
    name: 'Elena Rostova',
    role: 'VP of Revenue, Northstar Health Systems',
  },
  {
    quote:
      'Rarely do you see software that feels this calm, institutional, and immediately practical. Our operators adopted it in a single afternoon.',
    name: 'Marcus Vance',
    role: 'Managing Partner, Vance Capital Group',
  },
];

export function HomeGrowthSections({ onOpenInquiry }: HomeGrowthSectionsProps) {
  const [activePillar, setActivePillar] = useState(AI_PILLARS[0].key);
  const pillar = AI_PILLARS.find((p) => p.key === activePillar) || AI_PILLARS[0];

  return (
    <>
      {/* 1. Institutional Partner Trust Strip */}
      <section className="gx3-trust-strip">
        <div className="container">
          <div className="gx3-trust-label">
            SEAMLESSLY CONNECTED WITH THE WORLD&apos;S INFRASTRUCTURE
          </div>
          <div className="gx3-partners-row">
            {PARTNERS.map((p) => (
              <span key={p} className="gx3-partner-word">
                {p}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Interactive Business Plan & Revenue Chart */}
      <GrowthChartSection onOpenInquiry={onOpenInquiry} />

      {/* 3. AI Decision Layer Showcase + Generated Studio Image */}
      <section id="solutions" className="gx3-section-white">
        <div className="container">
          <div className="gx3-split-grid">
            <div>
              <span className="gx3-kicker">AI DECISION LAYER</span>
              <h2 className="gx3-h2" style={{ marginBottom: 22 }}>
                Quietly autonomous. <em>Completely verifiable.</em>
              </h2>

              <div className="gx3-pillar-tabs">
                {AI_PILLARS.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    className={`gx3-pillar-tab ${activePillar === item.key ? 'active' : ''}`}
                    onClick={() => setActivePillar(item.key)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="gx3-pillar-body">
                <h3>{pillar.title}</h3>
                <p>{pillar.desc}</p>
                <ul className="gx3-check-list">
                  {pillar.points.map((pt) => (
                    <li key={pt}>
                      <CheckCircle2 size={17} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className="gx3-btn-navy"
                  onClick={() => onOpenInquiry(pillar.label)}
                >
                  Request Walkthrough <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="gx3-photo-card">
              <img src="/images/ai-command.jpg" alt="Growthryx AI Analytics Display" />
              <div className="gx3-photo-badge">
                <Sparkles size={15} />
                <div>
                  <small>{pillar.metricLabel}</small>
                  <strong>{pillar.metricVal}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Global Leadership & Summit Visual Proof */}
      <section id="company" className="gx3-section-navy">
        <div className="container">
          <div className="gx3-navy-head">
            <div>
              <span className="gx3-kicker gx3-kicker-light">GLOBAL PRESENCE</span>
              <h2 className="gx3-h2 gx3-h2-light">
                Built with operators. <em>Trusted by boards.</em>
              </h2>
            </div>

            <div className="gx3-navy-stats">
              <div>
                <strong>14,800+</strong>
                <span>Active Teams</span>
              </div>
              <div>
                <strong>38</strong>
                <span>Countries</span>
              </div>
              <div>
                <strong>4.9 / 5</strong>
                <span>Executive Score</span>
              </div>
            </div>
          </div>

          <div className="gx3-editorial-grid">
            <figure className="gx3-editorial-fig">
              <img
                src="/images/founders-strategy.jpg"
                alt="Executives reviewing Growthryx business plan"
              />
              <figcaption>
                <strong>Strategic Advisory</strong>
                <span>Hands-on revenue architecture with senior operators</span>
              </figcaption>
            </figure>

            <figure className="gx3-editorial-fig">
              <img
                src="/images/global-summit.jpg"
                alt="Growthryx Global Leadership Summit"
              />
              <figcaption>
                <strong>Annual Executive Summit</strong>
                <span>Founders and institutional leaders across 38 markets</span>
              </figcaption>
            </figure>
          </div>

          <div className="gx3-quotes-grid">
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.name} className="gx3-quote-card">
                <div className="gx3-quote-stars">★★★★★</div>
                <p>“{t.quote}”</p>
                <footer>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Sovereign Trust & 2-Step Executive Briefing Booking */}
      <section id="home-booking" className="gx3-section-soft">
        <div className="container">
          <div className="gx3-booking-grid">
            <div>
              <span className="gx3-kicker">PRIVATE ACCESS</span>
              <h2 className="gx3-h2" style={{ marginBottom: 14 }}>
                Schedule your executive <em>briefing.</em>
              </h2>
              <p className="gx3-sub" style={{ textAlign: 'left', margin: '0 0 32px' }}>
                Meet directly with a Growthryx solutions architect to map your growth model,
                forecast ROI, and plan a seamless rollout.
              </p>

              <div className="gx3-security-grid">
                <div className="gx3-sec-tile">
                  <ShieldCheck size={20} />
                  <div>
                    <strong>SOC 2 Type II</strong>
                    <span>Enterprise security controls</span>
                  </div>
                </div>
                <div className="gx3-sec-tile">
                  <Lock size={20} />
                  <div>
                    <strong>End-to-End Encrypted</strong>
                    <span>ISO 27001 &amp; GDPR aligned</span>
                  </div>
                </div>
                <div className="gx3-sec-tile">
                  <Globe2 size={20} />
                  <div>
                    <strong>Global Offices</strong>
                    <span>New Delhi · London · Singapore · SF</span>
                  </div>
                </div>
              </div>
            </div>

            <BookingWidget
              heading="Select a briefing time"
              subHeading="Reserve a 20-minute private strategy session with our team."
              meetingTitle="Growthryx Executive Briefing"
              sourcePage="growthryx-flagship-home"
              productInterest="Enterprise Growthryx Briefing"
            />
          </div>
        </div>
      </section>
    </>
  );
}
