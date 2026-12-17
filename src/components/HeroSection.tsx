import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { DemoTourItem, SITE_CONFIG } from '../data/siteConfig';

interface HeroSectionProps {
  onOpenTrial: () => void;
  onOpenDemo: (tour?: DemoTourItem) => void;
  onAskAi?: (prompt: string) => void;
}

export function HeroSection({ onOpenTrial, onOpenDemo }: HeroSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeTour = SITE_CONFIG.demoTours[activeIdx] || SITE_CONFIG.demoTours[0];
  const repeatedLogos = [...SITE_CONFIG.customerLogos, ...SITE_CONFIG.customerLogos];

  const stepTour = (dir: -1 | 1) => {
    setActiveIdx((prev) => (prev + dir + SITE_CONFIG.demoTours.length) % SITE_CONFIG.demoTours.length);
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play().catch(() => {});
      setPaused(false);
    } else {
      v.pause();
      setPaused(true);
    }
  };

  return (
    <section id="top" className="royal-hero-band">
      <div className="container">
        <h1 className="royal-hero-headline">
          {SITE_CONFIG.hero.headlineTop}
          <br />
          <strong className="royal-hero-cyan">{SITE_CONFIG.hero.headlineHighlight}</strong>
        </h1>

        <p className="royal-hero-sub">{SITE_CONFIG.hero.subtitle}</p>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 14, marginBottom: 46 }}>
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
          See what’s possible when every part of your business works together
        </h2>

        {/* Exact Salesforce Glassframe Interactive Demo Stage */}
        <div className="glassframe-wrap">
          <svg
            className="spark-left"
            width="64"
            height="64"
            viewBox="0 0 64 64"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M28 4C29.5 19.5 34.5 24.5 50 26C34.5 27.5 29.5 32.5 28 48C26.5 32.5 21.5 27.5 6 26C21.5 24.5 26.5 19.5 28 4Z"
              fill="#FFE033"
            />
            <path
              d="M48 38C49 45.5 51.5 48 59 49C51.5 50 49 52.5 48 60C47 52.5 44.5 50 37 49C44.5 48 47 45.5 48 38Z"
              fill="#FFE033"
            />
          </svg>

          <svg
            className="spark-right"
            width="52"
            height="52"
            viewBox="0 0 52 52"
            fill="none"
            aria-hidden="true"
          >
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
                    onClick={() => {
                      setActiveIdx(idx);
                      setPaused(false);
                    }}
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
                  aria-label="Previous demo"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="circle-ctrl-btn"
                  onClick={() => stepTour(1)}
                  aria-label="Next demo"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  type="button"
                  className="circle-ctrl-btn"
                  onClick={togglePlay}
                  aria-label={paused ? 'Play demo' : 'Pause demo'}
                >
                  {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} />}
                </button>
                <button
                  type="button"
                  className="btn btn-pill-blue btn-sm"
                  onClick={() => onOpenDemo(activeTour)}
                >
                  Watch all demos
                </button>
              </div>
            </div>

            <div className="glassframe-stage">
              <video
                ref={videoRef}
                key={activeTour.id}
                autoPlay
                muted
                loop
                playsInline
                poster={activeTour.poster}
              >
                <source src={activeTour.videoWebm} type="video/webm" />
                <source src={activeTour.videoMp4} type="video/mp4" />
              </video>

              <button
                type="button"
                className="glassframe-details-btn"
                onClick={() => onOpenDemo(activeTour)}
              >
                Details
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Logos Marquee inside Royal Blue Band */}
      <div className="hero-logos-band">
        <div className="container" style={{ marginBottom: 30 }}>
          <h2
            style={{
              color: '#ffffff',
              fontSize: 'clamp(1.6rem, 2.7vw, 2.3rem)',
              maxWidth: 740,
              margin: '0 auto',
            }}
          >
            Customers of every size, business, and industry succeed with Salesforce
          </h2>
        </div>

        <div style={{ overflow: 'hidden', position: 'relative' }}>
          <div className={`sf-marquee-track ${marqueePaused ? 'paused' : ''}`}>
            {repeatedLogos.map((logo, idx) => (
              <img key={`${logo.name}-${idx}`} src={logo.src} alt={logo.name} />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMarqueePaused(!marqueePaused)}
            aria-label={marqueePaused ? 'Play logos' : 'Pause logos'}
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

      {/* Signature Upward Smooth Arch into Light Ice-Blue Systems Section */}
      <div className="arch-curve-bottom" aria-hidden="true">
        <svg viewBox="0 0 1440 84" preserveAspectRatio="none" style={{ width: '100%', height: 76, display: 'block' }}>
          <path d="M0,74 Q720,-24 1440,74 L1440,84 L0,84 Z" fill="#eff7ff" />
        </svg>
      </div>
    </section>
  );
}
