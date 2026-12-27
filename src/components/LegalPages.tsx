import { Mail, MapPin, Phone, ShieldCheck, Globe, Clock, ArrowRight } from 'lucide-react';
import { BookingWidget } from './BookingWidget';

export type LegalKey = 'privacy' | 'terms' | 'refund' | 'cookies' | 'security' | 'contact';

interface GlobalCenter {
  code: string;
  country: string;
  city: string;
  address: string;
  email: string;
  phone: string;
  x: number;
  y: number;
  isHq?: boolean;
}

export const GLOBAL_CENTERS: GlobalCenter[] = [
  { code: 'US', country: 'United States', city: 'New York (Main HQ)', address: 'One World Trade Center, New York, NY 10007, USA', email: 'us@growthryx.com', phone: '+91 9310256515', x: 25, y: 39, isHq: true },
  { code: 'CA', country: 'Canada', city: 'Toronto Center', address: 'Financial District, Toronto, ON', email: 'canada@growthryx.com', phone: '+91 9310256515', x: 23, y: 31 },
  { code: 'GB', country: 'United Kingdom', city: 'London EMEA Center', address: 'Canary Wharf, London, UK', email: 'uk@growthryx.com', phone: '+91 9310256515', x: 47, y: 30 },
  { code: 'DE', country: 'Germany', city: 'Berlin EU Center', address: 'Mitte Tech Corridor, Berlin', email: 'eu@growthryx.com', phone: '+91 9310256515', x: 52, y: 31 },
  { code: 'AE', country: 'United Arab Emirates', city: 'Dubai Global Center', address: 'DIFC, Dubai, UAE', email: 'dubai@growthryx.com', phone: '+91 9310256515', x: 61, y: 45 },
  { code: 'IN', country: 'India', city: 'New Delhi Center', address: 'Connaught Place / NCR, India', email: 'india@growthryx.com', phone: '+91 9310256515', x: 69, y: 46 },
  { code: 'SG', country: 'Singapore', city: 'Singapore APAC Center', address: 'Marina Bay Financial Centre', email: 'apac@growthryx.com', phone: '+91 9310256515', x: 77, y: 58 },
  { code: 'AU', country: 'Australia', city: 'Sydney Center', address: 'Barangaroo, Sydney, NSW', email: 'au@growthryx.com', phone: '+91 9310256515', x: 86, y: 74 },
];

