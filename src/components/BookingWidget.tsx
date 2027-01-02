import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Clock, ShieldCheck } from 'lucide-react';
import { submitLeadToSheet } from '../utils/leadSubmit';

interface BookingWidgetProps {
  heading?: string;
  subHeading?: string;
  meetingTitle?: string;
  sourcePage?: string;
  productInterest?: string;
}

const COUNTRY_CODES = [
  { code: '+91', label: '🇮🇳 +91', name: 'India' },
  { code: '+1', label: '🇺🇸 +1', name: 'USA / Canada' },
  { code: '+44', label: '🇬🇧 +44', name: 'UK' },
  { code: '+971', label: '🇦🇪 +971', name: 'UAE' },
  { code: '+65', label: '🇸🇬 +65', name: 'Singapore' },
  { code: '+61', label: '🇦🇺 +61', name: 'Australia' },
];

const TIME_SLOTS = ['10:00 AM', '11:30 AM', '02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM'];

export function BookingWidget({
  heading = 'Pick a time below',
  subHeading = "Choose a slot for a short call with our team to see if you're a fit and confirm your seat.",
  meetingTitle = 'Growthryx Scaling Strategy Call',
  sourcePage = 'booking-widget',
  productInterest = 'Scaling Workshop & AI Systems',
}: BookingWidgetProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [formError, setFormError] = useState('');
  const [showCalTooltip, setShowCalTooltip] = useState(false);

  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [submitting, setSubmitting] = useState(false);

  const monthLabel = useMemo(
    () =>
      new Date(viewYear, viewMonth, 1).toLocaleString('en-US', {
        month: 'long',
        year: 'numeric',
      }),
    [viewYear, viewMonth]
  );

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1).getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: Array<number | null> = [];
    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [viewYear, viewMonth]);

  const isDaySelectable = (day: number) => {
    const date = new Date(viewYear, viewMonth, day);
    const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return date >= startOfToday && date.getDay() !== 0; // exclude past days & Sundays
  };

  const shiftMonth = (dir: -1 | 1) => {
    const next = new Date(viewYear, viewMonth + dir, 1);
    if (dir === -1 && next < new Date(today.getFullYear(), today.getMonth(), 1)) return;
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
    setSelectedDay(null);
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (!firstName.trim()) {
      setFormError('Please enter your first name.');
      return;
    }
    if (!lastName.trim()) {
      setFormError('Please enter your last name.');
      return;
    }
    setShowCalTooltip(false);
    // Immediately capture lead on Step 1 so zero leads are lost if the visitor exits before picking a slot.
    void submitLeadToSheet({
      companyName: `${firstName.trim()} ${lastName.trim()}`.trim(),
      contactName: `${firstName.trim()} ${lastName.trim()}`.trim(),
      phone: `${countryCode} ${phone.trim()}`,
      email: email.trim() || 'not-provided@growthryx.com',
      turnover: 'Step 1: Form Submitted (Picking Slot)',
      productInterest,
      sourcePage: `${sourcePage} [Step 1]`,
    });
    setStep(2);
  };

  const handleConfirmBooking = async () => {
    if (!selectedDay || !selectedSlot) return;
    setSubmitting(true);
    const dateStr = new Date(viewYear, viewMonth, selectedDay).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    await submitLeadToSheet({
      companyName: `${firstName.trim()} ${lastName.trim()}`.trim(),
      contactName: `${firstName.trim()} ${lastName.trim()}`.trim(),
      phone: `${countryCode} ${phone.trim()}`,
      email: email.trim() || 'not-provided@growthryx.com',
      turnover: `Scheduled: ${dateStr} @ ${selectedSlot}`,
      productInterest,
      sourcePage,
    });

    setSubmitting(false);
    setStep(3);
  };

  return (
    <div className="gx-booking-card">
      <div className="gx-booking-head">
        <h3>{heading}</h3>
        <p>{subHeading}</p>
      </div>

      <div className="gx-booking-body">
        {/* Stepper */}
        <div className="gx-booking-steps">
          <div className={`gx-bstep ${step >= 1 ? 'active' : ''}`}>
            <span className="gx-bstep-dot" />
            <span>Fill out the form</span>
          </div>
          <div className={`gx-bstep ${step >= 2 ? 'active' : ''}`}>
            <span className="gx-bstep-dot" />
            <span>Book your event</span>
          </div>
        </div>

        <div className="gx-booking-meeting">
          <strong>{meetingTitle}</strong>
          <span>
            Excited to speak with you about scaling your business with <u>Growthryx</u>.
          </span>
        </div>

        {step === 1 && (
          <form onSubmit={handleContinue} className="gx-booking-form" noValidate>
            <div className="gx-phone-row">
              <select
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                aria-label="Country code"
                className="gx-country-select"
              >
                {COUNTRY_CODES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <input
                type="tel"
                placeholder="Phone number *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="gx-input"
                required
              />
            </div>

            <div className="gx-name-row">
              <input
                type="text"
                placeholder="First name *"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="gx-input"
                required
              />
              <input
                type="text"
                placeholder="Last name *"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="gx-input"
                required
              />
            </div>

            <input
              type="email"
              placeholder="Work or personal email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="gx-input"
            />

            {formError && <div className="gx-form-error">{formError}</div>}

            <button type="submit" className="gx-continue-btn">
              Continue <ChevronRight size={17} />
            </button>

            <p className="gx-booking-consent">
              By entering your information, you consent to your data being saved under our{' '}
              <a href="#/privacy-policy">Privacy Policy</a> and{' '}
              <a href="#/terms-and-conditions">Invitee Terms</a>.
            </p>
          </form>
        )}

        {step === 2 && (
          <div className="gx-step2-summary">
            <div className="gx-step2-pill">
              <CheckCircle2 size={15} color="#16a34a" />
              <span>
                {firstName} {lastName} • {countryCode} {phone}
              </span>
              <button type="button" onClick={() => setStep(1)}>
                Edit
              </button>
            </div>
            <p className="gx-step2-hint">Now select an available date &amp; time slot below:</p>
          </div>
        )}

        {step !== 3 && (
          <div
            className={`gx-calendar-wrap ${step === 1 ? 'locked' : ''}`}
            onClick={() => {
              if (step === 1) setShowCalTooltip(true);
            }}
          >
            {step === 1 && showCalTooltip && (
              <div className="gx-cal-tooltip">
                Please fill out the form before choosing your time slot.
              </div>
            )}

            <div className="gx-cal-header">
              <span suppressHydrationWarning>{monthLabel}</span>
              <div className="gx-cal-nav">
                <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month">
                  <ChevronLeft size={16} />
                </button>
                <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="gx-cal-weekdays">
              {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((d) => (
                <span key={d}>{d}</span>
              ))}
            </div>

            <div className="gx-cal-grid">
              {calendarCells.map((day, idx) => {
                if (day === null) return <span key={`empty-${idx}`} className="gx-cal-empty" />;
                const selectable = isDaySelectable(day);
                const active = selectedDay === day;
                return (
                  <button
                    key={day}
                    type="button"
                    disabled={step === 1 || !selectable}
                    onClick={() => {
                      setSelectedDay(day);
                      setSelectedSlot('');
                    }}
                    className={`gx-cal-day ${selectable ? 'available' : ''} ${
                      active ? 'selected' : ''
                    }`}
                  >
                    {day}
                  </button>
                );
              })}
            </div>

            {step === 2 && selectedDay && (
              <div className="gx-slots-wrap">
                <div className="gx-slots-title">
                  <Clock size={14} /> Select time (IST)
                </div>
                <div className="gx-slots-grid">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`gx-slot-btn ${selectedSlot === slot ? 'selected' : ''}`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>

                {selectedSlot && (
                  <button
                    type="button"
                    className="gx-continue-btn"
                    style={{ marginTop: 14 }}
                    disabled={submitting}
                    onClick={handleConfirmBooking}
                  >
                    {submitting ? 'Confirming slot...' : 'Confirm Strategy Call'}
                    {!submitting && <ChevronRight size={17} />}
                  </button>
                )}
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="gx-booking-confirmed">
            <div className="gx-confirmed-icon">
              <CheckCircle2 size={32} color="#16a34a" />
            </div>
            <h4>Your call request is confirmed</h4>
            <p>
              Thank you, <strong>{firstName}</strong>. Our Growthryx team has reserved your slot for{' '}
              <strong suppressHydrationWarning>
                {new Date(viewYear, viewMonth, selectedDay || today.getDate()).toLocaleDateString(
                  'en-IN',
                  { day: 'numeric', month: 'short', year: 'numeric' }
                )}{' '}
                at {selectedSlot} IST
              </strong>{' '}
              and will reach out on WhatsApp/phone at{' '}
              <strong>
                {countryCode} {phone}
              </strong>
              .
            </p>
            <button
              type="button"
              className="gx-btn-outline"
              onClick={() => {
                setStep(1);
                setSelectedDay(null);
                setSelectedSlot('');
              }}
            >
              Book another slot
            </button>
          </div>
        )}

        <div className="gx-booking-powered">
          <ShieldCheck size={13} /> Secured by <strong>Growthryx Scheduler</strong>
        </div>
      </div>
    </div>
  );
}
