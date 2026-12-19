import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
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
