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

  if (q.includes('price') || q.includes('pricing') || q.includes('roi') || q.includes('cost')) {
    return {
      trace: 'Data 360 • Verified 2026 Pricing & ROI Model',
      text: 'Plans start with Starter Suite ($25/user/mo), Pro Suite ($100/user/mo), and Enterprise AI Agents ($2 per autonomous conversation or unlimited seats). Teams typically recover ROI within 90 days via 83% ticket deflection.',
      ctaType: 'trial',
    };
  }

  if (q.includes('demo') || q.includes('book') || q.includes('walkthrough')) {
    return {
      trace: 'Calendar API • Checked Enterprise Architect Slots',
      text: 'I can launch our interactive 3-chapter product tour right now, or reserve a live walkthrough tailored to your company stack and team size.',
      ctaType: 'demo',
    };
  }

  if (q.includes('lead') || q.includes('sales') || q.includes('qualify')) {
    return {
      trace: 'Atlas Engine • Sales Qualification Flow',
      text: 'Our Inbound SDR Agent engages visitors in < 2 seconds, enriches company size & tech stack via Data 360, scores ICP fit, and books qualified meetings directly onto rep calendars.',
      ctaType: 'trial',
    };
  }

  if (q.includes('security') || q.includes('trust') || q.includes('privacy') || q.includes('data')) {
    return {
      trace: 'Trust Layer • Compliance & PII Guardrails',
      text: 'Every prompt passes through dynamic PII masking, toxicity scoring, and Zero Data Retention agreements — meaning your customer data never trains external foundation models.',
    };
  }

  return {
    trace: 'Atlas Reasoning Engine • Grounded Response',
    text: `Great question about "${query}". ${SITE_CONFIG.brand.name} combines unified Data 360 profiles, low-code Agent Studio guardrails, and CRM Flow execution so autonomous AI agents resolve real customer requests end to end. Want to test it in a free trial or interactive demo?`,
    ctaType: 'demo',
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
      trace: 'Online • Grounded in Platform Docs',
      text: `Hi! I'm ${SITE_CONFIG.brand.aiAssistantName}. Ask me about autonomous CRM agents, pricing & ROI, security, or how to customize this landing page for your company.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const sendPrompt = async (text: string) => {
    const clean = text.trim();
    if (!clean) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    if (SITE_CONFIG.brand.aiApiEndpoint) {
      try {
        const res = await fetch(SITE_CONFIG.brand.aiApiEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: clean }),
        });
        if (res.ok) {
          const data = (await res.json()) as { reply?: string };
          const replyText = data.reply;
          if (replyText) {
            setMessages((prev) => [
              ...prev,
              {
                id: `a-${Date.now()}`,
                role: 'assistant',
                trace: 'Connected Custom LLM Endpoint',
                text: replyText,
              },
            ]);
            setTyping(false);
            return;
          }
        }
      } catch {
        // Fallback smoothly to built-in smart engine
      }
    }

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
    }, 650);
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
            <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.8)' }}>
              ● Autonomous Concierge Active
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
                  text: `Conversation cleared. How can ${SITE_CONFIG.brand.aiAssistantName} help you today?`,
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
              <div style={{ marginTop: 10, display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ fontSize: 12, padding: '6px 12px' }}
                  onClick={msg.ctaType === 'trial' ? onOpenTrial : onOpenDemo}
                >
                  {msg.ctaType === 'trial' ? 'Start Free Trial' : 'Launch Interactive Tour'}
                  <ArrowRight size={13} />
                </button>
              </div>
            )}
          </div>
        ))}

        {typing && (
          <div className="agent-bubble-bot">
            <div style={{ fontSize: 11.5, color: '#0176d3', fontWeight: 600, marginBottom: 4 }}>
              Reasoning with Data 360...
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
        {['Pricing & ROI', 'Security & Trust', 'Book Demo'].map((q) => (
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
          placeholder="Type your message..."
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
          className="btn btn-primary btn-sm"
          style={{ padding: '10px 14px', borderRadius: 10 }}
          disabled={typing}
        >
          <Send size={15} />
        </button>
      </form>
    </aside>
  );
}
