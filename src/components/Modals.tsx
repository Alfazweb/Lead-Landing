import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Play,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { DemoTourItem, SITE_CONFIG } from '../data/siteConfig';

export type ModalType = 'trial' | 'demo' | 'search' | null;

interface ModalsProps {
  modal: ModalType;
  selectedTour: DemoTourItem | null;
  onClose: () => void;
  onSwitchModal: (next: ModalType) => void;
  onAskAi: (prompt: string) => void;
}

export function Modals({
  modal,
  selectedTour,
  onClose,
  onSwitchModal,
  onAskAi,
}: ModalsProps) {
  const [submitted, setSubmitted] = useState(false);
  const [activeTour, setActiveTour] = useState<DemoTourItem>(
    selectedTour || SITE_CONFIG.demoTours[0]
  );
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (selectedTour) {
      setActiveTour(selectedTour);
    }
  }, [selectedTour]);

  if (!modal) return null;

  const handleTrialSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const allSearchItems = [
    ...SITE_CONFIG.navMenus.flatMap((m) =>
      m.items.map((i) => ({ title: i.title, desc: i.desc, category: m.label }))
    ),
    ...SITE_CONFIG.demoTours.map((t) => ({
      title: t.product,
      desc: t.headline,
      category: 'Product Demo',
    })),
  ].filter(
    (item) =>
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card" role="dialog" aria-modal="true">
        {modal === 'trial' && (
          <div>
            <div
              style={{
                background: 'linear-gradient(135deg, #001e5b 0%, #0176d3 100%)',
                color: '#fff',
                padding: '22px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, opacity: 0.85 }}>
                  START YOUR FREE TRIAL
                </div>
                <h3 style={{ color: '#fff', fontSize: 22, marginTop: 4 }}>
                  Get started with the #1 Agentic CRM
                </h3>
              </div>
              <button type="button" className="icon-btn" style={{ color: '#fff' }} onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: 26 }}>
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '18px 0' }}>
                  <CheckCircle2 size={48} color="#2e844a" style={{ marginBottom: 12 }} />
                  <h3 style={{ fontSize: 22, marginBottom: 8 }}>Trial request confirmed!</h3>
                  <p style={{ color: '#4d5c70', marginBottom: 22 }}>
                    Your CRM + Agentforce workspace sandbox is ready.
                  </p>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => {
                      setSubmitted(false);
                      onClose();
                    }}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleTrialSubmit}
                  style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                    <input required type="text" placeholder="First name *" style={inputStyle} />
                    <input required type="text" placeholder="Last name *" style={inputStyle} />
                  </div>
                  <input required type="email" placeholder="Work email *" style={inputStyle} />
                  <input required type="text" placeholder="Company *" style={inputStyle} />
                  <select defaultValue="50-250" style={inputStyle}>
                    <option value="1-50">1 – 50 employees</option>
                    <option value="50-250">50 – 250 employees</option>
                    <option value="250-1000">250 – 1,000 employees</option>
                    <option value="1000+">1,000+ employees</option>
                  </select>
                  <button type="submit" className="btn btn-primary" style={{ marginTop: 6 }}>
                    Start my free trial <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {modal === 'demo' && (
          <div>
            <div
              style={{
                background: '#001e5b',
                color: '#fff',
                padding: '18px 24px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Play size={18} color="#7fd1ff" fill="#7fd1ff" />
                <strong style={{ fontSize: 17 }}>
                  {activeTour.product}: {activeTour.headline}
                </strong>
              </div>
              <button type="button" className="icon-btn" style={{ color: '#fff' }} onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: 22 }}>
              <div
                style={{
                  borderRadius: 14,
                  overflow: 'hidden',
                  background: '#000',
                  marginBottom: 16,
                }}
              >
                <video
                  key={activeTour.id}
                  controls
                  autoPlay
                  playsInline
                  poster={activeTour.poster}
                  style={{ width: '100%', maxHeight: 360, display: 'block' }}
                >
                  <source src={activeTour.videoWebm} type="video/webm" />
                  <source src={activeTour.videoMp4} type="video/mp4" />
                </video>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
                {SITE_CONFIG.demoTours.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTour(t)}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 999,
                      border: `1.5px solid ${activeTour.id === t.id ? '#0176d3' : '#d8e6f3'}`,
                      background: activeTour.id === t.id ? '#eaf5fe' : '#fff',
                      color: '#032d60',
                      fontWeight: 700,
                      fontSize: 12.5,
                    }}
                  >
                    {t.product}
                  </button>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => {
                    onClose();
                    onAskAi(`Tell me more about ${activeTour.product} and how it works.`);
                  }}
                >
                  <Sparkles size={15} />
                  Ask Agentforce about {activeTour.product}
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onSwitchModal('trial')}
                >
                  Start for free <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </div>
        )}

        {modal === 'search' && (
          <div>
            <div
              style={{
                padding: '16px 20px',
                borderBottom: '1px solid #d8e6f3',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Search size={18} color="#0176d3" />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Ask Agentforce or search products, demos, and solutions..."
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  fontSize: 15,
                  color: '#032d60',
                }}
              />
              <button type="button" className="icon-btn" onClick={onClose}>
                <X size={18} />
              </button>
            </div>

            <div style={{ maxHeight: 360, overflowY: 'auto', padding: 14 }}>
              {allSearchItems.slice(0, 8).map((item) => (
                <button
                  key={`${item.category}-${item.title}`}
                  type="button"
                  onClick={() => {
                    onClose();
                    onAskAi(`Explain ${item.title}`);
                  }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: 10,
                    border: 'none',
                    background: 'transparent',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, color: '#032d60', fontSize: 14.5 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12.5, color: '#56677c' }}>{item.desc}</div>
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      background: '#eaf5fe',
                      color: '#0176d3',
                      padding: '3px 9px',
                      borderRadius: 999,
                      flexShrink: 0,
                    }}
                  >
                    {item.category}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '11px 14px',
  borderRadius: 10,
  border: '1.5px solid #d8e6f3',
  fontSize: 14.5,
  fontFamily: 'inherit',
  color: '#032d60',
  outline: 'none',
};
