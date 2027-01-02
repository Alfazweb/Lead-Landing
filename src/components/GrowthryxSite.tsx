import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  ChevronDown,
  Code2,
  CreditCard,
  Globe,
  Headphones,
  Layers,
  Lock,
  Megaphone,
  Menu,
  MessageSquare,
  PhoneCall,
  Play,
  Search,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Target,
  TrendingUp,
  Users,
  Workflow,
  X,
  Zap,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { matchRoute, normalizePathname } from '../data/seoRoutes';
import { BookingWidget } from './BookingWidget';
import { ProductDetailView } from './ProductDetailView';
import { GrowthryxRoadmapSection } from './GrowthryxRoadmapSection';
import { BusinessPlansPage } from './BusinessPlansPage';
import { BlogPage } from './BlogPage';
import {
  ServicesFullPage,
  SoftwareHubFullPage,
  WorkshopFullPage,
  ResultsFullPage,
  CompanyFullPage,
} from './EnterprisePages';
import { LegalPage, type LegalKey } from './LegalPages';

type PageKey = 'home' | 'plans' | 'software' | 'product' | 'services' | 'workshop' | 'results' | 'company' | 'blog' | 'blogPost' | LegalKey;

const PRODUCT_ICON_MAP = {
  target: Target,
  headphones: Headphones,
  clipboard: ShieldCheck,
  trending: TrendingUp,
  network: Workflow,
};

const PRODUCT_ICON_COLOR: Record<string, string> = {
  target: '#0052ff',     // LeadClose AI — Cobalt
  headphones: '#7c3aed', // VoxDesk AI — Violet
  clipboard: '#059669',  // OpsTrack AI — Emerald
  trending: '#d97706',   // DealFlow CRM — Amber
  network: '#0284c7',    // CoreSync OS — Ocean Cyan
};

const SERVICES_LIST = [
  {
    key: 'custom-software',
    title: 'Custom Software Development',
    short: 'Scalable SaaS, internal tools & business platforms',
    desc: 'End-to-end architecture, backend APIs, admin dashboards, and cloud deployments built for long-term reliability.',
    icon: Code2,
    color: '#0052ff',
  },
  {
    key: 'web-development',
    title: 'Website & Web App Engineering',
    short: 'High-converting sites & modern React/Next.js apps',
    desc: 'Fast, SEO-ready corporate websites, landing pages, customer portals, and interactive web applications.',
    icon: Globe,
    color: '#0284c7',
  },
  {
    key: 'ai-automation',
    title: 'AI Agents & Automation',
    short: 'Voice, WhatsApp & autonomous workflow systems',
    desc: 'Custom AI calling agents, smart lead routing, payment recovery, and executive briefing bots wired into your stack.',
    icon: Bot,
    color: '#7c3aed',
  },
  {
    key: 'mobile-apps',
    title: 'Mobile App Development',
    short: 'iOS & Android apps for customers and field teams',
    desc: 'Native-feel cross-platform mobile apps with real-time sync, push notifications, and offline readiness.',
    icon: Smartphone,
    color: '#059669',
  },
  {
    key: 'ui-ux',
    title: 'UI/UX & Product Design',
    short: 'Clean interfaces designed for trust & conversion',
    desc: 'Research-backed wireframes, design systems, interactive prototypes, and high-trust visual identities.',
    icon: Layers,
    color: '#e11d48',
  },
  {
    key: 'cloud-erp',
    title: 'Cloud, API & ERP Integration',
    short: 'Connect CRM, billing, payments & legacy systems',
    desc: 'Secure webhook pipelines, database migrations, payment gateway sync, and real-time operational reporting.',
    icon: Workflow,
    color: '#d97706',
  },
];

const LOCATIONS = [
  { code: 'US', iso: 'us', country: 'United States', city: 'One World Trade Center, New York (HQ)' },
  { code: 'IN', iso: 'in', country: 'India', city: 'New Delhi Center · +91 9310256515' },
  { code: 'GB', iso: 'gb', country: 'United Kingdom', city: 'London EMEA Center' },
  { code: 'AE', iso: 'ae', country: 'United Arab Emirates', city: 'Dubai Global Center' },
  { code: 'SG', iso: 'sg', country: 'Singapore', city: 'Singapore APAC Center' },
  { code: 'AU', iso: 'au', country: 'Australia', city: 'Sydney Center' },
  { code: 'CA', iso: 'ca', country: 'Canada', city: 'Toronto Center' },
  { code: 'DE', iso: 'de', country: 'Germany', city: 'Berlin EU Center' },
];

const STACK_CAPABILITIES = [
  { label: 'Paid Ad Networks', icon: Megaphone },
  { label: 'Search & Analytics', icon: Search },
  { label: 'Global Payments', icon: CreditCard },
  { label: 'Business Messaging', icon: MessageSquare },
  { label: 'Cloud Commerce', icon: ShoppingBag },
  { label: 'Enterprise CRM', icon: Users },
  { label: 'Voice & Telephony', icon: PhoneCall },
  { label: 'ERP & Webhooks', icon: Workflow },
  { label: 'AI Voice Agents', icon: Bot },
  { label: 'Security & SSO', icon: ShieldCheck },
];

const HERO_SLIDES = [
  { img: '/images/growthryx-leadership-duo.jpg', label: 'Advisory Team', alt: 'Growthryx Advisory Team' },
  { img: '/images/growthryx-hq-founder.jpg', label: 'Global HQ · Leadership', alt: 'Founder outside Growthryx HQ' },
  { img: '/images/growthryx-data-wall.jpg', label: 'Live Telemetry', alt: 'Growthryx Command Center' },
  { img: '/images/growthryx-office-lobby.jpg', label: 'Main Lobby · HQ', alt: 'Growthryx Corporate Lobby' },
  { img: '/images/growthryx-ai-warroom.jpg', label: 'AI Strategy Room', alt: 'Growthryx AI Strategy Room' },
  { img: '/images/growthryx-meeting-hall.jpg', label: 'Executive Summit', alt: 'Growthryx Executive Summit' },
];

