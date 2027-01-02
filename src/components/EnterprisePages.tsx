import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  MessageSquare,
  Palette,
  PhoneCall,
  Play,
  ShieldCheck,
  Smartphone,
  Sparkles,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { GlobalPresenceMap } from './LegalPages';

const FULL_SERVICES = [
  {
    title: 'Website Designing & Development',
    tag: 'High-Converting Web',
    desc: 'Custom responsive websites, executive landing pages, and blazing-fast React/Next.js web applications built to convert traffic into booked revenue.',
    icon: Globe,
    color: '#0052ff',
    points: ['Custom UI/UX Architecture', 'Mobile-First Speed', 'SEO & Schema Ready'],
  },
  {
    title: 'WordPress Development',
    tag: 'CMS & Commerce',
    desc: 'Enterprise WordPress & WooCommerce websites engineered with clean custom themes, lightning caching, security hardening, and easy team editing.',
    icon: Layers,
    color: '#0284c7',
    points: ['Custom Themes & Builders', 'WooCommerce Setup', 'Speed & Security Audits'],
  },
  {
    title: 'Custom Software & Web Apps',
    tag: 'Full-Stack Engineering',
    desc: 'Tailor-made internal portals, SaaS dashboards, billing platforms, ERP connectors, and role-based systems designed specifically around your workflow.',
    icon: Code2,
    color: '#4f46e5',
    points: ['Dedicated APIs & DBs', 'Client & Staff Portals', 'Cloud Scaling & Monitoring'],
  },
  {
    title: 'AI Automation Workflows',
    tag: 'Zero Manual Work',
    desc: 'Connect ads, forms, payments, CRMs, sheets, and email into automated self-healing pipelines that trigger follow-ups and alerts in under 0.4 seconds.',
    icon: Workflow,
    color: '#7c3aed',
    points: ['Lead Routing Engines', 'Payment Sync & Alerts', 'Daily Executive Briefs'],
  },
  {
    title: 'CRM Systems & Lead Management',
    tag: 'Pipeline Control',
    desc: 'Unified sales CRMs tracking every lead from first ad click to verified invoice — complete with call logs, stage SLAs, attribution, and team leaderboards.',
    icon: Users,
    color: '#059669',
    points: ['End-to-End Attribution', 'Auto Stage Updates', 'Revenue Dashboards'],
  },
  {
    title: 'AI Voice & Chat Agents',
    tag: '24/7 Conversion',
    desc: 'Human-like AI calling and web chat agents that answer inbound inquiries, recover missed calls, qualify buyers, and book calendar slots automatically.',
    icon: PhoneCall,
    color: '#d97706',
    points: ['Instant Missed-Call Rescue', 'Multilingual Natural Voice', 'Direct CRM Call Sync'],
  },
  {
    title: 'AI WhatsApp Agents',
    tag: 'Official Business API',
    desc: 'Smart 2-way WhatsApp automation for instant replies, catalog sharing, payment links, webinar reminders, cart recovery, and seamless human handoff.',
    icon: MessageSquare,
    color: '#10b981',
    points: ['Automated Drip & Replies', 'In-Chat Payment Links', 'Smart Human Escalation'],
  },
  {
    title: 'Brand Planning & Growth Strategy',
    tag: 'Positioning & Funnels',
    desc: 'Complete brand architecture, visual identity, offer positioning, funnel mapping, and go-to-market roadmaps that earn instant buyer trust.',
    icon: Palette,
    color: '#e11d48',
    points: ['Brand Identity Systems', 'Funnel & Offer Strategy', '90-Day Growth Roadmap'],
  },
];

const FALLBACK_IMG = (fallback: string) => (e: React.SyntheticEvent<HTMLImageElement>) => {
  const el = e.currentTarget;
  if (el.src !== window.location.origin + fallback) {
    el.src = fallback;
  }
};

