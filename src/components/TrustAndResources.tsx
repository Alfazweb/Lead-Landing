import { useState } from 'react';
import { ArrowRight, ChevronDown, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface TrustAndResourcesProps {
  onOpenTrial: () => void;
  onOpenDemo: () => void;
  onAskAi: (prompt: string) => void;
}

export function TrustAndResources({
  onOpenTrial,
  onOpenDemo,
  onAskAi,
}: TrustAndResourcesProps) {
  const [activeStoryId, setActiveStoryId] = useState(SITE_CONFIG.customerStories[0].id);
  const [activeDeepDiveId, setActiveDeepDiveId] = useState(SITE_CONFIG.deepDiveTabs[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeStory =
    SITE_CONFIG.customerStories.find((s) => s.id === activeStoryId) || SITE_CONFIG.customerStories[0];
  const activeDeepDive =
    SITE_CONFIG.deepDiveTabs.find((t) => t.id === activeDeepDiveId) || SITE_CONFIG.deepDiveTabs[0];

  return (
    <>
      {/* Driven By Our Values */}
      <section
        style={{
          background: 'linear-gradient(155deg, #001e5b 0%, #032d60 65%, #014486 100%)',
          color: '#fff',
          padding: '80px 0',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 760, margin: '0 auto 42px' }} data-reveal>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#7fd1ff',
                textTransform: 'uppercase',
              }}
            >
              Driven by our values
            </span>
            <h2 style={{ color: '#fff', fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', margin: '10px 0 12px' }}>
              We believe values create value
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 16.5, margin: 0 }}>
              Our core values guide everything we do as a company and deliver trusted success for our
              customers.
            </p>
          </div>

          <div className="values-grid" data-reveal>
            {SITE_CONFIG.values.map((v) => (
              <div key={v.title} className="value-card">
                <ShieldCheck size={22} color="#7fd1ff" style={{ marginBottom: 12 }} />
                <h3 style={{ color: '#fff', fontSize: 18, marginBottom: 8 }}>{v.title}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(255,255,255,0.8)' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Customer Stories Carousel */}
      <section id="customers" style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 32px' }} data-reveal>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', marginBottom: 12 }}>
              Meet the customers who are building their Agentic Enterprise
            </h2>
            <p style={{ color: '#445468', fontSize: 16.5, margin: 0 }}>
              With people, agents, data, and apps working together, customers are saving time and
              accelerating growth.
            </p>
          </div>

          <div className="stories-tabs-bar">
            {SITE_CONFIG.customerStories.map((st) => (
              <button
                key={st.id}
                type="button"
                className={`story-tab-pill ${activeStoryId === st.id ? 'active' : ''}`}
                onClick={() => setActiveStoryId(st.id)}
              >
                {st.company}
              </button>
            ))}
          </div>

          <div className="story-showcase" key={activeStory.id} style={{ animation: 'fadeInSlide 0.3s ease' }}>
            <div>
              <img
                src={activeStory.logo}
                alt={activeStory.company}
                style={{ height: 42, width: 'auto', marginBottom: 18, objectFit: 'contain' }}
              />
              <h3 style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', marginBottom: 14 }}>
                {activeStory.headline}
              </h3>
              <p style={{ color: '#445468', fontSize: 16, marginBottom: 14 }}>{activeStory.desc}</p>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: '#032d60', marginBottom: 22 }}>
                {activeStory.leader}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button type="button" className="btn btn-pill-blue btn-sm" onClick={onOpenDemo}>
                  Watch product demos <ArrowRight size={15} />
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={onOpenTrial}>
                  Talk to an expert
                </button>
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg, #001c80 0%, #022ac0 100%)',
                color: '#fff',
                borderRadius: 20,
                textAlign: 'center',
                padding: 36,
                boxShadow: '0 16px 36px rgba(2, 42, 192, 0.25)',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(2.5rem, 4vw, 3.6rem)',
                  fontWeight: 800,
                  color: '#08e3cc',
                }}
              >
                {activeStory.stat}
              </div>
              <div style={{ fontSize: 16, fontWeight: 700, marginTop: 8 }}>
                Verified impact at {activeStory.company}
              </div>
              <button
                type="button"
                className="btn btn-pill-white btn-sm"
                style={{ marginTop: 22 }}
                onClick={() => onAskAi(`Summarize the ${activeStory.company} customer story.`)}
              >
                Ask Piper for full breakdown
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* G2 397 Grid Reports Leader Banner (oneup--left-image theme--light_gradient theme-light-blue-20) */}
      <section style={{ padding: '48px 0 72px', background: 'linear-gradient(180deg, #ffffff 0%, #eaf5fe 100%)' }}>
        <div className="container">
          <div
            className="g2-banner"
            style={{
              background: '#fff',
              color: '#032d60',
              border: '1px solid #d8e6f3',
              boxShadow: '0 14px 36px rgba(3, 45, 96, 0.08)',
              gridTemplateColumns: '0.85fr 1.15fr',
            }}
            data-reveal="scale"
          >
            <img
              src="https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__g2.webp"
              alt="G2 Grid Reports Leader"
              style={{ width: '100%', height: 'auto', borderRadius: 14, display: 'block' }}
            />
            <div>
              <h2 style={{ color: '#032d60', fontSize: 'clamp(1.6rem, 2.6vw, 2.25rem)', marginBottom: 14 }}>
                Salesforce recognised as a Leader across 397 G2 Grid® Reports
              </h2>
              <p style={{ color: '#445468', fontSize: 16, marginBottom: 22 }}>
                Salesforce leads the categories that define enterprise AI, from AI agent builders to
                customer support agents to AI SDRs. Independent analyst recognition reflects what
                enterprises rely on every day.
              </p>
              <button type="button" className="btn btn-pill-blue btn-sm" onClick={onOpenTrial}>
                Read the reports <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive Resources (theme--dark #032D60 with 3 Real Tabs) */}
      <section style={{ padding: '76px 0', background: '#032d60', color: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 28 }} data-reveal>
            <h2 style={{ color: '#fff', fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', marginBottom: 20 }}>
              Your Agentic Enterprise deep dive starts here
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              {SITE_CONFIG.deepDiveTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDeepDiveId(tab.id)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 999,
                    border: '1.5px solid rgba(255,255,255,0.35)',
                    background: activeDeepDiveId === tab.id ? '#fff' : 'rgba(255,255,255,0.08)',
                    color: activeDeepDiveId === tab.id ? '#032d60' : '#fff',
                    fontWeight: 700,
                    fontSize: 14,
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="resources-grid" key={activeDeepDive.id} style={{ animation: 'fadeInSlide 0.3s ease' }}>
            {activeDeepDive.cards.map((res) => (
              <article key={res.title} className="resource-tile">
                <div>
                  <img
                    src={res.img}
                    alt={res.title}
                    loading="lazy"
                    style={{ width: '100%', height: 170, objectFit: 'cover', display: 'block' }}
                  />
                  <div style={{ padding: 20 }}>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: '#0176d3',
                        letterSpacing: '0.07em',
                      }}
                    >
                      {res.tag}
                    </span>
                    <h3 style={{ fontSize: 17, marginTop: 6 }}>{res.title}</h3>
                  </div>
                </div>
                <div style={{ padding: '0 20px 20px' }}>
                  <button
                    type="button"
                    onClick={() => onAskAi(`Tell me about "${res.title}"`)}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      padding: 0,
                      color: '#0176d3',
                      fontWeight: 700,
                      fontSize: 14,
                    }}
                  >
                    {res.cta} →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section style={{ padding: '72px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 36 }} data-reveal>
            <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)' }}>
              Frequently Asked Questions
            </h2>
          </div>

          <div className="faq-list">
            {SITE_CONFIG.faqs.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className="faq-item">
                  <button
                    type="button"
                    className="faq-btn"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={20}
                      style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s',
                        flexShrink: 0,
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div style={{ padding: '0 24px 20px', color: '#445468', fontSize: 15.5, lineHeight: 1.65 }}>
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Salesforce Multi-Column Footer */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <img
              src={SITE_CONFIG.brand.logoFull}
              alt={SITE_CONFIG.brand.name}
              style={{ height: 44, width: 'auto', marginBottom: 16 }}
            />
            <p style={{ fontSize: 14, color: '#445468', maxWidth: 270, margin: '0 0 14px' }}>
              Call us at <strong>{SITE_CONFIG.brand.phone}</strong>
            </p>
            <button type="button" className="btn btn-outline btn-sm" onClick={onOpenTrial}>
              Start free trial
            </button>
          </div>

          {SITE_CONFIG.footerColumns.map((col) => (
            <div key={col.title}>
              <h4 style={{ fontSize: 15 }}>{col.title}</h4>
              <ul className="footer-links">
                {col.links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => {
                        if (link.toLowerCase().includes('trial')) onOpenTrial();
                        else onAskAi(`Tell me about ${link}`);
                      }}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="footer-bottom">
          <div
            className="container"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <div>
              © Copyright {new Date().getFullYear()} {SITE_CONFIG.brand.name}, Inc. All rights
              reserved.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
              <span>Legal</span>
              <span>Terms of Service</span>
              <span>Privacy Information</span>
              <span>Responsible Disclosure</span>
              <span>Trust</span>
              <span>Contact</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
