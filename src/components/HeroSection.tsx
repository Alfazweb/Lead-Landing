import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { ProductItem, SITE_CONFIG } from '../data/siteConfig';
import { ProductIcon } from './ProductIcon';

interface HeroSectionProps {
  onOpenInquiry: (productInterest?: string) => void;
  onNavigate: (path: string) => void;
  onAskAi?: (prompt: string) => void;
}

export function HeroSection({ onOpenInquiry, onNavigate, onAskAi }: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const products = SITE_CONFIG.products;
  const activeProduct: ProductItem = products[activeIdx] || products[0];
  const repeatedStats = [...SITE_CONFIG.highlightStats, ...SITE_CONFIG.highlightStats];

  const stepProduct = (dir: -1 | 1) => {
    setActiveIdx((prev) => (prev + dir + products.length) % products.length);
  };

  return (
    <section id="top" className="royal-hero-band">
      <div className="container">
        <div className="hero-eyebrow-pill">
          <Sparkles size={14} />
          <span>Global AI • Trusted Enterprise Automation Suite</span>
        </div>

        <h1 className="royal-hero-headline">
          {SITE_CONFIG.hero.headlineTop}{' '}
          <strong className="royal-hero-cyan">{SITE_CONFIG.hero.headlineHighlight}</strong>
        </h1>

        <p className="royal-hero-sub hero-sub-desktop">{SITE_CONFIG.hero.subtitle}</p>
        <p className="royal-hero-sub hero-sub-mobile">
          Meta Ads, Google Meet tracking, WhatsApp AI, Razorpay recovery &amp; CRM — automated in one clean system.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 42 }}>
          <button
            type="button"
            className="btn btn-pill-white"
            onClick={() => onOpenInquiry('General Consultation')}
          >
            {SITE_CONFIG.hero.primaryCta}
            <ArrowRight size={17} />
          </button>
          <button
            type="button"
            className="btn btn-pill-glass"
            onClick={() => onNavigate('/products')}
          >
            {SITE_CONFIG.hero.secondaryCta}
          </button>
        </div>

        <h2
          className="hero-showcase-title"
          style={{
            color: '#ffffff',
            fontSize: 'clamp(1.25rem, 2.3vw, 1.95rem)',
            marginBottom: 18,
          }}
        >
          <span className="desktop-only-inline">5 Purpose-Built AI Products — Click any product to inspect how it works</span>
          <span className="mobile-only-inline">Explore Our 5 AI Products</span>
        </h2>

        {/* Interactive Glassframe 5-Product Showcase */}
        <div className="glassframe-wrap">
          <div className="glassframe-shell">
            <div className="glassframe-topbar">
              <div className="glassframe-tabs">
                {products.map((product, idx) => (
                  <button
                    key={product.id}
                    type="button"
                    className={`glassframe-tab-pill ${activeIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <ProductIcon
                      name={product.iconKey}
                      variant={activeIdx === idx ? 'solid' : 'light'}
                      size="sm"
                    />
                    <span>{product.shortLabel}</span>
                  </button>
                ))}
              </div>

              <div className="glassframe-controls">
                <button
                  type="button"
                  className="circle-ctrl-btn"
                  onClick={() => stepProduct(-1)}
                  aria-label="Previous product"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="circle-ctrl-btn"
                  onClick={() => stepProduct(1)}
                  aria-label="Next product"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-pill-blue btn-sm"
                  onClick={() => onNavigate(`/products/${activeProduct.slug}`)}
                >
                  Full Product Page
                </button>
              </div>
            </div>

            <div className="glassframe-stage hero-stage-card" key={activeProduct.id}>
              <div className="hero-stage-grid">
                <div>
                  <span className="stage-badge">
                    {activeProduct.isFlagship ? '★ ' : ''}
                    {activeProduct.badge}
                  </span>
                  <h3 style={{ fontSize: 'clamp(1.45rem, 2.3vw, 2rem)', color: '#032d60', marginBottom: 10 }}>
                    {activeProduct.name} — {activeProduct.tagline}
                  </h3>
                  <p style={{ fontSize: 15, color: '#3e4e63', margin: '0 0 20px' }}>
                    {activeProduct.summary}
                  </p>

                  <div className="stage-metrics-grid">
                    {activeProduct.metrics.map((m) => (
                      <div key={m.label} className="stage-metric-tile">
                        <div className="stage-metric-value">{m.value}</div>
                        <div className="stage-metric-label">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="stage-workflow-box">
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#08e3cc', letterSpacing: '0.07em' }}>
                    LIVE WORKFLOW PREVIEW
                  </div>
                  {activeProduct.steps.slice(0, 3).map((step) => (
                    <div key={step.title} className="stage-step-row">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
                        <CheckCircle2 size={15} color="#08e3cc" style={{ flexShrink: 0 }} />
                        <span>{step.title}</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.82)', marginTop: 4 }}>
                        {step.detail}
                      </div>
                    </div>
                  ))}

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 4 }}>
                    <button
                      type="button"
                      className="btn btn-pill-white btn-sm"
                      onClick={() => onNavigate(`/products/${activeProduct.slug}`)}
                    >
                      Read Full Details <ArrowRight size={14} />
                    </button>
                    <button
                      type="button"
                      className="btn btn-pill-glass btn-sm"
                      onClick={() => onAskAi?.(`How does ${activeProduct.name} work for my company?`)}
                    >
                      Ask Ayurrishi AI
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Capabilities Marquee */}
      <div className="hero-logos-band">
        <div className="container" style={{ marginBottom: 24 }}>
          <h2
            style={{
              color: '#ffffff',
              fontSize: 'clamp(1.4rem, 2.3vw, 2rem)',
              maxWidth: 780,
              margin: '0 auto',
            }}
          >
            Engineered for trust, speed, and zero-leakage revenue growth
          </h2>
        </div>

        <div style={{ overflow: 'hidden', position: 'relative' }}>
          <div className={`sf-marquee-track ${marqueePaused ? 'paused' : ''}`}>
            {repeatedStats.map((stat, idx) => (
              <span key={`${stat}-${idx}`} className="marquee-pill">
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#08e3cc' }} />
                {stat}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMarqueePaused(!marqueePaused)}
            aria-label={marqueePaused ? 'Play ticker' : 'Pause ticker'}
            className="marquee-pause-btn"
          >
            {marqueePaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} />}
          </button>
        </div>
      </div>

      <div className="arch-curve-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 84" preserveAspectRatio="none" style={{ width: '100%', height: 76, display: 'block' }}>
          <path d="M0,74 Q720,-24 1440,74 L1440,84 L0,84 Z" fill="#eff7ff" />
        </svg>
      </div>
    </section>
  );
}