export function ServicesFullPage({ onBook, onGoPlans }: { onBook: () => void; onGoPlans: () => void }) {
  return (
    <div className="ep-page">
      {/* 1. Hero */}
      <section className="bp-hero">
        <div className="wrap bp-hero-row">
          <div>
            <h1 className="bp-title">Services &amp; Custom Software</h1>
          </div>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Book Strategy Call <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* 2. Visual Intro Split */}
      <section className="band-white ep-band">
        <div className="wrap photo-split-2">
          <div>
            <span className="sec-tag">▲ Full-Stack Software Partner</span>
            <h2 className="sec-h2">We design, build &amp; automate every layer of your business.</h2>
            <p className="sec-sub">
              From custom websites and WordPress builds to CRM platforms, AI voice agents, WhatsApp automation, and brand planning — Growthryx delivers everything under one engineering roof.
            </p>
            <div className="ep-btn-row">
              <button type="button" className="btn-cobalt" onClick={onBook}>Start Your Project <ArrowRight size={15} /></button>
              <button type="button" className="btn-outline" onClick={onGoPlans}>View 10 Business Plans</button>
            </div>
          </div>
          <img
            src="/images/growthryx-web-studio.jpg"
            alt="Growthryx Website Design and Software Engineering Studio"
            className="ep-img-lg"
            onError={FALLBACK_IMG('/images/growthryx-meeting-hall.jpg')}
          />
        </div>
      </section>

      {/* 3. All 8 Core Services Grid */}
      <section className="band-mist ep-band">
        <div className="wrap">
          <span className="sec-tag">▲ 8 Core Capabilities</span>
          <h2 className="sec-h2" style={{ marginBottom: 28 }}>Every software &amp; growth service you need.</h2>
          <div className="ep-svc-grid">
            {FULL_SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="ep-svc-card">
                  <div className="ep-svc-top">
                    <span className="ep-svc-icon" style={{ background: s.color }}><Icon size={20} color="#fff" /></span>
                    <span className="ep-svc-tag" style={{ color: s.color }}>{s.tag}</span>
                  </div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <ul>
                    {s.points.map((p) => (
                      <li key={p}><CheckCircle2 size={14} color={s.color} /> {p}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. AI & WhatsApp Agents Visual Split */}
      <section className="band-white ep-band">
        <div className="wrap photo-split-2">
          <img
            src="/images/growthryx-ai-agents.jpg"
            alt="AI Automation and WhatsApp Business Agents"
            className="ep-img-lg"
            onError={FALLBACK_IMG('/images/growthryx-ai-warroom.jpg')}
          />
          <div>
            <span className="sec-tag">▲ AI &amp; WhatsApp Agents</span>
            <h2 className="sec-h2">Never miss a lead, call, or WhatsApp message again.</h2>
            <p className="sec-sub">
              Our custom-trained AI voice and WhatsApp agents respond in seconds, share brochures and payment links, update your CRM automatically, and hand hot buyers directly to your team.
            </p>
            <div className="ep-check-list">
              <span><Bot size={16} color="#0052ff" /> Official WhatsApp API + Natural AI Voice Agents</span>
              <span><Zap size={16} color="#0052ff" /> 0.4s Lead Response · 24/7 Multilingual Support</span>
              <span><ShieldCheck size={16} color="#0052ff" /> Full Call Transcripts &amp; CRM Attribution</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. 4-Step Delivery Process */}
      <section className="band-mist ep-band">
        <div className="wrap">
          <span className="sec-tag">▲ Delivery Process</span>
          <h2 className="sec-h2" style={{ marginBottom: 28 }}>From idea to live revenue system in 4 clear steps.</h2>
          <div className="ep-steps-4">
            {[
              { n: '01', t: 'Discovery & Brand Map', d: 'We audit your funnels, software stack, and customer journey to architect a custom blueprint.' },
              { n: '02', t: 'UI/UX & Prototype', d: 'Interactive designs for your website, WordPress CMS, CRM dashboard, and AI agent flows.' },
              { n: '03', t: 'Engineering & AI Build', d: 'Clean production code, payment webhooks, WhatsApp API setup, and automated QA testing.' },
              { n: '04', t: 'Launch & Scale', d: 'Go-live monitoring, team onboarding, performance tuning, and ongoing dedicated support.' },
            ].map((st) => (
              <div key={st.n} className="ep-step-card">
                <span>{st.n}</span>
                <h3>{st.t}</h3>
                <p>{st.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Visual Portfolio Strip */}
      <section className="band-white ep-band">
        <div className="wrap">
          <span className="sec-tag">▲ Inside Our Engineering Desk</span>
          <h2 className="sec-h2" style={{ marginBottom: 24 }}>Real teams building custom systems worldwide.</h2>
          <div className="photo-row-4">
            <div className="photo-tile"><img src="/images/growthryx-blueprint-4.jpg" alt="CRM Portal Review" /><span>CRM Dashboards</span></div>
            <div className="photo-tile"><img src="/images/growthryx-blueprint-5.jpg" alt="Marketing Automation" /><span>Funnel Automation</span></div>
            <div className="photo-tile"><img src="/images/growthryx-data-wall.jpg" alt="Live Telemetry" /><span>AI War Room</span></div>
            <div className="photo-tile"><img src="/images/growthryx-wordpress-desk.jpg" alt="WordPress and Custom Web Engineering" /><span>Web &amp; WordPress</span></div>
          </div>
        </div>
      </section>

      {/* 7. Bottom Metrics + CTA */}
      <section className="ep-cta-band">
        <div className="wrap ep-cta-row">
          <div>
            <h2>Ready to build your custom website, CRM, or AI agent?</h2>
            <p>Speak directly with our senior engineering team · Est. 2006 · One World Trade Center, New York HQ.</p>
          </div>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Book Strategy Call <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

export function SoftwareHubFullPage({
  onSelectProduct,
  onBook,
}: {
  onSelectProduct: (slug: string) => void;
  onBook: () => void;
}) {
  return (
    <div className="ep-page">
      <section className="bp-hero">
        <div className="wrap bp-hero-row">
          <h1 className="bp-title">Growthryx Software Suite</h1>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Request Suite Demo <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* 2. Flagship Showcase */}
      <section className="band-white ep-band">
        <div className="wrap">
          <span className="sec-tag">▲ 5 Connected AI Products</span>
          <h2 className="sec-h2" style={{ marginBottom: 26 }}>One operating system from first click to net cash.</h2>
          <div className="soft-grid">
            {SITE_CONFIG.products.map((p) => (
              <div key={p.slug} className={`soft-card ${p.isFlagship ? 'flagship' : ''}`}>
                <span className="soft-badge">{p.isFlagship ? '★ Flagship · ' : ''}{p.badge}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <div className="soft-kpis">
                  {p.metrics.slice(0, 3).map((m) => (
                    <span key={m.label}><strong>{m.value}</strong> {m.label}</span>
                  ))}
                </div>
                <button type="button" className="btn-cobalt" style={{ marginTop: 16 }} onClick={() => onSelectProduct(p.slug)}>
                  Explore {p.name} <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Visual Architecture Split */}
      <section className="band-mist ep-band">
        <div className="wrap photo-split-2">
          <img src="/images/growthryx-crm-board.jpg" alt="Growthryx CRM Analytics War Room" className="ep-img-lg" />
          <div>
            <span className="sec-tag">▲ Built to Work Together</span>
            <h2 className="sec-h2">Every product syncs natively with your CRM &amp; payments.</h2>
            <p className="sec-sub">
              No brittle glue code. Connect ad platforms, websites, WordPress checkouts, WhatsApp Business, telephony, and payment gateways in one real-time ledger.
            </p>
            <div className="ep-check-list">
              <span><Smartphone size={16} color="#0052ff" /> Web, Mobile &amp; Executive Dashboard Views</span>
              <span><ShieldCheck size={16} color="#0052ff" /> Encrypted APIs &amp; Role-Based Team Access</span>
              <span><Sparkles size={16} color="#0052ff" /> Dedicated Onboarding &amp; Custom Integrations</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CTA */}
      <section className="ep-cta-band">
        <div className="wrap ep-cta-row">
          <div>
            <h2>See all 5 Growthryx engines live on your own data.</h2>
            <p>Book a tailored walkthrough with our architecture desk.</p>
          </div>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Book Live Demo <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

export function WorkshopFullPage({ onBook, onWatch }: { onBook: () => void; onWatch: () => void }) {
  return (
    <div className="ep-page">
      <section className="bp-hero">
        <div className="wrap bp-hero-row">
          <h1 className="bp-title">Upcoming 1-Day Business Kundli Workshop</h1>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Apply Free (Was ₹799) <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="band-white ep-band">
        <div className="wrap photo-split-2">
          <div>
            <span className="sec-tag">▲ Limited New Year Offer · Owners &amp; Founders Only</span>
            <h2 className="sec-h2">Map your business bottlenecks — Free seat for verified Founders (Originally ₹799).</h2>
            <p className="sec-sub">
              An upcoming 1-day live Business Kundli diagnostic session exclusively for business owners and founders. Leave with a custom 24/7 AI operating system blueprint covering lead attribution, AI voice recovery, and WhatsApp closing. Fill the form to reserve your seat—upcoming batch schedule is shared directly after verification.
            </p>
            <div className="ep-btn-row">
              <button type="button" className="btn-cobalt" onClick={onBook}>Claim Free Founder Pass <ArrowRight size={15} /></button>
              <button type="button" className="btn-outline" onClick={onWatch}><Play size={14} /> Watch 2-Min Brief</button>
            </div>
          </div>
          <img src="/images/growthryx-workshop-live.jpg" alt="Growthryx Executive Workshop" className="ep-img-lg" />
        </div>
      </section>

      <section className="band-mist ep-band">
        <div className="wrap">
          <span className="sec-tag">▲ Curriculum</span>
          <h2 className="sec-h2" style={{ marginBottom: 26 }}>What you walk away with.</h2>
          <div className="ep-steps-4">
            {[
              { n: '01', t: 'Funnel Leak Audit', d: 'Identify exactly where paid leads, calls, and failed checkouts slip away.' },
              { n: '02', t: 'Custom AI Blueprint', d: 'Your own visual map connecting website, CRM, payments, and WhatsApp.' },
              { n: '03', t: 'AI Agent Scripts', d: 'Proven callback, qualification, and reminder sequences ready to deploy.' },
              { n: '04', t: '90-Day Scale Plan', d: 'Prioritized engineering roadmap with clear ROI milestones.' },
            ].map((it) => (
              <div key={it.n} className="ep-step-card">
                <span>{it.n}</span>
                <h3>{it.t}</h3>
                <p>{it.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band-white ep-band">
        <div className="wrap">
          <div className="photo-row-4">
            <div className="photo-tile"><img src="/images/growthryx-blueprint-1.jpg" alt="Blueprint Session" /><span>Strategy Mapping</span></div>
            <div className="photo-tile"><img src="/images/growthryx-blueprint-3.jpg" alt="Founders Workshop" /><span>Founder Cohort</span></div>
            <div className="photo-tile"><img src="/images/growthryx-blueprint-6.jpg" alt="Operations Review" /><span>Ops Alignment</span></div>
            <div className="photo-tile"><img src="/images/growthryx-blueprint-9.jpg" alt="Launch Celebration" /><span>Go-Live Review</span></div>
          </div>
        </div>
      </section>

      <section className="ep-cta-band">
        <div className="wrap ep-cta-row">
          <div>
            <h2>Limited seats per monthly founder cohort.</h2>
            <p>Includes your custom visual AI architecture diagram.</p>
          </div>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Reserve Seat <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

export function ResultsFullPage({ onBook }: { onBook: () => void }) {
  return (
    <div className="ep-page">
      <section className="bp-hero">
        <div className="wrap bp-hero-row">
          <h1 className="bp-title">Client Results &amp; Case Stories</h1>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Build Similar Results <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="pd-metrics-band">
        <div className="wrap pd-metrics-grid">
          <div className="pd-metric-tile"><strong>240+</strong><span>Companies Scaled</span></div>
          <div className="pd-metric-tile"><strong>3.1×</strong><span>Avg. Revenue Lift</span></div>
          <div className="pd-metric-tile"><strong>0.4s</strong><span>Lead Response Speed</span></div>
          <div className="pd-metric-tile"><strong>21 Yrs</strong><span>Operating Legacy (Est. 2006)</span></div>
        </div>
      </section>

      <section className="band-white ep-band">
        <div className="wrap">
          <span className="sec-tag">▲ Verified Client Deployments</span>
          <h2 className="sec-h2" style={{ marginBottom: 26 }}>Real founders running on Growthryx systems.</h2>
          <div className="ep-res-grid">
            {[
              { img: '/images/growthryx-blueprint-1.jpg', metric: '+41% Recovered Sales', name: 'Arjun Malhotra', role: 'Founder · Logistics', quote: 'Growthryx mapped our entire sales-to-payout architecture on day one. Every inquiry now moves automatically.' },
              { img: '/images/growthryx-blueprint-2.jpg', metric: '−63% No-Shows', name: 'Dr. Kavita Sharma', role: 'Director · Healthcare', quote: 'Every booking, reminder, and payment across our clinics lives cleanly inside one unified dashboard.' },
              { img: '/images/growthryx-blueprint-4.jpg', metric: '3.8× ROAS Clarity', name: 'Vikram Mehta', role: 'COO · B2B Commerce', quote: 'Our team finally sees net verified revenue by campaign instead of guessing from spreadsheets.' },
              { img: '/images/growthryx-blueprint-5.jpg', metric: '0.4s Lead Response', name: 'Sarah Jenkins', role: 'VP Growth · SaaS', quote: 'AI voice and WhatsApp agents rescued leads our sales team used to miss after hours.' },
              { img: '/images/growthryx-blueprint-6.jpg', metric: '−74% Manual Ops', name: 'Daniel Brooks', role: 'MD · Manufacturing', quote: 'Custom software built directly around our RFQ process cut quote turnaround from 48 hours to 12 minutes.' },
              { img: '/images/growthryx-blueprint-8.jpg', metric: '99.98% Uptime', name: 'Elena Rostova', role: 'Founder · Retail Group', quote: 'WordPress, CRM, payments, and WhatsApp automation finally run as one dependable brand system.' },
            ].map((r) => (
              <div key={r.name} className="ep-res-card">
                <img src={r.img} alt={r.name} />
                <div className="ep-res-body">
                  <span className="ep-res-metric"><TrendingUp size={13} /> {r.metric}</span>
                  <p>&ldquo;{r.quote}&rdquo;</p>
                  <strong>{r.name}</strong>
                  <span>{r.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ep-cta-band">
        <div className="wrap ep-cta-row">
          <div>
            <h2>Want measurable lift in your own pipeline?</h2>
            <p>Start with a free architecture review of your website, CRM, and follow-up flow.</p>
          </div>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Book Strategy Call <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}

export function CompanyFullPage({ onBook, onContact }: { onBook: () => void; onContact: () => void }) {
  return (
    <div className="ep-page">
      <section className="bp-hero">
        <div className="wrap bp-hero-row">
          <h1 className="bp-title">About Growthryx</h1>
          <button type="button" className="pd-btn-white" onClick={onContact}>
            Contact Global HQ <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* 2. Heritage Story Split */}
      <section className="band-white ep-band">
        <div className="wrap photo-split-2">
          <div>
            <span className="sec-tag">▲ Established 2006 · Founded by MR William</span>
            <h2 className="sec-h2">Nearly 21 years of custom software &amp; global growth engineering.</h2>
            <p className="sec-sub">
              Founded by <strong>MR William</strong>, Growthryx is a legally registered global software, web design, WordPress, CRM, and AI automation company. Our US main branch operates from <strong>One World Trade Center, New York</strong>, supporting clients across 8 countries with consistently high ratings.
            </p>
            <div className="office-grid" style={{ maxWidth: 620 }}>
              <div className="office-box"><strong>Founder &amp; Owner</strong><span>MR William</span></div>
              <div className="office-box"><strong>Operating Legacy</strong><span>Est. 2006 · ~21 Years</span></div>
              <div className="office-box"><strong>Main Branch (HQ)</strong><span>One World Trade Center, NY</span></div>
              <div className="office-box"><strong>Global Reach</strong><span>8 International Centers</span></div>
            </div>
          </div>
          <img
            src="/images/growthryx-wtc-hq.jpg"
            alt="Growthryx One World Trade Center New York HQ"
            className="ep-img-lg"
            onError={FALLBACK_IMG('/images/growthryx-hq-founder.jpg')}
          />
        </div>
      </section>

      {/* 3. Interactive Global Presence World Map */}
      <section className="band-mist ep-band">
        <div className="wrap">
          <span className="sec-tag">▲ Worldwide Footprint</span>
          <h2 className="sec-h2" style={{ marginBottom: 24 }}>Headquartered in New York. Present in 8 countries.</h2>
          <GlobalPresenceMap onContact={onContact} />
        </div>
      </section>

      {/* 4. Executive Gallery */}
      <section className="band-white ep-band">
        <div className="wrap">
          <span className="sec-tag">▲ Inside Growthryx</span>
          <h2 className="sec-h2" style={{ marginBottom: 24 }}>Executive leadership &amp; engineering culture.</h2>
          <div className="photo-row-4">
            <div className="photo-tile"><img src="/images/growthryx-hq-founder.jpg" alt="Global HQ" /><span>One World Trade Center</span></div>
            <div className="photo-tile"><img src="/images/growthryx-office-lobby.jpg" alt="Executive Lobby" /><span>Main Reception</span></div>
            <div className="photo-tile"><img src="/images/growthryx-team-culture.jpg" alt="Global Product Leadership Team" /><span>Leadership Culture</span></div>
            <div className="photo-tile"><img src="/images/growthryx-meeting-hall.jpg" alt="Global Summit" /><span>Annual Summit</span></div>
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <section className="ep-cta-band">
        <div className="wrap ep-cta-row">
          <div>
            <h2>Partner with a team built for the next 20 years.</h2>
            <p>hello@growthryx.com · +91 9310256515 · One World Trade Center, New York.</p>
          </div>
          <button type="button" className="pd-btn-white" onClick={onBook}>
            Book Strategy Call <ArrowRight size={15} />
          </button>
        </div>
      </section>
    </div>
  );
}
