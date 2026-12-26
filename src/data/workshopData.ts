export interface WorkshopSymptom {
  text: string;
}

export interface CoreSystem {
  num: string;
  title: string;
  desc: string;
}

export interface VideoPreviewCard {
  id: string;
  caption: string;
  author: string;
  role: string;
  revenue: string;
  image: string;
  summary: string;
}

export interface WorkshopDate {
  id: string;
  dates: string;
  status: 'soldout' | 'open';
  seatsLabel: string;
}

export interface GoogleReview {
  quote: string;
  name: string;
  industry: string;
}

export const WORKSHOP_DATA = {
  eyebrow: 'GROWTHRYX 2-DAY SCALING WORKSHOP',
  heroHeadline: 'Do You Want to Scale Your Business Without Doing Everything Yourself?',
  heroSub:
    'Two focused days with operators who build predictable lead generation, repeatable sales, scalable delivery, and AI-powered operations — so your company grows even when you step away.',
  heroVideoPoster:
    'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=85',
  heroVideoTitle: 'Watch How Founders Unlock Predictable Growth in 48 Hours',
  heroVideoDuration: '2:45 Overview',

  problemHeadline: "You're still the best operator in your company. That's the problem.",
  problemImage:
    'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1000&q=85',
  symptoms: [
    'You take time off and come back to a list of decisions nobody would make without you.',
    'Revenue went up and your take-home margin did not.',
    'You hired good people, and still answer the same questions every week.',
    'You know roughly what your numbers are — you just could not pull them live today.',
    'You do not lack hustle, but hustle is no longer the core driver of revenue.',
    'You have ten things to fix, and you are not sure which one unlocks the most growth.',
  ],
  problemClosing:
    "These aren't six separate problems. They're what it looks like when a business outgrows the way it's run. You fix them by building the four systems the company runs on — and by knowing which one to build first. That's what these two days are for.",

  fourSystems: [
    {
      num: '01',
      title: 'HOW YOU GET CUSTOMERS',
      desc: "Most of your growth still comes from referrals and word of mouth. That works until it doesn't, and you can't turn it up in a slow month.",
    },
    {
      num: '02',
      title: 'HOW YOU SELL',
      desc: 'Close rate swings month to month. The big deals still close because you got on the call. Nobody runs the process the way you do, so nobody else can carry it.',
    },
    {
      num: '03',
      title: 'HOW YOU DELIVER',
      desc: "You can handle today's volume. Take on more and quality slips, clients notice, and the team gets stretched thin.",
    },
    {
      num: '04',
      title: 'HOW IT ALL RUNS',
      desc: 'Metrics live in five different chats and spreadsheets. You build a single operating rhythm with AI dashboards, weekly scorecards, and clear ownership.',
    },
  ] as CoreSystem[],

  verticalVideos: [
    {
      id: 'v1',
      caption: '100% clarity on what to fix first',
      author: 'Rohan Malhotra',
      role: 'Founder, B2B Logistics',
      revenue: '₹18 Cr/yr',
      image:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
      summary:
        'Rohan replaced 6 disconnected spreadsheets with Growthryx dashboards and LeadClose AI, doubling monthly demo show-ups.',
    },
    {
      id: 'v2',
      caption: 'Those little systems are how they scale',
      author: 'Vikram Deshmukh',
      role: 'Managing Director, Construction',
      revenue: '₹32 Cr/yr',
      image:
        'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80',
      summary:
        'Built a repeatable outbound + follow-up system so senior project bids no longer depend on founder calls.',
    },
    {
      id: 'v3',
      caption: 'Our team finally owns the pipeline',
      author: 'Ananya Verma',
      role: 'Co-Founder, Healthcare Clinics',
      revenue: '₹12 Cr/yr',
      image:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
      summary:
        'Connected Meta Ads, WhatsApp follow-up, and AI appointment calling to cut patient drop-offs by 44%.',
    },
    {
      id: 'v4',
      caption: 'Stopped losing warm leads every night',
      author: 'Karan Kapoor',
      role: 'CEO, Digital Services Agency',
      revenue: '₹9 Cr/yr',
      image:
        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
      summary:
        'Automated lead qualification and Razorpay payment nudges so revenue stayed steady even during busy delivery sprints.',
    },
  ] as VideoPreviewCard[],

  coverPoints: [
    'How to look at your business the way an investor does, so your time goes to what actually moves enterprise value.',
    'The six numbers that decide what your company is worth — and exactly how to move each one.',
    'The five risks that quietly cap your valuation, starting with the one where everything depends on you.',
    'Score your own business live on eleven core operating metrics and leave with your clear bottleneck number.',
    "Find what's capping your growth right now, and build the 90-day sequence to remove it.",
    'How to get out of the middle: what to hand off, who to hand it to, and how to automate checks with AI.',
    'Day two in small revenue-grouped roundtables working directly on your business with Growthryx operators.',
  ],
  coverGridImages: [
    'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80',
  ],

  authorityHeadline: 'Fewer than 1 in 20 businesses ever build a self-running engine.',
  authoritySub:
    'Two days with founders your size across home services, construction, real estate, manufacturing, healthcare, professional services, SaaS, and B2B — plus the operators behind Growthryx AI systems. Capped at 60 founders on purpose so every room solves problems at your level.',

  objectionEyebrow: '"I CAN\'T BE GONE TWO DAYS"',
  objectionHeadline: "Most founders who come here almost didn't.",
  objectionBody:
    "Busy season. A deal pending. Nobody who can cover the phone. It's a real problem — and it's the exact same problem these two days are built to fix. A business that can't run without you for two days won't run without you for two weeks either.",
  objectionImage:
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=85',

  teamImage:
    'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=85',
  teamHeadline: 'The team behind Growthryx',
  teamParagraphs: [
    'Growthryx was built for founders who are tired of juggling disconnected tools, inconsistent sales teams, and late-night operational fires.',
    'Our product and growth operators combine hands-on scaling frameworks with our 5 connected AI systems — LeadClose AI, VoxDesk AI, OpsTrack AI, DealFlow CRM, and CoreSync OS.',
    'The mission is simple: replace founder guesswork with clear systems, live visibility, and execution that holds up at scale.',
  ],
  founderLetter: [
    "We have worked with growing companies across industries, and the same pattern shows up in almost every one. We do not hand a founder fifty things to fix. We find the one constraint actually holding them back, and we point right at it.",
    'A services company doing strong revenue thought talent was the problem. The answer was not complicated — their follow-up system was losing 40% of qualified inquiries after the first call. The move was simple: automate speed-to-lead and recovery calling first. Everything else could wait.',
    'A B2B firm wanted to raise prices. Their constraint was not price — it was that their sales process looked identical to cheaper competitors on the phone. We rebuilt their offer structure and sales script, and suddenly margins expanded.',
    'Different businesses, same move every time: find what is actually capping them, fix that first, then find the next one. That is the entire playbook behind Growthryx.',
  ],

  testimonialVideos: [
    {
      id: 't1',
      revenue: '₹28 Cr/yr',
      caption: '"My biggest takeaway is to focus on the single constraint or bottleneck."',
      author: 'Fleet & Logistics Founder',
      role: 'Operations-led B2B',
      image:
        'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=700&q=80',
      summary:
        'Walked away with a clear 90-day hiring and AI automation roadmap that freed up 18 founder hours every week.',
    },
    {
      id: 't2',
      revenue: '₹65 Cr/yr',
      caption: '"It paid for itself inside the first month from recovered leads alone."',
      author: 'Ecommerce Brand Owner',
      role: 'D2C & Retail',
      image:
        'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=80',
      summary:
        'Paired the Growthryx sales cadence with WhatsApp recovery flows and Razorpay nudges to lift checkout completion.',
    },
    {
      id: 't3',
      revenue: '₹15 Cr/yr',
      caption: '"I realized I was the bottleneck of the entire company."',
      author: 'Commercial Contracting Owner',
      role: 'Construction & Trades',
      image:
        'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=700&q=80',
      summary:
        'Delegated weekly reporting and quote follow-ups with OpsTrack AI and DealFlow CRM so deals keep moving daily.',
    },
    {
      id: 't4',
      revenue: '₹22 Cr/yr',
      caption: '"No fluff, no theory — just clear systems our team implemented Monday."',
      author: 'Healthcare Group Director',
      role: 'Multi-clinic Operations',
      image:
        'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=700&q=80',
      summary:
        'Unified ad leads, Google Meet consultations, and automated reminders across 4 city locations.',
    },
  ] as VideoPreviewCard[],

  upcomingDates: [
    { id: 'd1', dates: 'Jan 16–17, 2027', status: 'soldout', seatsLabel: '0 SEATS LEFT' },
    { id: 'd2', dates: 'Jan 30–31, 2027', status: 'soldout', seatsLabel: '0 SEATS LEFT' },
    { id: 'd3', dates: 'Feb 19–20, 2027', status: 'open', seatsLabel: 'OPEN' },
    { id: 'd4', dates: 'Mar 12–13, 2027', status: 'open', seatsLabel: 'OPEN' },
  ] as WorkshopDate[],

  // Explicitly NO Gym / Fitness entry per user requirement
  industries: [
    'Home services and trades',
    'Construction and home building',
    'Real estate and housing',
    'Industrial, manufacturing, and equipment',
    'Logistics and distribution',
    'Healthcare and medical',
    'Legal',
    'Financial services and accounting',
    'Technology and software',
    'Marketing and media',
    'Education',
    'Coaching and consulting',
    'Engineering and professional services',
    'Automotive',
    'Hospitality and consumer',
    'Nonprofit',
    'Business-to-government',
    'B2B services',
    'Ecommerce & D2C',
    'And many more',
  ],

  locationHeadline: 'Where it happens',
  locationBody:
    'Two days, in person or live executive cohort, hosted by the Growthryx leadership & AI engineering team. Small rooms, real numbers, and hands-on system building.',
  locationImage:
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',

  reviews: [
    {
      quote:
        'The Growthryx workshop gave me exactly what I needed: clarity, strategy, and execution. We walked away with a clear pipeline system and an AI follow-up engine that runs every single day.',
      name: 'Rajesh Mehta',
      industry: 'Commercial Construction',
    },
    {
      quote:
        'Our hardest challenge was consistent deal flow outside referrals. Growthryx helped us build a repeatable outbound + WhatsApp closing system plus live dashboards the whole team trusts.',
      name: 'Sandeep Nair',
      industry: 'Industrial Manufacturing',
    },
    {
      quote:
        'I have attended several business events, and Growthryx delivered more practical value in the first 4 hours than entire weekends elsewhere. Zero fluff, pure execution.',
      name: 'Priya Sharma',
      industry: 'B2B Marketing Agency',
    },
    {
      quote:
        'We left knowing the exact constraint slowing us down and the exact order to fix it. Their LeadClose AI integration recovered stalled deals within the first two weeks.',
      name: 'Arjun Khanna',
      industry: 'Real Estate & Advisory',
    },
  ] as GoogleReview[],
};