/* 100% Inline Crisp SVG Country Flags — NEVER broken, works offline on every OS! */
function FlagSvg({ code, size = 20 }: { code: string; size?: number }) {
  const h = Math.round(size * 0.72);
  switch (code) {
    case 'IN':
      return (
        <svg width={size} height={h} viewBox="0 0 30 20" className="flag-svg-inline" aria-hidden="true">
          <rect width="30" height="6.67" y="0" fill="#FF9933" />
          <rect width="30" height="6.67" y="6.67" fill="#FFFFFF" />
          <rect width="30" height="6.67" y="13.33" fill="#138808" />
          <circle cx="15" cy="10" r="2.2" fill="none" stroke="#000080" strokeWidth="0.8" />
          <circle cx="15" cy="10" r="0.6" fill="#000080" />
        </svg>
      );
    case 'AE':
      return (
        <svg width={size} height={h} viewBox="0 0 30 20" className="flag-svg-inline" aria-hidden="true">
          <rect width="30" height="6.67" y="0" fill="#00732F" />
          <rect width="30" height="6.67" y="6.67" fill="#FFFFFF" />
          <rect width="30" height="6.67" y="13.33" fill="#000000" />
          <rect width="8" height="20" x="0" fill="#FF0000" />
        </svg>
      );
    case 'GB':
      return (
        <svg width={size} height={h} viewBox="0 0 30 20" className="flag-svg-inline" aria-hidden="true">
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" strokeWidth="1.4" />
          <path d="M15 0V20M0 10H30" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="2.8" />
        </svg>
      );
    case 'SG':
      return (
        <svg width={size} height={h} viewBox="0 0 30 20" className="flag-svg-inline" aria-hidden="true">
          <rect width="30" height="10" y="0" fill="#EF3340" />
          <rect width="30" height="10" y="10" fill="#FFFFFF" />
          <circle cx="8" cy="5" r="3" fill="#FFFFFF" />
          <circle cx="9.2" cy="5" r="2.6" fill="#EF3340" />
        </svg>
      );
    case 'US':
      return (
        <svg width={size} height={h} viewBox="0 0 30 20" className="flag-svg-inline" aria-hidden="true">
          <rect width="30" height="20" fill="#FFFFFF" />
          <rect width="30" height="2" y="0" fill="#B22234" />
          <rect width="30" height="2" y="4" fill="#B22234" />
          <rect width="30" height="2" y="8" fill="#B22234" />
          <rect width="30" height="2" y="12" fill="#B22234" />
          <rect width="30" height="2" y="16" fill="#B22234" />
          <rect width="12" height="10" fill="#3C3B6E" />
        </svg>
      );
    case 'AU':
      return (
        <svg width={size} height={h} viewBox="0 0 30 20" className="flag-svg-inline" aria-hidden="true">
          <rect width="30" height="20" fill="#00008B" />
          <path d="M0 0L14 10M14 0L0 10" stroke="#FFF" strokeWidth="1.6" />
          <path d="M7 0V10M0 5H14" stroke="#FFF" strokeWidth="2.4" />
          <path d="M7 0V10M0 5H14" stroke="#FF0000" strokeWidth="1.2" />
          <circle cx="22" cy="6" r="1.1" fill="#FFF" />
          <circle cx="24" cy="12" r="1.1" fill="#FFF" />
          <circle cx="19" cy="14" r="1.3" fill="#FFF" />
        </svg>
      );
    case 'CA':
      return (
        <svg width={size} height={h} viewBox="0 0 30 20" className="flag-svg-inline" aria-hidden="true">
          <rect width="30" height="20" fill="#FFFFFF" />
          <rect width="7.5" height="20" x="0" fill="#FF0000" />
          <rect width="7.5" height="20" x="22.5" fill="#FF0000" />
          <circle cx="15" cy="10" r="3.4" fill="#FF0000" />
        </svg>
      );
    default:
      return (
        <svg width={size} height={h} viewBox="0 0 30 20" className="flag-svg-inline" aria-hidden="true">
          <rect width="30" height="6.67" y="0" fill="#000000" />
          <rect width="30" height="6.67" y="6.67" fill="#DD0000" />
          <rect width="30" height="6.67" y="13.33" fill="#FFCE00" />
        </svg>
      );
  }
}

const PROCESS_STEPS = [
  { num: '01', title: 'Audit & Map', desc: 'We pinpoint the single leak slowing down your revenue and team.' },
  { num: '02', title: 'Build & Connect', desc: 'Our engineers plug AI directly into your existing tools in 7–14 days.' },
  { num: '03', title: 'Launch & Scale', desc: 'Weekly reviews and live telemetry keep growth compounding.' },
];

const VIDEOS = [
  {
    id: 'v1',
    dur: '2:18',
    title: 'How the Growth Triangle Removes Founder Bottlenecks',
    sub: 'Growthryx Executive Overview',
    img: '/images/growthryx-meeting-hall.jpg',
    desc: 'Walk through the exact operating sequence that connects acquisition, AI recovery, and live executive visibility.',
  },
  {
    id: 'v2',
    dur: '3:04',
    title: 'Inside Our Global Command Center',
    sub: 'Live Telemetry Walkthrough',
    img: '/images/growthryx-data-wall.jpg',
    desc: 'See how leadership teams monitor leads, payments, and regional performance from one clean screen.',
  },
  {
    id: 'v3',
    dur: '1:52',
    title: 'Building Repeatable Revenue Without Extra Headcount',
    sub: 'Strategy Room Briefing',
    img: '/images/growthryx-ai-warroom.jpg',
    desc: 'Practical systems installed directly inside the channels your team already uses.',
  },
];

