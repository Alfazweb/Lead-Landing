import { ShieldCheck } from 'lucide-react';

interface BrandEntry {
  name: string;
  category: string;
  color: string;
  monogram: string;
}

const ENTERPRISE_ECOSYSTEM_ROW_1: BrandEntry[] = [
  { name: 'Meta', category: 'Lead Ads Ecosystem', color: '#0866FF', monogram: 'M' },
  { name: 'Google Meet', category: 'Meeting Tracking', color: '#00897B', monogram: 'GM' },
  { name: 'WhatsApp', category: 'Business API', color: '#25D366', monogram: 'WA' },
  { name: 'Razorpay', category: 'Payment Sync', color: '#0C2451', monogram: 'R' },
  { name: 'Salesforce', category: 'CRM Standard', color: '#00A1E0', monogram: 'SF' },
  { name: 'Google Ads', category: 'Inbound Capture', color: '#4285F4', monogram: 'GA' },
];

const ENTERPRISE_ECOSYSTEM_ROW_2: BrandEntry[] = [
  { name: 'SAP', category: 'ERP Connector', color: '#0FAAFF', monogram: 'S' },
  { name: 'Zoho', category: 'CRM Sync', color: '#E42527', monogram: 'Z' },
  { name: 'Tally', category: 'Accounting Sync', color: '#1E5BA8', monogram: 'T' },
  { name: 'Stripe', category: 'Global Payments', color: '#635BFF', monogram: 'ST' },
  { name: 'Slack', category: 'Team Alerts', color: '#4A154B', monogram: 'SL' },
  { name: 'HubSpot', category: 'Pipeline Model', color: '#FF7A59', monogram: 'HS' },
];

function BrandTile({ brand }: { brand: BrandEntry }) {
  return (
    <div className="eco-brand-tile">
      <span
        className="eco-brand-mark"
        style={{ background: `${brand.color}14`, color: brand.color, borderColor: `${brand.color}33` }}
      >
        {brand.monogram}
      </span>
      <div className="eco-brand-copy">
        <strong>{brand.name}</strong>
        <span>{brand.category}</span>
      </div>
    </div>
  );
}

export function EcosystemMarquee() {
  const row1 = [...ENTERPRISE_ECOSYSTEM_ROW_1, ...ENTERPRISE_ECOSYSTEM_ROW_1];
  const row2 = [...ENTERPRISE_ECOSYSTEM_ROW_2, ...ENTERPRISE_ECOSYSTEM_ROW_2];

  return (
    <section className="eco-marquee-section" aria-label="Enterprise Automation Ecosystem">
      <div className="container eco-marquee-head">
        <span className="eco-trust-eyebrow">
          <ShieldCheck size={14} />
          ENTERPRISE-STANDARD AUTOMATION ECOSYSTEM
        </span>
        <h2>
          The AI automation category trusted by leading global brands — integrated with the stack you already run
        </h2>
        <p>
          Global enterprises rely on automated lead-to-payment, AI calling, and CRM workflows across
          these platforms. Global AI connects your business into the same modern standard.
        </p>
      </div>

      <div className="eco-marquee-viewport">
        <div className="eco-marquee-track eco-scroll-left">
          {row1.map((brand, idx) => (
            <BrandTile key={`r1-${brand.name}-${idx}`} brand={brand} />
          ))}
        </div>
      </div>

      <div className="eco-marquee-viewport eco-row-desktop-only" style={{ marginTop: 14 }}>
        <div className="eco-marquee-track eco-scroll-right">
          {row2.map((brand, idx) => (
            <BrandTile key={`r2-${brand.name}-${idx}`} brand={brand} />
          ))}
        </div>
      </div>

      <div className="container">
        <p className="eco-disclaimer">
          Trademarks &amp; brand names belong to their respective owners and represent supported
          integration ecosystems and industry-standard enterprise automation platforms.
        </p>
      </div>
    </section>
  );
}
