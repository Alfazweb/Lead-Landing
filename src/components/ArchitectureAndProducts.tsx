import { useEffect, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface ArchitectureAndProductsProps {
  onOpenTrial: () => void;
  onOpenDemo: () => void;
  onAskAi: (prompt: string) => void;
}

export function ArchitectureAndProducts({
  onOpenTrial,
  onOpenDemo,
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
      {/* Sticky Stacking Core Systems Section */}
      <section id="solutions" className="systems-section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 820, margin: '0 auto' }}>
            <h2 style={{ fontSize: 'clamp(2.1rem, 3.8vw, 3.2rem)', color: '#032d60', lineHeight: 1.1 }}>
              Salesforce powers the{' '}
              <span style={{ color: '#022ac0' }}>Agentic Enterprise</span>
            </h2>
            <p style={{ fontSize: 17.5, color: '#24374e', margin: '14px auto 0', maxWidth: 700 }}>
              Agents handle the research, the validation, and the repetitive work — all within
              guardrails you control — so your people can focus on decisions only they can make.
            </p>
          </div>

          <div className="systems-layout">
            {/* Left Sticky Pill Switcher */}
            <aside className="systems-sidebar" aria-label="Core Systems">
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
                    style={{ width: 20, height: 20, objectFit: 'contain' }}
                  />
                  <span>{layer.shortLabel}</span>
                </button>
              ))}
            </aside>

            {/* Right Stacking Sticky Colored Cards (Tapered Pyramid Stack like salesforce.com) */}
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
                    {/* Top Bar: title appears cleanly ONLY when tucked behind the next stacked card */}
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
                              {layer.eyebrow.split('•')[1]?.trim() || 'Platform'}
                            </div>
                          )}
                        </div>
                        <img
                          src={layer.icon}
                          alt={layer.shortLabel}
                          style={{ width: isCollapsedBehind ? 28 : 36, height: isCollapsedBehind ? 28 : 36, objectFit: 'contain' }}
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
                            fontSize: 'clamp(1.75rem, 2.7vw, 2.45rem)',
                            lineHeight: 1.14,
                            marginBottom: 16,
                          }}
                        >
                          {layer.title}
                        </h3>
                        <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: 15.5, margin: '0 0 26px' }}>
                          {layer.desc}
                        </p>

                        <button
                          type="button"
                          className="btn btn-pill-white btn-sm"
                          onClick={() => onAskAi(`Explain ${layer.eyebrow}: ${layer.title}`)}
                        >
                          {layer.cta}
                          <ArrowUpRight size={16} />
                        </button>
                      </div>

                      <div>
                        <img
                          src={layer.screenImage}
                          alt={layer.title}
                          style={{ width: '100%', height: 'auto', display: 'block' }}
                        />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Open Ecosystem: Sky-Blue Outer + Royal-Blue Rounded Headless Toolkit Card */}
      <section className="ecosystem-sky-band">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 38px' }}>
            <h2 style={{ fontSize: 'clamp(2rem, 3.6vw, 3rem)', color: '#032d60', lineHeight: 1.12, marginBottom: 12 }}>
              Salesforce is open to every human, agent, and platform
            </h2>
            <p style={{ fontSize: 17, color: '#24374e', margin: 0 }}>
              When you build on Salesforce, you’re connected to the apps your business depends on, the
              infrastructure you’ve invested in, and the partners who know how to bring it all together.
            </p>
          </div>

          <div className="headless-royal-card">
            <div className="headless-hero-grid">
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#08e3cc', marginBottom: 10 }}>
                  Salesforce Headless Toolkit
                </div>
                <h3 style={{ color: '#ffffff', fontSize: 'clamp(1.75rem, 2.8vw, 2.5rem)', lineHeight: 1.14, marginBottom: 16 }}>
                  Bring Salesforce to every agent, app, and experience
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 15.5, marginBottom: 24 }}>
                  Salesforce becomes available wherever users build and work, grounded in your business
                  logic and governed everywhere.
                </p>
                <button type="button" className="btn btn-pill-white btn-sm" onClick={onOpenTrial}>
                  Explore Headless Toolkit
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenDemo}
                style={{
                  position: 'relative',
                  border: '1px solid rgba(255,255,255,0.22)',
                  borderRadius: 18,
                  overflow: 'hidden',
                  padding: 0,
                  background: '#00156b',
                }}
              >
                <video
                  muted
                  loop
                  playsInline
                  poster="https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__headless-platform.webp"
                  onMouseEnter={(e) => void e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => {
                    e.currentTarget.pause();
                    e.currentTarget.currentTime = 0;
                  }}
                  style={{ width: '100%', display: 'block', aspectRatio: '16 / 9', objectFit: 'cover' }}
                >
                  <source
                    src="https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-headless-demo.webm"
                    type="video/webm"
                  />
                  <source
                    src="https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-headless-demo.mp4"
                    type="video/mp4"
                  />
                </video>
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'rgba(0, 15, 65, 0.25)',
                  }}
                >
                  <span
                    style={{
                      width: 58,
                      height: 58,
                      borderRadius: '50%',
                      background: 'rgba(15, 23, 42, 0.78)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Play size={22} fill="currentColor" />
                  </span>
                </div>
              </button>
            </div>

            <div style={{ textAlign: 'center', marginTop: 42 }}>
              <h4 style={{ color: '#fff', fontSize: 19 }}>Integrate with your AI of choice</h4>
              <div className="ai-choice-pills">
                {SITE_CONFIG.headlessApps.map((app) => (
                  <div key={app.name} className="ai-choice-pill">
                    <img src={app.src} alt={app.name} />
                  </div>
                ))}
              </div>
            </div>

            <div className="headless-pillars-grid">
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7fd1ff', letterSpacing: '0.06em', marginBottom: 6 }}>
                  /BUILD
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>Build with any coding agent</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Connect tools like Cursor and Claude Code directly to Salesforce with native MCPs,
                  APIs, Skills, and CLI commands.
                </p>
              </div>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7fd1ff', letterSpacing: '0.06em', marginBottom: 6 }}>
                  &lt;DEPLOY&gt;
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>Deploy anywhere users work</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Deploy experiences across every surface. Build once and deliver to Slack, web,
                  mobile, and third-party apps without rebuilding.
                </p>
              </div>
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#7fd1ff', letterSpacing: '0.06em', marginBottom: 6 }}>
                  &#123;GOVERN&#125;
                </div>
                <h4 style={{ color: '#fff', fontSize: 17, marginBottom: 8 }}>Govern with inherited trust and security</h4>
                <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 14, margin: 0 }}>
                  Extend Salesforce with enterprise-grade trust built in. Every experience inherits
                  identity, permissions, compliance, and observability.
                </p>
              </div>
            </div>

            <div className="headless-quote-box">
              <div style={{ fontSize: 32, lineHeight: 1, color: '#7fd1ff', marginBottom: 8 }}>“</div>
              <p style={{ fontSize: 19, fontWeight: 700, color: '#fff', margin: '0 0 12px', lineHeight: 1.4 }}>
                With headless capabilities, our teams get the work done directly inside the tools they
                use everyday, while Salesforce powers the entire business seamlessly in the background.
              </p>
              <div style={{ fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.86)' }}>
                Andrew Russo • Enterprise Architect
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
