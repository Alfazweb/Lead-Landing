export interface DemoTourItem {
  id: string;
  product: string;
  headline: string;
  badge: string;
  summary: string;
  metrics: { label: string; value: string }[];
  steps: { title: string; detail: string }[];
  icon: string;
}

export interface PlatformLayer {
  id: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  desc: string;
  cta: string;
  icon: string;
  gradient: string;
  highlights: string[];
  visualTitle: string;
  visualRows: { label: string; value: string; status: string }[];
}

export const SITE_CONFIG = {
  brand: {
    name: 'Global Ai Ayurrishi',
    shortName: 'Global Ai Ayurrishi',
    logoPath: '/global-ai-ayurrishi-logo.jpg',
    phone: '+91 9310256515',
    phoneRaw: '9310256515',
    email: 'Globalaiayurrishi@gmail.com',
    aiAssistantName: 'Ayurrishi AI',
    aiApiEndpoint: '',
  },

  navMenus: [
    {
      id: 'products',
      label: 'Products',
      items: [
        { title: 'AI Calls + WhatsApp + Email', desc: 'Unified customer conversations in 32+ Indian languages with <10s response.' },
        { title: 'AI Automated Lead Management', desc: 'Capture Meta, Google, Form & Call leads with instant qualification & payment recovery.' },
        { title: 'Daily Task AI-Tracker', desc: 'Employee attendance, screen activity, geo-location, AI follow-up calls & WhatsApp alerts.' },
        { title: 'Human + AI CRM Command Center', desc: 'AI qualifies thousands of leads and hands high-intent prospects to your sales reps.' },
        { title: 'AiTelemate & AiWhatsAppAgent', desc: 'Plug-and-play AI voice & WhatsApp agents syncing live with your CRM/ERP.' },
        { title: 'One-Click ERP / CRM Sync', desc: 'Bi-directional sync with SAP, Tally, Zoho, and Salesforce.' },
      ],
      spotlight: {
        badge: 'AI BUSINESS AUTOPILOT',
        title: 'Put your business on AI autopilot',
        desc: 'End daily firefighting, align staff execution, and stop 25%–35% monthly revenue leakage.',
        cta: 'Book 1:1 Business Kundali (₹999)',
      },
    },
    {
      id: 'framework',
      label: '5-Dept Framework',
      items: [
        { title: '01 • Marketing', desc: 'Captures inbound leads automatically from Meta, Google, and web forms.' },
        { title: '02 • Sales', desc: 'Instant AI qualification calls, scoring, and warm human handoffs.' },
        { title: '03 • Production', desc: 'Automated delivery milestones and zero manual status chasing.' },
        { title: '04 • Operations & HR', desc: 'Daily check-ins, ERP sync, geo-location attendance & task accountability.' },
      ],
      spotlight: {
        badge: 'CLOSED-LOOP EXECUTION',
        title: 'One Operating Rhythm Across Teams',
        desc: 'Lead Captured -> AI Qualifies -> Team Executes -> Outcome Logged.',
        cta: 'Explore live workflows',
      },
    },
    {
      id: 'plans',
      label: 'Plans & Pricing',
      items: [
        { title: '1:1 Business Kundali (₹999)', desc: '45-min founder audit, 5-Dept roadmap, ROI audit + AiWhatsAppMate bonus.' },
        { title: 'Plug-and-Play SaaS (₹10–20K/mo)', desc: 'AiTelemate, AiWhatsAppAgent, Task Tracker, AI CRM & Lead Management.' },
        { title: 'Full Custom AI Automation', desc: 'End-to-end ERP/CRM integration, custom bots & dedicated engineering.' },
      ],
      spotlight: {
        badge: 'SAVE 90% TODAY',
        title: 'Start with a ₹999 Business Kundali',
        desc: 'Pinpoint revenue leakage, margin pressure, and get a 100% actionable automation roadmap.',
        cta: 'Book 1:1 Session',
      },
    },
    {
      id: 'outcomes',
      label: 'Outcomes',
      items: [
        { title: '32+ Indian Languages', desc: 'Serve pan-India and global buyers fluently via voice and WhatsApp.' },
        { title: '<10s First Response', desc: 'Never lose the 60% of B2B inquiries that die after day 2.' },
        { title: '98% WhatsApp Opens', desc: 'Instant alerts, payment reminders, and daily founder summaries.' },
        { title: '3x Conversion Uplift', desc: 'Focus human closers strictly on qualified, high-intent buyers.' },
      ],
      spotlight: {
        badge: 'PROVEN IMPACT',
        title: 'From 60+ hrs firefighting to AI Autopilot',
        desc: 'Owner handles exceptions only while capacity scales digitally 24/7.',
        cta: 'Calculate your ROI',
      },
    },
    {
      id: 'contact',
      label: 'Contact',
      items: [
        { title: 'Call +91 9310256515', desc: 'Speak directly with the Global Ai Ayurrishi solutions team.' },
        { title: 'Globalaiayurrishi@gmail.com', desc: 'Send your workflow requirements or request a custom enterprise quote.' },
        { title: '1:1 Business Kundali Session', desc: '45-minute deep-dive audit for MSME & mid-size founders.' },
      ],
      spotlight: {
        badge: 'DIRECT FOUNDER DESK',
        title: 'Talk to Global Ai Ayurrishi',
        desc: 'Call 9310256515 or chat with Ayurrishi AI right now for instant setup guidance.',
        cta: 'Book Free Demo',
      },
    },
  ],

  hero: {
    headlineTop: 'Put your business on',
    headlineHighlight: 'AI Autopilot',
    subtitle:
      'Growing sales, tight margins? End daily firefighting, align staff execution, and stop 25%–35% monthly revenue leakage with Global Ai Ayurrishi — zero coding required.',
    primaryCta: 'Book 1:1 Business Kundali (₹999)',
    secondaryCta: 'Watch product demos',
  },

  demoTours: [
    {
      id: 'unified-comms',
      product: 'Calls + WhatsApp + Email',
      headline: 'One connected AI system that responds in <10s across 32+ Indian languages.',
      badge: 'UNIFIED CONVERSATIONS',
      summary:
        'Answer inbound calls, reply on WhatsApp (98% open rate), and triage emails 24/7 — qualifying every lead and syncing CRM automatically.',
      metrics: [
        { label: 'Indian Languages', value: '32+' },
        { label: 'First Response', value: '<10s' },
        { label: 'Message Opens', value: '98%' },
        { label: 'Conversion Uplift', value: '3x' },
      ],
      steps: [
        { title: 'AI Voice Calls (AiTelemate)', detail: 'Answers inbound enquiries, qualifies budget & timeline, books appointments 24/7.' },
        { title: 'WhatsApp Agent (AiWhatsAppAgent)', detail: 'Responds instantly, runs automated follow-ups, and delivers daily founder summaries.' },
        { title: 'Email Triage & Triggers', detail: 'Reads enquiries, drafts contextual replies, and logs every activity to CRM.' },
      ],
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-service.svg',
    },
    {
      id: 'lead-mgmt',
      product: 'AI Lead Management',
      headline: 'End-to-end lead capture, qualification, payment recovery & CRM sync.',
      badge: 'AUTOMATED REVENUE ENGINE',
      summary:
        'Capture Meta, Google, Website Forms, and Inbound Calls into one automated 6-step pipeline with one-click ERP/CRM integration.',
      metrics: [
        { label: 'B2B Inquiries Saved', value: '+60%' },
        { label: 'Setup Time', value: 'Minutes' },
        { label: 'Failed Payment Recovery', value: 'Auto' },
        { label: 'Founder Visibility', value: 'Daily WA' },
      ],
      steps: [
        { title: '1–2. Capture & AI Qualification', detail: 'Meta, Google & Forms flow in -> AI enriches, scores, and calls within seconds.' },
        { title: '3–4. Multi-Channel & Payment Follow-up', detail: 'Auto Call + WhatsApp + Email sequences + smart reminders for failed payments.' },
        { title: '5–6. Welcome & One-Click ERP Sync', detail: 'Instant welcome message + bi-directional sync with SAP, Tally, Zoho, or Salesforce.' },
      ],
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-marketing.svg',
    },
    {
      id: 'task-tracker',
      product: 'Daily Task AI-Tracker',
      headline: 'Real-time employee accountability, attendance, screen tracking & AI follow-up calls.',
      badge: 'TEAM ACCOUNTABILITY',
      summary:
        'Track daily/weekly/monthly tasks, live screens, geo-location check-ins, and break times — while AI auto-calls staff on pending tasks.',
      metrics: [
        { label: 'Task Completion', value: '72%+' },
        { label: 'AI Follow-up Calls', value: 'Auto' },
        { label: 'Manager Alerts', value: 'WhatsApp' },
        { label: 'Role Privacy', value: '4 Tiers' },
      ],
      steps: [
        { title: 'Live Activity & Attendance Control', detail: 'Clock-in tracking, break monitoring, and role-based geo-location for field teams.' },
        { title: 'AI Automatic Follow-up Calls', detail: 'AI automatically calls employees with incomplete daily, weekly, or monthly tasks.' },
        { title: 'WhatsApp Alerts & Monthly Reports', detail: 'Real-time gap alerts to managers + monthly completion & productivity insights.' },
      ],
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-small-business.svg',
    },
    {
      id: 'ai-crm',
      product: 'Human + AI CRM',
      headline: 'AI qualifies thousands of leads so your sales team only closes high-intent buyers.',
      badge: 'CRM COMMAND CENTER',
      summary:
        'Replace manual chasing with AI first-level qualification calls, lead scoring, and warm human handoffs inside one live command center.',
      metrics: [
        { label: 'Founder Hours Saved', value: '60+ hrs/wk' },
        { label: 'Lead Quality', value: 'Filtered' },
        { label: 'Built-in Calling', value: 'Included' },
        { label: 'Pipeline Stages', value: 'Live' },
      ],
      steps: [
        { title: 'Intake & First-Level Voice AI', detail: 'Handles high lead volume from ads and events without expanding payroll.' },
        { title: 'Qualification & Scoring', detail: 'Filters out low-intent inquiries and routes ready buyers with full context.' },
        { title: 'Employee Sales Conversion', detail: 'Reps receive real-time follow-up alerts and focus purely on closing deals.' },
      ],
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-sales.svg',
    },
    {
      id: 'connected-system',
      product: '5-Dept AI System',
      headline: 'Marketing, Sales, Production, Operations & HR unified in one closed-loop rhythm.',
      badge: 'ONE CONNECTED SYSTEM',
      summary:
        'Stop buying isolated AI tools your staff refuses to use. Embed AI directly into daily workflows across all 5 business departments.',
      metrics: [
        { label: 'Departments Unified', value: '5' },
        { label: 'Revenue Leakage Stopped', value: '25–35%' },
        { label: 'Operating Modes', value: 'Autopilot' },
        { label: 'Coding Required', value: 'Zero' },
      ],
      steps: [
        { title: 'Marketing & Sales Alignment', detail: 'Inbound lead capture flows directly into AI qualification and CRM routing.' },
        { title: 'Production & Operations Sync', detail: 'Automated delivery milestones, daily check-ins, and live ERP synchronization.' },
        { title: 'HR & Founder Governance', detail: 'Exception-led owner dashboards keep net margins visible and protected.' },
      ],
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/09/icon-agentforce.svg',
    },
  ] as DemoTourItem[],

  highlightStats: [
    '32+ Indian Languages',
    '<10s First Response',
    '98% WhatsApp Opens',
    '3x Conversion Uplift',
    '25%–35% Leakage Stopped',
    '60+ Founder Hrs/Wk Saved',
    'One-Click SAP / Tally / Zoho',
    'Zero Coding Required',
  ],

  platformLayers: [
    {
      id: 'unified-ai',
      shortLabel: 'Calls + WA + Email',
      eyebrow: 'AiTelemate & AiWhatsAppAgent • Unified Conversations',
      title: 'AI Agents for Calls, WhatsApp & Email that respond in <10s',
      desc: 'One connected AI workflow speaks 32+ Indian languages, qualifies leads, books appointments, recovers failed payments, and updates your CRM 24/7 with 98% message open rates.',
      cta: 'Explore Unified AI Agents',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-service.svg',
      gradient: 'linear-gradient(135deg, #001c80 0%, #0333b8 55%, #0663e8 100%)',
      highlights: ['32+ Indian Languages', '<10s Response Time', '3x Conversion Uplift'],
      visualTitle: 'Shared AI Workflow • Live Channel Routing',
      visualRows: [
        { label: 'Inbound Voice AI (AiTelemate)', value: 'Answers & books slots 24/7', status: 'Active' },
        { label: 'WhatsApp Agent (98% Opens)', value: 'Instant replies + daily owner summary', status: 'Active' },
        { label: 'Email Triage Engine', value: 'Drafts replies & triggers follow-ups', status: 'Active' },
        { label: 'CRM Outcome', value: 'Clean handoffs • More conversions', status: 'Synced' },
      ],
    },
    {
      id: 'lead-engine',
      shortLabel: 'Lead Management',
      eyebrow: 'End-to-End Revenue Engine • Lead Automation',
      title: 'AI Automated Lead Management & Payment Recovery',
      desc: 'Unify Meta, Google, Website Forms, and Inbound Calls into an automated 6-step revenue pipeline — complete with instant welcome sequences, failed payment recovery, and WhatsApp founder reports.',
      cta: 'Explore Lead Engine',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-marketing.svg',
      gradient: 'linear-gradient(135deg, #091878 0%, #162bb0 60%, #1e42cf 100%)',
      highlights: ['Meta + Google + Forms', 'Payment Follow-up', 'Daily/Weekly Reports'],
      visualTitle: 'Ask Your AI WhatsApp Agent • 10:30 AM Summary',
      visualRows: [
        { label: 'New Leads Today', value: '42 qualified automatically', status: 'Live' },
        { label: 'Pending Follow-ups', value: '7 scheduled across Call + WA', status: 'Queued' },
        { label: 'Payment Failures', value: '3 smart reminders triggered', status: 'Recovering' },
        { label: 'Conversions This Week', value: '9 deals closed via AI assist', status: '+3x Lift' },
      ],
    },
    {
      id: 'task-tracker',
      shortLabel: 'Daily Task Tracker',
      eyebrow: 'Team Accountability • HR & Geo-Location',
      title: 'Daily Task AI-Tracker for Every Employee',
      desc: 'Track daily, weekly, and monthly tasks, real-time screen activity, attendance clock-ins, breaks, and field geo-location — while AI automatically calls staff on pending tasks and alerts managers on WhatsApp.',
      cta: 'Explore Employee AI-Tracker',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-small-business.svg',
      gradient: 'linear-gradient(135deg, #001f8a 0%, #014dd6 55%, #0674fa 100%)',
      highlights: ['AI Auto-Follow-up Calls', 'Screen & Geo Tracking', 'Monthly Reports'],
      visualTitle: 'Real-Time Employee Control • Live Now',
      visualRows: [
        { label: 'Rahul Sharma (Sales Exec)', value: 'Clock-in 09:05 AM • 08h 15m • 72% Done', status: 'Present' },
        { label: 'AI Automatic Follow-up Call', value: 'Auto-calls staff on pending tasks', status: 'Automated' },
        { label: 'Manager WhatsApp Alerts', value: 'Instant delay & completion pings', status: 'Real-Time' },
        { label: 'Role-Based Privacy', value: 'Owner • Dept Head • Team Lead • HR', status: 'Secured' },
      ],
    },
    {
      id: 'human-ai-crm',
      shortLabel: 'Human + AI CRM',
      eyebrow: 'CRM Command Center • Qualification to Closing',
      title: 'Human + AI-Powered CRM that filters & routes high-intent leads',
      desc: 'AI handles repetitive first-level qualification calls, scoring, and nurturing for thousands of leads — handing only high-intent, sales-ready prospects to your employees for relationship closing.',
      cta: 'Explore AI CRM Command Center',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-sales.svg',
      gradient: 'linear-gradient(135deg, #023f49 0%, #035c63 60%, #057379 100%)',
      highlights: ['Built-in Calling', 'Lead Scoring & Routing', 'Warm Human Handoff'],
      visualTitle: 'Leads by Status • Live Pipeline',
      visualRows: [
        { label: 'New Inbound Leads', value: '148 captured from Ads & Web', status: 'Intake' },
        { label: 'AI Qualification Calls', value: '94 called within seconds', status: 'Voice AI' },
        { label: 'Filtered High-Quality', value: '62 scored & routed to reps', status: 'Hot' },
        { label: 'Won Deals', value: '24 closed with leaner effort', status: 'Closed' },
      ],
    },
    {
      id: 'connected-erp',
      shortLabel: '5-Dept & ERP Sync',
      eyebrow: 'One Connected AI Business System • Zero Coding',
      title: '5-Department AI Framework with One-Click ERP/CRM Sync',
      desc: 'Connect Marketing, Sales, Production, Operations, and HR into a single closed-loop operating rhythm with bi-directional sync for SAP, Tally, Zoho, and Salesforce.',
      cta: 'Explore Connected Architecture',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-data-cloud.svg',
      gradient: 'linear-gradient(135deg, #271b6b 0%, #4332aa 60%, #5c48d8 100%)',
      highlights: ['SAP • Tally • Zoho', '5-Dept Rhythm', 'Exception Governance'],
      visualTitle: 'Closed-Loop Business Rhythm',
      visualRows: [
        { label: '01 • Marketing & 02 • Sales', value: 'Lead captured -> AI qualifies in <10s', status: 'Phase 1' },
        { label: '03 • Production & 04 • Ops', value: 'Delivery milestones + ERP/Tally sync', status: 'Phase 2' },
        { label: '05 • HR & Training', value: 'Attendance, task tracker & audit logs', status: 'Phase 3' },
        { label: 'Owner Governance', value: 'Exception-only alerts • Protected margins', status: 'Autopilot' },
      ],
    },
  ] as PlatformLayer[],

  integrations: [
    { name: 'WhatsApp Business', tag: '98% Opens' },
    { name: 'AI Voice Calls', tag: '32+ Languages' },
    { name: 'Meta Lead Ads', tag: 'Instant Sync' },
    { name: 'Google Ads', tag: 'Instant Sync' },
    { name: 'SAP & Tally', tag: 'One-Click ERP' },
    { name: 'Zoho & Salesforce', tag: 'Bi-Directional' },
    { name: 'Gmail & SMTP', tag: 'Email Triage' },
    { name: 'Geo-Location HR', tag: 'Field Teams' },
  ],

  contrastPillars: [
    { title: 'Stop Revenue Leakage', desc: 'Recover the 25%–35% monthly revenue lost to missed follow-ups and manual ops.' },
    { title: 'Seconds, Not Days', desc: '60% of B2B inquiries die after day 2. AI responds in under 10 seconds, 24/7.' },
    { title: 'Zero Coding Required', desc: 'Automate inside the WhatsApp, Call, and CRM channels your staff already uses.' },
    { title: 'Owner Freedom', desc: 'Cut 60+ hrs/week of daily firefighting down to exception-led governance.' },
    { title: 'Protected Margins', desc: 'Scale execution capacity digitally without inflating payroll headcount.' },
  ],

  pricingTiers: [
    {
      id: 'kundali',
      tabLabel: '1:1 Business Kundali (₹999)',
      badge: 'WEBINAR EXCLUSIVE • SAVE 90%',
      headline: 'Get your Business Kundali in a 45-min 1:1 Founder Session — ₹999 One-Time',
      desc: 'Pinpoint exact revenue leakage, performance gaps, margin pressure, and missed upsells with a custom 5-department automation blueprint.',
      deliverables: [
        'Qualification Blueprint to recover B2B inquiries fast',
        '5-Department Rollout Roadmap (Sales, Marketing, Ops, Production, HR)',
        'Exact ROI Audit quantifying net margin lift',
        'Ready WhatsApp & Voice Script Kit + FREE AiWhatsAppMate Lifetime Bonus',
      ],
      price: '₹999',
      priceSub: 'One-Time Access • No recurring fee',
      cta: 'Pay ₹999 & Book 1:1 Session',
    },
    {
      id: 'saas',
      tabLabel: 'Plug & Play SaaS (₹10–20K/mo)',
      badge: 'LEVEL 3 • GROWTH SUITE',
      headline: 'Plug-and-Play AI Software Suite — ₹10–20K / Month',
      desc: 'Deploy our proven self-serve & assisted onboarding AI tools immediately across your sales and operations teams.',
      deliverables: [
        'AiTelemate — Auto AI Calling & First-Level Lead Qualification',
        'AiWhatsAppAgent — 24/7 Customer Conversations in 32+ Languages',
        'Daily Task AI-Tracker — Employee Attendance, Screen & Geo Accountability',
        'AI CRM Command Center + Meta/Google/Forms Lead Management',
      ],
      price: '₹10–20K',
      priceSub: 'Per Month • Assisted Onboarding Included',
      cta: 'Start SaaS Deployment',
    },
    {
      id: 'enterprise',
      tabLabel: 'Full AI Automation (₹5–20L)',
      badge: 'LEVEL 4 • BESPOKE ENTERPRISE',
      headline: 'Full End-to-End Custom AI Automation — ₹5–20 Lakh',
      desc: 'Complete bespoke AI engineering, bi-directional ERP integration, and cross-department workflow orchestration for scaling enterprises.',
      deliverables: [
        'Custom Bi-Directional ERP/CRM Sync (SAP, Tally, Zoho, Salesforce)',
        'Custom Multi-Channel Voice & WhatsApp Bots tailored to your SOPs',
        'Exception-Led Governance Dashboards & Cashflow Leak Alerts',
        'Dedicated Global Ai Ayurrishi Engineering Partner (10x ROI Leverage)',
      ],
      price: '₹5–20L',
      priceSub: 'Full-Stack Custom Rollout • Dedicated Team',
      cta: 'Request Custom Proposal',
    },
  ],

  deepDiveTabs: [
    {
      id: 'depts',
      label: '5-Department AI Framework',
      cards: [
        { tag: '01 • MARKETING', title: 'Captures inbound Meta, Google & Form leads automatically', cta: 'See workflow' },
        { tag: '02 • SALES', title: 'Instant AI qualification calls & warm human handoffs', cta: 'See workflow' },
        { tag: '03 • PRODUCTION & OPS', title: 'Automated delivery milestones & one-click ERP/Tally sync', cta: 'See workflow' },
        { tag: '04 • HR & TRAINING', title: 'Attendance, geo-location, AI follow-up calls & reports', cta: 'See workflow' },
      ],
    },
    {
      id: 'leaks',
      label: '3 Revenue Leaks We Stop',
      cards: [
        { tag: 'LEAK #1 • -8% DRAG', title: 'Missed Follow-ups: 60% of B2B inquiries die after day 2', cta: 'Fix with AI Calls' },
        { tag: 'LEAK #2 • -12% DRAG', title: 'Manual Operations: Founder stuck firefighting 60+ hrs/wk', cta: 'Fix with Tracker' },
        { tag: 'LEAK #3 • -18% DRAG', title: 'Zero Forecasting: No daily audit report for cashflow gaps', cta: 'Fix with Reports' },
        { tag: 'RESULT • AUTOPILOT', title: '25%–35% monthly revenue protected & net margins lifted', cta: 'Book Kundali' },
      ],
    },
    {
      id: 'transition',
      label: 'Manual to AI Autopilot',
      cards: [
        { tag: 'STAGE 1 • MANUAL', title: 'Leads wait while teams chase spreadsheets & updates manually', cta: 'Upgrade stage' },
        { tag: 'STAGE 2 • ASSISTED', title: 'AI drafts replies, but humans still hand off every step', cta: 'Upgrade stage' },
        { tag: 'STAGE 3 • AUTOPILOT', title: 'AI acts on repetition; humans handle judgment & closing', cta: 'Go Autopilot' },
        { tag: 'RULE • START SMALL', title: 'Automate one repetitive workflow first inside existing channels', cta: 'Get started' },
      ],
    },
  ],

  faqs: [
    {
      q: 'What does Global Ai Ayurrishi build and automate?',
      a: 'Global Ai Ayurrishi builds connected AI business autopilot systems for MSME and mid-size companies: AI Agents for Calls + WhatsApp + Email (32+ Indian languages), AI Automated Lead Management, Daily Task AI-Tracker for employee accountability, and Human + AI-Powered CRM with one-click SAP/Tally/Zoho/Salesforce sync.',
    },
    {
      q: 'Will my staff resist using another complicated tool?',
      a: 'No! Instead of forcing staff into another dashboard, we automate directly inside the WhatsApp, phone, and CRM channels your team already uses — backed by AI follow-up calls and clear role-based visibility.',
    },
    {
      q: 'What is included in the ₹999 1:1 Business Kundali session?',
      a: 'You get a 45-minute 1:1 founder audit covering a Qualification Blueprint, a 5-Department AI Roadmap, an Exact ROI Audit pinpointing revenue leaks, a ready WhatsApp & Voice Script Kit, plus a lifetime bonus of AiWhatsAppMate.',
    },
    {
      q: 'How can I contact Global Ai Ayurrishi directly?',
      a: 'Call us directly at +91 9310256515 or email Globalaiayurrishi@gmail.com. You can also book a 1:1 Business Kundali or live product walkthrough right from this page.',
    },
  ],

  footerColumns: [
    {
      title: 'AI Products',
      links: ['AI Calls + WhatsApp + Email', 'AI Automated Lead Management', 'Daily Task AI-Tracker', 'Human + AI CRM', 'AiTelemate & AiWhatsAppAgent', 'One-Click ERP / CRM Sync'],
    },
    {
      title: 'Plans & Solutions',
      links: ['1:1 Business Kundali (₹999)', 'Plug & Play SaaS (₹10–20K/mo)', 'Full Custom Automation (₹5–20L)', '5-Department AI Framework', 'Payment Failure Recovery', 'Book Live Demo'],
    },
    {
      title: 'Global Ai Ayurrishi',
      links: ['Call: +91 9310256515', 'Email: Globalaiayurrishi@gmail.com', 'Ask Ayurrishi AI', 'Employee Privacy & Controls', 'ROI & Revenue Audit', 'Contact Founder Desk'],
    },
  ],
};
