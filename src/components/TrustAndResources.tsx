import { useState } from 'react';
import { ArrowRight, ChevronDown, Mail, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { LeadForm } from './LeadForm';

interface TrustAndResourcesProps {
  onNavigate: (path: string) => void;
  onAskAi: (prompt: string) => void;
}

export function TrustAndResources({ onNavigate }: TrustAndResourcesProps) {
  const [activeDeepDiveId, setActiveDeepDiveId] = useState(SITE_CONFIG.deepDiveTabs[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const activeDeepDive =
    SITE_CONFIG.deepDiveTabs.find((t) => t.id === activeDeepDiveId) || SITE_CONFIG.deepDiveTabs[0];

  return (
    <>
      {/* Operational Contrast */}
      <section
        style={{
          background: 'linear-gradient(155deg, #001e5b 0%, #032d60 65%, #014486 100%)',
          color: '#fff',
          padding: '80px 0',
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 820, margin: '0 auto 42px' }}>
            <span className="section-eyebrow-cyan">WHY BUSINESSES TRUST {SITE_CONFIG.brand.name.toUpperCase()}</span>
            <h2 style={{ color: '#fff', fontSize: 'clamp(1.85rem, 3vw, 2.6rem)', margin: '10px 0 12px' }}>
              Move from owner-dependent firefighting to Global AI execution
            </h2>
            <p style={{ color: 'rgba(255,255,255,0.82)', fontSize: 16.5, margin: 0 }}>
              Protect every rupee of marketing spend with rapid AI conversations, smart payment
              recovery, and calm daily accountability.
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

      {/* Inline Consultation Lead Section (Zero Pricing) */}
      <section id="consultation" style={{ padding: '84px 0', background: '#f5faff' }}>
        <div className="container">
          <div className="home-inquiry-card">
            <div>
              <span className="stage-badge">GET A TAILORED WALKTHROUGH</span>
              <h2 style={{ fontSize: 'clamp(1.85rem, 2.8vw, 2.5rem)', color: '#032d60', marginBottom: 14 }}>
                Share a few basic details &amp; let’s build your AI roadmap
              </h2>
              <p style={{ color: '#445468', fontSize: 15.5, marginBottom: 24 }}>
                We do not publish generic pricing tables because every business workflow is different.
                Tell us about your company — our team will walk you through the exact AI suite setup
                built for your turnover and goals.
              </p>

              <div className="inquiry-contact-stack">
                <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`} className="contact-info-pill">
                  <Phone size={18} color="#0176d3" />
                  <div>
                    <div className="pill-micro-label">Direct Call / WhatsApp</div>
                    <strong>{SITE_CONFIG.brand.phone}</strong>
                  </div>
                </a>
                <a href={`mailto:${SITE_CONFIG.brand.email}`} className="contact-info-pill">
                  <Mail size={18} color="#0176d3" />
                  <div>
                    <div className="pill-micro-label">Email Support</div>
                    <strong>{SITE_CONFIG.brand.email}</strong>
                  </div>
                </a>
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ marginTop: 18 }}
                onClick={() => onNavigate('/products')}
              >
                Explore All 5 Products First <ArrowRight size={15} />
              </button>
            </div>

            <div className="inquiry-form-panel">
              <h3 style={{ fontSize: 20, color: '#032d60', marginBottom: 6 }}>
                Request Free Consultation
              </h3>
              <p style={{ fontSize: 13.5, color: '#536275', margin: '0 0 18px' }}>
                Company email or normal Gmail — both are welcome.
              </p>
              <LeadForm
                sourcePage="Home Page Consultation"
                compact
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Deep Dive Tabs */}
      <section className="mobile-hide-section" style={{ padding: '76px 0', background: '#032d60', color: '#fff' }}>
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
                  className={`deep-tab-pill ${activeDeepDiveId === tab.id ? 'active' : ''}`}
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
                  <span style={{ fontSize: 11, fontWeight: 800, color: '#0176d3', letterSpacing: '0.07em' }}>
                    {res.tag}
                  </span>
                  <h3 style={{ fontSize: 17.5, color: '#032d60', marginTop: 10, marginBottom: 18 }}>
                    {res.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(`/products/${res.slug}`)}
                  className="inline-arrow-btn"
                >
                  {res.cta} →
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section style={{ padding: '74px 0', background: '#ffffff' }}>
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
    </>
  );
}
