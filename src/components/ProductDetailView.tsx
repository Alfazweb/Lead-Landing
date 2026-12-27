import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Bot,
  CheckCircle2,
  CreditCard,
  Globe,
  Mail,
  MessageSquare,
  PhoneCall,
  ShieldCheck,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import { ProductItem, SITE_CONFIG } from '../data/siteConfig';

interface ProductDetailViewProps {
  product: ProductItem;
  onBack: () => void;
  onSelectProduct: (slug: string) => void;
  onBookDemo: (productName: string) => void;
}

const PRODUCT_PHOTOS: Record<string, string> = {
  leadclose: '/images/growthryx-crm-board.jpg',
  voxdesk: '/images/growthryx-ai-agents.jpg',
  opstrack: '/images/growthryx-data-wall.jpg',
  dealflow: '/images/growthryx-web-studio.jpg',
  coresync: '/images/growthryx-wordpress-desk.jpg',
};

const PRODUCT_COLORS: Record<string, string> = {
  leadclose: '#0052ff',
  voxdesk: '#d97706',
  opstrack: '#059669',
  dealflow: '#4f46e5',
  coresync: '#0284c7',
};

const INPUT_Y = [66, 166, 266, 366];
const LANE_Y = [100, 216, 332];

export function ProductDetailView({
  product,
  onBack,
  onSelectProduct,
  onBookDemo,
}: ProductDetailViewProps) {
  const others = SITE_CONFIG.products.filter((p) => p.slug !== product.slug);
  const key = (product.slug || '').toLowerCase();
  const matchKey = Object.keys(PRODUCT_COLORS).find((k) => key.includes(k)) || 'leadclose';
  const accent = PRODUCT_COLORS[matchKey];
  const heroImg = PRODUCT_PHOTOS[matchKey] || '/images/growthryx-crm-board.jpg';

  const inputs = [
    { label: 'Ad & Web Leads', sub: 'Instant Capture', color: accent, icon: Globe },
    { label: 'WhatsApp & Chat', sub: '2-Way Inbox', color: '#059669', icon: MessageSquare },
    { label: 'Calls & IVR', sub: 'Recorded Audio', color: '#e11d48', icon: PhoneCall },
    { label: 'Payments & API', sub: 'Live Webhooks', color: '#7c3aed', icon: CreditCard },
  ];

  const lanes = [
    {
      color: accent,
      midLabel: product.steps[0]?.title || 'Capture & Score',
      midSub: 'Auto-tagged in 0.4s',
      midIcon: CheckCircle2,
      outLabel: 'Live Dashboard',
      outSub: product.metrics[0]?.value || 'Real-time view',
      outIcon: BarChart3,
    },
    {
      color: '#d97706',
      midLabel: product.steps[1]?.title || 'AI Follow-Up',
      midSub: 'Voice + WhatsApp',
      midIcon: Workflow,
      outLabel: 'Auto Escalation',
      outSub: 'Zero missed leads',
      outIcon: Users,
    },
    {
      color: '#059669',
      midLabel: product.steps[2]?.title || 'Verified Outcome',
      midSub: 'Net cash synced',
      midIcon: ShieldCheck,
      outLabel: 'Owner AI Brief',
      outSub: '9 AM daily PDF',
      outIcon: Bot,
    },
  ];

  return (
    <div className="pd-wrap">
      {/* Clean Airy Hero with Real Image */}
      <section className="pd-hero" style={{ padding: '44px 0 52px' }}>
        <div className="wrap">
          <button type="button" className="pd-back-btn" onClick={onBack}>
            <ArrowLeft size={15} /> All Products
          </button>

          <div className="pd-hero-grid" style={{ alignItems: 'center', gap: 36 }}>
            <div>
              <span className="pd-badge">
                {product.isFlagship ? '★ FLAGSHIP · ' : ''}
                {product.badge}
              </span>
              <h1 style={{ marginBottom: 10 }}>{product.name}</h1>
              <p className="pd-tagline" style={{ marginBottom: 22 }}>{product.tagline}</p>
              <button
                type="button"
                className="pd-btn-white"
                onClick={() => onBookDemo(product.name)}
              >
                Book Live Demo <ArrowRight size={16} />
              </button>
            </div>

            <div>
              <img
                src={heroImg}
                alt={product.name}
                style={{
                  width: '100%',
                  aspectRatio: '16 / 10',
                  objectFit: 'cover',
                  borderRadius: 20,
                  border: '2px solid rgba(255,255,255,0.22)',
                  boxShadow: '0 26px 60px -20px rgba(0,0,0,0.45)',
                  display: 'block',
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Compact Metrics Strip */}
      <section className="pd-metrics-band">
        <div className="wrap pd-metrics-grid">
          {product.metrics.map((m) => (
            <div key={m.label} className="pd-metric-tile">
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Live Animated Product Flow Map (Matches Business Plan Blueprints!) */}
      <section className="band-white" style={{ padding: '56px 0' }}>
        <div className="wrap">
          <span className="sec-tag">▲ Live Product Architecture</span>
          <h2 className="sec-h2" style={{ marginBottom: 22 }}>How {product.name} runs automatically.</h2>

          <div className="bpm-outer">
            <div className="bpm-scroll">
              <div className="bpm-canvas" style={{ height: 430 }}>
                <svg className="bpm-svg" viewBox="0 0 1160 430" preserveAspectRatio="none" aria-hidden="true">
                  {inputs.map((inp, idx) => {
                    const p = `pd-in-${product.slug}-${idx}`;
                    const d = `M 236 ${INPUT_Y[idx]} C 320 ${INPUT_Y[idx]}, 332 214, 418 214`;
                    return (
                      <g key={p}>
                        <path id={p} d={d} fill="none" stroke={inp.color} strokeWidth="2.2" strokeDasharray="6 6" />
                        <circle r="4.5" fill={inp.color}>
                          <animateMotion dur={`${2 + idx * 0.25}s`} repeatCount="indefinite">
                            <mpath href={`#${p}`} />
                          </animateMotion>
                        </circle>
                      </g>
                    );
                  })}
                  {lanes.map((l, idx) => {
                    const p1 = `pd-m-${product.slug}-${idx}`;
                    const p2 = `pd-o-${product.slug}-${idx}`;
                    return (
                      <g key={p1}>
                        <path id={p1} d={`M 618 214 C 676 214, 682 ${LANE_Y[idx]}, 728 ${LANE_Y[idx]}`} fill="none" stroke={l.color} strokeWidth="2.2" strokeDasharray="6 6" />
                        <circle r="4.5" fill={l.color}>
                          <animateMotion dur={`${1.9 + idx * 0.25}s`} repeatCount="indefinite">
                            <mpath href={`#${p1}`} />
                          </animateMotion>
                        </circle>
                        <path id={p2} d={`M 918 ${LANE_Y[idx]} L 954 ${LANE_Y[idx]}`} fill="none" stroke={l.color} strokeWidth="2.2" strokeDasharray="5 5" />
                        <circle r="4" fill={l.color}>
                          <animateMotion dur="1.5s" repeatCount="indefinite">
                            <mpath href={`#${p2}`} />
                          </animateMotion>
                        </circle>
                      </g>
                    );
                  })}
                  <path
                    id={`pd-loop-${product.slug}`}
                    d="M 1048 364 L 1048 398 Q 1048 408 1038 408 L 528 408 Q 518 408 518 398 L 518 318"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.4"
                    strokeDasharray="7 7"
                  />
                  <circle r="5" fill="#10b981">
                    <animateMotion dur="3.8s" repeatCount="indefinite">
                      <mpath href={`#pd-loop-${product.slug}`} />
                    </animateMotion>
                  </circle>
                </svg>

                {inputs.map((inp, idx) => {
                  const Icon = inp.icon;
                  return (
                    <div key={inp.label} className="bpm-node" style={{ left: 22, top: INPUT_Y[idx] - 28, width: 214, height: 56 }}>
                      <span className="bpm-node-ic" style={{ background: inp.color }}><Icon size={16} color="#fff" /></span>
                      <div className="bpm-node-txt"><strong>{inp.label}</strong><span>{inp.sub}</span></div>
                    </div>
                  );
                })}

                <div
                  className="bpm-brain"
                  style={{
                    left: 418,
                    top: 108,
                    width: 200,
                    height: 210,
                    background: `linear-gradient(155deg, ${accent}, #0b1739)`,
                    boxShadow: `0 26px 56px -18px ${accent}99`,
                  }}
                >
                  <div className="bpm-brain-logo"><img src="/global-ai-ayurrishi-logo.jpg" alt="Growthryx" /></div>
                  <strong className="bpm-brain-name">{product.name}</strong>
                  <span className="bpm-brain-sub">AI Engine</span>
                  <div className="bpm-live-pill"><span className="bp-live-dot" /> 0.4s LIVE</div>
                </div>

                {lanes.map((l, idx) => {
                  const MidIcon = l.midIcon;
                  const OutIcon = l.outIcon;
                  return (
                    <div key={l.midLabel}>
                      <div className="bpm-node" style={{ left: 728, top: LANE_Y[idx] - 31, width: 190, height: 62 }}>
                        <span className="bpm-node-ic" style={{ background: l.color }}><MidIcon size={16} color="#fff" /></span>
                        <div className="bpm-node-txt"><strong>{l.midLabel}</strong><span>{l.midSub}</span></div>
                      </div>
                      <div className="bpm-node" style={{ left: 954, top: LANE_Y[idx] - 31, width: 188, height: 62 }}>
                        <span className="bpm-node-ic" style={{ background: l.color }}><OutIcon size={16} color="#fff" /></span>
                        <div className="bpm-node-txt"><strong>{l.outLabel}</strong><span>{l.outSub}</span></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bpm-foot">
              <div className="bpm-foot-note">
                <Zap size={16} color="#059669" />
                <span>Every event syncs back to your CRM &amp; executive dashboard automatically.</span>
              </div>
              <button type="button" className="btn-cobalt" style={{ background: accent }} onClick={() => onBookDemo(product.name)}>
                Deploy {product.name} <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Other Products Switcher */}
      <section className="band-mist" style={{ padding: '48px 0 64px' }}>
        <div className="wrap">
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 18, color: '#0b0f19' }}>
            Explore other Growthryx engines
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 14 }}>
            {others.map((p) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => onSelectProduct(p.slug)}
                style={{
                  textAlign: 'left',
                  background: '#fff',
                  border: '1px solid #e2e8f0',
                  borderRadius: 16,
                  padding: 18,
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <span style={{ fontSize: 11, fontWeight: 800, color: '#0052ff', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{p.badge}</span>
                <strong style={{ fontSize: 16, color: '#0b0f19' }}>{p.name}</strong>
                <span style={{ fontSize: 13, color: '#64748b' }}>View map <Mail size={11} style={{ display: 'none' }} />→</span>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
