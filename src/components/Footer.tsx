import { useState } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
}

export function Footer({ onNavigate, onOpenInquiry }: FooterProps) {
  const [logoErr, setLogoErr] = useState(false);

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <button
            type="button"
            className="brand-logo-btn"
            onClick={() => onNavigate('/')}
            style={{ marginBottom: 14, gap: 10 }}
          >
            {!logoErr ? (
              <span
                style={{
                  width: 40,
                  height: 40,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  borderRadius: 10,
                  flexShrink: 0,
                }}
              >
                <img
                  src={SITE_CONFIG.brand.logoPath}
                  alt="Global AI"
                  onError={() => setLogoErr(true)}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    transform: 'scale(1.04)',
                    mixBlendMode: 'multiply',
                  }}
                />
              </span>
            ) : null}
            <strong
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: '#032d60',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
              }}
            >
              Global <span style={{ color: '#022ac0' }}>AI</span>
            </strong>
          </button>

          <p style={{ fontSize: 14, color: '#536275', maxWidth: 300, margin: '0 0 16px' }}>
            Global AI business automation systems connecting Meta Ads, Google Meet tracking, Razorpay, WhatsApp AI,
            Recovery Calling, CRM, and Team Accountability.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, marginBottom: 18 }}>
            <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`} className="footer-direct-link">
              <Phone size={15} color="#0176d3" /> {SITE_CONFIG.brand.phone}
            </a>
            <a href={`mailto:${SITE_CONFIG.brand.email}`} className="footer-direct-link">
              <Mail size={15} color="#0176d3" /> {SITE_CONFIG.brand.email}
            </a>
            <a
              href={SITE_CONFIG.brand.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="footer-direct-link"
            >
              <MessageCircle size={15} color="#2e844a" /> Chat on WhatsApp
            </a>
          </div>

          <button
            type="button"
            className="btn btn-pill-blue btn-sm"
            onClick={() => onOpenInquiry('General Consultation')}
          >
            Request Free Consultation
          </button>
        </div>

        <div>
          <h4 style={{ fontSize: 15, color: '#032d60' }}>AI Product Suite</h4>
          <ul className="footer-links">
            {SITE_CONFIG.products.map((product) => (
              <li key={product.id}>
                <button type="button" onClick={() => onNavigate(`/products/${product.slug}`)}>
                  {product.name} {product.isFlagship ? '(Flagship)' : ''}
                </button>
              </li>
            ))}
            <li>
              <button type="button" onClick={() => onNavigate('/products')}>
                View All Products
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: 15, color: '#032d60' }}>Company</h4>
          <ul className="footer-links">
            <li>
              <button type="button" onClick={() => onNavigate('/')}>Home</button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/about')}>About Us</button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/contact')}>Contact &amp; Inquiry</button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/products/leadclose-ai')}>
                Lead-to-Payment System
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onOpenInquiry('LeadClose AI')}>
                Book Product Walkthrough
              </button>
            </li>
          </ul>
        </div>

        <div>
          <h4 style={{ fontSize: 15, color: '#032d60' }}>Legal &amp; Trust</h4>
          <ul className="footer-links">
            <li>
              <button type="button" onClick={() => onNavigate('/privacy-policy')}>
                Privacy Policy
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/terms-and-conditions')}>
                Terms &amp; Conditions
              </button>
            </li>
            <li>
              <button type="button" onClick={() => onNavigate('/contact')}>
                Data &amp; Grievance Desk
              </button>
            </li>
          </ul>
          <p style={{ fontSize: 12.5, color: '#6b7b90', marginTop: 18 }}>
            {SITE_CONFIG.brand.hours}
            <br />
            {SITE_CONFIG.brand.location}
          </p>
        </div>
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
            <button
              type="button"
              className="footer-bottom-link"
              onClick={() => onNavigate('/privacy-policy')}
            >
              Privacy Policy
            </button>
            <button
              type="button"
              className="footer-bottom-link"
              onClick={() => onNavigate('/terms-and-conditions')}
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              className="footer-bottom-link"
              onClick={() => onNavigate('/contact')}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