export function GlobalPresenceMap({ onContact }: { onContact?: () => void }) {
  return (
    <div className="gm-wrap">
      <div className="gm-canvas">
        <svg viewBox="0 0 1000 460" className="gm-svg" aria-label="Growthryx Global Presence Map">
          <defs>
            <radialGradient id="gmGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0052ff" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#0052ff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {/* Stylized clean world landmass silhouettes */}
          <g fill="#dbeafe" stroke="#bfdbfe" strokeWidth="1.2">
            {/* North America */}
            <path d="M90,95 L235,75 L295,120 L275,185 L220,215 L170,225 L145,190 L98,155 Z" />
            {/* South America */}
            <path d="M235,245 L305,265 L325,335 L278,415 L245,380 L225,295 Z" />
            {/* Europe */}
            <path d="M445,95 L555,82 L580,145 L515,172 L450,155 Z" />
            {/* Africa */}
            <path d="M452,188 L555,188 L595,265 L540,382 L478,358 L442,265 Z" />
            {/* Asia */}
            <path d="M585,82 L835,78 L875,165 L785,245 L665,248 L595,185 Z" />
            {/* Australia */}
            <path d="M792,298 L912,292 L928,365 L848,382 L788,348 Z" />
          </g>

          {/* Animated HQ connection arcs radiating from One World Trade Center, New York */}
          {GLOBAL_CENTERS.filter((c) => !c.isHq).map((c, idx) => {
            const hx = 250;
            const hy = 179;
            const tx = c.x * 10;
            const ty = c.y * 4.6;
            const mx = (hx + tx) / 2;
            const my = Math.min(hy, ty) - 48;
            const id = `gm-arc-${idx}`;
            return (
              <g key={c.code}>
                <path id={id} d={`M ${hx} ${hy} Q ${mx} ${my} ${tx} ${ty}`} fill="none" stroke="#0052ff" strokeWidth="1.8" strokeDasharray="5 5" strokeOpacity="0.55" />
                <circle r="3.6" fill="#0052ff">
                  <animateMotion dur={`${2.8 + idx * 0.35}s`} repeatCount="indefinite">
                    <mpath href={`#${id}`} />
                  </animateMotion>
                </circle>
              </g>
            );
          })}

          {/* Center Pin Dots */}
          {GLOBAL_CENTERS.map((c) => {
            const cx = c.x * 10;
            const cy = c.y * 4.6;
            return (
              <g key={c.code}>
                <circle cx={cx} cy={cy} r={c.isHq ? 24 : 15} fill="url(#gmGlow)" />
                <circle cx={cx} cy={cy} r={c.isHq ? 7 : 5} fill={c.isHq ? '#0052ff' : '#0b0f19'} stroke="#ffffff" strokeWidth="2" />
                <text x={cx} y={cy - (c.isHq ? 13 : 10)} textAnchor="middle" fontSize={c.isHq ? '12' : '10.5'} fontWeight="800" fill={c.isHq ? '#0052ff' : '#0f172a'}>
                  {c.isHq ? 'NY HQ' : c.code}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="gm-grid">
        {GLOBAL_CENTERS.map((c) => (
          <div key={c.code} className={`gm-card ${c.isHq ? 'hq' : ''}`}>
            <div className="gm-card-top">
              <strong>{c.country}</strong>
              {c.isHq && <span className="gm-hq-badge">Main HQ</span>}
            </div>
            <span className="gm-city">{c.city}</span>
            <span className="gm-addr">{c.address}</span>
            <a href={`mailto:${c.email}`} className="gm-mail">{c.email}</a>
          </div>
        ))}
      </div>

      {onContact && (
        <div style={{ marginTop: 24, textAlign: 'center' }}>
          <button type="button" className="btn-cobalt" onClick={onContact}>
            Connect With Your Regional Desk <ArrowRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}

const LEGAL_DOCS: Record<Exclude<LegalKey, 'contact'>, { title: string; updated: string; intro: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last Updated: December 2026',
    intro: 'Growthryx ("we", "our", "us"), founded by MR William (Est. 2006) and headquartered at One World Trade Center, New York, NY 10007, respects your privacy and protects all business and personal data entrusted to our software platforms, websites, AI agents, and advisory teams.',
    sections: [
      { heading: '1. Information We Collect', body: 'We collect contact details you voluntarily submit (name, work email, phone number, company website, and project scope), technical analytics (browser type, IP region, device metrics), and integration metadata strictly required to operate custom CRMs, automations, or WhatsApp/voice AI agents you commission.' },
      { heading: '2. How We Use Information', body: 'Your information is used exclusively to deliver contracted software engineering, website design, WordPress development, AI automation, CRM setup, client support, billing, and security monitoring. We never sell or rent your personal or business lead data to third-party brokers.' },
      { heading: '3. Data Protection & Encryption', body: 'All platform connections use encrypted TLS/HTTPS transport, role-based access controls, least-privilege API tokens, and isolated client environments. Production logs are retained strictly for reliability, debugging, and contractual audit needs.' },
      { heading: '4. Your Rights & Contact', body: 'You may request access, correction, export, or deletion of your personal data at any time by emailing legal@growthryx.com or privacy@growthryx.com. Our US headquarters responds promptly within standard business hours.' },
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Last Updated: December 2026',
    intro: 'These Terms & Conditions govern access to www.growthryx.com and all software, website design, WordPress, CRM, brand planning, AI automation, and WhatsApp agent services provided by Growthryx.',
    sections: [
      { heading: '1. Scope of Services', body: 'Each engagement is governed by a mutually agreed proposal or Statement of Work (SOW) specifying deliverables, timelines, milestones, and payment terms across custom software, web development, CRM architecture, AI agents, and advisory.' },
      { heading: '2. Intellectual Property', body: 'Upon full settlement of contracted fees, clients receive agreed usage and ownership rights to custom client-specific deliverables. Growthryx retains ownership of proprietary reusable frameworks, libraries, and internal tooling.' },
      { heading: '3. Client Responsibilities', body: 'Clients are responsible for providing accurate content, authorized API credentials, timely approvals, and ensuring compliance with applicable marketing, messaging (including WhatsApp Business policies), and data laws in their operating jurisdictions.' },
      { heading: '4. Limitation of Liability', body: 'Services are delivered with enterprise engineering care; however, Growthryx is not liable for indirect losses, third-party platform outages (e.g., ad networks, payment gateways, or messaging carriers), or unapproved modifications made outside our engineering team.' },
    ],
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    updated: 'Last Updated: December 2026',
    intro: 'Growthryx structures every project transparently around clear milestones so both parties stay aligned on scope, quality, and delivery timelines.',
    sections: [
      { heading: '1. Milestone-Based Billing', body: 'Payments for custom software, website design, WordPress development, CRM systems, and AI agent builds are split into defined milestones. Once work on a milestone begins and resources are allocated, that milestone fee is non-refundable.' },
      { heading: '2. Subscription & Retainer Services', body: 'Ongoing maintenance, hosting advisory, or AI automation support retainers may be cancelled before the next billing cycle by emailing billing@growthryx.com at least 7 business days prior to renewal.' },
      { heading: '3. Duplicate or Billing Errors', body: 'Any verified duplicate charge or invoicing error will be refunded in full to the original payment method within 7–10 business days of confirmation.' },
    ],
  },
  cookies: {
    title: 'Cookie Policy',
    updated: 'Last Updated: December 2026',
    intro: 'This Cookie Policy explains how www.growthryx.com uses cookies and similar technologies to ensure fast performance, security, and improved user experience.',
    sections: [
      { heading: '1. Essential Cookies', body: 'Required for core site navigation, selected regional location preferences, form submissions, and security protection. These cannot be disabled without affecting site functionality.' },
      { heading: '2. Analytics & Performance', body: 'Help us understand aggregate page visits, load speeds, and which solutions visitors explore most so we can continually improve our website and service guides.' },
      { heading: '3. Managing Preferences', body: 'You can manage or clear cookies directly through your browser settings at any time. Questions may be directed to privacy@growthryx.com.' },
    ],
  },
  security: {
    title: 'Security & Compliance',
    updated: 'Last Updated: December 2026',
    intro: 'Security is built into every Growthryx CRM, AI voice workflow, WhatsApp agent, custom web app, and WordPress deployment we deliver across 8 global centers.',
    sections: [
      { heading: '1. Transport & Access Security', body: 'All client portals, webhooks, and APIs operate over encrypted HTTPS/TLS channels with role-based access control (RBAC) and strict environment separation.' },
      { heading: '2. Responsible AI Guardrails', body: 'AI voice and WhatsApp agents are configured with approved business knowledge bases, fallback routing to human teams, conversation audit logs, and opt-out respect.' },
      { heading: '3. Reporting a Concern', body: 'Security researchers and clients may report concerns immediately to security@growthryx.com for priority review by our engineering leadership.' },
    ],
  },
};

export function LegalPage({ type, onBook }: { type: LegalKey; onBook: () => void }) {
  if (type === 'contact') {
    return (
      <div className="lp-wrap">
        <section className="bp-hero">
          <div className="wrap bp-hero-row">
            <h1 className="bp-title">Contact Growthryx</h1>
            <button type="button" className="pd-btn-white" onClick={onBook}>
              Book Strategy Call <ArrowRight size={15} />
            </button>
          </div>
        </section>

        <section className="band-white" style={{ padding: '56px 0' }}>
          <div className="wrap">
            <div className="ct-grid">
              <div className="ct-card">
                <MapPin size={22} color="#0052ff" />
                <h3>US Main Headquarters</h3>
                <p>One World Trade Center<br />New York, NY 10007, USA</p>
                <span className="ct-meta">Founded by MR William · Est. 2006 (~21 Years)</span>
              </div>
              <div className="ct-card">
                <Mail size={22} color="#0052ff" />
                <h3>Official Growthryx Emails</h3>
                <div className="ct-links">
                  <a href="mailto:hello@growthryx.com">hello@growthryx.com</a>
                  <a href="mailto:sales@growthryx.com">sales@growthryx.com</a>
                  <a href="mailto:support@growthryx.com">support@growthryx.com</a>
                  <a href="mailto:legal@growthryx.com">legal@growthryx.com</a>
                </div>
              </div>
              <div className="ct-card">
                <Phone size={22} color="#0052ff" />
                <h3>Direct Advisory Line</h3>
                <a href="tel:+919310256515" className="ct-phone">+91 9310256515</a>
                <span className="ct-meta"><Clock size={13} /> Mon–Sat · Global Timezone Coverage</span>
              </div>
            </div>
          </div>
        </section>

        <section className="band-mist" style={{ padding: '56px 0' }}>
          <div className="wrap">
            <div className="photo-split-2">
              <img src="/images/growthryx-wtc-hq.jpg" alt="One World Trade Center New York HQ" className="ep-img-lg" onError={(e) => { (e.currentTarget as HTMLImageElement).src = '/images/growthryx-hq-founder.jpg'; }} />
              <div>
                <span className="sec-tag">▲ Global Headquarters</span>
                <h2 className="sec-h2">One World Trade Center, New York.</h2>
                <p className="sec-sub">
                  Our US main branch coordinates enterprise software delivery, AI automation architecture, website &amp; WordPress engineering, and senior advisory across 8 international centers.
                </p>
                <div className="ep-check-list">
                  <span><ShieldCheck size={16} color="#0052ff" /> Legally Registered Global Software Company</span>
                  <span><Globe size={16} color="#0052ff" /> Dedicated Regional Desks in 8 Countries</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="band-white" style={{ padding: '56px 0' }}>
          <div className="wrap">
            <span className="sec-tag">▲ Global Presence</span>
            <h2 className="sec-h2" style={{ marginBottom: 24 }}>Our 8 International Centers</h2>
            <GlobalPresenceMap />
          </div>
        </section>

        <section className="band-mist" style={{ padding: '56px 0' }}>
          <div className="wrap">
            <span className="sec-tag">▲ Start a Project</span>
            <h2 className="sec-h2" style={{ marginBottom: 24 }}>Book Your Custom Strategy Session</h2>
            <BookingWidget />
          </div>
        </section>
      </div>
    );
  }

  const doc = LEGAL_DOCS[type];
  return (
    <div className="lp-wrap">
      <section className="bp-hero">
        <div className="wrap bp-hero-row">
          <h1 className="bp-title">{doc.title}</h1>
          <span className="lp-date">{doc.updated}</span>
        </div>
      </section>
      <section className="band-white" style={{ padding: '56px 0 80px' }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          <p className="lp-intro">{doc.intro}</p>
          <div className="lp-sections">
            {doc.sections.map((s) => (
              <div key={s.heading} className="lp-card">
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <div className="lp-foot">
            <strong>Questions?</strong> Contact <a href="mailto:legal@growthryx.com">legal@growthryx.com</a> · Growthryx HQ, One World Trade Center, New York, NY 10007, USA.
          </div>
        </div>
      </section>
    </div>
  );
}
