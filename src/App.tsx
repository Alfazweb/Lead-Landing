import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EcosystemMarquee } from './components/EcosystemMarquee';
import { SolutionFinder } from './components/SolutionFinder';
import { AutomationHubMap } from './components/AutomationHubMap';
import { IndustryPlaybooks } from './components/IndustryPlaybooks';
import { RevenueLeakCalculator } from './components/RevenueLeakCalculator';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { StickyLeadBar } from './components/StickyLeadBar';
import { ArchitectureAndProducts } from './components/ArchitectureAndProducts';
import { TrustAndResources } from './components/TrustAndResources';
import { Footer } from './components/Footer';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { ModalType, Modals } from './components/Modals';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { PageRoute, SITE_CONFIG } from './data/siteConfig';

function parseHashRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#/, '') || '/';
  if (clean === '/' || clean === '') return { page: 'home' };
  if (clean === '/products') return { page: 'products' };
  if (clean.startsWith('/products/')) {
    const slug = clean.slice('/products/'.length).replace(/\/$/, '');
    if (SITE_CONFIG.products.some((p) => p.slug === slug)) {
      return { page: 'product', slug };
    }
    return { page: 'products' };
  }
  if (clean === '/about') return { page: 'about' };
  if (clean === '/contact') return { page: 'contact' };
  if (clean === '/privacy-policy') return { page: 'privacy' };
  if (clean === '/terms-and-conditions') return { page: 'terms' };
  return { page: 'home' };
}

export function App() {
  const [route, setRoute] = useState<PageRoute>(() => parseHashRoute(window.location.hash));
  const [modal, setModal] = useState<ModalType>(null);
  const [inquiryProduct, setInquiryProduct] = useState<string>('General Consultation');
  const [aiOpen, setAiOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  const navigate = useCallback((path: string) => {
    const normalized = path.startsWith('/') ? path : `/${path}`;
    window.location.hash = normalized;
    setRoute(parseHashRoute(`#${normalized}`));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setModal('search');
      } else if (e.key === 'Escape') {
        setModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY > 12 || window.innerWidth < 1024) return;
      try {
        if (sessionStorage.getItem('gaa_exit_shown')) return;
        sessionStorage.setItem('gaa_exit_shown', '1');
      } catch {
        return;
      }
      setModal((prev) => {
        if (prev) return prev;
        setInquiryProduct('General Consultation (Exit Offer)');
        return 'inquiry';
      });
    };
    document.addEventListener('mouseleave', onMouseLeave);
    return () => document.removeEventListener('mouseleave', onMouseLeave);
  }, []);

  const handleOpenInquiry = useCallback((productInterest?: string) => {
    setInquiryProduct(productInterest || 'General Consultation');
    setModal('inquiry');
  }, []);

  const handleAskAi = useCallback((prompt?: string) => {
    setAiOpen(true);
    if (prompt) setQueuedPrompt(prompt);
  }, []);

  const handleConsumePrompt = useCallback(() => {
    setQueuedPrompt(null);
  }, []);

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    let title = 'Global AI — Autonomous Lead-to-Payment, Voice, CRM & Business Automation';
    let desc =
      'Global AI automates revenue, sales, Google Meet tracking, WhatsApp closing, Razorpay payment recovery, AI calling, employee task accountability, and CRM/ERP sync worldwide.';

    if (route.page === 'products') {
      title = '5 AI Products — LeadClose AI, VoxDesk AI, OpsTrack AI, DealFlow CRM & CoreSync OS | Global AI';
      desc = 'Explore all 5 connected Global AI products built for India and global businesses.';
    } else if (route.page === 'product') {
      const p = SITE_CONFIG.products.find((item) => item.slug === route.slug);
      if (p) {
        title = `${p.name} — ${p.tagline} | Global AI`;
        desc = p.summary;
      }
    } else if (route.page === 'about') {
      title = 'About Global AI — Enterprise Business Automation Suite';
      desc = 'Learn how Global AI connects Meta, Google Meet, Razorpay, WhatsApp, Voice, CRM, and ERP systems for global growth.';
    } else if (route.page === 'contact') {
      title = 'Contact Global AI — Request a Free Custom Consultation';
      desc = 'Submit your company details (company email or Gmail accepted) for a tailored Global AI walkthrough.';
    } else if (route.page === 'privacy') {
      title = 'Privacy Policy | Global AI';
      desc = 'Privacy Policy and data protection commitments for Global AI.';
    } else if (route.page === 'terms') {
      title = 'Terms & Conditions | Global AI';
      desc = 'Terms and Conditions governing the use of Global AI software and services.';
    }

    document.title = title;
    if (metaDesc) metaDesc.setAttribute('content', desc);
  }, [route]);

  const activeProduct =
    route.page === 'product'
      ? SITE_CONFIG.products.find((p) => p.slug === route.slug) || SITE_CONFIG.products[0]
      : null;

  return (
    <div id="app-shell">
      <Navbar
        route={route}
        onNavigate={navigate}
        onOpenInquiry={handleOpenInquiry}
        onOpenSearch={() => setModal('search')}
        onOpenAi={handleAskAi}
      />

      <main>
        {route.page === 'home' && (
          <>
            <HeroSection
              onOpenInquiry={handleOpenInquiry}
              onNavigate={navigate}
              onAskAi={handleAskAi}
            />
            <EcosystemMarquee />
            <SolutionFinder
              onNavigate={navigate}
              onOpenInquiry={handleOpenInquiry}
            />
            <AutomationHubMap
              onNavigate={navigate}
              onOpenInquiry={handleOpenInquiry}
            />
            <IndustryPlaybooks
              onNavigate={navigate}
              onOpenInquiry={handleOpenInquiry}
            />
            <RevenueLeakCalculator onOpenInquiry={handleOpenInquiry} />
            <BeforeAfterSection onOpenInquiry={handleOpenInquiry} />
            <ArchitectureAndProducts
              onOpenInquiry={handleOpenInquiry}
              onNavigate={navigate}
              onAskAi={handleAskAi}
            />
            <TrustAndResources onNavigate={navigate} onAskAi={handleAskAi} />
          </>
        )}

        {route.page === 'products' && (
          <ProductsPage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />
        )}

        {route.page === 'product' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            onNavigate={navigate}
            onAskAi={handleAskAi}
          />
        )}

        {route.page === 'about' && (
          <AboutPage onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />
        )}

        {route.page === 'contact' && (
          <ContactPage defaultProduct={route.productInterest} onNavigate={navigate} />
        )}

        {route.page === 'privacy' && <PrivacyPolicyPage onNavigate={navigate} />}
        {route.page === 'terms' && <TermsPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} onOpenInquiry={handleOpenInquiry} />

      <StickyLeadBar onOpenInquiry={handleOpenInquiry} />

      <AiAssistantWidget
        isOpen={aiOpen}
        onToggle={setAiOpen}
        externalPrompt={queuedPrompt}
        onConsumeExternalPrompt={handleConsumePrompt}
        onOpenInquiry={handleOpenInquiry}
        onNavigate={navigate}
      />

      <Modals
        modal={modal}
        defaultProduct={inquiryProduct}
        onClose={() => setModal(null)}
        onNavigate={navigate}
      />
    </div>
  );
}

export default App;
