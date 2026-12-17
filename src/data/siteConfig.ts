export interface DemoTourItem {
  id: string;
  product: string;
  headline: string;
  icon: string;
  poster: string;
  videoMp4: string;
  videoWebm: string;
}

export interface PlatformLayer {
  id: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  desc: string;
  cta: string;
  icon: string;
  screenImage: string;
  gradient: string;
  statValue: string;
  statLabel: string;
  statSource: string;
}

export const SITE_CONFIG = {
  brand: {
    name: 'Salesforce',
    logoFull: 'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-with-type-logo.svg',
    logoMark: 'https://a.sfdcstatic.com/shared/images/c360-nav/salesforce-no-type-logo.svg',
    phone: '1800-420-7332',
    aiAssistantName: 'Piper',
    aiApiEndpoint: '', // Optional: plug in your own backend AI endpoint later
  },

  navMenus: [
    {
      id: 'products',
      label: 'Products',
      items: [
        { title: 'Agentforce', desc: 'Deploy autonomous AI agents that reason and act 24/7.' },
        { title: 'AIforce', desc: 'Your agentic coworker live across every interface.' },
        { title: 'Customer 360', desc: 'Sales, Service, Marketing & Commerce on one unified platform.' },
        { title: 'Data 360', desc: 'Connect, federate, and harmonize every source in real time.' },
        { title: 'Slack', desc: 'Where people and agents collaborate together.' },
        { title: 'Tableau', desc: 'Answers and actionable intelligence, not just dashboards.' },
      ],
      spotlight: {
        badge: 'AGENTIC PLATFORM',
        title: 'Explore Salesforce Products & AI',
        desc: 'Every cloud, data model, and workflow connected with built-in trust.',
        cta: 'Watch product demos',
      },
    },
    {
      id: 'industries',
      label: 'Industries',
      items: [
        { title: 'Financial Services', desc: 'AI-driven banking, wealth, and insurance lifecycles.' },
        { title: 'Healthcare & Life Sciences', desc: 'Connected patient care and provider coordination.' },
        { title: 'Retail & Consumer Goods', desc: 'Personalized commerce and loyalty at scale.' },
        { title: 'Manufacturing', desc: 'Predictive operations and partner management.' },
      ],
      spotlight: {
        badge: 'INDUSTRY CLOUDS',
        title: 'Solutions tailored to your industry',
        desc: 'Launch faster with compliant pre-built workflows and data models.',
        cta: 'Request industry walkthrough',
      },
    },
    {
      id: 'customers',
      label: 'Customers',
      items: [
        { title: 'Tata Realty', desc: 'Lifted lead qualification by 30% with Agentic AI.' },
        { title: 'Hero FinCorp', desc: 'Cut loan processing time by 90% with Agentforce.' },
        { title: 'PVR INOX', desc: 'Cut case wrap-up time by 50% with Customer 360.' },
        { title: 'IndiaFirst Life', desc: 'Cut product rollout time by 40%.' },
      ],
      spotlight: {
        badge: 'CUSTOMER STORIES',
        title: '397 G2 Grid® Reports Leader',
        desc: 'Trusted by 150,000+ startups, mid-market teams, and global enterprises.',
        cta: 'See customer impact',
      },
    },
    {
      id: 'events',
      label: 'Events',
      items: [
        { title: 'Dreamforce', desc: 'The #1 AI & CRM event bringing Trailblazers together.' },
        { title: 'World Tour', desc: 'Live Agentforce keynotes and hands-on workshops near you.' },
        { title: 'Salesforce+', desc: 'On-demand product launches, sessions, and customer stories.' },
        { title: 'Live Webinars', desc: 'Weekly technical deep dives with product architects.' },
      ],
      spotlight: {
        badge: 'LIVE & ON DEMAND',
        title: 'Experience Salesforce+ & Events',
        desc: 'Stream keynotes and hands-on AI builder sessions anytime.',
        cta: 'Explore sessions',
      },
    },
    {
      id: 'learning',
      label: 'Learning',
      items: [
        { title: 'Trailhead', desc: 'Skill up for the Agentforce era with free learning paths.' },
        { title: 'Agentblazer Status', desc: 'Earn recognized credentials building enterprise AI agents.' },
        { title: 'Trailblazer Community', desc: 'Collaborate with customers, partners, and experts.' },
        { title: 'Developer Docs', desc: 'MCPs, Headless Toolkit, APIs, and Agent Script guides.' },
      ],
      spotlight: {
        badge: 'FREE LEARNING',
        title: 'Start learning free on Trailhead',
        desc: 'Hands-on badges for Admins, Architects, and AI Builders.',
        cta: 'Start learning free',
      },
    },
    {
      id: 'support',
      label: 'Support',
      items: [
        { title: 'Help & Training', desc: '24/7 knowledge base, documentation, and case support.' },
        { title: 'Success Plans', desc: 'Guided onboarding and Signature architectural reviews.' },
        { title: 'Trust Status', desc: 'Real-time system availability and security transparency.' },
        { title: 'Contact Sales', desc: 'Speak directly with an enterprise specialist.' },
      ],
      spotlight: {
        badge: '24/7 CONCIERGE',
        title: 'Ask Agentforce anything',
        desc: 'Get instant answers on pricing, architecture, and implementation.',
        cta: 'Ask Agentforce',
      },
    },
    {
      id: 'company',
      label: 'Company',
      items: [
        { title: 'About Salesforce', desc: 'Our mission, leadership, and #1 value of Trust.' },
        { title: 'Core Values', desc: 'Trust, Customer Success, Innovation, Equality, Sustainability.' },
        { title: 'Careers', desc: 'Join the team shaping the Agentic Enterprise.' },
        { title: 'Newsroom', desc: 'Latest product announcements and analyst reports.' },
      ],
      spotlight: {
        badge: 'OUR VALUES',
        title: 'We believe values create value',
        desc: 'Trust is our #1 value across every model, workflow, and customer interaction.',
        cta: 'Read our values',
      },
    },
  ],

  hero: {
    headlineTop: 'Get started with the',
    headlineHighlight: '#1 Agentic CRM',
    subtitle:
      'Your agents, your team, your data — working together so every customer interaction reflects your business at its best.',
    primaryCta: 'Start for free',
    secondaryCta: 'Watch demo',
    quickPrompts: [
      'What makes Salesforce the #1 Agentic CRM?',
      'How does Agentforce work with Data 360?',
      'Show pricing & free trial options',
    ],
  },

  demoTours: [
    {
      id: 'slack',
      product: 'Slack',
      headline: 'People and agents, working as one.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-slack.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agenticphp__slackcrm-poster.jpg',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-slack-tour-v2.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-slack-tour-v2.webm',
    },
    {
      id: 'sales',
      product: 'Sales',
      headline: 'Pipeline that runs itself.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-sales.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__sales-demo-poster.webp',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-sales-demo.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-sales-demo.webm',
    },
    {
      id: 'service',
      product: 'Service',
      headline: 'Great service, always-on.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-service.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__service-demo-poster.webp',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-service-demo.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-service-demo.webm',
    },
    {
      id: 'marketing',
      product: 'Marketing',
      headline: 'Marketing that knows your customer.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-marketing.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__marketing-demo-poster.webp',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-marketing-demo.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-marketing-demo.webm',
    },
    {
      id: 'commerce',
      product: 'Commerce',
      headline: 'Every storefront, built to sell.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-commerce.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__commercenew-platform.webp',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-commerce-demo.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-commerce-demo.webm',
    },
    {
      id: 'smb',
      product: 'Small business',
      headline: 'Small business, big ambition.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-small-business.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__smb-demo-poster.webp',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-smb-demo.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp-smb-demo.webm',
    },
    {
      id: 'agentforce',
      product: 'Agentforce',
      headline: 'Agents that resolve work end-to-end.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/09/icon-agentforce.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agenticphp__agentforce-poster.jpg',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-agentforce-smb-tour.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-agentforce-smb-tour.webm',
    },
    {
      id: 'customer360',
      product: 'Customer 360',
      headline: 'One record, every customer, see it live.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-customer360.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agenticphp__customer360-poster.jpg',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-customer360-smb-tour.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-customer360-smb-tour.webm',
    },
    {
      id: 'data360',
      product: 'Data 360',
      headline: 'Every source, unified in real time.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-data-cloud.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agenticphp__data360-poster.jpg',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-data360-smb-tour.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-data360-smb-tour.webm',
    },
    {
      id: 'tableau',
      product: 'Tableau',
      headline: 'Answers, not just dashboards.',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-tableau.svg',
      poster: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agenticphp__tableaunext-poster.jpg',
      videoMp4: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-tableaunext-smb-tour.mp4',
      videoWebm: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/agentic-php-tableaunext-smb-tour.webm',
    },
  ] as DemoTourItem[],

  customerLogos: [
    { name: 'Air India', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Air-India-White.png' },
    { name: 'Ather', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Ather-copy.png' },
    { name: 'IndiGo', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Indigo-copy.png' },
    { name: 'Hero', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Hero-White.png' },
    { name: 'Godrej', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Godrej-White.png' },
    { name: 'Genpact', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Genpact-White.png' },
    { name: "Dr. Reddy's", src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Dr-Reddys-White.png' },
    { name: 'PVR INOX', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/PVR-Inox-White.png' },
    { name: 'Tata Realty', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Tata-Realty-white.png' },
    { name: 'Ambuja', src: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Ambuja-White.png' },
  ],

  platformLayers: [
    {
      id: 'platform',
      shortLabel: 'Salesforce',
      eyebrow: 'Salesforce Platform',
      title: 'Enterprise intelligence runs on core systems',
      desc: 'Everything your business runs on — your data, models, and workflows — are connected from the start with trust that is built-in, not bolted on.',
      cta: 'Explore the Agentic Platform',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/05/logo-salesforce-no-type.svg',
      screenImage: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/card-platform.webp',
      gradient: 'linear-gradient(135deg, #001c80 0%, #0333b8 55%, #0663e8 100%)',
      statValue: '24/7',
      statLabel: 'Autonomous agents serve customers & generate pipeline at scale',
      statSource: 'State of the Agentic Enterprise Report',
    },
    {
      id: 'aiforce',
      shortLabel: 'AIforce',
      eyebrow: 'AIforce • Live Interface',
      title: 'An agentic coworker anywhere you work',
      desc: 'Powered by Headless Toolkit, AIforce brings Salesforce to any interface, with the trusted context, semantics, and workflows that run your business — whatever AI you use, wherever you work, whether Claude, Coworker, Slack, or Teams.',
      cta: 'Explore AIforce',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/AIforce-icon.webp',
      screenImage: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agenticphp__card2-aiforce.png',
      gradient: 'linear-gradient(135deg, #091878 0%, #162bb0 60%, #1e42cf 100%)',
      statValue: 'Any AI',
      statLabel: 'Connect your preferred assistant directly to governed CRM semantics',
      statSource: 'State of the Agentic Enterprise Report',
    },
    {
      id: 'agentforce',
      shortLabel: 'Agentforce',
      eyebrow: 'Agentforce • Digital Workforce',
      title: 'Deploy trusted agents that act with purpose',
      desc: 'Deploy an infinitely scalable workforce that reasons, acts, and improves processes across every corner of your business, 24/7. One that’s trained on your data. Built for your industry. And governed by your rules.',
      cta: 'Explore Agentforce',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/l2-campaign__stacked-agentforce.webp',
      screenImage: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/06/q2ckohp__agentforce-product-screen.png',
      gradient: 'linear-gradient(135deg, #001f8a 0%, #014dd6 55%, #0674fa 100%)',
      statValue: '16x',
      statLabel: 'faster delivery of autonomous enterprise agents',
      statSource: 'Valoir independent analyst report',
    },
    {
      id: 'customer360',
      shortLabel: 'Customer 360',
      eyebrow: 'Customer 360 • Apps, Semantics & Workflow Intelligence',
      title: 'Ground agents with built-in rules, workflows, and data',
      desc: 'Customer 360 knows how your business runs. Its proven business logic, workflows, and processes mean every action an agent takes is one your business already trusts.',
      cta: 'Explore Customer 360',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-customer360.svg',
      screenImage: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/06/q2ckohp__customer360-product-screen.png',
      gradient: 'linear-gradient(135deg, #023f49 0%, #035c63 60%, #057379 100%)',
      statValue: '33%',
      statLabel: 'increase in employee productivity across Sales & Service',
      statSource: '2025 Salesforce Success Metrics Global Highlights',
    },
    {
      id: 'data360',
      shortLabel: 'Data 360',
      eyebrow: 'Data 360 • Integration, Federation, and Harmonisation',
      title: 'Give every agent complete business context',
      desc: 'Data 360 connects your systems, manages your data, and unifies customer context — creating trusted business context for every human and every AI agent.',
      cta: 'Explore Data 360',
      icon: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2024/06/icon-data-cloud.svg',
      screenImage: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/07/l2-campaign__data360-ui-2.webp',
      gradient: 'linear-gradient(135deg, #271b6b 0%, #4332aa 60%, #5c48d8 100%)',
      statValue: '30%',
      statLabel: 'reduction in call handling time with real-time Data 360 context',
      statSource: 'Volkswagen customer story',
    },
  ],

  headlessApps: [
    { name: 'Claude', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__headless-claude.png' },
    { name: 'Cursor', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/cursor.png' },
    { name: 'Gemini', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/10/gemini.png' },
    { name: 'ChatGPT', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__headless-chatgpt.png' },
    { name: 'Bedrock', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__headless-amazon-bedrock.png' },
    { name: 'Notion', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__headless-notion.png' },
    { name: 'Perplexity', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__headless-perplexity.png' },
    { name: 'Windsurf', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__headless-windsurf.png' },
  ],

  agentExchangeApps: [
    { name: 'Slack', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agenticphp__agentexchange-slack-full.png' },
    { name: 'Jira', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agenticphp__agentexchange-jira-full.png' },
    { name: 'DocuSign', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agenticphp__agentexchange-docusign-full.png' },
    { name: 'Google Workspace', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agenticphp__agentexchange-google-workspace-full.png' },
    { name: 'Dropbox', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agenticphp__agentexchange-dropbox-full.png' },
    { name: 'LinkedIn', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agenticphp__agentexchange-linkedin-full.png' },
    { name: 'QuickBooks', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/09/agenticphp__agentexchange-quickbooks-full.png' },
    { name: 'Google Cloud', src: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__agentexchange-google-cloud.png' },
  ],

  values: [
    { title: 'Trust', desc: 'Our #1 value. Built by leading with ethics and the integrity of our technology.' },
    { title: 'Customer Success', desc: 'Helping our customers achieve measurable growth to earn their trust every day.' },
    { title: 'Innovation', desc: 'Empowering teams with agentic AI, unified data, and open architecture.' },
    { title: 'Equality', desc: 'Creating opportunity for everyone across our ecosystem and communities.' },
    { title: 'Sustainability', desc: 'Driving climate action and Net Zero impact across global operations.' },
  ],

  customerStories: [
    {
      id: 'tata',
      company: 'Tata Realty',
      logo: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Tata-Realty.png',
      stat: '+30%',
      headline: 'Tata Realty unifies data and agentic AI for trusted homebuying, lifting lead qualification by 30%',
      desc: 'AI agents engage and qualify leads around the clock, while unified data gives teams a 360° view of every buyer.',
      leader: 'Sanjay Dutt, MD & CEO • Ishita Bhattacharya, GM - Sales & Marketing',
    },
    {
      id: 'indiafirst',
      company: 'IndiaFirst Life',
      logo: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/India-First.png',
      stat: '40% faster',
      headline: 'IndiaFirst Life cuts product rollout time by 40% with connected policy lifecycles',
      desc: 'One connected platform runs the whole policy lifecycle, from onboarding to claims, so teams scale faster and serve customers better.',
      leader: 'Sankaranarayanan Raghavan, Chief Technology & Digital Officer',
    },
    {
      id: 'hero',
      company: 'Hero FinCorp',
      logo: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Hero.png',
      stat: '90% faster',
      headline: 'Hero FinCorp cuts loan processing time by 90%, approving vehicle loans two days faster with Agentforce',
      desc: 'Agentforce flags issues and data gaps in loan applications, so approvals move from days to minutes.',
      leader: 'Saiprasad Potaraju, Head of Enterprise Applications',
    },
    {
      id: 'pvr',
      company: 'PVR INOX',
      logo: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/PVR-Inox.png',
      stat: '50% less',
      headline: 'PVR INOX makes movie-going seamless and cuts case wrap-up time by 50% with a 360° customer view',
      desc: 'Unified customer data and smart case routing help service reps personalise support, and AI agents turn routine interactions into upsell moments.',
      leader: 'Indranil Mukherjee, DVP & Head - Customer Experience',
    },
    {
      id: 'mahe',
      company: 'MAHE',
      logo: 'https://wp.sfdcdigital.com/en-in/wp-content/uploads/sites/21/2026/11/Manipal.png',
      stat: '50,000+ users',
      headline: 'MAHE connects the student lifecycle for 50,000 users on one unified platform',
      desc: 'A unified student platform spans admissions to grading across 37 institutes, while AI agents handle routine admin for faculty and staff.',
      leader: 'Dr. Ganesh Prasad, Director of IT & Digital Transformation',
    },
  ],

  deepDiveTabs: [
    {
      id: 'skills',
      label: 'Learn new skills',
      cards: [
        {
          tag: 'TRAILHEAD',
          title: 'Skill up for the Agentforce era with Trailhead',
          cta: 'Start learning free',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab1-trailhead.png',
        },
        {
          tag: 'AGENTBLAZER',
          title: 'Earn Agentblazer Status. Build the future.',
          cta: 'Learn more',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab1-agentblazer.png',
        },
        {
          tag: 'COMMUNITY',
          title: 'Collaborate with customers, partners, and experts.',
          cta: 'Learn more',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab1-trailhead-community.png',
        },
        {
          tag: 'AGENTBLAZER IN SLACK',
          title: 'Join the Agentblazer Community in Slack',
          cta: 'Join now',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab1-agentblazer-slack.png',
        },
      ],
    },
    {
      id: 'events',
      label: 'Join us at events',
      cards: [
        {
          tag: 'DREAMFORCE',
          title: 'Experience Dreamforce — AI, CRM & innovation',
          cta: 'Explore Dreamforce',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab2-dreamforce.png',
        },
        {
          tag: 'WORLD TOUR',
          title: 'Find Salesforce events & workshops near you',
          cta: 'See events',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab2-near-you-square.png',
        },
        {
          tag: 'SALESFORCE+',
          title: 'Stream on-demand keynotes on Salesforce+',
          cta: 'Watch now',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab2-sfplus.png',
        },
        {
          tag: 'WEBINARS',
          title: 'Join live technical webinars with architects',
          cta: 'Register free',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab2-webinar.png',
        },
      ],
    },
    {
      id: 'guides',
      label: 'Learn more about AI & CRM',
      cards: [
        {
          tag: 'STEP-BY-STEP',
          title: 'Become an Agentic Enterprise: A step-by-step guide',
          cta: 'Read guide',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab3-become-and-agentic.png',
        },
        {
          tag: 'REPORT',
          title: 'Beyond Efficiency: The Agentic Enterprise Index',
          cta: 'Read report',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab3-beyond-efficiency.png',
        },
        {
          tag: 'PRACTICAL GUIDE',
          title: 'A Practical Guide to Reliable AI Agents That Work',
          cta: 'Download guide',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab3-practical-guide.png',
        },
        {
          tag: 'NEWSLETTER',
          title: 'Subscribe to the Salesforce AI Newsletter',
          cta: 'Subscribe',
          img: 'https://wp.sfdcdigital.com/en-us/wp-content/uploads/sites/4/2026/08/agenticphp__resources-tab3-newsletter.png',
        },
      ],
    },
  ],

  faqs: [
    {
      q: 'What is Salesforce?',
      a: 'Salesforce is the #1 AI CRM (customer relationship management) platform. We bring companies and customers together by providing a unified set of applications — powered by agentic AI and data — that help every department, including sales, service, marketing, commerce, and IT, work as one.',
    },
    {
      q: 'What is CRM and why do I need one?',
      a: 'CRM stands for customer relationship management. It helps you organize contact information, leads, and customer interactions in one place, automate follow-ups, improve customer service response times, and grow revenue with real-time pipeline visibility.',
    },
    {
      q: 'What is agentic AI and how is it used in Salesforce?',
      a: 'Agentic AI refers to autonomous AI systems that can reason, plan, and take verified action inside your business systems within guardrails you control. Agentforce connects directly to Data 360 and Customer 360 Flows to resolve customer inquiries, qualify leads, and orchestrate workflows 24/7.',
    },
    {
      q: 'How does Salesforce CRM help my small business grow?',
      a: 'Salesforce offers tailored Starter and Pro Suite solutions alongside the Headless Toolkit so startups and growing companies can launch quickly with essentials and scale seamlessly into enterprise-grade AI automation.',
    },
  ],

  footerColumns: [
    {
      title: 'New to Salesforce?',
      links: ['What is Salesforce?', 'What is CRM?', 'Agentforce AI Overview', 'Data 360 Cloud', 'Customer Success Stories', 'Pricing & Free Trial'],
    },
    {
      title: 'About Salesforce',
      links: ['Our Story', 'Careers', 'Press & Newsroom', 'Trust & Security', 'Sustainability', 'Investor Relations'],
    },
    {
      title: 'Popular Links',
      links: ['Trailhead Learning', 'AgentExchange Marketplace', 'Salesforce+ Events', 'Developer Documentation', 'Small Business CRM', 'Contact Us'],
    },
  ],
};
