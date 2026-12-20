import { useState } from 'react';
import { ArrowRight, Calculator, TrendingUp } from 'lucide-react';

interface RevenueLeakCalculatorProps {
  onOpenInquiry: (productInterest?: string) => void;
}

export function RevenueLeakCalculator({ onOpenInquiry }: RevenueLeakCalculatorProps) {
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');
  const [monthlyLeads, setMonthlyLeads] = useState(400);
  const [dealValue, setDealValue] = useState(currency === 'INR' ? 8000 : 250);
  const [leakRate, setLeakRate] = useState(30);

  const handleCurrencySwitch = (next: 'INR' | 'USD') => {
    if (next === currency) return;
    setCurrency(next);
    setDealValue(next === 'INR' ? 8000 : 250);
  };

  // Conservative illustrative model: assumes 15% of leaked leads could reasonably convert if recovered quickly
  const leakedLeads = Math.round((monthlyLeads * leakRate) / 100);
  const recoverableDeals = Math.max(1, Math.round(leakedLeads * 0.15));
  const monthlyAtRisk = recoverableDeals * dealValue;
  const annualAtRisk = monthlyAtRisk * 12;

  const fmt = (val: number) =>
    currency === 'INR'
      ? `₹${val.toLocaleString('en-IN')}`
      : `$${val.toLocaleString('en-US')}`;

  return (
    <section className="calc-section" id="revenue-calculator">
      <div className="container">
        <div className="calc-head">
          <span className="eco-trust-eyebrow">
            <Calculator size={14} />
            INTERACTIVE OPPORTUNITY ESTIMATOR
          </span>
          <h2>See how much revenue slips through missed follow-ups every month</h2>
          <p>
            Move the sliders with your own numbers — works for both Indian (₹) and international
            ($) businesses.
          </p>
        </div>

        <div className="calc-shell">
          <div className="calc-controls">
            <div className="calc-currency-row">
              <span className="finder-step-label" style={{ margin: 0 }}>
                Select Currency
              </span>
              <div className="calc-toggle">
                <button
                  type="button"
                  className={currency === 'INR' ? 'active' : ''}
                  onClick={() => handleCurrencySwitch('INR')}
                >
                  INR (₹)
                </button>
                <button
                  type="button"
                  className={currency === 'USD' ? 'active' : ''}
                  onClick={() => handleCurrencySwitch('USD')}
                >
                  USD ($)
                </button>
              </div>
            </div>

            <label className="calc-slider-group">
              <div className="calc-slider-top">
                <span>Monthly Inbound Leads (Ads, Calls, Forms)</span>
                <strong>{monthlyLeads.toLocaleString()} leads/mo</strong>
              </div>
              <input
                type="range"
                min={50}
                max={3000}
                step={50}
                value={monthlyLeads}
                onChange={(e) => setMonthlyLeads(Number(e.target.value))}
              />
            </label>

            <label className="calc-slider-group">
              <div className="calc-slider-top">
                <span>Average Sale / Order Value</span>
                <strong>{fmt(dealValue)}</strong>
              </div>
              <input
                type="range"
                min={currency === 'INR' ? 1000 : 25}
                max={currency === 'INR' ? 100000 : 5000}
                step={currency === 'INR' ? 1000 : 25}
                value={dealValue}
                onChange={(e) => setDealValue(Number(e.target.value))}
              />
            </label>

            <label className="calc-slider-group">
              <div className="calc-slider-top">
                <span>Missed Follow-Ups, No-Shows &amp; Failed Payments</span>
                <strong>{leakRate}%</strong>
              </div>
              <input
                type="range"
                min={10}
                max={65}
                step={5}
                value={leakRate}
                onChange={(e) => setLeakRate(Number(e.target.value))}
              />
            </label>

            <p className="calc-note">
              Illustrative estimate assuming 15% of leaked leads convert when contacted instantly via
              WhatsApp AI, Google Meet rejoin nudges, and AI recovery calling. Actual outcomes vary.
            </p>
          </div>

          <div className="calc-result-card">
            <div className="calc-result-top">
              <span className="finder-rec-badge" style={{ marginBottom: 12 }}>
                <TrendingUp size={12} /> ILLUSTRATIVE RECOVERY POTENTIAL
              </span>
              <div className="calc-big-label">Estimated Monthly Opportunity</div>
              <div className="calc-big-number">{fmt(monthlyAtRisk)}</div>
              <div className="calc-sub-grid">
                <div className="calc-mini-box">
                  <span>Annualized</span>
                  <strong>{fmt(annualAtRisk)}</strong>
                </div>
                <div className="calc-mini-box">
                  <span>Leads to Re-Call</span>
                  <strong>{leakedLeads}/mo</strong>
                </div>
              </div>
            </div>

            <div className="calc-result-bottom">
              <p>
                Get a tailored <strong>LeadClose AI</strong> walkthrough showing how to capture,
                track Google Meet no-shows, and recover failed payments for your exact funnel.
              </p>
              <button
                type="button"
                className="btn btn-pill-white"
                style={{ width: '100%' }}
                onClick={() =>
                  onOpenInquiry(
                    `LeadClose AI (Est. ${fmt(monthlyAtRisk)}/mo | ${monthlyLeads} leads)`
                  )
                }
              >
                Get My Recovery Walkthrough <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
