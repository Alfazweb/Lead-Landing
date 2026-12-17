import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ArchitectureAndProducts } from './components/ArchitectureAndProducts';
import { TrustAndResources } from './components/TrustAndResources';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { ModalType, Modals } from './components/Modals';
import { DemoTourItem } from './data/siteConfig';

export function App() {
  const [modal, setModal] = useState<ModalType>(null);
  const [selectedTour, setSelectedTour] = useState<DemoTourItem | null>(null);
  const [aiOpen, setAiOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<string | null>(null);

  useEffect(() => {
    if (window.location.hash) {
      const targetId = window.location.hash.slice(1);
      window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY - 260;
          window.scrollTo({ top: Math.max(0, y) });
        }
      }, 150);
    }

    const targets = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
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

  const handleAskAi = useCallback((prompt?: string) => {
    setAiOpen(true);
    if (prompt) {
      setQueuedPrompt(prompt);
    }
  }, []);

  const handleConsumePrompt = useCallback(() => {
    setQueuedPrompt(null);
  }, []);

  const handleOpenDemo = useCallback((tour?: DemoTourItem) => {
    if (tour) setSelectedTour(tour);
    setModal('demo');
  }, []);

  return (
    <div id="app-shell">
      <Navbar
        onOpenTrial={() => setModal('trial')}
        onOpenDemo={() => handleOpenDemo()}
        onOpenSearch={() => setModal('search')}
        onOpenAi={handleAskAi}
      />

      <main>
        <HeroSection
          onOpenTrial={() => setModal('trial')}
          onOpenDemo={handleOpenDemo}
          onAskAi={handleAskAi}
        />

        <ArchitectureAndProducts
          onOpenTrial={() => setModal('trial')}
          onOpenDemo={() => handleOpenDemo()}
          onAskAi={handleAskAi}
        />

        <TrustAndResources
          onOpenTrial={() => setModal('trial')}
          onOpenDemo={() => handleOpenDemo()}
          onAskAi={handleAskAi}
        />
      </main>

      <AiAssistantWidget
        isOpen={aiOpen}
        onToggle={setAiOpen}
        externalPrompt={queuedPrompt}
        onConsumeExternalPrompt={handleConsumePrompt}
        onOpenTrial={() => setModal('trial')}
        onOpenDemo={() => handleOpenDemo()}
      />

      <Modals
        modal={modal}
        selectedTour={selectedTour}
        onClose={() => setModal(null)}
        onSwitchModal={setModal}
        onAskAi={handleAskAi}
      />
    </div>
  );
}

export default App;
