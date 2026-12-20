import { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';

interface IndustryPlaybook {
  id: string;
  label: string;
  pain: string;
  solutionTitle: string;
  workflow: string[];
  recommended: string;
  slug: string;
}

const PLAYBOOKS: IndustryPlaybook[] = [
  {
    id: 'coaches',
    label: 'Coaches & EdTech',
    pain: 'High Meta ad spend, low webinar/Google Meet attendance, and dropped checkout links after the session.',
    solutionTitle: 'Full Webinar & Enrollment Automation',
    workflow: [
      'Meta Lead Ads sync instantly into LeadClose AI',
      'Auto Google Meet link sent on WhatsApp + live join tracking',
      'AI calls missed registrants to rejoin the live session',
      'Razorpay payment recovery + Owner WhatsApp sales summary',
    ],
    recommended: 'LeadClose AI',
    slug: 'leadclose-ai',
  },
  {
    id: 'd2c',
    label: 'D2C & E-Commerce',
    pain: 'Abandoned carts, failed UPI/card payments, and slow WhatsApp customer replies draining ad ROAS.',
    solutionTitle: '24/7 WhatsApp Closing & Payment Recovery',
    workflow: [
      'Customer WhatsApp AI answers sizing, shipping & offer doubts',
      'Sends direct Razorpay/Stripe checkout links inside chat',
      'AI auto-calls failed payment & high-value abandoned carts',
      'Instant dispatch & founder daily revenue updates',
    ],
    recommended: 'LeadClose AI',
    slug: 'leadclose-ai',
  },
  {
    id: 'healthcare',
    label: 'Clinics & Healthcare',
    pain: 'Missed phone calls during busy hours and patients forgetting scheduled appointments.',
    solutionTitle: '24/7 Multilingual Patient Desk',
    workflow: [
      'VoxDesk AI answers every call in 32+ global & Indian languages',
      'Books consultation slots automatically with WhatsApp reminders',
      'Calls no-show patients politely to reschedule cleanly',
      'Syncs patient follow-ups straight into clinic CRM',
    ],
    recommended: 'VoxDesk AI',
    slug: 'voxdesk-ai',
  },
  {
    id: 'realestate',
    label: 'Real Estate',
    pain: 'Sales reps waste hours on unqualified inquiries while serious buyers wait days for a callback.',
    solutionTitle: 'Instant Qualification & Site-Visit Booking',
    workflow: [
      'AI calls new portal & Meta leads in under 10 seconds',
      'Scores budget, location, and timeline automatically',
      'Sends brochures & Google Meet / site-visit links on WhatsApp',
      'Hands only verified hot buyers to human closers',
    ],
    recommended: 'DealFlow CRM',
    slug: 'dealflow-crm',
  },
  {
    id: 'b2b',
    label: 'B2B & Manufacturing',
    pain: 'Disconnected spreadsheets across Sales, Production, Dispatch, Tally/SAP, and field teams.',
    solutionTitle: 'Closed-Loop 5-Department Operations',
    workflow: [
      'Centralizes inbound RFQs and automates first follow-ups',
      'Tracks daily SOP tasks & field team geo-location',
      'Auto-calls staff on delayed production/delivery items',
      'One-click bi-directional sync with SAP, Tally, Zoho & Salesforce',
    ],
    recommended: 'CoreSync OS',
    slug: 'coresync-os',
  },
  {
    id: 'agencies',
    label: 'Agencies & Services',
    pain: 'Missed discovery calls, inconsistent staff follow-through, and founders stuck in daily ops.',
    solutionTitle: 'Hands-Free Client Acquisition & Delivery Tracking',
    workflow: [
      'Qualifies incoming discovery leads & dispatches Google Meet links',
      'Tracks joined vs. missed calls and triggers AI rejoin nudges',
      'Monitors daily team tasks via OpsTrack AI reminder calls',
      'Delivers exception-only alerts straight to founder WhatsApp',
    ],
    recommended: 'OpsTrack AI',
    slug: 'opstrack-ai',
  },
];

interface IndustryPlaybooksProps {
  onNavigate: (path: string) => void;
  onOpenInquiry: (productInterest?: string) => void;
}

export function IndustryPlaybooks({ onNavigate, onOpenInquiry }: IndustryPlaybooksProps) {
  const [activeId, setActiveId] = useState(PLAYBOOKS[0].id);
  const current = PLAYBOOKS.find((p) => p.id === activeId) || PLAYBOOKS[0];

  return (
    <section className="industry-section" id="industries">
      <div className="container">
        <div className="finder-head">
          <span className="eco-trust-eyebrow">
            <Layers size={14} />
            BUILT FOR YOUR EXACT INDUSTRY
          </span>
          <h2>Choose your industry to see how Global AI fits your workflow</h2>
          <p>
            No generic demos — every company sees an exact lead-to-revenue blueprint tailored to how
            their buyers actually purchase.
          </p>
        </div>

        <div className="industry-tabs">
          {PLAYBOOKS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`industry-tab-pill ${activeId === item.id ? 'active' : ''}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="industry-card" key={current.id}>
          <div className="industry-card-left">
            <span className="stage-badge">{current.label.toUpperCase()} PLAYBOOK</span>
            <h3>{current.solutionTitle}</h3>
            <div className="industry-pain-box">
              <strong>Typical Challenge:</strong>
              <span>{current.pain}</span>
            </div>
            <div className="industry-actions">
              <button
                type="button"
                className="btn btn-pill-blue btn-sm"
                onClick={() => onOpenInquiry(`${current.recommended} — ${current.label}`)}
              >
                Request {current.label} Demo <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onNavigate(`/products/${current.slug}`)}
              >
                Explore {current.recommended}
              </button>
            </div>
          </div>

          <div className="industry-card-right">
            <div className="industry-wf-label">Automated Workflow for {current.label}</div>
            {current.workflow.map((step) => (
              <div key={step} className="industry-wf-row">
                <CheckCircle2 size={17} color="#2e844a" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
