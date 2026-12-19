import { ArrowLeft, ShieldCheck, FileText } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

interface LegalPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: LegalPageProps) {
  return (
    <div className="inner-page-wrap">
      <section className="inner-hero-band inner-hero-compact">
        <div className="container">
          <button type="button" className="back-link-light" onClick={() => onNavigate('/')}>
            <ArrowLeft size={15} /> Back to Home
          </button>
          <div className="hero-eyebrow-pill" style={{ marginTop: 10 }}>
            <ShieldCheck size={14} />
            <span>Legal &amp; Data Protection</span>
          </div>
          <h1 className="inner-hero-title">Privacy Policy</h1>
          <p className="inner-hero-sub">
            Effective Date: December 2026 • Last Updated: December 19, 2026
          </p>
        </div>
      </section>

      <section className="inner-section">
        <div className="container legal-container">
          <p>
            <strong>{SITE_CONFIG.brand.name}</strong> (“we,” “our,” or “us”) respects your privacy
            and is committed to safeguarding the personal and business information you share when
            visiting our website or engaging with our AI products (LeadClose AI, VoxDesk AI,
            OpsTrack AI, DealFlow CRM, and CoreSync OS). This Privacy Policy is designed in
            accordance with applicable Indian data protection principles, including the Digital
            Personal Data Protection Act, 2023 (DPDP Act).
          </p>

          <h2>1. Information We Collect</h2>
          <p>When you submit a consultation or inquiry form on our website, we collect:</p>
          <ul>
            <li>Company Name</li>
            <li>Your Full Name</li>
            <li>Phone / WhatsApp Number</li>
            <li>Email Address (Company Email or personal Gmail)</li>
            <li>Company Annual Turnover range</li>
            <li>Selected Product Interest and submission timestamp</li>
          </ul>

          <h2>2. How We Use Your Information</h2>
          <ul>
            <li>To respond to your inquiry, schedule demos, and prepare tailored product walkthroughs.</li>
            <li>To contact you via phone, WhatsApp, or email regarding requested AI solutions.</li>
            <li>To improve our website reliability, customer support, and product offerings.</li>
            <li>To comply with applicable legal, regulatory, or accounting obligations.</li>
          </ul>

          <h2>3. Third-Party Integrations &amp; Data Storage</h2>
          <p>
            Inquiry submissions may be securely logged inside internal productivity tools such as
            Google Sheets and CRM systems accessible only to authorized personnel. When clients deploy
            our software suites, integrations such as Meta Lead Ads, Razorpay, WhatsApp Business
            API, AI Voice Telephony, SAP, Tally, Zoho, or Salesforce operate strictly under the
            client’s authorization and respective platform privacy policies. We do <strong>not</strong>{' '}
            sell, rent, or trade your personal contact information to third-party data brokers.
          </p>

          <h2>4. Data Security &amp; Retention</h2>
          <p>
            We implement reasonable administrative, technical, and access-control safeguards to
            protect your data against unauthorized access, misuse, or disclosure. Inquiry data is
            retained only as long as necessary to fulfill consultation requests, ongoing service
            relationships, or legal requirements.
          </p>

          <h2>5. Your Rights &amp; Opt-Out</h2>
          <p>
            You may request access to, correction of, or deletion of your submitted personal details
            at any time, or opt out of follow-up communications by replying directly or contacting
            us via email or phone.
          </p>

          <h2>6. Cookies &amp; Local Storage</h2>
          <p>
            Our website uses minimal browser storage solely to improve site navigation, remember
            interface state, and protect form submissions. No invasive cross-site advertising
            trackers are used.
          </p>

          <h2>7. Contact &amp; Grievance Officer</h2>
          <div className="legal-contact-box">
            <strong>{SITE_CONFIG.brand.name}</strong>
            <div>Email: <a href={`mailto:${SITE_CONFIG.brand.email}`}>{SITE_CONFIG.brand.email}</a></div>
            <div>Phone: <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`}>{SITE_CONFIG.brand.phone}</a></div>
            <div>Location: {SITE_CONFIG.brand.location}</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function TermsPage({ onNavigate }: LegalPageProps) {
  return (
    <div className="inner-page-wrap">
      <section className="inner-hero-band inner-hero-compact">
        <div className="container">
          <button type="button" className="back-link-light" onClick={() => onNavigate('/')}>
            <ArrowLeft size={15} /> Back to Home
          </button>
          <div className="hero-eyebrow-pill" style={{ marginTop: 10 }}>
            <FileText size={14} />
            <span>Terms of Use</span>
          </div>
          <h1 className="inner-hero-title">Terms &amp; Conditions</h1>
          <p className="inner-hero-sub">
            Effective Date: December 2026 • Last Updated: December 19, 2026
          </p>
        </div>
      </section>

      <section className="inner-section">
        <div className="container legal-container">
          <p>
            By accessing or using the website of <strong>{SITE_CONFIG.brand.name}</strong>, you
            agree to be bound by these Terms &amp; Conditions. If you do not agree with any part of
            these terms, please refrain from using the website.
          </p>

          <h2>1. Scope of Services &amp; No Public Pricing</h2>
          <p>
            This website provides informational overviews of our five AI product suites: LeadClose
            AI, VoxDesk AI, OpsTrack AI, DealFlow CRM, and CoreSync OS. Public pricing is
            intentionally not listed on this website. All commercial terms, implementation scopes,
            timelines, and service-level commitments are shared individually through written custom
            proposals or service agreements after consultation.
          </p>

          <h2>2. Acceptable Use &amp; Messaging/Calling Compliance</h2>
          <p>
            Clients utilizing WhatsApp automation, AI calling, dead-lead recovery calls, or payment
            links remain responsible for maintaining lawful lead consent and complying with all
            applicable regulations — including TRAI/DND telecom guidelines, Meta WhatsApp Business
            policies, and Razorpay merchant terms. Spam, unlawful solicitation, or deceptive use of
            AI voice/messaging tools is strictly prohibited.
          </p>

          <h2>3. Intellectual Property</h2>
          <p>
            All brand names (including <strong>{SITE_CONFIG.brand.name}</strong>, LeadClose AI,
            VoxDesk AI, OpsTrack AI, DealFlow CRM, and CoreSync OS), website copy, visual
            layouts, graphics, and workflows are the proprietary intellectual property of{' '}
            {SITE_CONFIG.brand.name}. Unauthorized copying, resale, or misrepresentation is
            prohibited.
          </p>

          <h2>4. Third-Party Platforms</h2>
          <p>
            Our solutions integrate with external services such as Meta, Razorpay, WhatsApp Business
            API, Google Workspace, SAP, Tally, Zoho, and Salesforce. We are not liable for downtime,
            API changes, account suspensions, or policy updates initiated independently by those
            third-party platforms.
          </p>

          <h2>5. Performance Disclaimers &amp; Limitation of Liability</h2>
          <p>
            Metrics and examples displayed on this website illustrate typical operational workflows
            and target outcomes, not guaranteed financial results. Actual conversion or recovery
            performance depends on lead quality, market demand, pricing, and client participation.
            To the fullest extent permitted by law, {SITE_CONFIG.brand.name} shall not be liable for
            indirect, incidental, or consequential damages arising from website use.
          </p>

          <h2>6. Changes to These Terms</h2>
          <p>
            We may update these Terms &amp; Conditions periodically to reflect product updates or
            legal requirements. Updated versions will be posted directly on this page with the
            revised date.
          </p>

          <h2>7. Governing Law &amp; Jurisdiction</h2>
          <p>
            These Terms &amp; Conditions are governed by and construed in accordance with the laws
            of India. Any disputes shall be subject to the exclusive jurisdiction of competent courts
            in India.
          </p>

          <h2>8. Contact Us</h2>
          <div className="legal-contact-box">
            <strong>{SITE_CONFIG.brand.name}</strong>
            <div>Email: <a href={`mailto:${SITE_CONFIG.brand.email}`}>{SITE_CONFIG.brand.email}</a></div>
            <div>Phone: <a href={`tel:${SITE_CONFIG.brand.phoneRaw}`}>{SITE_CONFIG.brand.phone}</a></div>
          </div>
        </div>
      </section>
    </div>
  );
}
