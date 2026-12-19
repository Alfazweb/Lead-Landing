import { ArrowLeft, ArrowRight, CheckCircle2, Phone, Sparkles } from 'lucide-react';
import { ProductItem, SITE_CONFIG } from '../data/siteConfig';
import { LeadForm } from '../components/LeadForm';

interface ProductDetailPageProps {
  product: ProductItem;
  onNavigate: (path: string) => void;
  onAskAi: (prompt: string) => void;
}

export function ProductDetailPage({ product, onNavigate, onAskAi }: ProductDetailPageProps) {
  const otherProducts = SITE_CONFIG.products.filter((p) => p.slug !== product.slug);

  return (
    <div className="inner-page-wrap">
      <section className="product-detail-hero" style={{ background: product.gradient }}>
        <div className="container">
          <button
            type="button"
            className="back-link-light"
            onClick={() => onNavigate('/products')}
          >
            <ArrowLeft size={15} /> All 5 Products
          </button>

          <div className="product-detail-hero-grid">
            <div>
              <span className="hero-eyebrow-pill" style={{ marginBottom: 14 }}>
                <Sparkles size={14} />
                <span>
                  {product.isFlagship ? 'FLAGSHIP PRODUCT • ' : ''}
                  {product.badge}
                </span>
              </span>
              <h1 style={{ color: '#fff', fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', lineHeight: 1.08, marginBottom: 12 }}>
                {product.name}
              </h1>
              <p style={{ color: '#08e3cc', fontWeight: 700, fontSize: 17, margin: '0 0 14px' }}>
                {product.tagline}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 16, margin: '0 0 26px', maxWidth: 640 }}>
                {product.description}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button
                  type="button"
                  className="btn btn-pill-white"
                  onClick={() => {
                    const el = document.getElementById('product-inquiry-section');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Request Custom Demo <ArrowRight size={16} />
                </button>
                <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`} className="btn btn-pill-glass">
                  <Phone size={15} /> {SITE_CONFIG.brand.phone}
                </a>
                <button
                  type="button"
                  className="btn btn-pill-glass"
                  onClick={() => onAskAi(`Explain how ${product.name} works and what integrations it uses.`)}
                >
                  Ask Ayurrishi AI
                </button>
              </div>
            </div>

            <div className="system-visual-box">
              <div className="system-visual-head">
                <span style={{ fontSize: 13, fontWeight: 700, color: '#08e3cc' }}>
                  {product.visualTitle}
                </span>
                <span style={{ fontSize: 11.5, fontWeight: 700, color: '#a6f4c5' }}>
                  ● Live Architecture
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {product.visualRows.map((row) => (
                  <div key={row.label} className="system-visual-row">
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 700, color: '#fff' }}>{row.label}</div>
                      <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.8)' }}>{row.value}</div>
                    </div>
                    <span className="system-status-pill">{row.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="detail-metrics-strip">
            {product.metrics.map((m) => (
              <div key={m.label} className="detail-metric-box">
                <div className="detail-metric-val">{m.value}</div>
                <div className="detail-metric-lbl">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Step-by-Step Workflow */}
      <section className="inner-section">
        <div className="container">
          <div style={{ maxWidth: 760, marginBottom: 34 }}>
            <span className="stage-badge">HOW IT WORKS</span>
            <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', color: '#032d60', marginBottom: 10 }}>
              End-to-End {product.name} Workflow
            </h2>
            <p style={{ color: '#445468', fontSize: 16, margin: 0 }}>{product.headline}</p>
          </div>

          <div className="detail-steps-grid">
            {product.steps.map((step) => (
              <article key={step.title} className="detail-step-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                  <CheckCircle2 size={18} color="#0176d3" style={{ flexShrink: 0 }} />
                  <h3 style={{ fontSize: 17.5, color: '#032d60' }}>{step.title}</h3>
                </div>
                <p style={{ color: '#445468', fontSize: 14.5, margin: 0 }}>{step.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities + Integrations + Ideal For */}
      <section className="inner-section" style={{ background: '#f5faff' }}>
        <div className="container">
          <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)', color: '#032d60', marginBottom: 28 }}>
            Core Capabilities of {product.name}
          </h2>
          <div className="detail-capabilities-grid">
            {product.capabilities.map((cap) => (
              <div key={cap.title} className="detail-cap-card">
                <h3 style={{ fontSize: 17, color: '#032d60', marginBottom: 8 }}>{cap.title}</h3>
                <p style={{ fontSize: 14, color: '#445468', margin: 0 }}>{cap.desc}</p>
              </div>
            ))}
          </div>

          <div className="detail-meta-row">
            <div className="detail-meta-box">
              <h4>Connected Integrations</h4>
              <div className="chip-list">
                {product.integrations.map((intg) => (
                  <span key={intg} className="meta-chip">{intg}</span>
                ))}
              </div>
            </div>
            <div className="detail-meta-box">
              <h4>Ideal For</h4>
              <div className="chip-list">
                {product.idealFor.map((item) => (
                  <span key={item} className="meta-chip meta-chip-green">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Consultation Form */}
      <section id="product-inquiry-section" className="inner-section">
        <div className="container">
          <div className="home-inquiry-card">
            <div>
              <span className="stage-badge">GET {product.name.toUpperCase()}</span>
              <h2 style={{ fontSize: 'clamp(1.7rem, 2.6vw, 2.3rem)', color: '#032d60', marginBottom: 12 }}>
                Request a Live Walkthrough of {product.name}
              </h2>
              <p style={{ color: '#445468', fontSize: 15.5, marginBottom: 18 }}>
                Pricing is tailored to your company size, lead volume, and integrations. Submit your
                basic details below and our solutions desk will prepare a live demo built around your
                business.
              </p>
              <div className="chip-list">
                {product.highlights.map((h) => (
                  <span key={h} className="meta-chip">{h}</span>
                ))}
              </div>
            </div>
            <div className="inquiry-form-panel">
              <LeadForm
                defaultProduct={product.name}
                sourcePage={`Product Page: ${product.name}`}
                compact
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Products */}
      <section className="inner-section" style={{ background: '#032d60', color: '#fff' }}>
        <div className="container">
          <h2 style={{ color: '#fff', fontSize: 'clamp(1.6rem, 2.4vw, 2.1rem)', marginBottom: 22 }}>
            Explore Other Products in Our AI Suite
          </h2>
          <div className="resources-grid">
            {otherProducts.map((other) => (
              <article key={other.id} className="resource-tile" style={{ padding: 22 }}>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#0176d3', letterSpacing: '0.07em' }}>
                    {other.badge}
                  </span>
                  <h3 style={{ fontSize: 18, color: '#032d60', margin: '8px 0 8px' }}>{other.name}</h3>
                  <p style={{ fontSize: 13.5, color: '#445468', margin: '0 0 16px' }}>{other.tagline}</p>
                </div>
                <button
                  type="button"
                  className="inline-arrow-btn"
                  onClick={() => onNavigate(`/products/${other.slug}`)}
                >
                  Open {other.name} →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
