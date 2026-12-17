import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface ArchitectureAndProductsProps {
  onOpenTrial: () => void;
  onOpenDemo: () => void;
  onAskAi: (prompt: string) => void;
}

export function ArchitectureAndProducts({
  onOpenTrial,
  onAskAi,
}: ArchitectureAndProductsProps) {
  const [activeLayerIdx, setActiveLayerIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      let current = 0;
      SITE_CONFIG.platformLayers.forEach((layer, idx) => {
        const el = document.getElementById(`system-${layer.id}`);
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
      {/* Sticky Tapered Pyramid Stack of Global Ai Ayurrishi Products */}
      <section id="solutions" className="systems-section">
        <div className="systems-container">
          <div style={{ textAlign: 'center', maxWidth: 860, margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)', color: '#032d60', lineHeight: 1.1 }}>
              {SITE_CONFIG.brand.name} powers your{' '}
              <span style={{ color: '#022ac0' }}>AI Business Autopilot</span>
            </h2>
            <p style={{ fontSize: 17.5, color: '#24374e', margin: '14px auto 0', maxWidth: 740 }}>
              Stop buying isolated AI tools your staff refuses to use. Embed AI directly into Calls,
              WhatsApp, Email, Employee Task Tracking, and CRM — with zero coding required.
            </p>
          </div>

          <div className="systems-layout">
            {/* Left Sticky Pill Switcher */}
            <aside className="systems-sidebar" aria-label="Product Modules">
              {SITE_CONFIG.platformLayers.map((layer, idx) => (
                <button
                  key={layer.id}
                  type="button"
                  className={`systems-nav-pill ${activeLayerIdx === idx ? 'active' : ''}`}
                  onClick={() => jumpToLayer(idx, layer.id)}
                >
                  <img
                    src={layer.icon}
                    alt=""
                    style={{ width: 28, height: 28, objectFit: 'contain' }}
                  />
                  <span>{layer.shortLabel}</span>
                </button>
              ))}
            </aside>

            {/* Right Tapered Pyramid Sticky Colored Cards */}
            <div className="systems-cards-stack">
              {SITE_CONFIG.platformLayers.map((layer, index) => {
                const isCollapsedBehind = index < activeLayerIdx;
                const depthBehind = Math.max(0, activeLayerIdx - index);
                const cardScale = isCollapsedBehind ? 1 - depthBehind * 0.032 : 1;
                return (
                  <article
                    key={layer.id}
                    id={`system-${layer.id}`}
                    className="sticky-system-card"
                    style={{
                      background: layer.gradient,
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
                        {layer.title}
                      </span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div style={{ textAlign: 'right', lineHeight: 1.2 }}>
                          <div style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>
                            {layer.shortLabel}
                          </div>
                          {!isCollapsedBehind && (
                            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)' }}>
                              {layer.eyebrow.split('•')[1]?.trim() || 'Autopilot Module'}
                            </div>
                          )}
                        </div>
                        <img
                          src={layer.icon}
                          alt={layer.shortLabel}
                          style={{
                            width: isCollapsedBehind ? 28 : 36,
                            height: isCollapsedBehind ? 28 : 36,
                            objectFit: 'contain',
                          }}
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
                            fontSize: 'clamp(1.7rem, 2.5vw, 2.35rem)',
                            lineHeight: 1.14,
                            marginBottom: 14,
                          }}
                        >
                          {layer.title}
                        </h3>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15.5, margin: '0 0 18px' }}>
                          {layer.desc}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 22 }}>
                          {layer.highlights.map((h) => (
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

                        <button
                          type="button"
                          className="btn btn-pill-white btn-sm"
                          onClick={() => onAskAi(`Tell me how ${layer.shortLabel} works and pricing.`)}
                        >
                          {layer.cta}
                          <ArrowUpRight size={16} />
                        </button>
                      </div>

                      {/* Live Command Card Visual matching Global Ai Ayurrishi Deck */}
                      <div
                        style={{
                          background: 'rgba(4, 15, 45, 0.48)',
                          border: '1px solid rgba(255,255,255,0.22)',
                          borderRadius: 20,
                          padding: 22,
                          backdropFilter: 'blur(12px)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            marginBottom: 14,
                            paddingBottom: 10,
                            borderBottom: '1px solid rgba(255,255,255,0.14)',
                          }}
                        >
                          <span style={{ fontSize: 13, fontWeight: 700, color: '#08e3cc' }}>
                            {layer.visualTitle}
                          </span>
                          <span style={{ fontSize: 11.5, fontWeight: 700, color: '#a6f4c5' }}>
                            ● Live Sync
                          </span>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                          {layer.visualRows.map((row) => (
                            <div
                              key={row.label}
                              style={{
                                background: 'rgba(255,255,255,0.08)',
                                borderRadius: 12,
                                padding: '10px 14px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                gap: 12,
                              }}
                            >
                              <div>
                                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#fff' }}>
                                  {row.label}
                                </div>
                                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.78)' }}>
                                  {row.value}
                                </div>
                              </div>
                              <span
                                style={{
                                  fontSize: 11,
                                  fontWeight: 700,
                                  background: 'rgba(8, 227, 204, 0.18)',
                                  color: '#08e3cc',
                                  padding: '4px 10px',
                                  borderRadius: 9999,
                                  whiteSpace: 'nowrap',
                                }}
                              >
                                {row.status}
                              </span>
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

      {/* Connected Operating Core & One-Click ERP/CRM Integration */}
      <section className="ecosystem-sky-band">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto 38px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', color: '#032d60', lineHeight: 1.12, marginBottom: 12 }}>
              One Connected AI Business System
            </h2>
            <p style={{ fontSize: 17, color: '#24374e', margin: 0 }}>
              From first conversation to daily employee execution, every workflow connects seamlessly
              with your existing ERP and CRM in minutes.
            </p>
          </div>

          <div className="headless-royal-card">
            <div className="headless-hero-grid">
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#08e3cc', marginBottom: 10 }}>
                  ONE-CLICK INTEGRATION • ZERO CODING REQUIRED
                </div>
                <h3 style={{ color: '#ffffff', fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', lineHeight: 1.14, marginBottom: 16 }}>
                  Plug into SAP, Tally, Zoho, Salesforce, Meta &amp; WhatsApp
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 15.5, marginBottom: 24 }}>
                  Clean bi-directional sync gives founders, sales, marketing, HR, and operations a
                  single real-time source of truth without switching dashboards.
                </p>
                <button type="button" className="btn btn-pill-white btn-sm" onClick={onOpenTrial}>
                  Book 1:1 Business Kundali (₹999)
                </button>
              </div>

              <div
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 20,
                  padding: 26,
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: '#08e3cc', marginBottom: 12 }}>
                  CONNECTED CHANNELS &amp; ERPs
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
                  {SITE_CONFIG.integrations.map((intg) => (
                    <div
                      key={intg.name}
                      style={{
                        background: 'rgba(0, 20, 75, 0.55)',
                        border: '1px solid rgba(127, 209, 255, 0.25)',
                        borderRadius: 12,
                        padding: '11px 14px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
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
                  01 / CAPTURE &amp; QUALIFY
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>AI handles repetitive first-level calls</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Qualifies thousands of Meta, Google &amp; form leads in 32+ Indian languages within 10 seconds.
                </p>
              </div>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7fd1ff', letterSpacing: '0.06em', marginBottom: 6 }}>
                  02 / EXECUTE &amp; TRACK
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>Daily Task AI-Tracker &amp; Auto-Calls</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Tracks attendance, geo-location &amp; tasks — auto-calling employees and alerting managers on WhatsApp.
                </p>
              </div>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7fd1ff', letterSpacing: '0.06em', marginBottom: 6 }}>
                  03 / REPORT &amp; PROTECT
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>Daily &amp; Weekly Founder Reports</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Ask your AI WhatsApp Agent anytime for live leads, pending follow-ups, and payment recovery.
                </p>
              </div>
            </div>

            <div className="headless-quote-box">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#08e3cc', fontWeight: 700, fontSize: 13, marginBottom: 8 }}>
                <Sparkles size={15} />
                <span>FOUNDER PRINCIPLE</span>
              </div>
              <p style={{ fontSize: 19, fontWeight: 700, color: '#fff', margin: '0 0 10px', lineHeight: 1.4 }}>
                “Start small. Automate repetition. Keep human judgment. Your next step is not another
                AI tool — it is one connected workflow your whole team will use.”
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 13.5, color: 'rgba(255,255,255,0.86)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={14} color="#08e3cc" /> Less repetitive work
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={14} color="#08e3cc" /> Faster response
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={14} color="#08e3cc" /> Better lead quality
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={14} color="#08e3cc" /> Real-time accountability
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
