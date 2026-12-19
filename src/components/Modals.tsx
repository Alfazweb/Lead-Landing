import { useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { LeadForm } from './LeadForm';

export type ModalType = 'inquiry' | 'search' | null;

interface ModalsProps {
  modal: ModalType;
  defaultProduct?: string;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function Modals({ modal, defaultProduct, onClose, onNavigate }: ModalsProps) {
  const [searchQuery, setSearchQuery] = useState('');

  if (!modal) return null;

  const searchItems = [
    ...SITE_CONFIG.products.map((p) => ({
      title: p.name,
      desc: p.tagline,
      category: p.isFlagship ? 'Flagship' : 'Product',
      path: `/products/${p.slug}`,
    })),
    {
      title: 'All 5 AI Products',
      desc: 'Compare LeadClose AI, VoxDesk AI, OpsTrack AI, DealFlow CRM & CoreSync OS',
      category: 'Page',
      path: '/products',
    },
    {
      title: 'About Global Ai Ayurrishi',
      desc: 'Our mission, trust philosophy, and 5-product ecosystem',
      category: 'Page',
      path: '/about',
    },
    {
      title: 'Contact & Consultation',
      desc: 'Call +91 9310256515 or submit your company details',
      category: 'Page',
      path: '/contact',
    },
    {
      title: 'Privacy Policy',
      desc: 'Data handling, security, and DPDP Act compliance details',
      category: 'Legal',
      path: '/privacy-policy',
    },
    {
      title: 'Terms & Conditions',
      desc: 'Terms of use, messaging/calling compliance & governing law',
      category: 'Legal',
      path: '/terms-and-conditions',
    },
  ].filter(
    (item) =>
      !searchQuery.trim() ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-card-scroll" role="dialog" aria-modal="true">
        {modal === 'inquiry' && (
          <div>
            <div
              style={{
                background: 'linear-gradient(135deg, #001e5b 0%, #022ac0 100%)',
                color: '#fff',
                padding: '20px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <div>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: '#08e3cc', letterSpacing: '0.06em' }}>
                  {SITE_CONFIG.brand.name} • FREE CONSULTATION
                </div>
                <h3 style={{ color: '#fff', fontSize: 21, marginTop: 4 }}>
                  Request a Custom Walkthrough
                </h3>
              </div>
              <button
                type="button"
                className="icon-btn"
                style={{ color: '#fff' }}
                onClick={onClose}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div style={{ padding: 26 }}>
              <LeadForm
                defaultProduct={defaultProduct || 'General Consultation'}
                sourcePage="Consultation Popup Modal"
                compact
                onNavigate={(path) => {
                  onClose();
                  onNavigate(path);
                }}
              />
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
                placeholder="Search LeadClose AI, VoxDesk AI, Privacy Policy, Contact..."
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  fontSize: 15,
                  color: '#032d60',
                }}
              />
              <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
                <X size={18} />
              </button>
            </div>

            <div style={{ maxHeight: 380, overflowY: 'auto', padding: 14 }}>
              {searchItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: 24, color: '#56677c', fontSize: 14 }}>
                  No matching pages found. Try searching “LeadClose” or “Privacy”.
                </div>
              ) : (
                searchItems.map((item) => (
                  <button
                    key={`${item.category}-${item.title}`}
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigate(item.path);
                    }}
                    className="search-result-btn"
                  >
                    <div>
                      <div style={{ fontWeight: 700, color: '#032d60', fontSize: 14.5 }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: 12.5, color: '#56677c' }}>{item.desc}</div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                      <span className="search-cat-pill">{item.category}</span>
                      <ArrowRight size={14} color="#0176d3" />
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
