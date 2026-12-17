import { useEffect, useState } from 'react';
import { ArrowRight, Globe, Menu, Sparkles, User, X } from 'lucide-react';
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
    if (menuId === 'support') {
      onOpenAi('Help me get started with Salesforce and Agentforce.');
    } else if (menuId === 'products') {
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
          <a href="#top" aria-label={SITE_CONFIG.brand.name} style={{ display: 'inline-flex', alignItems: 'center', flexShrink: 0 }}>
            <img
              src={SITE_CONFIG.brand.logoFull}
              alt={SITE_CONFIG.brand.name}
              style={{ height: 42, width: 'auto', display: 'block' }}
            />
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
          <button
            type="button"
            className="nav-contact-hide"
            onClick={onOpenTrial}
            style={{
              background: 'transparent',
              border: 'none',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              fontSize: 13,
              lineHeight: 1.3,
              color: '#032d60',
              padding: '2px 6px',
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ textDecoration: 'underline', fontWeight: 600 }}>Contact Us</span>
            <span style={{ fontWeight: 500 }}>{SITE_CONFIG.brand.phone}</span>
          </button>

          <button
            type="button"
            className="icon-btn nav-contact-hide"
            onClick={() => onOpenAi('Which global regions and languages does Salesforce support?')}
            aria-label="Global Regions"
          >
            <Globe size={18} />
          </button>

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
            aria-label="Login"
          >
            <User size={17} />
            <span className="nav-contact-hide">Login</span>
          </button>

          <button type="button" className="btn btn-pill-green" onClick={onOpenTrial}>
            Get started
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
                Explore {currentMenu.label}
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
                onOpenAi(`Tell me about Salesforce ${menu.label}`);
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
        </div>
      )}
    </header>
  );
}
