import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';

interface BeforeAfterSectionProps {
  onOpenInquiry: (productInterest?: string) => void;
}

const WITHOUT_ITEMS = [
  'Meta & ad leads sit in spreadsheets for hours before anyone calls',
  'Google Meet links sent manually — nobody tracks who missed',
  'Dead leads and failed Razorpay payments are forgotten forever',
  'Sales reps spend 80% of time on low-intent tire-kickers',
  'Founders chase staff updates inside messy WhatsApp groups',
];

const WITH_ITEMS = [
  'Instant <2s ad capture & <10s AI WhatsApp/voice response',
  'Auto Google Meet links, live join count & AI no-show rejoin calls',
  'AI Recovery Calling revives cold leads & failed payments politely',
  'AI qualifies thousands of leads so reps only close ready buyers',
  'Live sales, revenue & execution updates sent straight to Owner WhatsApp',
];

export function BeforeAfterSection({ onOpenInquiry }: BeforeAfterSectionProps) {
  return (
    <section className="ba-section">
      <div className="container">
        <div className="finder-head">
          <h2>Why businesses switch from manual chasing to Global AI</h2>
          <p>
            One clear side-by-side look at what changes the moment repetitive sales &amp; ops tasks
            run automatically.
          </p>
        </div>

        <div className="ba-grid">
          <div className="ba-card ba-before">
            <div className="ba-card-head">Without Global AI</div>
            <ul>
              {WITHOUT_ITEMS.map((item) => (
                <li key={item}>
                  <XCircle size={18} color="#dc2626" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ba-card ba-after">
            <div className="ba-card-head ba-after-head">With Global AI</div>
            <ul>
              {WITH_ITEMS.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={18} color="#08e3cc" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-pill-white btn-sm"
              style={{ marginTop: 20, alignSelf: 'flex-start' }}
              onClick={() => onOpenInquiry('General Consultation')}
            >
              Switch to Global AI <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
