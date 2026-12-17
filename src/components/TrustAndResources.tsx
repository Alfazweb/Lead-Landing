import { useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Mail, Phone, ShieldCheck } from 'lucide-react';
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
  const [activeTierId, setActiveTierId] = useState(SITE_CONFIG.pricingTiers[0].id);
  const [activeDeepDiveId, setActiveDeepDiveId] = useState(SITE_CONFIG.deepDiveTabs[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [footerLogoErr, setFooterLogoErr] = useState(false);

  const activeTier =
    SITE_CONFIG.pricingTiers.find((t) => t.id === activeTierId) || SITE_CONFIG.pricingTiers[0];
  const activeDeepDive =
    SITE_CONFIG.deepDiveTabs.find((t) => t.id === activeDeepDiveId) || SITE_CONFIG.deepDiveTabs[0];

  return (
    <>
      {/* Firefighting vs AI Autopilot Contrast Pillars */}
      <section
        style={{
          background: 'linear-gradient(155deg, #001e5b 0%, #032d60 65%, #014486 100%)',
          color: '#fff',
          padding: '80px 0',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 820, margin: '0 auto 42px' }}>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: '#08e3cc',
                textTransform: 'uppercase',
              }}
            >
              OPERATIONAL CONTRAST
            </span>
            <h2 style={{ color: '#fff', fontSize: 'clamp(1.85rem, 3vw, 2.65rem)', margin: '10px 0 12px' }}>
              Move from owner-dependent firefighting to AI-Autopilot operations
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 16.5, margin: 0 }}>
              Replace 60+ founder hours/week and slow manual follow-ups with 24/7 digital execution
              that protects net margins.
            </p>
          </div>

          <div className="values-grid">
            {SITE_CONFIG.contrastPillars.map((v) => (
              <div key={v.title} className="value-card">
                <ShieldCheck size={22} color="#08e3cc" style={{ marginBottom: 12 }} />
                <h3 style={{ color: '#fff', fontSize: 18, marginBottom: 8 }}>{v.title}</h3>
                <p style={{ margin: 0, fontSize: 13.5, color: 'rgba(255,255,255,0.82)' }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Plans, Business Kundali & Pricing Funnel */}
      <section id="plans" style={{ padding: '80px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 780, margin: '0 auto 32px' }}>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', color: '#032d60', marginBottom: 12 }}>
              Choose how you start with {SITE_CONFIG.brand.name}
            </h2>
            <p style={{ color: '#445468', fontSize: 16.5, margin: 0 }}>
              Start with a ₹999 1:1 Business Kundali audit, deploy our plug-and-play AI SaaS suite,
              or commission full custom AI automation.
            </p>
          </div>

          <div className="stories-tabs-bar">
            {SITE_CONFIG.pricingTiers.map((tier) => (
              <button
                key={tier.id}
                type="button"
                className={`story-tab-pill ${activeTierId === tier.id ? 'active' : ''}`}
                onClick={() => setActiveTierId(tier.id)}
              >
                {tier.tabLabel}
              </button>
            ))}
          </div>

          <div className="story-showcase" key={activeTier.id} style={{ animation: 'fadeInSlide 0.3s ease' }}>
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
                  marginBottom: 14,
                }}
              >
                {activeTier.badge}
              </span>
              <h3 style={{ fontSize: 'clamp(1.4rem, 2.2vw, 1.9rem)', color: '#032d60', marginBottom: 12 }}>
                {activeTier.headline}
              </h3>
              <p style={{ color: '#445468', fontSize: 15.5, marginBottom: 18 }}>{activeTier.desc}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
                {activeTier.deliverables.map((item) => (
                  <div
                    key={item}
                    style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14.5, fontWeight: 600, color: '#032d60' }}
                  >
                    <CheckCircle2 size={16} color="#2e844a" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <button type="button" className="btn btn-pill-blue btn-sm" onClick={onOpenTrial}>
                  {activeTier.cta} <ArrowRight size={15} />
                </button>
                <button type="button" className="btn btn-outline btn-sm" onClick={onOpenDemo}>
                  Explore live modules
                </button>
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(135deg, #001c80 0%, #022ac0 100%)',
                color: '#fff',
                borderRadius: 22,
                textAlign: 'center',
                padding: 38,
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
                {activeTier.price}
              </div>
              <div style={{ fontSize: 15, fontWeight: 700, marginTop: 8 }}>{activeTier.priceSub}</div>
              <div style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.8)', marginTop: 10 }}>
                Includes instant confirmation &amp; direct support at {SITE_CONFIG.brand.phone}
              </div>
              <button
                type="button"
                className="btn btn-pill-white btn-sm"
                style={{ marginTop: 22 }}
                onClick={() => onAskAi(`Explain everything included in ${activeTier.tabLabel}`)}
              >
                Ask Ayurrishi AI about this plan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive Tabs (5-Dept Framework, 3 Revenue Leaks, Manual -> Autopilot) */}
      <section style={{ padding: '76px 0', background: '#032d60', color: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 28 }}>
            <h2 style={{ color: '#fff', fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', marginBottom: 20 }}>
              How {SITE_CONFIG.brand.name} transforms your entire operation
            </h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              {SITE_CONFIG.deepDiveTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveDeepDiveId(tab.id)}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 9999,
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
              <article
                key={res.title}
                className="resource-tile"
                style={{ padding: 24, border: '1px solid #d8e6f3' }}
              >
                <div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 800,
                      color: '#0176d3',
                      letterSpacing: '0.07em',
                    }}
                  >
                    {res.tag}
                  </span>
                  <h3 style={{ fontSize: 17.5, color: '#032d60', marginTop: 10, marginBottom: 18 }}>
                    {res.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onAskAi(`Explain "${res.title}" in detail.`)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    color: '#0176d3',
                    fontWeight: 700,
                    fontSize: 14,
                    textAlign: 'left',
                  }}
                >
                  {res.cta} →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section style={{ padding: '72px 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2 style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.4rem)', color: '#032d60' }}>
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

      {/* Global Ai Ayurrishi Branded Footer */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            {!footerLogoErr ? (
              <img
                src={SITE_CONFIG.brand.logoPath}
                alt={SITE_CONFIG.brand.name}
                onError={() => setFooterLogoErr(true)}
                style={{ height: 48, width: 'auto', marginBottom: 14, objectFit: 'contain' }}
              />
            ) : (
              <strong style={{ fontSize: 20, color: '#032d60', display: 'block', marginBottom: 12 }}>
                {SITE_CONFIG.brand.name}
              </strong>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, color: '#032d60', marginBottom: 18 }}>
              <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 700, color: '#032d60' }}>
                <Phone size={15} color="#0176d3" /> {SITE_CONFIG.brand.phone}
              </a>
              <a href={`mailto:${SITE_CONFIG.brand.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 600, color: '#0176d3' }}>
                <Mail size={15} /> {SITE_CONFIG.brand.email}
              </a>
            </div>

            <button type="button" className="btn btn-pill-blue btn-sm" onClick={onOpenTrial}>
              Book 1:1 Business Kundali (₹999)
            </button>
          </div>

          {SITE_CONFIG.footerColumns.map((col) => (
            <div key={col.title}>
              <h4 style={{ fontSize: 15, color: '#032d60' }}>{col.title}</h4>
              <ul className="footer-links">
                {col.links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      onClick={() => {
                        if (link.includes('9310256515') || link.includes('Kundali')) onOpenTrial();
                        else if (link.includes('Demo')) onOpenDemo();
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
              © {new Date().getFullYear()} {SITE_CONFIG.brand.name}. All rights reserved.
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
              <span>{SITE_CONFIG.brand.phone}</span>
              <span>{SITE_CONFIG.brand.email}</span>
              <span>AI Business Autopilot</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
