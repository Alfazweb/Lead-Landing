import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { LeadForm } from '../components/LeadForm';

interface ContactPageProps {
  defaultProduct?: string;
  onNavigate: (path: string) => void;
}

export function ContactPage({ defaultProduct, onNavigate }: ContactPageProps) {
  return (
    <div className="inner-page-wrap">
      <section className="inner-hero-band">
        <div className="container">
          <div className="hero-eyebrow-pill">
            <ShieldCheck size={14} />
            <span>Direct Consultation Desk</span>
          </div>
          <h1 className="inner-hero-title">Contact {SITE_CONFIG.brand.name}</h1>
          <p className="inner-hero-sub">
            Share your company details for a tailored product walkthrough. We accept both company
            emails and normal Gmail IDs — no pricing walls, no obligations.
          </p>
        </div>
      </section>

      <section className="inner-section" style={{ background: '#f5faff' }}>
        <div className="container">
          <div className="contact-page-grid">
            <div className="contact-info-card">
              <h2 style={{ fontSize: 24, color: '#032d60', marginBottom: 10 }}>
                Reach Us Directly
              </h2>
              <p style={{ color: '#445468', fontSize: 15, marginBottom: 24 }}>
                Have a question about LeadClose AI (Meta, Razorpay, WhatsApp &amp; AI Recovery
                Calling) or any of our other 4 products? Connect instantly.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`} className="contact-info-pill">
                  <Phone size={19} color="#0176d3" />
                  <div>
                    <div className="pill-micro-label">Phone / Direct Desk</div>
                    <strong>{SITE_CONFIG.brand.phone}</strong>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.brand.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-info-pill"
                >
                  <MessageCircle size={19} color="#2e844a" />
                  <div>
                    <div className="pill-micro-label">WhatsApp Instant Chat</div>
                    <strong>Message {SITE_CONFIG.brand.name}</strong>
                  </div>
                </a>

                <a href={`mailto:${SITE_CONFIG.brand.email}`} className="contact-info-pill">
                  <Mail size={19} color="#0176d3" />
                  <div>
                    <div className="pill-micro-label">Email Address</div>
                    <strong>{SITE_CONFIG.brand.email}</strong>
                  </div>
                </a>

                <div className="contact-info-pill">
                  <Clock size={19} color="#0176d3" />
                  <div>
                    <div className="pill-micro-label">Business Hours</div>
                    <strong>{SITE_CONFIG.brand.hours}</strong>
                  </div>
                </div>

                <div className="contact-info-pill">
                  <MapPin size={19} color="#0176d3" />
                  <div>
                    <div className="pill-micro-label">Coverage</div>
                    <strong>{SITE_CONFIG.brand.location}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="inquiry-form-panel" style={{ padding: 34 }}>
              <h2 style={{ fontSize: 24, color: '#032d60', marginBottom: 6 }}>
                Submit Your Inquiry
              </h2>
              <p style={{ fontSize: 14, color: '#536275', margin: '0 0 22px' }}>
                Enter your company name, name, phone number, email (company or Gmail), and annual
                turnover.
              </p>
              <LeadForm
                defaultProduct={defaultProduct || 'General Consultation'}
                sourcePage="Contact Page"
                onNavigate={onNavigate}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
