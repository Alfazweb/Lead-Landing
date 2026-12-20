import { FormEvent, useEffect, useRef, useState } from 'react';
import { ArrowRight, Bot, CheckCircle2, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  trace?: string;
  ctaLabel?: string;
  ctaPath?: string;
  openInquiry?: boolean;
}

interface AiAssistantWidgetProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  externalPrompt: string | null;
  onConsumeExternalPrompt: () => void;
  onOpenInquiry: (productInterest?: string) => void;
  onNavigate: (path: string) => void;
}

function generateSmartReply(query: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = query.toLowerCase();

  if (q.includes('price') || q.includes('pricing') || q.includes('cost') || q.includes('plan') || q.includes('fee')) {
    return {
      trace: 'Custom Consultation Only',
      text: 'We do not display fixed public pricing because every business has different lead volume, integrations, and team workflows. Share your Company Name, Name, Phone, Email (company or Gmail), and Turnover — our team will prepare a tailored walkthrough!',
      ctaLabel: 'Open Consultation Form',
      openInquiry: true,
    };
  }

  if (
    q.includes('lead') ||
    q.includes('meta') ||
    q.includes('razorpay') ||
    q.includes('recover') ||
    q.includes('dead') ||
    q.includes('failed') ||
    q.includes('owner')
  ) {
    return {
      trace: 'LeadClose AI • Flagship Engine',
      text: 'LeadClose AI is our flagship product! It connects Meta Lead Ads, Razorpay payments, and WhatsApp automation. It includes: (1) AI Customer WhatsApp Agent that chats & collects Razorpay payments, (2) AI Recovery Calling Agent that auto-calls dead/failed leads to finish payment, and (3) AI Owner WhatsApp Assistant that sends live sales & revenue updates straight to you!',
      ctaLabel: 'View LeadClose AI Page',
      ctaPath: '/products/leadclose-ai',
    };
  }

  if (q.includes('voice') || q.includes('language') || q.includes('whatsapp') || q.includes('email')) {
    return {
      trace: 'VoxDesk AI • 32+ Languages',
      text: 'VoxDesk AI handles inbound/outbound AI Voice Calls, WhatsApp messaging, and Email triage 24/7 in 32+ Global & Indian Languages with <10s response time and automatic CRM logging.',
      ctaLabel: 'View VoxDesk AI Page',
      ctaPath: '/products/voxdesk-ai',
    };
  }

  if (q.includes('task') || q.includes('pulse') || q.includes('employee') || q.includes('attendance') || q.includes('hr')) {
    return {
      trace: 'OpsTrack AI • Accountability',
      text: 'OpsTrack AI tracks daily/weekly/monthly tasks, attendance clock-ins, breaks, and field geo-location with 4-tier role privacy. AI auto-calls employees on pending tasks and sends instant WhatsApp alerts to managers.',
      ctaLabel: 'View OpsTrack AI Page',
      ctaPath: '/products/opstrack-ai',
    };
  }

  if (q.includes('crm') || q.includes('core') || q.includes('sales')) {
    return {
      trace: 'DealFlow CRM • Human + AI',
      text: 'DealFlow CRM lets AI handle repetitive first-level qualification calls and lead scoring so your human closers receive only verified, high-intent buyers with full chat & call history.',
      ctaLabel: 'View DealFlow CRM Page',
      ctaPath: '/products/dealflow-crm',
    };
  }

  if (q.includes('grid') || q.includes('erp') || q.includes('sap') || q.includes('tally') || q.includes('zoho')) {
    return {
      trace: 'CoreSync OS • 5-Dept System',
      text: 'CoreSync OS connects Marketing, Sales, Production, Operations, and HR into one closed-loop AI operating system with one-click bi-directional sync for SAP, Tally, Zoho, and Salesforce.',
      ctaLabel: 'View CoreSync OS Page',
      ctaPath: '/products/coresync-os',
    };
  }

  if (q.includes('contact') || q.includes('phone') || q.includes('number') || q.includes('gmail')) {
    return {
      trace: 'Direct Contact Desk',
      text: `Call or WhatsApp ${SITE_CONFIG.brand.name} at ${SITE_CONFIG.brand.phone} or email ${SITE_CONFIG.brand.email}. You can also submit our quick consultation form using either a company email or normal Gmail!`,
      ctaLabel: 'Open Contact Page',
      ctaPath: '/contact',
    };
  }

  return {
    trace: `${SITE_CONFIG.brand.name} • 5-Product Suite`,
    text: 'We offer 5 unique AI products: LeadClose AI (Flagship Meta + Razorpay + WhatsApp + Recovery Calling), VoxDesk AI, OpsTrack AI, DealFlow CRM, and CoreSync OS. Click below to explore all 5 products or request a tailored walkthrough!',
    ctaLabel: 'Explore All 5 Products',
    ctaPath: '/products',
  };
}