const REVIEWS = [
  {
    quote:
      'We cut our sales response time from hours to seconds. Deals we used to lose after 6 PM now close automatically before morning.',
    name: 'Daniel Brooks',
    role: 'Founder, Northline Logistics',
  },
  {
    quote:
      'The team installed everything cleanly around our existing workflow. Within sixty days our pipeline had real predictability for the first time.',
    name: 'Priya Menon',
    role: 'Managing Director, CareAxis Health',
  },
  {
    quote:
      'Zero fluff and zero bloated dashboards. Every Monday morning our leadership opens one report and knows the exact next move.',
    name: 'Thomas Reed',
    role: 'Partner, Meridian Advisory',
  },
];

const FAQS = [
  {
    q: 'How fast can our company go live?',
    a: 'Most teams launch their first automated revenue workflow within 7 to 14 days with zero disruption to existing operations.',
  },
  {
    q: 'Do we need an internal tech team?',
    a: 'No. Growthryx handles full setup, integrations, testing, and ongoing monitoring end to end.',
  },
  {
    q: 'Which countries and currencies do you support?',
    a: 'We serve clients across 38 markets including India, UAE, UK, Singapore, Europe, and North America.',
  },
  {
    q: 'Is our customer and payment data secure?',
    a: 'Yes. All workflows use encrypted API connections, strict role-based access, and full audit logging.',
  },
];

/* Custom Brand Wordmark inspired by bold rising-X architecture: GROWTHRY / — SYSTEMS — + oversized Cobalt rising X with mini growth bars & circular eye emblem at peak */
function GrowthryxWordmark({ light = false, giant = false }: { light?: boolean; giant?: boolean }) {
  const ink = light ? '#ffffff' : '#0b0f19';
  const cobalt = '#0052ff';
  const cobaltBright = light ? '#4d8aff' : '#0052ff';
  const bgCut = light ? '#0c0e13' : '#ffffff';
  return (
    <span className={`gx-wordmark-pro ${light ? 'light' : ''} ${giant ? 'giant' : ''}`}>
      <span className="gx-wp-stack">
        <span className="gx-wp-main">GROWTHRY</span>
        <span className="gx-wp-sub">
          <span className="gx-wp-rule" aria-hidden="true" />
          <span className="gx-wp-sub-text">AI SYSTEMS</span>
          <span className="gx-wp-rule" aria-hidden="true" />
        </span>
      </span>
      <span className="gx-wp-x-wrap" aria-hidden="true">
        <svg
          className="gx-wp-x-svg"
          viewBox="0 0 74 68"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Upper-left intersecting wing in primary brand ink */}
          <path d="M9 21H23L34 34L26 42L9 21Z" fill={ink} />
          {/* Lower-right strong leg in Cobalt Blue */}
          <path d="M35 34L54 58H41L28 41L35 34Z" fill={cobalt} />
          {/* Mini rising growth bars + trend line sitting above the X cradle */}
          <rect x="27" y="19" width="4.5" height="9" rx="1" fill={cobaltBright} opacity="0.72" />
          <rect x="34" y="14" width="4.5" height="14" rx="1" fill={cobaltBright} opacity="0.9" />
          <rect x="41" y="9" width="4.5" height="19" rx="1" fill={ink} />
          <path d="M24 20L31.5 14.5L38 15.5L46 8" stroke={ink} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="31.5" cy="14.5" r="1.8" fill={cobaltBright} />
          <circle cx="38" cy="15.5" r="1.8" fill={cobaltBright} />
          <circle cx="46" cy="8" r="1.9" fill={ink} />
          {/* Oversized sweeping Cobalt Blue rising arm */}
          <path d="M2 58L15 58L58 14L45 14L2 58Z" fill={cobalt} />
          {/* Precision cutout halo + Growthryx circular eye emblem crowning the X peak */}
          <circle cx="58.5" cy="11.5" r="10.2" fill={bgCut} />
          <circle cx="58.5" cy="11.5" r="7.6" stroke={cobaltBright} strokeWidth="2.8" fill="none" />
          <circle cx="58.5" cy="11.5" r="3.1" fill={ink} />
        </svg>
      </span>
      <span className="sr-only">X</span>
    </span>
  );
}

/* Exact Original Circular Logo — clean circle with dot, zero triangle */
function TriangleEyeLogo({ light = false, size = 46 }: { light?: boolean; size?: number }) {
  return (
    <span className={`gx-mark-lockup ${light ? 'light' : ''}`}>
      <span
        className="gx-orig-circle-logo"
        style={{
          width: size,
          height: size,
          borderRadius: '50%',
          overflow: 'hidden',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#ffffff',
          flexShrink: 0,
        }}
        aria-hidden="true"
      >
        <img
          src="/images/growthryx-emblem.jpg"
          alt="Growthryx"
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </span>
      <GrowthryxWordmark light={light} />
    </span>
  );
}

const PAGE_PATHS: Record<Exclude<PageKey, 'product' | 'blogPost'>, string> = {
  home: '/',
  plans: '/solutions',
  software: '/products',
  services: '/services',
  workshop: '/workshop',
  results: '/results',
  company: '/company',
  blog: '/blog',
  privacy: '/privacy-policy',
  terms: '/terms-and-conditions',
  refund: '/refund-policy',
  cookies: '/cookie-policy',
  security: '/security',
  contact: '/contact',
};

