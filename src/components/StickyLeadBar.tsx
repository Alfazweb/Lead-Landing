import { ArrowRight, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface StickyLeadBarProps {
  onOpenInquiry: (productInterest?: string) => void;
}

export function StickyLeadBar({ onOpenInquiry }: StickyLeadBarProps) {
  return (
    <div className="mobile-sticky-cta" role="region" aria-label="Quick Contact Actions">
      <a
        href={SITE_CONFIG.brand.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        className="mobile-sticky-wa"
      >
        <MessageCircle size={17} />
        <span>WhatsApp</span>
      </a>
      <button
        type="button"
        className="mobile-sticky-demo"
        onClick={() => onOpenInquiry('General Consultation')}
      >
        <span>Free Consultation</span>
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
