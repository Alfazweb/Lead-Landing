import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  trace?: string;
  ctaType?: 'trial' | 'demo';
}

interface AiAssistantWidgetProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  externalPrompt: string | null;
  onConsumeExternalPrompt: () => void;
  onOpenTrial: () => void;
  onOpenDemo: () => void;
}

function generateSmartReply(query: string): Omit<ChatMessage, 'id' | 'role'> {
  const q = query.toLowerCase();

  if (q.includes('price') || q.includes('pricing') || q.includes('999') || q.includes('kundali') || q.includes('saas') || q.includes('plan')) {
    return {
      trace: 'Global Ai Ayurrishi • Plans & Pricing',
      text: 'We offer 3 clear steps: (1) 1:1 Business Kundali 45-min founder audit at ₹999 one-time (includes AiWhatsAppMate lifetime bonus), (2) Plug-and-Play AI SaaS Suite at ₹10–20K/month (AiTelemate, AiWhatsAppAgent, Task Tracker, AI CRM), and (3) Full End-to-End Custom AI Automation (₹5–20 Lakh).',
      ctaType: 'trial',
    };
  }

  if (q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('call') && q.includes('number')) {
    return {
      trace: 'Founder Desk • Direct Contact',
      text: `You can reach ${SITE_CONFIG.brand.name} directly at +91 9310256515 or email Globalaiayurrishi@gmail.com. Want to book your ₹999 1:1 Business Kundali session right now?`,
      ctaType: 'trial',
    };
  }

  if (q.includes('task') || q.includes('tracker') || q.includes('employee') || q.includes('attendance') || q.includes('hr')) {
    return {
      trace: 'Daily Task AI-Tracker • HR & Ops',
      text: 'Our Daily Task AI-Tracker tracks daily/weekly/monthly tasks, live screen activity, attendance clock-ins, breaks, and field geo-location (role-based privacy). AI automatically calls staff on pending tasks and sends instant WhatsApp alerts to managers!',
      ctaType: 'demo',
    };
  }

  if (q.includes('whatsapp') || q.includes('voice') || q.includes('language') || q.includes('lead') || q.includes('crm') || q.includes('erp')) {
    return {
      trace: 'Unified AI System • 32+ Languages',
      text: 'Our AI Agents handle Calls (AiTelemate), WhatsApp (AiWhatsAppAgent — 98% open rate), and Email in 32+ Indian languages with <10s response time. They capture Meta/Google/Form leads, recover failed payments, and sync 1-click with SAP, Tally, Zoho, or Salesforce!',
      ctaType: 'demo',
    };
  }

  return {
    trace: `${SITE_CONFIG.brand.name} • AI Autopilot`,
    text: `Great question about "${query}". ${SITE_CONFIG.brand.name} stops 25%–35% monthly revenue leakage by connecting AI Calls, WhatsApp, Email, Lead Management, Daily Task AI-Tracker, and Human+AI CRM — with zero coding required. Call +91 9310256515 or email Globalaiayurrishi@gmail.com to get started!`,
    ctaType: 'trial',
  };
}

export function AiAssistantWidget({
  isOpen,
  onToggle,
  externalPrompt,
  onConsumeExternalPrompt,
  onOpenTrial,
  onOpenDemo,
}: AiAssistantWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      trace: `${SITE_CONFIG.brand.name} • Online`,
      text: `Namaste! Welcome to ${SITE_CONFIG.brand.name}. Ask me about AI Calls + WhatsApp + Email, Daily Task AI-Tracker, Human+AI CRM, ₹999 Business Kundali, or reach us at +91 9310256515.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendPrompt = async (text: string) => {
    const clean = text.trim();
    if (!clean) return;

    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: clean }]);
    setTyping(true);

    window.setTimeout(() => {
      const generated = generateSmartReply(clean);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          ...generated,
        },
      ]);
      setTyping(false);
    }, 550);
  };

  useEffect(() => {
    if (externalPrompt) {
      onToggle(true);
      void sendPrompt(externalPrompt);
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
    void sendPrompt(next);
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
          <Sparkles size={17} />
          <span>Ask {SITE_CONFIG.brand.aiAssistantName}</span>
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
              ● {SITE_CONFIG.brand.name} • +91 9310256515
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="icon-btn"
            style={{ color: '#fff' }}
            title="Reset conversation"
            onClick={() =>
              setMessages([
                {
                  id: 'welcome-reset',
                  role: 'assistant',
                  trace: 'Session Reset',
                  text: `How can ${SITE_CONFIG.brand.name} automate your business today?`,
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
            title="Close assistant"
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
            {msg.ctaType && (
              <div style={{ marginTop: 10 }}>
                <button
                  type="button"
                  className="btn btn-pill-blue btn-sm"
                  style={{ fontSize: 12, padding: '6px 12px' }}
                  onClick={msg.ctaType === 'trial' ? onOpenTrial : onOpenDemo}
                >
                  {msg.ctaType === 'trial' ? 'Book ₹999 Business Kundali' : 'View Live Modules'}
                  <ArrowRight size={13} />
                </button>
              </div>
            )}
          </div>
        ))}

        {typing && (
          <div className="agent-bubble-bot">
            <div style={{ fontSize: 11.5, color: '#0176d3', fontWeight: 600, marginBottom: 4 }}>
              Ayurrishi AI is replying...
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
        {['₹999 Kundali & Plans', 'Daily Task Tracker', 'Contact Details'].map((q) => (
          <button
            key={q}
            type="button"
            className="ai-chip"
            style={{ whiteSpace: 'nowrap' }}
            onClick={() => void sendPrompt(q)}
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
          placeholder="Ask about AI Calls, WhatsApp, CRM, Pricing..."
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
        >
          <Send size={15} />
        </button>
      </form>
    </aside>
  );
}
