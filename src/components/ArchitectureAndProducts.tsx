import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { ProductIcon } from './ProductIcon';

interface ArchitectureAndProductsProps {
  onOpenInquiry: (productInterest?: string) => void;
  onNavigate: (path: string) => void;
  onAskAi: (prompt: string) => void;
}

export function ArchitectureAndProducts({
  onOpenInquiry,
  onNavigate,
  onAskAi,
}: ArchitectureAndProductsProps) {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      let current = 0;
      SITE_CONFIG.products.forEach((product, idx) => {
        const el = document.getElementById(`system-${product.id}`);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 + idx * 42) {
            current = idx;
          }
        }
      });
      setActiveLayerIdx(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpToLayer = (idx: number, id: string) => {
    setActiveLayerIdx(idx);
    const el = document.getElementById(`system-${id}`);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - (96 + idx * 42);
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <>
      <section id="solutions" className="systems-section">
        <div className="systems-container">
          <div style={{ textAlign: 'center', maxWidth: 860, margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 3.1rem)', color: '#032d60', lineHeight: 1.1 }}>
              Our 5 Unique AI Products under{' '}
              <span style={{ color: '#022ac0' }}>{SITE_CONFIG.brand.name}</span>
            </h2>
            <p style={{ fontSize: 17, color: '#24374e', margin: '14px auto 0', maxWidth: 760 }}>
              Every product works independently or as one connected operating system. Click any module
              to open its full product page and workflow breakdown.
            </p>
          </div>

          <div className="systems-layout">
            <aside className="systems-sidebar" aria-label="Product Suite">
              {SITE_CONFIG.products.map((product, idx) => (
                <button
                  key={product.id}
                  type="button"
                  className={`systems-nav-pill ${activeLayerIdx === idx ? 'active' : ''}`}
                  onClick={() => jumpToLayer(idx, product.id)}
                >
                  <ProductIcon
                    name={product.iconKey}
                    variant={activeLayerIdx === idx ? 'solid' : 'light'}
                    size="md"
                  />
                  <span>{product.shortLabel}</span>
                </button>
              ))}
            </aside>

            <div className="systems-cards-stack">
              {SITE_CONFIG.products.map((product, index) => {
                const isCollapsedBehind = index < activeLayerIdx;
                const depthBehind = Math.max(0, activeLayerIdx - index);
                const cardScale = isCollapsedBehind ? 1 - depthBehind * 0.032 : 1;
                return (
                  <article
                    key={product.id}
                    id={`system-${product.id}`}
                    className="sticky-system-card"
                    style={{
                      background: product.gradient,
                      top: `${94 + index * 42}px`,
                      zIndex: index + 1,
                      transform: `scale(${cardScale})`,
                    }}
                  >
                    <div className="sticky-card-strip">
                      <span
                        style={{
                          fontSize: 15,
                          fontWeight: 700,
                          color: '#ffffff',
                          opacity: isCollapsedBehind ? 1 : 0,
                          transition: 'opacity 0.2s ease',
                        }}
                      >
                        {product.name} — {product.tagline}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ textAlign: 'right', lineHeight: 1.2 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>
                            {product.name}
                          </div>
                          {!isCollapsedBehind && (
                            <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.8)' }}>
                              {product.badge}
                            </div>
                          )}
                        </div>
                        <ProductIcon
                          name={product.iconKey}
                          variant="glass"
                          size={isCollapsedBehind ? 'sm' : 'lg'}
                        />
                      </div>
                    </div>

                    <div
                      className="sticky-card-grid"
                      style={{ opacity: isCollapsedBehind ? 0 : 1 }}
                    >
                      <div>
                        <h3
                          style={{
                            color: '#ffffff',
                            fontSize: 'clamp(1.6rem, 2.4vw, 2.25rem)',
                            lineHeight: 1.15,
                            marginBottom: 12,
                          }}
                        >
                          {product.headline}
                        </h3>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15.5, margin: '0 0 18px' }}>
                          {product.summary}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
                          {product.highlights.map((h) => (
                            <span
                              key={h}
                              style={{
                                fontSize: 12.5,
                                fontWeight: 700,
                                background: 'rgba(255,255,255,0.14)',
                                border: '1px solid rgba(255,255,255,0.24)',
                                padding: '5px 12px',
                                borderRadius: 9999,
                              }}
                            >
                              ✓ {h}
                            </span>
                          ))}
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                          <button
                            type="button"
                            className="btn btn-pill-white btn-sm"
                            onClick={() => onNavigate(`/products/${product.slug}`)}
                          >
                            {product.ctaLabel}
                            <ArrowUpRight size={16} />
                          </button>
                          <button
                            type="button"
                            className="btn btn-pill-glass btn-sm"
                            onClick={() => onOpenInquiry(product.name)}
                          >
                            Request Demo
                          </button>
                        </div>
                      </div>

                      <div className="system-visual-box">
                        <div className="system-visual-head">
                          <span style={{ fontSize: 13, fontWeight: 700, color: '#08e3cc' }}>
                            {product.visualTitle}
                          </span>
                          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#a6f4c5' }}>
                            ● Live Sync
                          </span>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {product.visualRows.map((row) => (
                            <div key={row.label} className="system-visual-row">
                              <div>
                                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#fff' }}>
                                  {row.label}
                                </div>
                                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)' }}>
                                  {row.value}
                                </div>
                              </div>
                              <span className="system-status-pill">{row.status}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Connected Ecosystem Card */}
      <section className="ecosystem-sky-band">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto 38px' }}>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.85rem)', color: '#032d60', lineHeight: 1.12, marginBottom: 12 }}>
              How Our Flagship LeadClose AI Closes Payments Automatically
            </h2>
            <p style={{ fontSize: 16.5, color: '#24374e', margin: 0 }}>
              From Meta Ad click to Razorpay payment — plus AI WhatsApp closing, AI dead-lead calling
              recovery, and live founder WhatsApp updates.
            </p>
          </div>

          <div className="headless-royal-card">
            <div className="headless-hero-grid">
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#08e3cc', marginBottom: 10 }}>
                  META • RAZORPAY • WHATSAPP • AI RECOVERY CALLING
                </div>
                <h3 style={{ color: '#ffffff', fontSize: 'clamp(1.7rem, 2.7vw, 2.4rem)', lineHeight: 1.15, marginBottom: 14 }}>
                  Zero Cold Leads. Zero Missed Payments. Total Owner Visibility.
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 15.5, marginBottom: 24 }}>
                  Your Customer AI WhatsApp Agent engages buyers and collects Razorpay payments. Any
                  dead or failed lead gets automatically called by our AI Recovery Caller — while your
                  Owner AI Assistant updates you live on WhatsApp.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <button
                    type="button"
                    className="btn btn-pill-white btn-sm"
                    onClick={() => onNavigate('/products/leadclose-ai')}
                  >
                    Read LeadClose AI Architecture <ArrowRight size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-pill-glass btn-sm"
                    onClick={() => onAskAi('How does LeadClose AI recover dead and failed leads?')}
                  >
                    Ask Ayurrishi AI
                  </button>
                </div>
              </div>

              <div className="integrations-panel">
                <div style={{ fontSize: 12, fontWeight: 700, color: '#08e3cc', marginBottom: 12 }}>
                  CONNECTED CHANNELS &amp; ERPs
                </div>
                <div className="integrations-mini-grid">
                  {SITE_CONFIG.integrations.map((intg) => (
                    <div key={intg.name} className="integration-mini-tile">
                      <span style={{ fontWeight: 700, fontSize: 13.5 }}>{intg.name}</span>
                      <span style={{ fontSize: 11, color: '#08e3cc', fontWeight: 700 }}>{intg.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="headless-pillars-grid" style={{ marginTop: 40 }}>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7fd1ff', letterSpacing: '0.06em', marginBottom: 6 }}>
                  01 / AI CUSTOMER WHATSAPP
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>Chats &amp; Collects Razorpay Payments</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Answers product questions instantly on WhatsApp, shares Razorpay links, and confirms successful orders 24/7.
                </p>
              </div>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7fd1ff', letterSpacing: '0.06em', marginBottom: 6 }}>
                  02 / AI RECOVERY CALLING
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>Revives Dead &amp; Failed Leads</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Automatically calls dropped leads or failed payment prospects to resolve doubts and guide them back to checkout.
                </p>
              </div>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7fd1ff', letterSpacing: '0.06em', marginBottom: 6 }}>
                  03 / AI OWNER WHATSAPP
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>Live Founder Sales Briefings</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Founders receive instant WhatsApp updates on sales, new leads, recovered payments, and pipeline health anytime.
                </p>
              </div>
            </div>

            <div className="headless-quote-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#08e3cc', fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                <Sparkles size={15} />
                <span>FOUNDER PRINCIPLE</span>
              </div>
              <p style={{ fontSize: 18.5, fontWeight: 700, color: '#fff', margin: '0 0 12px', lineHeight: 1.45 }}>
                “Start focused. Automate repetition. Keep human judgment. Build one connected AI
                operating system your team and customers naturally trust.”
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 13.5, color: 'rgba(255,255,255,0.86)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={14} color="#08e3cc" /> No hidden pricing surprises
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={14} color="#08e3cc" /> Tailored to your business turnover
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={14} color="#08e3cc" /> Works inside WhatsApp &amp; phone
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={14} color="#08e3cc" /> Dedicated onboarding support
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