export function GrowthryxSite({ initialPath }: { initialPath?: string }) {
  const initialRoute = matchRoute(
    initialPath ?? (typeof window !== 'undefined' ? window.location.pathname : '/'),
  );
  const [page, setPage] = useState<PageKey>(initialRoute.pageKey);
  const [activeProductSlug, setActiveProductSlug] = useState<string>(
    initialRoute.productSlug || SITE_CONFIG.products[0].slug,
  );
  const [activeBlueprintId, setActiveBlueprintId] = useState<string | undefined>(
    initialRoute.blueprintId,
  );
  const [activeBlogSlug, setActiveBlogSlug] = useState<string | undefined>(initialRoute.blogSlug);
  const [segment, setSegment] = useState<'smb' | 'enterprise'>('smb');
  const [openMenu, setOpenMenu] = useState<'products' | 'services' | 'locations' | null>(null);
  const [selectedLoc, setSelectedLoc] = useState(LOCATIONS[0]);
  const [activeVid, setActiveVid] = useState<(typeof VIDEOS)[0] | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedProduct, setSelectedProduct] = useState('Growthryx Scaling Systems');
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(1); // Start with HQ Founder centered!
  const touchStartX = useRef<number | null>(null);
  const autoPausedUntil = useRef<number>(0);

  const syncDocumentHead = (path: string) => {
    if (typeof document === 'undefined') return;
    const meta = matchRoute(path);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', meta.description);
    const canon = document.querySelector('link[rel="canonical"]');
    if (canon) {
      canon.setAttribute('href', `https://www.growthryx.com${meta.path === '/' ? '/' : meta.path}`);
    }
  };

  const applyPath = (path: string, push = false) => {
    const clean = normalizePathname(path);
    const route = matchRoute(clean);
    setPage(route.pageKey);
    if (route.productSlug) setActiveProductSlug(route.productSlug);
    setActiveBlueprintId(route.blueprintId);
    setActiveBlogSlug(route.blogSlug);
    setOpenMenu(null);
    setMenuOpen(false);
    if (typeof window !== 'undefined') {
      if (push && normalizePathname(window.location.pathname) !== route.path) {
        window.history.pushState({}, '', route.path);
      }
      syncDocumentHead(route.path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (typeof window === 'undefined') return;
    syncDocumentHead(window.location.pathname);
    const onPop = () => applyPath(window.location.pathname, false);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const openProductPage = (slug: string) => {
    applyPath(`/products/${slug}`, true);
  };

  const activeProduct =
    SITE_CONFIG.products.find((p) => p.slug === activeProductSlug) || SITE_CONFIG.products[0];

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < autoPausedUntil.current) return;
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, []);

  const stepSlide = (nextIdx: number) => {
    autoPausedUntil.current = Date.now() + 6000;
    setActiveSlide((nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 36) {
      stepSlide(activeSlide + (dx < 0 ? 1 : -1));
    }
  };

  const go = (next: PageKey) => {
    if (next === 'product') {
      applyPath(`/products/${activeProductSlug}`, true);
      return;
    }
    if (next === 'blogPost') {
      applyPath(activeBlogSlug ? `/blog/${activeBlogSlug}` : '/blog', true);
      return;
    }
    applyPath(PAGE_PATHS[next] || '/', true);
  };

  const scrollToBook = (productName?: string) => {
    if (productName) setSelectedProduct(productName);
    applyPath('/', true);
    setTimeout(() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' }), 80);
  };

  return (
    <div>
      {/* PRODUCTION HEADER WITH FULL-WIDTH ATTACHED MEGA-MENUS */}
      <header className="site-hdr" onMouseLeave={() => setOpenMenu(null)}>
        <div className="wrap hdr-inner">
          <a
            href="/"
            className="hdr-brand-btn"
            onClick={(e) => { e.preventDefault(); go('home'); }}
            aria-label="Growthryx Home"
          >
            <TriangleEyeLogo />
          </a>

          <nav className="hdr-nav" aria-label="Main">
            <a
              href="/solutions"
              className={`hdr-link ${page === 'plans' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); go('plans'); }}
            >
              Business Plan
            </a>

            <a
              href="/products"
              className={`hdr-link hdr-link-dd ${
                page === 'software' || page === 'product' || openMenu === 'products' ? 'active' : ''
              }`}
              onMouseEnter={() => setOpenMenu('products')}
              onClick={(e) => { e.preventDefault(); go('software'); }}
              aria-expanded={openMenu === 'products'}
            >
              Products <ChevronDown size={15} />
            </a>

            <a
              href="/services"
              className={`hdr-link hdr-link-dd ${
                page === 'services' || openMenu === 'services' ? 'active' : ''
              }`}
              onMouseEnter={() => setOpenMenu('services')}
              onClick={(e) => { e.preventDefault(); go('services'); }}
              aria-expanded={openMenu === 'services'}
            >
              Services <ChevronDown size={15} />
            </a>

            <a
              href="/workshop"
              className={`hdr-link ${page === 'workshop' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); go('workshop'); }}
              onMouseEnter={() => setOpenMenu(null)}
            >
              Workshop
            </a>
            <a
              href="/blog"
              className={`hdr-link ${page === 'blog' || page === 'blogPost' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); go('blog'); }}
              onMouseEnter={() => setOpenMenu(null)}
            >
              Playbooks
            </a>
            <a
              href="/company"
              className={`hdr-link ${page === 'company' ? 'active' : ''}`}
              onClick={(e) => { e.preventDefault(); go('company'); }}
              onMouseEnter={() => setOpenMenu(null)}
            >
              Company
            </a>
          </nav>

          <div className="hdr-actions-right">
            {/* CLEAN GLOBE + COUNTRY CODE BUTTON (Zero broken Windows flags!) */}
            <div
              className="hdr-dropdown-wrap"
              onMouseEnter={() => setOpenMenu('locations')}
            >
              <button
                type="button"
                className="loc-btn"
                onClick={() => setOpenMenu(openMenu === 'locations' ? null : 'locations')}
                aria-label="Select location"
              >
                <FlagSvg code={selectedLoc.code} size={22} />
                <span>{selectedLoc.code}</span>
                <ChevronDown size={13} />
              </button>

              {openMenu === 'locations' && (
                <div className="loc-popover" role="menu">
                  <div className="mega-head">
                    <span>Global Offices (8 Regions)</span>
                    <Globe size={14} color="#0052ff" />
                  </div>
                  <div className="loc-popover-grid">
                    {LOCATIONS.map((loc) => (
                      <button
                        key={loc.code}
                        type="button"
                        className={`loc-item ${selectedLoc.code === loc.code ? 'active' : ''}`}
                        onClick={() => {
                          setSelectedLoc(loc);
                          setOpenMenu(null);
                        }}
                      >
                        <span className="flag-round-holder">
                          <FlagSvg code={loc.code} size={28} />
                        </span>
                        <div>
                          <strong>{loc.country}</strong>
                          <span>{loc.city}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <button type="button" className="btn-cobalt hdr-cta-single" onClick={() => scrollToBook()}>
              Book Strategy Call <ArrowRight size={15} />
            </button>

            <button type="button" className="mob-btn" onClick={() => setMenuOpen((o) => !o)} aria-label="Menu">
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* FULL-WIDTH ATTACHED PRODUCTS MEGA-MENU */}
        {openMenu === 'products' && (
          <div className="full-mega-bar" role="menu">
            <div className="wrap full-mega-inner">
              <div className="full-mega-left">
                <div className="mega-head">
                  <span>Growthryx AI Product Suite · 5 Connected Engines</span>
                  <button type="button" onClick={() => go('software')}>
                    View All Products <ArrowRight size={13} />
                  </button>
                </div>
                <div className="full-mega-grid">
                  {SITE_CONFIG.products.map((p) => {
                    const Icon = PRODUCT_ICON_MAP[p.iconKey] || Target;
                    return (
                      <button
                        key={p.slug}
                        type="button"
                        className={`mega-item ${p.isFlagship ? 'flagship' : ''}`}
                        onClick={() => openProductPage(p.slug)}
                      >
                        <span
                          className="mega-ico-color"
                          style={{ background: PRODUCT_ICON_COLOR[p.iconKey] || '#0052ff' }}
                        >
                          <Icon size={20} color="#ffffff" strokeWidth={2.2} />
                        </span>
                        <div>
                          <strong>
                            {p.name}
                            {p.isFlagship && <em className="mega-flag-tag">Flagship</em>}
                          </strong>
                          <span>{p.tagline}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="full-mega-aside">
                <small>Recommended Start</small>
                <h4>LeadClose AI</h4>
                <p>Automate lead capture, WhatsApp closing, Razorpay recovery &amp; AI calling in 14 days.</p>
                <button type="button" className="btn-cobalt" onClick={() => openProductPage('leadclose-ai')}>
                  Open LeadClose AI <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FULL-WIDTH ATTACHED SERVICES MEGA-MENU */}
        {openMenu === 'services' && (
          <div className="full-mega-bar" role="menu">
            <div className="wrap full-mega-inner">
              <div className="full-mega-left">
                <div className="mega-head">
                  <span>Software, Web &amp; AI Engineering Services</span>
                  <button type="button" onClick={() => go('services')}>
                    Explore All Services <ArrowRight size={13} />
                  </button>
                </div>
                <div className="full-mega-grid">
                  {SERVICES_LIST.map((svc) => {
                    const Icon = svc.icon;
                    return (
                      <button
                        key={svc.key}
                        type="button"
                        className="mega-item"
                        onClick={() => scrollToBook(svc.title)}
                      >
                        <span
                          className="mega-ico-color"
                          style={{ background: svc.color }}
                        >
                          <Icon size={20} color="#ffffff" strokeWidth={2.2} />
                        </span>
                        <div>
                          <strong>{svc.title}</strong>
                          <span>{svc.short}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="full-mega-aside">
                <small>Custom Build</small>
                <h4>Need a tailored system?</h4>
                <p>From sleek websites and mobile apps to enterprise ERP &amp; AI agent engineering.</p>
                <button type="button" className="btn-cobalt" onClick={() => scrollToBook('Custom Engineering Project')}>
                  Request Project Scope <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}

        <div className={`mob-drawer ${menuOpen ? 'open' : ''}`}>
          <button type="button" className={`hdr-link ${page === 'plans' ? 'active' : ''}`} onClick={() => go('plans')} style={{ textAlign: 'left' }}>
            Business Plan
          </button>
          <span className="mob-group-lbl">Products</span>
          {SITE_CONFIG.products.map((p) => (
            <button key={p.slug} type="button" className="hdr-link" onClick={() => openProductPage(p.slug)} style={{ textAlign: 'left', fontSize: 15, padding: '8px 14px' }}>
              {p.name}
            </button>
          ))}
          <span className="mob-group-lbl">Menu</span>
          <button type="button" className={`hdr-link ${page === 'services' ? 'active' : ''}`} onClick={() => go('services')} style={{ textAlign: 'left' }}>Services</button>
          <button type="button" className={`hdr-link ${page === 'workshop' ? 'active' : ''}`} onClick={() => go('workshop')} style={{ textAlign: 'left' }}>Workshop</button>
          <button type="button" className={`hdr-link ${page === 'results' ? 'active' : ''}`} onClick={() => go('results')} style={{ textAlign: 'left' }}>Results</button>
          <button type="button" className={`hdr-link ${page === 'company' ? 'active' : ''}`} onClick={() => go('company')} style={{ textAlign: 'left' }}>Company</button>
          <span className="mob-group-lbl">Location</span>
          <div className="mob-loc-row">
            {LOCATIONS.slice(0, 6).map((loc) => (
              <button
                key={loc.code}
                type="button"
                className="loc-btn"
                onClick={() => setSelectedLoc(loc)}
              >
                <FlagSvg code={loc.code} size={20} />
                <span>{loc.code}</span>
              </button>
            ))}
          </div>
          <button type="button" className="btn-cobalt" onClick={() => scrollToBook()}>
            Book Strategy Call
          </button>
        </div>
      </header>

      <main>
        {page === 'home' && (
          <>
            {/* CLEAN SOLID COBALT HERO — original sharp above-the-fold layout */}
            <section className="bright-hero">
              <div className="wrap bright-hero-inner">
                <h1 className="bh-h1">
                  {SITE_CONFIG.hero.headlineTop}{' '}
                  <span className="bh-accent">{SITE_CONFIG.hero.headlineHighlight}</span>
                </h1>

                {/* 6-Image Center-Zoom Continuous Carousel on White Stripe (Desktop + Mobile!) */}
                <div
                  className="bh-stage-carousel bh-stage-band-wrap"
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                >
                  <div className="bh-white-stripe" aria-hidden="true" />
                  <div className="bh-carousel-viewport">
                    {HERO_SLIDES.map((s, idx) => {
                      const total = HERO_SLIDES.length;
                      let rel = idx - activeSlide;
                      if (rel > total / 2) rel -= total;
                      if (rel < -total / 2) rel += total;
                      const slotClass =
                        rel === 0
                          ? 'slot-center'
                          : rel === -1
                          ? 'slot-left-1'
                          : rel === 1
                          ? 'slot-right-1'
                          : rel === -2
                          ? 'slot-left-2'
                          : rel === 2
                          ? 'slot-right-2'
                          : 'slot-hidden';
                      return (
                        <div
                          key={s.img}
                          className={`bh-slide-card ${slotClass}`}
                          onClick={() => stepSlide(idx)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') stepSlide(idx);
                          }}
                          aria-label={s.label}
                        >
                          <img
                      src={s.img}
                      alt={s.alt}
                      draggable={false}
                      loading="eager"
                      decoding="sync"
                      fetchPriority={idx === activeSlide ? 'high' : 'auto'}
                    />
                          <span className={`bh-cap ${rel === 0 ? 'center' : ''}`}>
                            {s.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Dot indicators for all 6 trust slides */}
                  <div className="bh-dots-always" role="tablist" aria-label="Hero slides">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.label}
                        type="button"
                        role="tab"
                        aria-selected={activeSlide === idx}
                        aria-label={`View ${s.label}`}
                        className={`bh-dot ${activeSlide === idx ? 'active' : ''}`}
                        onClick={() => stepSlide(idx)}
                      />
                    ))}
                  </div>
                </div>

                {/* Clean Left Big Stats + Right Action Buttons Row */}
                <div className="bh-bottom-split">
                  <div className="bh-big-stats">
                    <div><strong>240+</strong><span>Companies</span></div>
                    <div><strong>3.1×</strong><span>Avg. Lift</span></div>
                    <div><strong>0.4s</strong><span>Response</span></div>
                    <div><strong>99.98%</strong><span>Uptime</span></div>
                  </div>

                  <div className="bh-cmd-btns">
                    <button type="button" className="btn-cobalt lg" onClick={() => scrollToBook()}>
                      Book Strategy Call <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      className="btn-outline"
                      onClick={() => setActiveVid(VIDEOS[0])}
                    >
                      <Play size={15} fill="#0c0e13" /> Watch 2-Min Brief
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* TRADEMARK-SAFE ANIMATED CAPABILITIES MARQUEE */}
            <section className="partners-strip" aria-label="Connected enterprise capabilities">
              <div className="partners-marquee-wrap">
                <div className="partners-marquee-track">
                  {[...STACK_CAPABILITIES, ...STACK_CAPABILITIES].map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <span key={`${item.label}-${idx}`} className="stack-chip">
                        <Icon size={16} strokeWidth={2.2} />
                        <span>{item.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* UNIVERSAL AUTOMATION ROADMAP + CLIENT BLUEPRINTS */}
            <GrowthryxRoadmapSection onBookRoadmap={(interest) => scrollToBook(interest)} />

            {/* BUILT FOR BOTH SMALL BUSINESSES & LARGE ENTERPRISES (SEO/GEO Position Band below Hero) */}
            <section className="band-white" style={{ paddingBottom: 0 }}>
              <div className="wrap" style={{ textAlign: 'center' }}>
                <span className="sec-tag">▲ Tailored To Your Scale · 24/7 Custom AI OS</span>
                <h2 className="sec-h2" style={{ marginBottom: 10 }}>
                  Built for Small Businesses &amp; Multi-Department Enterprises
                </h2>
                <p style={{ maxWidth: 740, margin: '0 auto 18px', color: '#475569', fontSize: 15, lineHeight: 1.6 }}>
                  {SITE_CONFIG.hero.subtitle}
                </p>
                <div style={{ display: 'inline-flex', gap: 8, padding: 5, borderRadius: 999, background: '#f1f5f9', border: '1px solid #e2e8f0', marginBottom: 14 }}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={segment === 'smb'}
                    onClick={() => setSegment('smb')}
                    style={{
                      border: 'none',
                      borderRadius: 999,
                      padding: '8px 16px',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: segment === 'smb' ? '#0052ff' : 'transparent',
                      color: segment === 'smb' ? '#ffffff' : '#334155',
                    }}
                  >
                    Small &amp; Growing Business
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={segment === 'enterprise'}
                    onClick={() => setSegment('enterprise')}
                    style={{
                      border: 'none',
                      borderRadius: 999,
                      padding: '8px 16px',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer',
                      background: segment === 'enterprise' ? '#0052ff' : 'transparent',
                      color: segment === 'enterprise' ? '#ffffff' : '#334155',
                    }}
                  >
                    Mid-Market &amp; Enterprise
                  </button>
                </div>
                <div style={{ maxWidth: 780, margin: '0 auto', padding: '14px 20px', borderRadius: 14, background: '#f8fafc', border: '1px solid #e2e8f0', color: '#0f172a', fontSize: 14, lineHeight: 1.6 }}>
                  {segment === 'smb'
                    ? '24/7 AI Receptionist, WhatsApp Closer & Failed-Payment Recovery: VoxDesk AI + LeadClose AI + CoreSync OS answer leads in under 10 seconds and recover dropped checkouts without adding headcount.'
                    : '5-Department Custom AI Operating System: Unify Marketing, Sales, Production, Operations & HR with bi-directional SAP, Tally, Zoho & Salesforce sync via CoreSync OS, OpsTrack AI & DealFlow CRM.'}
                </div>
              </div>
            </section>

            {/* 3-STEP HOW IT WORKS */}
            <section className="band-white">
              <div className="wrap">
                <span className="sec-tag">▲ How It Works</span>
                <h2 className="sec-h2">Simple rollout. Compounding returns.</h2>
                <div className="steps-3">
                  {PROCESS_STEPS.map((s) => (
                    <div key={s.num} className="step-box">
                      <span className="step-num">{s.num}</span>
                      <h3>{s.title}</h3>
                      <p>{s.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* VIDEO BRIEFINGS ROW */}
            <section className="band-mist">
              <div className="wrap">
                <span className="sec-tag">▲ Video Briefings</span>
                <h2 className="sec-h2">See the system in action.</h2>

                <div className="vid-grid">
                  {VIDEOS.map((v) => (
                    <button key={v.id} type="button" className="vid-card" onClick={() => setActiveVid(v)}>
                      <div className="vid-thumb">
                        <img src={v.img} alt={v.title} />
                        <div className="vid-play">
                          <span><Play size={18} fill="#fff" color="#fff" style={{ marginLeft: 2 }} /></span>
                        </div>
                        <span className="vid-dur">{v.dur}</span>
                      </div>
                      <div className="vid-body">
                        <strong>{v.title}</strong>
                        <span>{v.sub}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* SOFTWARE SUITE (ALL 5 PRODUCTS) */}
            <section className="band-white">
              <div className="wrap">
                <span className="sec-tag">▲ Software Suite</span>
                <h2 className="sec-h2">Five engines. One operating system.</h2>

                <div className="soft-grid">
                  {SITE_CONFIG.products.map((p) => (
                    <article key={p.id} className={`soft-card ${p.isFlagship ? 'flagship' : ''}`}>
                      <span className="soft-badge">{p.isFlagship ? '▲ FLAGSHIP' : p.badge}</span>
                      <h3>{p.name}</h3>
                      <p>{p.tagline}</p>
                      <div className="soft-tags">
                        {p.highlights.slice(0, 3).map((h) => (
                          <span key={h}>{h}</span>
                        ))}
                      </div>
                      <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginTop: 12 }}>
                        <a
                          href={`/products/${p.slug}`}
                          className="soft-cta-link"
                          style={{ marginTop: 0 }}
                          onClick={(e) => { e.preventDefault(); openProductPage(p.slug); }}
                        >
                          View Full Page <ArrowRight size={14} />
                        </a>
                        <button
                          type="button"
                          className="soft-cta-link"
                          style={{ marginTop: 0, opacity: 0.78 }}
                          onClick={() => scrollToBook(p.name)}
                        >
                          Request Demo
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* GLOBAL OFFICES & COMMUNITY GALLERY */}
            <section className="band-mist">
              <div className="wrap">
                <span className="sec-tag">▲ Real People · Real Offices</span>
                <h2 className="sec-h2">Inside Growthryx.</h2>

                <div className="photo-row-4">
                  <div className="photo-tile">
                    <img src="/images/growthryx-hq-founder.jpg" alt="Founder outside Growthryx HQ" />
                    <span>Global HQ</span>
                  </div>
                  <div className="photo-tile">
                    <img src="/images/growthryx-office-lobby.jpg" alt="Growthryx Lobby" />
                    <span>Main Lobby</span>
                  </div>
                  <div className="photo-tile">
                    <img src="/images/growthryx-leadership-duo.jpg" alt="Growthryx Advisory Team" />
                    <span>Advisory Desk</span>
                  </div>
                  <div className="photo-tile">
                    <img src="/images/growthryx-meeting-hall.jpg" alt="Growthryx Executive Summit" />
                    <span>Annual Summit</span>
                  </div>
                </div>
              </div>
            </section>

            {/* NATURAL ENGLISH REVIEWS */}
            <section className="band-white">
              <div className="wrap">
                <span className="sec-tag">▲ Client Stories</span>
                <h2 className="sec-h2">What founders say after rollout.</h2>

                <div className="rev-grid">
                  {REVIEWS.map((r) => (
                    <blockquote key={r.name} className="rev-card">
                      <div>
                        <div className="rev-stars">★★★★★</div>
                        <p>“{r.quote}”</p>
                      </div>
                      <footer className="rev-author">
                        <strong>{r.name}</strong>
                        <span>{r.role}</span>
                      </footer>
                    </blockquote>
                  ))}
                </div>
              </div>
            </section>

            {/* BOOKING + FAQ + TRUST GUARANTEES */}
            <section id="book" className="band-mist">
              <div className="wrap book-grid">
                <div>
                  <span className="sec-tag">▲ Private Briefing</span>
                  <h2 className="sec-h2">Book your 20-minute strategy call.</h2>
                  <p style={{ fontSize: 16, color: 'var(--ink-2)', marginTop: 12, maxWidth: 460 }}>
                    Review your current growth stack directly with our team and leave with a clear
                    90-day automation plan.
                  </p>

                  <div className="trust-badges-row">
                    <span><ShieldCheck size={16} /> End-to-end encrypted</span>
                    <span><Zap size={16} /> 14-day live deployment</span>
                    <span><Lock size={16} /> Dedicated engineer</span>
                  </div>

                  <div className="faq-list">
                    {FAQS.map((f, i) => (
                      <div key={f.q} className="faq-item">
                        <button
                          type="button"
                          className="faq-q"
                          onClick={() => setOpenFaq(openFaq === i ? null : i)}
                        >
                          <span>{f.q}</span>
                          <ChevronDown
                            size={16}
                            style={{ transform: openFaq === i ? 'rotate(180deg)' : 'none', transition: '0.2s' }}
                          />
                        </button>
                        {openFaq === i && <div className="faq-a">{f.a}</div>}
                      </div>
                    ))}
                  </div>
                </div>

                <BookingWidget
                  heading="Pick a time"
                  subHeading="Schedule directly with a Growthryx advisor."
                  meetingTitle="Growthryx Strategy Briefing"
                  sourcePage="growthryx-final"
                  productInterest={selectedProduct}
                />
              </div>
            </section>
          </>
        )}

        {page === 'software' && (
          <SoftwareHubFullPage onSelectProduct={openProductPage} onBook={() => scrollToBook()} />
        )}

        {page === 'product' && (
          <ProductDetailView
            product={activeProduct}
            onBack={() => go('software')}
            onSelectProduct={openProductPage}
            onBookDemo={(name) => scrollToBook(name)}
          />
        )}

        {page === 'services' && (
          <ServicesFullPage onBook={() => scrollToBook()} onGoPlans={() => go('plans')} />
        )}

        {page === 'workshop' && (
          <WorkshopFullPage onBook={() => scrollToBook()} onWatch={() => setActiveVid(VIDEOS[0])} />
        )}

        {page === 'results' && (
          <ResultsFullPage onBook={() => scrollToBook()} />
        )}

        {page === 'plans' && <BusinessPlansPage onBook={scrollToBook} initialBlueprintId={activeBlueprintId} />}

        {(page === 'blog' || page === 'blogPost') && (
          <BlogPage
            slug={activeBlogSlug}
            onNavigate={(path) => applyPath(path, true)}
            onBook={(interest) => scrollToBook(interest)}
          />
        )}

        {page === 'company' && (
          <CompanyFullPage onBook={() => scrollToBook()} onContact={() => go('contact')} />
        )}

        {(page === 'privacy' || page === 'terms' || page === 'refund' || page === 'cookies' || page === 'security' || page === 'contact') && (
          <LegalPage type={page} onBook={() => scrollToBook()} />
        )}
      </main>

      {activeVid && (
        <div className="v-modal-bg" onClick={() => setActiveVid(null)}>
          <div className="v-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="v-modal-close" onClick={() => setActiveVid(null)} aria-label="Close">
              <X size={18} />
            </button>
            <img src={activeVid.img} alt={activeVid.title} className="v-modal-img" />
            <div className="v-modal-overlay">
              <span className="tri-eyebrow">▲ {activeVid.sub}</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 28, maxWidth: 580, marginBottom: 12 }}>
                {activeVid.title}
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.78)', maxWidth: 520, marginBottom: 22 }}>
                {activeVid.desc}
              </p>
              <button type="button" className="btn-cobalt" onClick={() => { setActiveVid(null); scrollToBook(); }}>
                Book Strategy Call <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PRODUCTION ENTERPRISE MULTI-COLUMN FOOTER */}
      <footer className="giant-foot">
        <div className="wrap">
          <div className="gf-cols">
            <div className="gf-brand-col">
              <TriangleEyeLogo light size={40} />
              <p className="gf-about">
                Custom software, websites, WordPress, CRM, AI automation &amp; WhatsApp agents. Founded by MR William (Est. 2006) · Nearly 21 years of global delivery.
              </p>
              <div className="gf-hq">
                <strong>US Main HQ:</strong> One World Trade Center, New York, NY 10007, USA
              </div>
              <div className="gf-contact-links">
                <a href="mailto:hello@growthryx.com">hello@growthryx.com</a>
                <a href="mailto:sales@growthryx.com">sales@growthryx.com</a>
                <a href="tel:+919310256515">+91 9310256515</a>
              </div>
            </div>

            <div className="gf-col">
              <h4>Products</h4>
              {SITE_CONFIG.products.map((p) => (
                <a key={p.slug} href={`/products/${p.slug}`} onClick={(e) => { e.preventDefault(); openProductPage(p.slug); }}>{p.name}</a>
              ))}
            </div>

            <div className="gf-col">
              <h4>Services</h4>
              <a href="/services" onClick={(e) => { e.preventDefault(); go('services'); }}>Website Designing</a>
              <a href="/services" onClick={(e) => { e.preventDefault(); go('services'); }}>WordPress Development</a>
              <a href="/services" onClick={(e) => { e.preventDefault(); go('services'); }}>Custom Software</a>
              <a href="/services" onClick={(e) => { e.preventDefault(); go('services'); }}>AI Automation &amp; CRM</a>
              <a href="/services" onClick={(e) => { e.preventDefault(); go('services'); }}>AI &amp; WhatsApp Agents</a>
              <a href="/services" onClick={(e) => { e.preventDefault(); go('services'); }}>Brand Planning</a>
            </div>

            <div className="gf-col">
              <h4>Company</h4>
              <a href="/company" onClick={(e) => { e.preventDefault(); go('company'); }}>About Us</a>
              <a href="/solutions" onClick={(e) => { e.preventDefault(); go('plans'); }}>Business Plans</a>
              <a href="/workshop" onClick={(e) => { e.preventDefault(); go('workshop'); }}>Workshop</a>
              <a href="/blog" onClick={(e) => { e.preventDefault(); go('blog'); }}>Playbooks &amp; Blog</a>
              <a href="/results" onClick={(e) => { e.preventDefault(); go('results'); }}>Results</a>
              <a href="/contact" onClick={(e) => { e.preventDefault(); go('contact'); }}>Contact &amp; Offices</a>
            </div>

            <div className="gf-col">
              <h4>Legal &amp; Trust</h4>
              <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); go('privacy'); }}>Privacy Policy</a>
              <a href="/terms-and-conditions" onClick={(e) => { e.preventDefault(); go('terms'); }}>Terms &amp; Conditions</a>
              <a href="/refund-policy" onClick={(e) => { e.preventDefault(); go('refund'); }}>Refund Policy</a>
              <a href="/cookie-policy" onClick={(e) => { e.preventDefault(); go('cookies'); }}>Cookie Policy</a>
              <a href="/security" onClick={(e) => { e.preventDefault(); go('security'); }}>Security &amp; Compliance</a>
            </div>
          </div>

          <div className="gf-wordmark"><GrowthryxWordmark light giant /></div>

          <div className="gf-bot">
            <span suppressHydrationWarning>© {new Date().getFullYear()} Growthryx · Founded by MR William (Est. 2006) · One World Trade Center, New York</span>
            <span>US · India · UK · UAE · Singapore · Australia · Canada · Germany</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
