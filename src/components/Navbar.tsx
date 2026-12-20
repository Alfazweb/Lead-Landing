import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, Mail, Menu, Phone, Search, Sparkles, X } from 'lucide-react';
import { PageRoute, SITE_CONFIG } from '../data/siteConfig';
import { ProductIcon } from './ProductIcon';

interface NavbarProps {
  route: PageRoute;
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
  onOpenSearch: () => void;
  onOpenAi: (initialPrompt?: string) => void;
}

export function Navbar({ route, onNavigate, onOpenInquiry, onOpenSearch, onOpenAi }: NavbarProps) {
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsMenuOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const go = (path: string) => {
    setProductsMenuOpen(false);
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header
      className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}
      onMouseLeave={() => setProductsMenuOpen(false)}
    >
      <div className="navbar-inner">
        <div className="nav-left">
          <button
            type="button"
            className="brand-logo-btn"
            onClick={() => go('/')}
            aria-label={SITE_CONFIG.brand.name}
            style={{ gap: 10 }}
          >
            {!logoError ? (
              <span
                style={{
                  width: 38,
                  height: 38,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  borderRadius: 9,
                  flexShrink: 0,
                }}
              >
                <img
                  src={SITE_CONFIG.brand.logoPath}
                  alt="Global AI"
                  onError={() => setLogoError(true)}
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
                fontSize: 19,
                fontWeight: 800,
                color: '#032d60',
                fontFamily: 'var(--font-display)',
                letterSpacing: '-0.03em',
                whiteSpace: 'nowrap',
              }}
            >
              Global <span style={{ color: '#022ac0' }}>AI</span>
            </strong>
          </button>

          <ul className="nav-links">
            <li>
              <button
                type="button"
                className={`nav-item-btn ${route.page === 'home' ? 'active' : ''}`}
                onClick={() => go('/')}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-item-btn ${
                  route.page === 'products' || route.page === 'product' || productsMenuOpen
                    ? 'active'
                    : ''
                }`}
                onMouseEnter={() => setProductsMenuOpen(true)}
                onClick={() => go('/products')}
                aria-expanded={productsMenuOpen}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}
              >
                Products <ChevronDown size={15} />
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-item-btn ${
                  route.page === 'product' && route.slug === 'leadclose-ai' ? 'active' : ''
                }`}
                onClick={() => go('/products/leadclose-ai')}
              >
                LeadClose AI
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-item-btn ${route.page === 'about' ? 'active' : ''}`}
                onClick={() => go('/about')}
              >
                About
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-item-btn ${route.page === 'contact' ? 'active' : ''}`}
                onClick={() => go('/contact')}
              >
                Contact
              </button>
            </li>
          </ul>
        </div>

        <div className="nav-right">
          <a
            href={`tel:${SITE_CONFIG.brand.phoneRaw}`}
            className="nav-contact-hide"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              fontSize: 12.5,
              lineHeight: 1.25,
              color: '#032d60',
              textDecoration: 'none',
              padding: '2px 4px',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4, color: '#0176d3' }}>
              <Phone size={12} /> Call Us
            </span>
            <span style={{ fontWeight: 700 }}>{SITE_CONFIG.brand.phone}</span>
          </a>

          <button
            type="button"
            className="icon-btn nav-contact-hide"
            onClick={onOpenSearch}
            title="Search products (Ctrl+K)"
            aria-label="Search products"
          >
            <Search size={18} />
          </button>

          <a
            href={`mailto:${SITE_CONFIG.brand.email}`}
            className="icon-btn nav-contact-hide"
            title={SITE_CONFIG.brand.email}
            aria-label="Email Global Ai Ayurrishi"
          >
            <Mail size={18} />
          </a>

          <button
            type="button"
            className="btn btn-pill-green nav-cta-btn"
            onClick={() => onOpenInquiry('General Consultation')}
          >
            Book Consultation
          </button>

          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {productsMenuOpen && (
        <div className="mega-menu-panel">
          <div
            className="container"
            style={{ display: 'grid', gridTemplateColumns: '1.55fr 1fr', gap: 32 }}
          >
            <div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  color: '#5a6b80',
                  textTransform: 'uppercase',
                  marginBottom: 14,
                }}
              >
                Our 5 AI Products • Click any product to read full details
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                {SITE_CONFIG.products.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => go(`/products/${product.slug}`)}
                    className="mega-product-tile"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <ProductIcon name={product.iconKey} variant="light" size="sm" />
                      <strong style={{ color: '#032d60', fontSize: 14.5 }}>{product.name}</strong>
                      {product.isFlagship && (
                        <span className="flagship-mini-badge">FLAGSHIP</span>
                      )}
                    </div>
                    <span style={{ fontSize: 12.5, color: '#536275', marginTop: 4, display: 'block' }}>
                      {product.tagline}
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => go('/products')}
                  className="mega-product-tile"
                  style={{ background: '#eaf5fe', borderColor: '#b9dcfa' }}
                >
                  <strong style={{ color: '#0176d3', fontSize: 14.5, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    View All 5 Products <ArrowRight size={15} />
                  </strong>
                  <span style={{ fontSize: 12.5, color: '#3b5675', marginTop: 4, display: 'block' }}>
                    Compare every module side-by-side in one overview.
                  </span>
                </button>
              </div>
            </div>

            <div
              style={{
                background: 'linear-gradient(145deg, #001e5b 0%, #022ac0 60%, #0176d3 100%)',
                borderRadius: 16,
                padding: 24,
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 11,
                    fontWeight: 700,
                    background: 'rgba(255,255,255,0.16)',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  <Sparkles size={12} />
                  FLAGSHIP SPOTLIGHT
                </span>
                <h3 style={{ color: '#fff', fontSize: 22, marginTop: 14, marginBottom: 10 }}>
                  LeadClose AI
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 14, margin: 0 }}>
                  Meta Ads + Razorpay + WhatsApp Automation + AI Owner WhatsApp Updates + AI Customer
                  WhatsApp Closer + AI Dead-Lead Recovery Calling.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 18 }}>
                <button
                  type="button"
                  className="btn btn-pill-white btn-sm"
                  onClick={() => go('/products/leadclose-ai')}
                >
                  Explore LeadClose AI <ArrowRight size={15} />
                </button>
                <button
                  type="button"
                  className="btn btn-pill-glass btn-sm"
                  onClick={() => {
                    setProductsMenuOpen(false);
                    onOpenAi('Explain LeadClose AI in detail.');
                  }}
                >
                  Ask AI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div className="mobile-drawer">
          <button type="button" className="mobile-nav-link" onClick={() => go('/')}>
            Home
          </button>
          <button type="button" className="mobile-nav-link" onClick={() => go('/products')}>
            All 5 Products
          </button>
          <div className="mobile-subproducts">
            {SITE_CONFIG.products.map((p) => (
              <button
                key={p.id}
                type="button"
                className="mobile-sub-link"
                onClick={() => go(`/products/${p.slug}`)}
              >
                {p.name} {p.isFlagship ? '• Flagship' : ''}
              </button>
            ))}
          </div>
          <button type="button" className="mobile-nav-link" onClick={() => go('/about')}>
            About Us
          </button>
          <button type="button" className="mobile-nav-link" onClick={() => go('/contact')}>
            Contact &amp; Consultation
          </button>
          <div className="mobile-legal-row">
            <button type="button" className="inline-link-btn" onClick={() => go('/privacy-policy')}>
              Privacy Policy
            </button>
            <span>•</span>
            <button type="button" className="inline-link-btn" onClick={() => go('/terms-and-conditions')}>
              Terms &amp; Conditions
            </button>
          </div>
          <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`} style={{ fontWeight: 700, color: '#0176d3', padding: '6px 4px', textDecoration: 'none' }}>
            Call: {SITE_CONFIG.brand.phone}
          </a>
        </div>
      )}
    </header>
  );
}
