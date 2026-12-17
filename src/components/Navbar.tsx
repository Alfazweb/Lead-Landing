import { useEffect, useState } from 'react';
import { ArrowRight, Mail, Menu, Phone, Sparkles, User, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface NavbarProps {
  onOpenTrial: () => void;
  onOpenDemo: () => void;
  onOpenSearch: () => void;
  onOpenAi: (initialPrompt?: string) => void;
}

export function Navbar({ onOpenTrial, onOpenDemo, onOpenAi }: NavbarProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMenu(null);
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

  const currentMenu = SITE_CONFIG.navMenus.find((m) => m.id === activeMenu);

  const handleSpotlightAction = (menuId: string) => {
    setActiveMenu(null);
    if (menuId === 'contact') {
      onOpenAi('How can I contact Global Ai Ayurrishi or book a demo?');
    } else if (menuId === 'framework') {
      onOpenDemo();
    } else {
      onOpenTrial();
    }
  };

  return (
    <header
      className={`navbar-wrap ${scrolled ? 'scrolled' : ''}`}
      onMouseLeave={() => setActiveMenu(null)}
    >
      <div className="navbar-inner">
        <div className="nav-left">
          <a
            href="#top"
            aria-label={SITE_CONFIG.brand.name}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 10, flexShrink: 0 }}
          >
            {!logoError ? (
              <img
                src={SITE_CONFIG.brand.logoPath}
                alt={SITE_CONFIG.brand.name}
                onError={() => setLogoError(true)}
                style={{ height: 44, width: 'auto', display: 'block', objectFit: 'contain' }}
              />
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
                <svg width="38" height="38" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                  <circle cx="20" cy="20" r="19" fill="url(#gaaGrad)" />
                  <path
                    d="M20 8C21.8 14.8 25.2 18.2 32 20C25.2 21.8 21.8 25.2 20 32C18.2 25.2 14.8 21.8 8 20C14.8 18.2 18.2 14.8 20 8Z"
                    fill="#08E3CC"
                  />
                  <defs>
                    <linearGradient id="gaaGrad" x1="2" y1="2" x2="38" y2="38" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#022AC0" />
                      <stop offset="1" stopColor="#0176D3" />
                    </linearGradient>
                  </defs>
                </svg>
                <strong style={{ fontSize: 17, color: '#032d60', fontFamily: 'var(--font-display)' }}>
                  {SITE_CONFIG.brand.name}
                </strong>
              </span>
            )}
          </a>

          <ul className="nav-links">
            {SITE_CONFIG.navMenus.map((menu) => (
              <li key={menu.id}>
                <button
                  type="button"
                  className={`nav-item-btn ${activeMenu === menu.id ? 'active' : ''}`}
                  onMouseEnter={() => setActiveMenu(menu.id)}
                  onClick={() => setActiveMenu(activeMenu === menu.id ? null : menu.id)}
                  aria-expanded={activeMenu === menu.id}
                >
                  {menu.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="nav-right">
          <a
            href={`tel:${SITE_CONFIG.brand.phoneRaw}`}
            className="nav-contact-hide"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              fontSize: 12.5,
              lineHeight: 1.3,
              color: '#032d60',
              padding: '2px 6px',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ textDecoration: 'underline', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Phone size={12} /> Contact Us
            </span>
            <span style={{ fontWeight: 600 }}>{SITE_CONFIG.brand.phone}</span>
          </a>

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
            onClick={onOpenTrial}
            style={{
              background: 'transparent',
              border: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: '#032d60',
              fontWeight: 700,
              fontSize: 14.5,
              padding: '6px 8px',
              borderRadius: 6,
            }}
            aria-label="Book Session"
          >
            <User size={17} />
            <span className="nav-contact-hide">Founder Login</span>
          </button>

          <button type="button" className="btn btn-pill-green" onClick={onOpenTrial}>
            Book ₹999 Session
          </button>

          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {currentMenu && (
        <div className="mega-menu-panel">
          <div
            className="container"
            style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 32 }}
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
                {SITE_CONFIG.brand.name} • {currentMenu.label}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
                {currentMenu.items.map((item) => (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => {
                      setActiveMenu(null);
                      onOpenAi(`Tell me more about ${item.title}`);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderRadius: 12,
                      border: '1px solid #eef4fa',
                      background: '#f8fbff',
                    }}
                  >
                    <strong style={{ color: '#032d60', fontSize: 14.5, display: 'block' }}>
                      {item.title}
                    </strong>
                    <span style={{ fontSize: 13, color: '#536275', marginTop: 3, display: 'block' }}>
                      {item.desc}
                    </span>
                  </button>
                ))}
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
                  {currentMenu.spotlight.badge}
                </span>
                <h3 style={{ color: '#fff', fontSize: 21, marginTop: 14, marginBottom: 10 }}>
                  {currentMenu.spotlight.title}
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 14, margin: 0 }}>
                  {currentMenu.spotlight.desc}
                </p>
              </div>
              <button
                type="button"
                className="btn btn-pill-white btn-sm"
                style={{ alignSelf: 'flex-start', marginTop: 18 }}
                onClick={() => handleSpotlightAction(currentMenu.id)}
              >
                {currentMenu.spotlight.cta}
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      {mobileOpen && (
        <div
          style={{
            background: '#fff',
            borderTop: '1px solid #d8e6f3',
            padding: '16px 24px 24px',
            display: 'flex',
            flexDirection: 'column',
            gap: 10,
          }}
        >
          {SITE_CONFIG.navMenus.map((menu) => (
            <button
              key={menu.id}
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAi(`Tell me about ${menu.label}`);
              }}
              style={{
                padding: '10px 12px',
                fontWeight: 700,
                color: '#032d60',
                borderRadius: 8,
                background: '#f4f9fe',
                border: 'none',
                textAlign: 'left',
              }}
            >
              {menu.label}
            </button>
          ))}
          <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`} style={{ fontWeight: 700, color: '#0176d3', padding: '6px 12px' }}>
            Call: {SITE_CONFIG.brand.phone}
          </a>
        </div>
      )}
    </header>
  );
}
