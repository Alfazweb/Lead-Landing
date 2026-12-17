import { FormEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  Phone,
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
      category: 'AI Module',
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
                background: 'linear-gradient(135deg, #001e5b 0%, #022ac0 100%)',
                color: '#fff',
                padding: '22px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: '#08e3cc' }}>
                  {SITE_CONFIG.brand.name} • 1:1 FOUNDER SESSION
                </div>
                <h3 style={{ color: '#fff', fontSize: 22, marginTop: 4 }}>
                  Book Your Business Kundali (₹999) or Demo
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
                  <h3 style={{ fontSize: 22, color: '#032d60', marginBottom: 8 }}>
                    Booking Request Confirmed!
                  </h3>
                  <p style={{ color: '#4d5c70', marginBottom: 18 }}>
                    The {SITE_CONFIG.brand.name} team will reach out shortly. For immediate priority,
                    call <strong>{SITE_CONFIG.brand.phone}</strong> or email{' '}
                    <strong>{SITE_CONFIG.brand.email}</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn btn-pill-blue"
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
                    <input required type="text" placeholder="Your full name *" style={inputStyle} />
                    <input required type="tel" placeholder="WhatsApp / Phone number *" style={inputStyle} />
                  </div>
                  <input required type="email" placeholder="Work email *" style={inputStyle} />
                  <input required type="text" placeholder="Company name *" style={inputStyle} />
                  <select defaultValue="kundali" style={inputStyle}>
                    <option value="kundali">1:1 Business Kundali Founder Session (₹999)</option>
                    <option value="saas">Plug &amp; Play AI SaaS Suite (₹10–20K/mo)</option>
                    <option value="custom">Full Custom AI Automation &amp; ERP Sync</option>
                  </select>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: 13, color: '#032d60', fontWeight: 600 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Phone size={14} color="#0176d3" /> {SITE_CONFIG.brand.phone}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Mail size={14} color="#0176d3" /> {SITE_CONFIG.brand.email}
                    </span>
                  </div>
                  <button type="submit" className="btn btn-pill-blue" style={{ marginTop: 4 }}>
                    Confirm Booking <ArrowRight size={16} />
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
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#08e3cc' }}>
                  {activeTour.badge}
                </div>
                <strong style={{ fontSize: 17 }}>{activeTour.product}</strong>
              </div>
              <button type="button" className="icon-btn" style={{ color: '#fff' }} onClick={onClose}>
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: 24 }}>
              <h3 style={{ fontSize: 20, color: '#032d60', marginBottom: 8 }}>{activeTour.headline}</h3>
              <p style={{ fontSize: 14.5, color: '#445468', margin: '0 0 18px' }}>{activeTour.summary}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
                {activeTour.steps.map((s) => (
                  <div
                    key={s.title}
                    style={{
                      background: '#f4f9fe',
                      border: '1px solid #d8e6f3',
                      borderRadius: 12,
                      padding: '12px 14px',
                    }}
                  >
                    <strong style={{ color: '#032d60', fontSize: 14 }}>{s.title}</strong>
                    <div style={{ fontSize: 13.5, color: '#445468', marginTop: 3 }}>{s.detail}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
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
                    onAskAi(`Tell me more about ${activeTour.product}`);
                  }}
                >
                  <Sparkles size={15} />
                  Ask Ayurrishi AI
                </button>
                <button
                  type="button"
                  className="btn btn-pill-blue btn-sm"
                  onClick={() => onSwitchModal('trial')}
                >
                  Book ₹999 Session <ArrowRight size={15} />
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
                placeholder="Search AI Calls, WhatsApp, Task Tracker, CRM, or Pricing..."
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
