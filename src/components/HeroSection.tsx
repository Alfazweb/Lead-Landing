import { useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Pause, Play, Sparkles } from 'lucide-react';
import { DemoTourItem, SITE_CONFIG } from '../data/siteConfig';

interface HeroSectionProps {
  onOpenTrial: () => void;
  onOpenDemo: (tour?: DemoTourItem) => void;
  onAskAi?: (prompt: string) => void;
}

export function HeroSection({ onOpenTrial, onOpenDemo, onAskAi }: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [marqueePaused, setMarqueePaused] = useState(false);

  const activeTour = SITE_CONFIG.demoTours[activeIdx] || SITE_CONFIG.demoTours[0];
  const repeatedStats = [...SITE_CONFIG.highlightStats, ...SITE_CONFIG.highlightStats];

  const stepTour = (dir: -1 | 1) => {
    setActiveIdx((prev) => (prev + dir + SITE_CONFIG.demoTours.length) % SITE_CONFIG.demoTours.length);
  };

  return (
    <section id="top" className="royal-hero-band">
      <div className="container">
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            background: 'rgba(255,255,255,0.12)',
            border: '1px solid rgba(255,255,255,0.28)',
            borderRadius: 9999,
            padding: '6px 16px',
            fontSize: 13,
            fontWeight: 700,
            color: '#08e3cc',
            marginBottom: 18,
          }}
        >
          <Sparkles size={14} />
          <span>{SITE_CONFIG.brand.name} • AI Business Autopilot for MSME &amp; Mid-Size Founders</span>
        </div>

        <h1 className="royal-hero-headline">
          {SITE_CONFIG.hero.headlineTop}{' '}
          <strong className="royal-hero-cyan">{SITE_CONFIG.hero.headlineHighlight}</strong>
        </h1>

        <p className="royal-hero-sub">{SITE_CONFIG.hero.subtitle}</p>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 44 }}>
          <button type="button" className="btn btn-pill-white" onClick={onOpenTrial}>
            {SITE_CONFIG.hero.primaryCta}
          </button>
          <button
            type="button"
            className="btn btn-pill-glass"
            onClick={() => onOpenDemo(activeTour)}
          >
            {SITE_CONFIG.hero.secondaryCta}
          </button>
        </div>

        <h2
          style={{
            color: '#ffffff',
            fontSize: 'clamp(1.45rem, 2.5vw, 2.05rem)',
            marginBottom: 22,
          }}
        >
          One connected AI system across Calls, WhatsApp, Email, CRM &amp; Staff Accountability
        </h2>

        {/* Interactive Glassframe Product Showcase Stage */}
        <div className="glassframe-wrap">
          <svg className="spark-left" width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            <path
              d="M28 4C29.5 19.5 34.5 24.5 50 26C34.5 27.5 29.5 32.5 28 48C26.5 32.5 21.5 27.5 6 26C21.5 24.5 26.5 19.5 28 4Z"
              fill="#FFE033"
            />
            <path
              d="M48 38C49 45.5 51.5 48 59 49C51.5 50 49 52.5 48 60C47 52.5 44.5 50 37 49C44.5 48 47 45.5 48 38Z"
              fill="#FFE033"
            />
          </svg>

          <svg className="spark-right" width="52" height="52" viewBox="0 0 52 52" fill="none" aria-hidden="true">
            <path
              d="M26 4C27.5 18 32 22.5 46 24C32 25.5 27.5 30 26 44C24.5 30 20 25.5 6 24C20 22.5 24.5 18 26 4Z"
              fill="#FFE033"
            />
          </svg>

          <div className="glassframe-shell">
            <div className="glassframe-topbar">
              <div className="glassframe-tabs">
                {SITE_CONFIG.demoTours.map((tour, idx) => (
                  <button
                    key={tour.id}
                    type="button"
                    className={`glassframe-tab-pill ${activeIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    <img src={tour.icon} alt="" style={{ width: 18, height: 18 }} />
                    <span>{tour.product}</span>
                  </button>
                ))}
              </div>

              <div className="glassframe-controls">
                <button
                  type="button"
                  className="circle-ctrl-btn"
                  onClick={() => stepTour(-1)}
                  aria-label="Previous module"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="circle-ctrl-btn"
                  onClick={() => stepTour(1)}
                  aria-label="Next module"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-pill-blue btn-sm"
                  onClick={() => onOpenDemo(activeTour)}
                >
                  Explore all modules
                </button>
              </div>
            </div>

            {/* Live Interactive Product Stage matching Global Ai Ayurrishi PPT */}
            <div
              className="glassframe-stage"
              key={activeTour.id}
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #f2f8ff 100%)',
                color: '#032d60',
                padding: '32px 36px',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                aspectRatio: 'auto',
                minHeight: 400,
                animation: 'fadeInSlide 0.25s ease',
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.05fr 0.95fr',
                  gap: 28,
                  alignItems: 'center',
                }}
              >
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: 11.5,
                      fontWeight: 800,
                      letterSpacing: '0.07em',
                      color: '#0176d3',
                      background: '#eaf5fe',
                      padding: '4px 12px',
                      borderRadius: 9999,
                      marginBottom: 12,
                    }}
                  >
                    {activeTour.badge}
                  </span>
                  <h3 style={{ fontSize: 'clamp(1.45rem, 2.4vw, 2.05rem)', color: '#032d60', marginBottom: 12 }}>
                    {activeTour.headline}
                  </h3>
                  <p style={{ fontSize: 15.5, color: '#3e4e63', margin: '0 0 22px' }}>
                    {activeTour.summary}
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
                    {activeTour.metrics.map((m) => (
                      <div
                        key={m.label}
                        style={{
                          background: '#fff',
                          border: '1px solid #d8e6f3',
                          borderRadius: 14,
                          padding: '12px 16px',
                        }}
                      >
                        <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 800, color: '#022ac0', lineHeight: 1.1 }}>
                          {m.value}
                        </div>
                        <div style={{ fontSize: 12.5, color: '#536275', fontWeight: 600, marginTop: 4 }}>
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    background: '#032d60',
                    color: '#fff',
                    borderRadius: 20,
                    padding: 24,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    boxShadow: '0 16px 36px rgba(3, 45, 96, 0.2)',
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#08e3cc', letterSpacing: '0.07em' }}>
                    LIVE WORKFLOW EXECUTION
                  </div>
                  {activeTour.steps.map((step) => (
                    <div
                      key={step.title}
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        border: '1px solid rgba(255,255,255,0.14)',
                        borderRadius: 12,
                        padding: '12px 14px',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
                        <CheckCircle2 size={15} color="#08e3cc" />
                        <span>{step.title}</span>
                      </div>
                      <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.82)', marginTop: 4 }}>
                        {step.detail}
                      </div>
                    </div>
                  ))}

                  <div style={{ display: 'flex', gap: 10, marginTop: 4 }}>
                    <button
                      type="button"
                      className="btn btn-pill-white btn-sm"
                      onClick={() => onAskAi?.(`How does ${activeTour.product} work for my company?`)}
                    >
                      Ask Ayurrishi AI
                    </button>
                    <button
                      type="button"
                      className="btn btn-pill-glass btn-sm"
                      onClick={() => onOpenDemo(activeTour)}
                    >
                      <Play size={13} fill="currentColor" /> Full Details
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metrics & Capabilities Marquee */}
      <div className="hero-logos-band">
        <div className="container" style={{ marginBottom: 26 }}>
          <h2
            style={{
              color: '#ffffff',
              fontSize: 'clamp(1.5rem, 2.5vw, 2.15rem)',
              maxWidth: 780,
              margin: '0 auto',
            }}
          >
            Built for speed, scale, and margin protection across every team
          </h2>
        </div>

        <div style={{ overflow: 'hidden', position: 'relative' }}>
          <div className={`sf-marquee-track ${marqueePaused ? 'paused' : ''}`}>
            {repeatedStats.map((stat, idx) => (
              <span
                key={`${stat}-${idx}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 10,
                  fontFamily: 'var(--font-display)',
                  fontSize: 19,
                  fontWeight: 800,
                  color: '#ffffff',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  padding: '10px 22px',
                  borderRadius: 9999,
                  whiteSpace: 'nowrap',
                }}
              >
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#08e3cc' }} />
                {stat}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMarqueePaused(!marqueePaused)}
            aria-label={marqueePaused ? 'Play ticker' : 'Pause ticker'}
            style={{
              position: 'absolute',
              right: 22,
              top: '50%',
              transform: 'translateY(-50%)',
              width: 32,
              height: 32,
              borderRadius: '50%',
              border: '1px solid rgba(255,255,255,0.45)',
              background: 'rgba(0, 32, 158, 0.72)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {marqueePaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} />}
          </button>
        </div>
      </div>

      {/* Smooth Upward Arch */}
      <div className="arch-curve-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 84" preserveAspectRatio="none" style={{ width: '100%', height: 76, display: 'block' }}>
          <path d="M0,74 Q720,-24 1440,74 L1440,84 L0,84 Z" fill="#eff7ff" />
        </svg>
      </div>
    </section>
  );
}
