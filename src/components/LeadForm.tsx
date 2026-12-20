import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, Lock } from 'lucide-react';
import { SITE_CONFIG, TURNOVER_OPTIONS } from '../data/siteConfig';
import { submitLeadToSheet } from '../utils/leadSubmit';

interface LeadFormProps {
  defaultProduct?: string;
  sourcePage: string;
  compact?: boolean;
  onSuccess?: () => void;
  onNavigate?: (path: string) => void;
}

export function LeadForm({
  defaultProduct = 'General Consultation',
  sourcePage,
  compact = false,
  onSuccess,
  onNavigate,
}: LeadFormProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [turnover, setTurnover] = useState('');
  const [productInterest, setProductInterest] = useState(defaultProduct);
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanPhone = phone.replace(/\s+/g, '');
    if (!companyName.trim() || !contactName.trim() || !cleanPhone || !email.trim() || !turnover) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address (company email or Gmail).');
      return;
    }

    if (cleanPhone.replace(/[^\d]/g, '').length < 8) {
      setErrorMsg('Please enter a valid phone / WhatsApp number.');
      return;
    }

    setSubmitting(true);
    const result = await submitLeadToSheet({
      companyName: companyName.trim(),
      contactName: contactName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      turnover,
      productInterest,
      sourcePage,
      honeypot,
    });
    setSubmitting(false);

    if (!result.ok) {
      setErrorMsg(result.message || 'Submission failed. Please try again.');
      return;
    }

    setSubmitted(true);
    onSuccess?.();
  };

  if (submitted) {
    return (
      <div className="lead-success-box">
        <CheckCircle2 size={46} color="#2e844a" />
        <h3>Thank you! Your request is received.</h3>
        <p>
          Our <strong>{SITE_CONFIG.brand.name}</strong> team will connect with you shortly regarding{' '}
          <strong>{productInterest}</strong>. For urgent assistance, call or WhatsApp{' '}
          <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`}>{SITE_CONFIG.brand.phone}</a>.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 16 }}>
          <a
            href={SITE_CONFIG.brand.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-pill-green btn-sm"
          >
            Chat on WhatsApp
          </a>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              setSubmitted(false);
              setCompanyName('');
              setContactName('');
              setPhone('');
              setEmail('');
              setTurnover('');
            }}
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={`lead-form ${compact ? 'lead-form-compact' : ''}`} onSubmit={handleSubmit} noValidate>
      {/* Hidden honeypot anti-spam trap */}
      <input
        type="text"
        name="website"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />
      <div className="lead-form-grid">
        <label className="form-field">
          <span>Company Name *</span>
          <input
            type="text"
            required
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="e.g., Sharma Enterprises Pvt. Ltd."
            className="form-input"
          />
        </label>

        <label className="form-field">
          <span>Your Name *</span>
          <input
            type="text"
            required
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="e.g., Rahul Sharma"
            className="form-input"
          />
        </label>

        <label className="form-field">
          <span>Phone / WhatsApp Number *</span>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
            className="form-input"
          />
        </label>

        <label className="form-field">
          <span>Email ID (Company or Gmail) *</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com or yourname@gmail.com"
            className="form-input"
          />
        </label>
      </div>

      <div className="lead-form-grid">
        <label className="form-field">
          <span>Company Annual Turnover *</span>
          <select
            required
            value={turnover}
            onChange={(e) => setTurnover(e.target.value)}
            className="form-input"
          >
            <option value="">Select annual turnover</option>
            {TURNOVER_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </label>

        <label className="form-field">
          <span>Product of Interest</span>
          <select
            value={productInterest}
            onChange={(e) => setProductInterest(e.target.value)}
            className="form-input"
          >
            {defaultProduct &&
              defaultProduct !== 'General Consultation' &&
              !SITE_CONFIG.products.some((p) => p.name === defaultProduct) && (
                <option value={defaultProduct}>{defaultProduct}</option>
              )}
            <option value="General Consultation">General Consultation (All 5 Products)</option>
            {SITE_CONFIG.products.map((p) => (
              <option key={p.id} value={p.name}>
                {p.name} — {p.badge}
              </option>
            ))}
          </select>
        </label>
      </div>

      {errorMsg && (
        <div className="form-error" role="alert">
          {errorMsg}
        </div>
      )}

      <button type="submit" className="btn btn-pill-blue lead-submit-btn" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 size={17} className="spin" /> Submitting...
          </>
        ) : (
          <>
            Submit Request <ArrowRight size={17} />
          </>
        )}
      </button>

      <p className="form-trust-note">
        <Lock size={13} />
        <span>
          Your details are safe and never sold. Both company email and normal Gmail are accepted. By submitting, you agree to our{' '}
          <button
            type="button"
            className="inline-link-btn"
            onClick={() => onNavigate?.('/privacy-policy')}
          >
            Privacy Policy
          </button>{' '}
          &amp;{' '}
          <button
            type="button"
            className="inline-link-btn"
            onClick={() => onNavigate?.('/terms-and-conditions')}
          >
            Terms
          </button>
          .
        </span>
      </p>
    </form>
  );
}
