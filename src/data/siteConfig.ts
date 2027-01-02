export interface ProductStep {
  title: string;
  detail: string;
}

export interface ProductCapability {
  title: string;
  desc: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  shortLabel: string;
  badge: string;
  isFlagship?: boolean;
  tagline: string;
  headline: string;
  summary: string;
  description: string;
  ctaLabel: string;
  iconKey: 'target' | 'headphones' | 'clipboard' | 'trending' | 'network';
  gradient: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  steps: ProductStep[];
  capabilities: ProductCapability[];
  integrations: string[];
  idealFor: string[];
  visualTitle: string;
  visualRows: { label: string; value: string; status: string }[];
}

export type PageRoute =
  | { page: 'home' }
  | { page: 'workshop' }
  | { page: 'products' }
  | { page: 'product'; slug: string }
  | { page: 'about' }
  | { page: 'contact'; productInterest?: string }
  | { page: 'privacy' }
  | { page: 'terms' };

export const TURNOVER_OPTIONS = [
  'Under ₹50 Lakh',
  '₹50 Lakh – ₹2 Crore',
  '₹2 Crore – ₹10 Crore',
  '₹10 Crore – ₹50 Crore',
  '₹50 Crore – ₹250 Crore',
  '₹250 Crore+',
] as const;

export const SITE_CONFIG = {
  brand: {
    name: 'Growthryx',
    shortName: 'Growthryx',
    domain: 'https://www.growthryx.com',
    logoPath: '/icon-192.png',
    phone: '+91 9310256515',
    phoneRaw: '+919310256515',
    whatsappUrl: 'https://wa.me/919310256515',
    email: 'hello@growthryx.com',
    aiAssistantName: 'Growthryx AI',
    location: 'New Delhi, India • Serving Founders Worldwide',
    hours: 'Mon – Sat • 9:30 AM – 7:30 PM IST',
    // Deployed Google Apps Script Web App URL (overridable via VITE_GOOGLE_SHEET_WEBHOOK_URL)
    googleSheetWebhookUrl:
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env
        ?.VITE_GOOGLE_SHEET_WEBHOOK_URL ||
      'https://script.google.com/macros/s/AKfycbwC16snt9dj4dHsabSDr4QF5s9b4N10e8fB6bXqxaxwk0bsrzLdBA_klpzOGfpOAaHGjw/exec',
  },

  hero: {
    headlineTop: 'Custom 24/7 AI Operating Systems',
    headlineHighlight: 'Built Around Your Business Model.',
    subtitle:
      'Whether you run a growing small business or a multi-department enterprise, Growthryx engineers a custom AI workforce—combining VoxDesk AI, LeadClose AI, CoreSync OS, OpsTrack AI, and DealFlow CRM—so trained AI agents execute sales, support, and operations 24/7. Start with our 1-Day Business Kundli Diagnostic.',
    primaryCta: 'Book Your 1-Day Business Kundli Call',
    secondaryCta: 'Explore the 5-Engine AI OS',
  },

  products: [
    {
      id: 'leadclose-ai',
      slug: 'leadclose-ai',
      name: 'LeadClose AI',
      shortLabel: 'LeadClose AI',
      badge: 'FLAGSHIP REVENUE ENGINE',
      isFlagship: true,
      tagline: 'Lead Management + Meta + Razorpay + WhatsApp AI + AI Calling Recovery',
      headline: 'End-to-end AI Lead Management that captures, chats, recovers failed leads & closes payments.',
      summary:
        'Our flagship revenue system connects Meta Lead Ads, Razorpay payments, WhatsApp Messaging, an AI Owner Assistant on WhatsApp, an AI Customer WhatsApp Payment Agent, and an AI Recovery Calling Agent for dead or failed leads.',
      description:
        'LeadClose AI turns every ad click into a tracked revenue journey. Leads from Meta (Facebook & Instagram), Google, and website forms enter one live pipeline where our Customer AI WhatsApp Agent engages instantly and guides buyers straight to Razorpay payment completion. If a lead goes cold, drops off, or a payment fails, our AI Calling Agent automatically calls the prospect back to answer questions and complete the payment. Meanwhile, the AI Owner WhatsApp Assistant delivers live sales, lead counts, recovery status, and revenue alerts directly to the founder on WhatsApp.',
      ctaLabel: 'Explore LeadClose AI',
      iconKey: 'target',
      gradient: 'linear-gradient(135deg, #001c80 0%, #0333b8 55%, #0663e8 100%)',
      highlights: [
        'Meta + Razorpay + WhatsApp',
        'Google Meet Auto-Tracking',
        'AI Owner & Recovery Calls',
      ],
      metrics: [
        { label: 'Lead Response Time', value: '<10s' },
        { label: 'WhatsApp Open Rate', value: '98%' },
        { label: 'Failed Lead Recovery', value: 'AI Auto-Call' },
        { label: 'Owner Sales Briefing', value: 'WhatsApp' },
      ],
      steps: [
        {
          title: '1. Meta & Inbound Lead Capture',
          detail:
            'Every inquiry from Meta (Facebook & Instagram) Lead Ads, Google Ads, and website forms lands instantly in LeadClose AI with zero manual spreadsheets.',
        },
        {
          title: '2. AI Customer WhatsApp Payment Agent',
          detail:
            'Greets customers in seconds on WhatsApp, handles product questions naturally, shares personalized Razorpay payment links, and confirms successful payments automatically.',
        },
        {
          title: '3. Razorpay Live Payment Sync',
          detail:
            'Tracks successful, pending, and failed transactions in real time. Confirmed buyers immediately receive welcome messages, receipts, and onboarding steps.',
        },
        {
          title: '4. AI Dead-Lead & Failed-Payment Calling',
          detail:
            'When a lead stops replying, turns cold, or a payment fails, LeadClose AI automatically triggers a polite human-like AI voice call to follow up, resolve doubts, and recover the payment.',
        },
        {
          title: '5. AI Owner WhatsApp Assistant',
          detail:
            'Founders get instant WhatsApp summaries and can ask anytime for today’s sales, new leads, recovered payments, pending follow-ups, and campaign performance.',
        },
        {
          title: '6. Google Meet Auto-Tracking & Re-Join AI',
          detail:
            'Automatically sends Google Meet links on WhatsApp & email, tracks exactly how many leads joined vs. missed, and lets AI politely call and message no-shows to bring them back into the session.',
        },
      ],
      capabilities: [
        {
          title: 'Meta Ads Instant Sync',
          desc: 'Zero-delay ingestion of Facebook & Instagram lead forms with full campaign and ad-set attribution.',
        },
        {
          title: 'AI Owner Assistant (WhatsApp)',
          desc: 'Private WhatsApp briefing bot that tells owners live sales numbers, hot leads, failed payments, and daily reports.',
        },
        {
          title: 'AI Customer WhatsApp Closer',
          desc: 'Two-way multilingual WhatsApp conversations designed to answer objections and close Razorpay payments.',
        },
        {
          title: 'AI Recovery Calling Agent',
          desc: 'Automatically dials dead, dropped, or payment-failed leads to re-engage and push checkout links back on WhatsApp.',
        },
        {
          title: 'Razorpay Payment Automation',
          desc: 'Automated payment link delivery, instant status webhooks, receipt triggers, and failed-payment retries.',
        },
        {
          title: 'Google Meet Auto-Link & Tracking',
          desc: 'Sends Google Meet invites automatically, checks live join vs. missed count, and triggers AI rejoin calls for no-shows.',
        },
      ],
      integrations: ['Meta Lead Ads', 'Google Meet', 'Razorpay', 'WhatsApp Business API', 'AI Voice Telephony', 'CRM & Webhooks'],
      idealFor: ['D2C & E-Commerce Brands', 'Coaches & EdTech', 'Clinics & Healthcare', 'Real Estate & B2B Sales', 'High-Volume Ad Spenders'],
      visualTitle: 'LeadClose AI • Live Revenue Command',
      visualRows: [
        { label: 'Meta Ads Inbound', value: 'Captured & routed in <3 seconds', status: 'Synced' },
        { label: 'Google Meet Tracker', value: 'Auto link + no-show AI rejoin', status: 'Tracking' },
        { label: 'AI Recovery Calling', value: 'Auto-calling failed & dead leads', status: 'Recovering' },
        { label: 'AI Owner WhatsApp', value: 'Live sales & payment alerts sent', status: 'Reported' },
      ],
    },
    {
      id: 'voxdesk-ai',
      slug: 'voxdesk-ai',
      name: 'VoxDesk AI',
      shortLabel: 'VoxDesk AI',
      badge: 'OMNICHANNEL AI CONVERSATIONS',
      tagline: 'AI Voice Calls, WhatsApp & Email in 32+ Global & Indian Languages',
      headline: 'One connected AI conversation desk that responds in under 10 seconds across voice, WhatsApp & email.',
      summary:
        'Handle inbound enquiries, outbound qualification calls, appointment scheduling, WhatsApp replies, and email triage 24/7 in 32+ global & Indian languages.',
      description:
        'VoxDesk AI eliminates missed calls and slow replies forever. Whether a prospect calls your office, messages on WhatsApp, or sends an email enquiry, VoxDesk AI responds naturally in the customer’s preferred language, qualifies requirements, schedules demos or consultations, and logs every transcript cleanly into your CRM.',
      ctaLabel: 'Explore VoxDesk AI',
      iconKey: 'headphones',
      gradient: 'linear-gradient(135deg, #091878 0%, #162bb0 60%, #1e42cf 100%)',
      highlights: ['32+ Global & Indian Languages', '<10s Response Time', '24/7 Inbound & Outbound'],
      metrics: [
        { label: 'Supported Languages', value: '32+' },
        { label: 'First Response', value: '<10s' },
        { label: 'Availability', value: '24/7' },
        { label: 'Conversion Uplift', value: '3x' },
      ],
      steps: [
        {
          title: '1. Multilingual AI Voice Desk',
          detail: 'Answers inbound calls immediately, qualifies budget, intent, and timeline, and books confirmed slots without hold music.',
        },
        {
          title: '2. Unified WhatsApp Messaging',
          detail: 'Continues voice conversations on WhatsApp with brochures, confirmations, reminders, and rich interactive replies.',
        },
        {
          title: '3. Intelligent Email Triage',
          detail: 'Reads incoming business emails, categorizes urgency, drafts contextual responses, and logs thread summaries.',
        },
      ],
      capabilities: [
        { title: 'Natural Multilingual Voice AI', desc: 'Speaks Hindi, English, Hinglish, and 30+ regional languages with human-like pacing.' },
        { title: 'Smart Appointment Booking', desc: 'Books consultations directly into your team’s calendar with automated WhatsApp reminders.' },
        { title: 'Instant Transcript & Summary', desc: 'Every call and chat generates a concise bulleted summary pushed straight to CRM.' },
        { title: 'Warm Human Escalation', desc: 'Transfers VIP or complex inquiries smoothly to a live team member with full context.' },
      ],
      integrations: ['SIP / Telephony', 'WhatsApp Business API', 'Gmail & SMTP', 'Google Calendar', 'DealFlow CRM'],
      idealFor: ['Hospitals & Clinics', 'Service Businesses', 'Education Institutes', 'Pan-India Customer Support'],
      visualTitle: 'VoxDesk AI • Live Channel Routing',
      visualRows: [
        { label: 'Inbound Voice Desk', value: 'Answers & qualifies 24/7', status: 'Active' },
        { label: 'WhatsApp Follow-Up', value: '98% open rate confirmations', status: 'Active' },
        { label: 'Email Triage Engine', value: 'Contextual reply drafting', status: 'Active' },
        { label: 'CRM Activity Sync', value: 'Call notes & recordings logged', status: 'Synced' },
      ],
    },
    {
      id: 'opstrack-ai',
      slug: 'opstrack-ai',
      name: 'OpsTrack AI',
      shortLabel: 'OpsTrack AI',
      badge: 'WORKFORCE ACCOUNTABILITY',
      tagline: 'Daily Task AI-Tracker, Attendance, Geo-Location & Auto Follow-Up Calls',
      headline: 'Real-time employee task execution, attendance & AI follow-up calls without micromanagement.',
      summary:
        'Track daily, weekly, and monthly tasks, attendance clock-ins, breaks, screen activity, and field geo-location while AI automatically calls staff on overdue tasks and notifies managers on WhatsApp.',
      description:
        'OpsTrack AI brings calm operational discipline to growing teams. Instead of founders chasing people in WhatsApp groups for updates, OpsTrack AI monitors task progress, verifies field check-ins via geo-location, automatically places friendly AI reminder calls for pending items, and delivers crisp daily/monthly accountability summaries to leadership.',
      ctaLabel: 'Explore OpsTrack AI',
      iconKey: 'clipboard',
      gradient: 'linear-gradient(135deg, #001f8a 0%, #014dd6 55%, #0674fa 100%)',
      highlights: ['AI Auto Follow-Up Calls', 'Attendance & Geo Tracking', 'Role-Based Privacy'],
      metrics: [
        { label: 'Task Completion Rate', value: '72%+' },
        { label: 'Pending Task Calls', value: 'AI Auto' },
        { label: 'Manager Alerts', value: 'WhatsApp' },
        { label: 'Access Tiers', value: '4 Roles' },
      ],
      steps: [
        {
          title: '1. Attendance, Break & Geo Check-Ins',
          detail: 'Records live clock-ins, shift adherence, breaks, and field-team geo-locations with transparent role-based permissions.',
        },
        {
          title: '2. Automated AI Reminder Calls',
          detail: 'When daily, weekly, or monthly deliverables slip behind schedule, AI places automatic follow-up calls to staff for status updates.',
        },
        {
          title: '3. WhatsApp Alerts & Monthly Scorecards',
          detail: 'Managers receive real-time gap alerts on WhatsApp along with clean monthly productivity and execution reports.',
        },
      ],
      capabilities: [
        { title: 'Daily / Weekly / Monthly Tasks', desc: 'Structured recurring SOP checklists assigned cleanly across departments.' },
        { title: 'AI Task Follow-Up Caller', desc: 'Removes awkward manual chasing by letting AI check pending status automatically.' },
        { title: 'Role-Based Privacy Controls', desc: 'Separate visibility tiers for Owner, Department Head, Team Lead, and HR.' },
        { title: 'Field Team Geo-Location', desc: 'Accurate on-site visit verification for sales reps, technicians, and field staff.' },
      ],
      integrations: ['WhatsApp Alerts', 'AI Voice Calls', 'HR Attendance Exports', 'CoreSync OS'],
      idealFor: ['Sales & Field Teams', 'Operations-Heavy MSMEs', 'Multi-Branch Offices', 'Founders Scaling 15–500 Staff'],
      visualTitle: 'OpsTrack AI • Team Execution Live',
      visualRows: [
        { label: 'Daily SOP Check-Ins', value: 'Clock-ins & task progress live', status: 'Present' },
        { label: 'AI Auto Follow-Up Call', value: 'Triggers on overdue deliverables', status: 'Automated' },
        { label: 'Manager WhatsApp Pings', value: 'Instant delay & completion alerts', status: 'Real-Time' },
        { label: 'Role Privacy Matrix', value: 'Owner • Head • Lead • HR', status: 'Secured' },
      ],
    },
    {
      id: 'dealflow-crm',
      slug: 'dealflow-crm',
      name: 'DealFlow CRM',
      shortLabel: 'DealFlow CRM',
      badge: 'HUMAN + AI CRM COMMAND CENTER',
      tagline: 'AI Qualifies High Volume, Your Sales Closers Focus on Winning Deals',
      headline: 'A live Human + AI CRM that filters noise and hands ready-to-buy leads straight to your closers.',
      summary:
        'Replace messy spreadsheets and manual calling lists with built-in AI first-level qualification, intelligent lead scoring, pipeline tracking, and warm handoffs to your sales team.',
      description:
        'DealFlow CRM combines the speed of autonomous AI with the trust of human relationship selling. The AI layer handles initial intake, enrichment, scoring, and repetitive qualification calls across thousands of inquiries — surfacing only verified, high-intent prospects with complete conversation history for your employees to close faster.',
      ctaLabel: 'Explore DealFlow CRM',
      iconKey: 'trending',
      gradient: 'linear-gradient(135deg, #023f49 0%, #035c63 60%, #057379 100%)',
      highlights: ['Built-In AI Calling', 'Lead Scoring & Routing', 'Warm Human Handoff'],
      metrics: [
        { label: 'Founder Time Saved', value: '60+ hrs/wk' },
        { label: 'Lead Filtering', value: 'AI Scored' },
        { label: 'Calling & WhatsApp', value: 'Built-In' },
        { label: 'Pipeline Visibility', value: 'Real-Time' },
      ],
      steps: [
        {
          title: '1. Centralized Multi-Source Intake',
          detail: 'Pulls leads automatically from ads, website forms, WhatsApp, inbound calls, and offline event uploads.',
        },
        {
          title: '2. AI First-Level Qualification & Scoring',
          detail: 'AI evaluates buyer urgency, requirement fit, and budget so low-intent leads never drain rep bandwidth.',
        },
        {
          title: '3. Warm Sales Handoff & Stage Tracking',
          detail: 'Sales closers receive full call summaries, WhatsApp transcripts, and smart next-action reminders in one screen.',
        },
      ],
      capabilities: [
        { title: 'AI Lead Scoring Engine', desc: 'Automatically tags leads as Hot, Warm, or Nurture based on real conversations.' },
        { title: 'Unified Activity Timeline', desc: 'View every call, WhatsApp chat, email, and payment link status on one card.' },
        { title: 'Territory & Rep Routing', desc: 'Distribute qualified prospects fairly by language, city, product, or workload.' },
        { title: 'Conversion Analytics', desc: 'Track campaign-to-deal performance without waiting for weekly manual reports.' },
      ],
      integrations: ['LeadClose AI', 'VoxDesk AI', 'Meta & Google Ads', 'Razorpay', 'Excel / CSV Import'],
      idealFor: ['B2B Sales Teams', 'High-Ticket Consulting', 'Real Estate Agencies', 'Manufacturing & Distribution'],
      visualTitle: 'DealFlow CRM • Live Pipeline',
      visualRows: [
        { label: 'Inbound Lead Pool', value: 'Auto-deduplicated from all ads', status: 'Intake' },
        { label: 'AI Qualification Calls', value: 'Instant first-touch screening', status: 'Voice AI' },
        { label: 'High-Intent Filtered', value: 'Routed to reps with full notes', status: 'Hot' },
        { label: 'Won Deals & Revenue', value: 'Live stage conversion tracking', status: 'Closed' },
      ],
    },
    {
      id: 'coresync-os',
      slug: 'coresync-os',
      name: 'CoreSync OS',
      shortLabel: 'CoreSync OS',
      badge: 'ENTERPRISE 5-DEPT AI SYSTEM',
      tagline: 'Marketing, Sales, Production, Ops & HR Connected with One-Click ERP Sync',
      headline: 'One closed-loop 5-Department AI Operating System integrated with your ERP & business stack.',
      summary:
        'Connect Marketing, Sales, Production, Operations, and HR into a single automated rhythm with bi-directional sync across SAP, Tally, Zoho, and Salesforce.',
      description:
        'Growing companies outgrow disconnected point tools quickly. CoreSync OS acts as the unified AI backbone connecting all five departments so every lead capture triggers sales execution, every confirmed order triggers production milestones, every dispatch updates Tally/SAP, and founders govern by exception through real-time dashboards.',
      ctaLabel: 'Explore CoreSync OS',
      iconKey: 'network',
      gradient: 'linear-gradient(135deg, #271b6b 0%, #4332aa 60%, #5c48d8 100%)',
      highlights: ['SAP • Tally • Zoho Sync', '5-Dept Rhythm', 'Exception Governance'],
      metrics: [
        { label: 'Departments Unified', value: '5 Core' },
        { label: 'Revenue Leakage Stopped', value: '25–35%' },
        { label: 'Operating Model', value: 'Global AI' },
        { label: 'Custom Coding', value: 'Zero' },
      ],
      steps: [
        {
          title: '1. Marketing & Sales Synchronization',
          detail: 'Inbound campaigns connect directly into LeadClose AI and DealFlow CRM for rapid qualification and payment capture.',
        },
        {
          title: '2. Production & Operations Orchestration',
          detail: 'Confirmed orders automatically trigger task milestones, vendor notifications, and bi-directional ERP/Tally accounting updates.',
        },
        {
          title: '3. HR Governance & Executive Control',
          detail: 'Role-based exception alerts keep leadership informed of bottlenecks, cashflow gaps, and SLA adherence automatically.',
        },
      ],
      capabilities: [
        { title: 'One-Click ERP Connectors', desc: 'Bi-directional workflow sync with SAP, Tally, Zoho, and Salesforce.' },
        { title: 'Cross-Dept Automation Rules', desc: 'Eliminate copy-paste handoffs between sales, billing, dispatch, and HR.' },
        { title: 'Exception-Led Dashboards', desc: 'Surface only critical delays and revenue risks so owners stay strategic.' },
        { title: 'Custom SOP Engineering', desc: 'Tailored rollout designed around your exact business model and compliance rules.' },
      ],
      integrations: ['SAP', 'Tally', 'Zoho', 'Salesforce', 'Razorpay', 'Custom REST Webhooks'],
      idealFor: ['Scaling Mid-Size Enterprises', 'Manufacturers & Distributors', 'Multi-Entity Groups', 'Custom AI Transformation'],
      visualTitle: 'CoreSync OS • Closed-Loop Rhythm',
      visualRows: [
        { label: '01 • Marketing & 02 • Sales', value: 'Lead capture -> AI close in <10s', status: 'Phase 1' },
        { label: '03 • Production & 04 • Ops', value: 'Order milestones + ERP sync', status: 'Phase 2' },
        { label: '05 • HR & Accountability', value: 'Attendance, tasks & audit logs', status: 'Phase 3' },
        { label: 'Executive Governance', value: 'Exception-only founder briefings', status: 'Global AI' },
      ],
    },
  ] as ProductItem[],

  highlightStats: [
    'Meta + Razorpay + WhatsApp',
    'AI Owner WhatsApp Updates',
    'AI Dead-Lead Recovery Calls',
    '32+ Global & Indian Languages',
    '<10s First Response',
    '98% WhatsApp Opens',
    '25%–35% Leakage Stopped',
    'One-Click SAP / Tally / Zoho',
  ],

  integrations: [
    { name: 'Meta Lead Ads', tag: 'Instant Sync' },
    { name: 'Razorpay', tag: 'Live Payments' },
    { name: 'WhatsApp Business', tag: '98% Opens' },
    { name: 'AI Voice Calls', tag: '32+ Languages' },
    { name: 'Google Ads', tag: 'Auto Capture' },
    { name: 'SAP & Tally', tag: 'One-Click ERP' },
    { name: 'Zoho & Salesforce', tag: 'Bi-Directional' },
    { name: 'Gmail & SMTP', tag: 'Email Triage' },
  ],

  contrastPillars: [
    { title: 'Small Business 24/7 AI Team', desc: 'Deploy AI receptionists, WhatsApp closers, and payment recovery callers without adding night shifts or headcount.' },
    { title: 'Enterprise 5-Dept Custom OS', desc: 'Unify Marketing, Sales, Production, Operations, and HR with bi-directional SAP, Tally, Zoho, and Salesforce sync.' },
    { title: '1-Day Business Kundli Audit', desc: 'Map operational leaks, handoff gaps, and 2x–10x bottlenecks before writing a single custom AI workflow.' },
    { title: 'Always-On Revenue Recovery', desc: 'Instant Meta & Google lead capture, WhatsApp closing, Razorpay payment recovery, and AI no-show calls.' },
    { title: '21-Year Engineering Legacy', desc: 'Est. 2006 at One World Trade Center, New York—delivering custom software, web, CRM, and AI automation worldwide.' },
  ],

  deepDiveTabs: [
    {
      id: 'depts',
      label: '5-Department AI Framework',
      cards: [
        { tag: '01 • MARKETING', title: 'Captures Meta, Google & Web Form leads automatically', cta: 'Explore LeadClose AI', slug: 'leadclose-ai' },
        { tag: '02 • SALES', title: 'AI WhatsApp closing, Razorpay links & dead-lead recovery calls', cta: 'Explore DealFlow CRM', slug: 'dealflow-crm' },
        { tag: '03 • PRODUCTION & OPS', title: 'Automated milestones & one-click SAP / Tally ERP sync', cta: 'Explore CoreSync OS', slug: 'coresync-os' },
        { tag: '04 • HR & ACCOUNTABILITY', title: 'Attendance, geo-location, AI task calls & manager alerts', cta: 'Explore OpsTrack AI', slug: 'opstrack-ai' },
      ],
    },
    {
      id: 'leaks',
      label: '3 Revenue Leaks We Stop',
      cards: [
        { tag: 'LEAK #1 • MISSED FOLLOW-UPS', title: '60% of inquiries die after day 2 without rapid response', cta: 'Fix with VoxDesk AI', slug: 'voxdesk-ai' },
        { tag: 'LEAK #2 • FAILED PAYMENTS', title: 'Cold leads & dropped checkouts recovered via AI calling', cta: 'Fix with LeadClose AI', slug: 'leadclose-ai' },
        { tag: 'LEAK #3 • ZERO VISIBILITY', title: 'Founders lack live sales & execution updates on WhatsApp', cta: 'Fix with CoreSync OS', slug: 'coresync-os' },
        { tag: 'RESULT • GLOBAL AI', title: '25%–35% revenue protected with calmer team execution', cta: 'Talk to our team', slug: 'leadclose-ai' },
      ],
    },
    {
      id: 'transition',
      label: 'Manual to Global AI',
      cards: [
        { tag: 'STAGE 1 • MANUAL', title: 'Leads wait in spreadsheets while staff chases updates', cta: 'See DealFlow CRM', slug: 'dealflow-crm' },
        { tag: 'STAGE 2 • CONNECTED', title: 'Meta, Razorpay & WhatsApp sync into one live pipeline', cta: 'See LeadClose AI', slug: 'leadclose-ai' },
        { tag: 'STAGE 3 • GLOBAL AI', title: 'AI handles chats, recovery calls & owner briefings 24/7', cta: 'See VoxDesk AI', slug: 'voxdesk-ai' },
        { tag: 'RULE • START FOCUSED', title: 'Deploy one high-impact workflow first, then expand across teams', cta: 'See CoreSync OS', slug: 'coresync-os' },
      ],
    },
  ],

  faqs: [
    {
      q: 'What makes LeadClose AI different from a regular CRM?',
      a: 'LeadClose AI is a complete lead-to-payment revenue engine. It connects Meta Lead Ads, Razorpay, WhatsApp automation, an AI Customer WhatsApp Agent that closes payments, an AI Recovery Calling Agent that automatically calls dead or failed leads to recover payment, and an AI Owner Assistant that reports live sales straight to your WhatsApp.',
    },
    {
      q: 'Why is there no pricing listed on this website?',
      a: 'Every business has unique lead volume, language requirements, integrations, and team workflows. Submit your basic company details through our consultation form, and our solutions team will design a tailored deployment scope for your business.',
    },
    {
      q: 'Can I submit my request using a normal Gmail address?',
      a: 'Yes! Whether you use a company domain email or a personal Gmail address, our team welcomes your inquiry and will follow up promptly on phone, WhatsApp, or email.',
    },
    {
      q: 'Will my team need to learn complicated new software?',
      a: 'No. We embed AI directly into the channels your staff and customers already trust — WhatsApp, phone calls, email, and simple visual pipelines — with zero coding required.',
    },
    {
      q: 'How can I reach Growthryx directly?',
      a: 'Call or WhatsApp us at +91 9310256515, email hello@growthryx.com, or submit the quick consultation form on our Contact page.',
    },
  ],
};