export function AiAssistantWidget({
  isOpen,
  onToggle,
  externalPrompt,
  onConsumeExternalPrompt,
  onOpenInquiry,
  onNavigate,
}: AiAssistantWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      trace: `${SITE_CONFIG.brand.name} • Online`,
      text: 'Namaste! Ask me about LeadClose AI (Meta + Razorpay + WhatsApp + AI Calling Recovery), any of our 5 AI products, or book a free consultation.',
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendPrompt = (text: string) => {
    const clean = text.trim();
    if (!clean) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: clean }]);
    setTyping(true);

    window.setTimeout(() => {
      const generated = generateSmartReply(clean);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', ...generated },
      ]);
      setTyping(false);
    }, 450);
  };

  useEffect(() => {
    if (externalPrompt) {
      onToggle(true);
      sendPrompt(externalPrompt);
      onConsumeExternalPrompt();
    }
  }, [externalPrompt, onConsumeExternalPrompt, onToggle]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, isOpen]);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || typing) return;
    const next = input;
    setInput('');
    sendPrompt(next);
  };

  if (!isOpen) {
    return (
      <div className="ai-fab-wrap">
        <button
          type="button"
          className="ai-fab-btn"
          onClick={() => onToggle(true)}
          aria-label={`Ask ${SITE_CONFIG.brand.aiAssistantName}`}
        >
          <Sparkles size={18} />
          <span className="ai-fab-label">Ask {SITE_CONFIG.brand.aiAssistantName}</span>
        </button>
      </div>
    );
  }

  return (
    <aside className="ai-drawer" aria-label={SITE_CONFIG.brand.aiAssistantName}>
      <div className="ai-drawer-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              background: 'rgba(255,255,255,0.16)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Bot size={19} />
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14.5 }}>{SITE_CONFIG.brand.aiAssistantName}</div>
            <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.82)' }}>
              ● {SITE_CONFIG.brand.name}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="icon-btn"
            style={{ color: '#fff' }}
            title="Reset chat"
            onClick={() =>
              setMessages([
                {
                  id: 'welcome-reset',
                  role: 'assistant',
                  trace: 'Session Reset',
                  text: 'How can Global Ai Ayurrishi help automate your business today?',
                },
              ])
            }
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            className="icon-btn"
            style={{ color: '#fff' }}
            title="Close chat"
            onClick={() => onToggle(false)}
          >
            <X size={18} />
          </button>
        </div>
      </div>

      <div className="ai-drawer-messages" ref={scrollRef}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={msg.role === 'user' ? 'agent-bubble-user' : 'agent-bubble-bot'}
            style={{ animation: 'fadeInSlide 0.22s ease' }}
          >
            {msg.trace && (
              <div className="agent-step-pill">
                <CheckCircle2 size={12} />
                <span>{msg.trace}</span>
              </div>
            )}
            <div style={{ color: msg.role === 'user' ? '#032d60' : '#1b2b3e', lineHeight: 1.5 }}>
              {msg.text}
            </div>
            {msg.ctaLabel && (
              <div style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="btn btn-pill-blue btn-sm"
                  style={{ fontSize: 12, padding: '6px 12px' }}
                  onClick={() => {
                    onToggle(false);
                    if (msg.openInquiry) onOpenInquiry();
                    else if (msg.ctaPath) onNavigate(msg.ctaPath);
                  }}
                >
                  {msg.ctaLabel}
                  <ArrowRight size={13} />
                </button>
              </div>
            )}
          </div>
        ))}

        {typing && (
          <div className="agent-bubble-bot">
            <div style={{ fontSize: 11.5, color: '#0176d3', fontWeight: 600, marginBottom: 4 }}>
              Ayurrishi AI is typing...
            </div>
            <div className="typing-dots">
              <span />
              <span />
              <span />
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          padding: '8px 14px 4px',
          background: '#fff',
          borderTop: '1px solid #eef4fa',
          display: 'flex',
          gap: 6,
          overflowX: 'auto',
        }}
      >
        {['LeadClose AI', 'OpsTrack AI', 'Contact Desk'].map((q) => (
          <button
            key={q}
            type="button"
            className="ai-chip"
            style={{ whiteSpace: 'nowrap' }}
            onClick={() => sendPrompt(q)}
          >
            {q}
          </button>
        ))}
      </div>

      <form className="ai-drawer-input" onSubmit={handleFormSubmit}>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about LeadClose AI, Voice, CRM..."
          style={{
            flex: 1,
            border: '1px solid #d8e6f3',
            borderRadius: 10,
            padding: '10px 12px',
            fontSize: 14,
            outline: 'none',
          }}
        />
        <button
          type="submit"
          className="btn btn-pill-blue btn-sm"
          style={{ padding: '10px 14px', borderRadius: 10 }}
          disabled={typing}
          aria-label="Send message"
        >
          <Send size={15} />
        </button>
      </form>
    </aside>
  );
}
