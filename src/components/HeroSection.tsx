import { ArrowRight, ShieldCheck } from 'lucide-react';

interface HeroSectionProps {
  onOpenInquiry: (productInterest?: string) => void;
  onNavigate: (path: string) => void;
  onAskAi?: (prompt: string) => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  return (
    <section id="top" className="gx3-hero">
      <div className="gx3-hero-aura" aria-hidden="true" />
      <div className="container gx3-hero-inner">
        <div className="gx3-hero-pill">
          <span className="gx3-pill-dot" />
          <span>GROWTHRYX · ENTERPRISE INTELLIGENCE</span>
        </div>

        <h1 className="gx3-hero-h1">
          The operating intelligence
          <br />
          behind <em>trusted enterprises.</em>
        </h1>

        <p className="gx3-hero-sub">
          Growthryx unifies executive forecasting, AI-driven revenue execution, and live
          operational clarity into one calm, institutional platform built to compound.
        </p>

        <div className="gx3-hero-actions">
          <button
            type="button"
            className="gx3-btn-navy gx3-btn-lg"
            onClick={() => {
              const el = document.getElementById('home-booking');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
              else onOpenInquiry('Private Executive Briefing');
            }}
          >
            Request Private Briefing <ArrowRight size={17} />
          </button>

          <button
            type="button"
            className="gx3-btn-outline gx3-btn-lg"
            onClick={() => {
              const el = document.getElementById('platform');
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Growth Model
          </button>
        </div>

        <div className="gx3-hero-trust-line">
          <span>
            <ShieldCheck size={15} /> SOC 2 Type II Ready
          </span>
          <span>•</span>
          <span>Trusted across 38 countries</span>
          <span>•</span>
          <span>99.99% Platform SLA</span>
        </div>

        {/* Full-Width Photorealistic Flagship Visual */}
        <div className="gx3-hero-frame">
          <img
            src="/images/hero-hq.jpg"
            alt="Growthryx Executive Headquarters Boardroom"
            loading="eager"
          />
          <div className="gx3-hero-frame-scrim" />

          <div className="gx3-float-kpi gx3-float-left">
            <small>VOLUME MANAGED</small>
            <strong>$4.2B+</strong>
            <span>Annualized enterprise flow</span>
          </div>

          <div className="gx3-float-kpi gx3-float-right">
            <small>AVG. GROWTH LIFT</small>
            <strong>+2.8×</strong>
            <span>Within 12 months of rollout</span>
          </div>
        </div>
      </div>
    </section>
  );
}
