import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Target, Users } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
}

export function AboutPage({ onNavigate, onOpenInquiry }: AboutPageProps) {
  return (
    <div className="inner-page-wrap">
      <section className="inner-hero-band">
        <div className="container">
          <div className="hero-eyebrow-pill">
            <Sparkles size={14} />
            <span>About {SITE_CONFIG.brand.name}</span>
          </div>
          <h1 className="inner-hero-title">
            Building Trusted AI Operating Systems for Modern Businesses
          </h1>
          <p className="inner-hero-sub">
            We help founders replace manual firefighting, cold leads, and disconnected tools with
            one cohesive AI suite covering Lead Recovery, Voice, WhatsApp, CRM, Staff Tracking, and
            ERP Operations.
          </p>
        </div>
      </section>

      <section className="inner-section">
        <div className="container">
          <div className="about-pillars-grid">
            <div className="about-pillar-card">
              <Target size={26} color="#0176d3" />
              <h3>Our Mission</h3>
              <p>
                Make practical, revenue-protecting AI accessible to every growing business without
                requiring in-house coding teams or complicated dashboards that staff refuses to adopt.
              </p>
            </div>
            <div className="about-pillar-card">
              <ShieldCheck size={26} color="#2e844a" />
              <h3>Built for Trust</h3>
              <p>
                Every solution — from LeadClose AI’s Razorpay &amp; WhatsApp closing flow to
                OpsTrack AI’s role-based tracking — is designed with privacy, clarity, and human
                judgment at the center.
              </p>
            </div>
            <div className="about-pillar-card">
              <Users size={26} color="#022ac0" />
              <h3>Human + AI Harmony</h3>
              <p>
                AI handles instant responses, dead-lead recovery calls, payment reminders, and
                routine reporting. Your team focuses strictly on relationships and high-value closing.
              </p>
            </div>
          </div>

          <div className="about-story-card">
            <h2 style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.2rem)', color: '#032d60', marginBottom: 14 }}>
              Our 5-Product Global AI Suite
            </h2>
            <p style={{ color: '#445468', fontSize: 15.5, marginBottom: 22 }}>
              Instead of forcing companies to stitch together unrelated third-party bots,{' '}
              <strong>{SITE_CONFIG.brand.name}</strong> delivers five uniquely engineered products
              that work seamlessly together:
            </p>
            <div className="about-products-list">
              {SITE_CONFIG.products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className="about-product-row"
                  onClick={() => onNavigate(`/products/${p.slug}`)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={18} color="#2e844a" style={{ flexShrink: 0 }} />
                    <div style={{ textAlign: 'left' }}>
                      <strong style={{ color: '#032d60', display: 'block', fontSize: 15.5 }}>
                        {p.name} {p.isFlagship ? '• Flagship' : ''}
                      </strong>
                      <span style={{ color: '#536275', fontSize: 13.5 }}>{p.tagline}</span>
                    </div>
                  </div>
                  <ArrowRight size={16} color="#0176d3" />
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 28 }}>
              <button
                type="button"
                className="btn btn-pill-blue"
                onClick={() => onOpenInquiry('General Consultation')}
              >
                Speak With Our Team <ArrowRight size={16} />
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => onNavigate('/products')}
              >
                Browse All Products
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
