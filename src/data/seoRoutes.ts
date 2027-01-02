import { SITE_CONFIG } from './siteConfig';
import { BLOG_POSTS } from './blogPosts';
import seoOverrides from '../../data/seo-overrides.json';

interface SeoOverridesShape {
  gscVerification?: string;
  bingVerification?: string;
  extraHomeFaqs?: { q: string; a: string }[];
  routeMetaOverrides?: Record<string, { title?: string; description?: string }>;
}

const OVERRIDES = (seoOverrides || {}) as SeoOverridesShape;

export interface SeoRouteMeta {
  path: string;
  title: string;
  description: string;
  priority: string;
  changefreq: string;
  pageKey:
    | 'home'
    | 'plans'
    | 'software'
    | 'product'
    | 'services'
    | 'workshop'
    | 'results'
    | 'company'
    | 'blog'
    | 'blogPost'
    | 'privacy'
    | 'terms'
    | 'refund'
    | 'cookies'
    | 'security'
    | 'contact';
  productSlug?: string;
  blueprintId?: string;
  blogSlug?: string;
  noindex?: boolean;
}

const DOMAIN = 'https://www.growthryx.com';

const BLUEPRINT_META: { id: string; name: string; industry: string }[] = [
  { id: 'northstar-retail', name: 'Northstar Retail & D2C AI Automation Blueprint', industry: 'Retail & D2C' },
  { id: 'apex-dental', name: 'Apex Dental & Clinics 24/7 AI Reception & Recall', industry: 'Healthcare & Clinics' },
  { id: 'veridian-estates', name: 'Veridian Estates Real Estate AI Lead & Site-Visit System', industry: 'Real Estate' },
  { id: 'ironclad-industrial', name: 'Ironclad Industrial Manufacturing & Tally/SAP AI OS', industry: 'Manufacturing' },
  { id: 'velox-logistics', name: 'Velox Logistics AI Dispatch & Operations Tracking', industry: 'Logistics' },
  { id: 'luminary-academy', name: 'Luminary Academy Webinar, WhatsApp & Razorpay Recovery', industry: 'EdTech & Coaching' },
  { id: 'meridian-finserve', name: 'Meridian FinServe AI Advisory & Compliance Workflow', industry: 'Financial Services' },
  { id: 'solstice-hospitality', name: 'Solstice Hospitality 24/7 Multilingual AI Concierge', industry: 'Hospitality' },
  { id: 'kinetix-autocare', name: 'Kinetix AutoCare Service Booking & Retention AI', industry: 'Automotive' },
  { id: 'stratagem-legal', name: 'Stratagem Legal Client Intake & Case Accountability AI', industry: 'Legal & B2B Services' },
];

const BASE_SEO_ROUTES: SeoRouteMeta[] = [
  {
    path: '/',
    title: 'Growthryx — Custom 24/7 AI Operating Systems for Business',
    description:
      'Founded by MR William (Est. 2006, One World Trade Center, NY), Growthryx builds custom 24/7 AI operating systems and AI workforces for small businesses and enterprises.',
    priority: '1.0',
    changefreq: 'weekly',
    pageKey: 'home',
  },
  {
    path: '/workshop',
    title: '1-Day Business Kundli Workshop & AI Diagnostic | Growthryx',
    description:
      'Diagnose operational leaks and 2x-to-10x bottlenecks in Growthryx’s 1-Day Business Kundli Workshop—leave with a custom 24/7 AI operating system blueprint.',
    priority: '0.95',
    changefreq: 'weekly',
    pageKey: 'workshop',
  },
  {
    path: '/products',
    title: 'Growthryx AI Software Suite — 5 Connected 24/7 AI Engines',
    description:
      'Explore LeadClose AI, VoxDesk AI, OpsTrack AI, DealFlow CRM, and CoreSync OS—engineered by Growthryx to automate sales, voice, WhatsApp, tasks, and ERP sync 24/7.',
    priority: '0.95',
    changefreq: 'weekly',
    pageKey: 'software',
  },
  ...SITE_CONFIG.products.map((p) => ({
    path: `/products/${p.slug}`,
    title: `${p.name} by Growthryx — ${p.shortLabel} AI System`,
    description: p.summary,
    priority: p.isFlagship ? '0.90' : '0.85',
    changefreq: 'weekly',
    pageKey: 'product' as const,
    productSlug: p.slug,
  })),
  {
    path: '/solutions',
    title: 'Custom AI Operating System Solutions by Industry | Growthryx',
    description:
      'See 10 industry-specific 24/7 AI operating system blueprints for small businesses and enterprises—covering retail, clinics, real estate, manufacturing, and coaching.',
    priority: '0.90',
    changefreq: 'weekly',
    pageKey: 'plans',
  },
  ...BLUEPRINT_META.map((bp) => ({
    path: `/solutions/${bp.id}`,
    title: `${bp.name} | Growthryx AI Solutions`,
    description: `Custom 24/7 AI workforce architecture for ${bp.industry}—unifying lead capture, WhatsApp AI, voice calling, and operations tracking.`,
    priority: '0.80',
    changefreq: 'monthly',
    pageKey: 'plans' as const,
    blueprintId: bp.id,
  })),
  {
    path: '/services',
    title: 'Custom Software, WordPress, CRM & AI Automation Services | Growthryx',
    description:
      'End-to-end engineering from Growthryx (Est. 2006, NY HQ): custom business software, high-converting websites, WordPress, mobile apps, CRM, and 24/7 AI agents.',
    priority: '0.90',
    changefreq: 'monthly',
    pageKey: 'services',
  },
  {
    path: '/results',
    title: 'Client Rollouts & Case Architecture | Growthryx',
    description:
      'Explore how small businesses and enterprises deploy Growthryx 24/7 AI systems to cut response time to seconds and recover lost pipeline revenue.',
    priority: '0.85',
    changefreq: 'monthly',
    pageKey: 'results',
  },
  {
    path: '/company',
    title: 'About Growthryx — Founded by MR William (Est. 2006, New York HQ)',
    description:
      'Nearly 21 years of custom software and AI automation engineering. Headquartered at One World Trade Center, New York with 8 global delivery centers.',
    priority: '0.80',
    changefreq: 'monthly',
    pageKey: 'company',
  },
  {
    path: '/contact',
    title: 'Contact Growthryx — Global Offices & Strategy Call Booking',
    description:
      'Book a 20-minute AI architecture briefing with Growthryx or reach our One World Trade Center NY headquarters and 8 international centers.',
    priority: '0.90',
    changefreq: 'monthly',
    pageKey: 'contact',
  },
  {
    path: '/blog',
    title: 'Growthryx AI & Automation Journal — Playbooks for Google & AI Search',
    description:
      'Deep guides on custom 24/7 AI operating systems, the 1-Day Business Kundli Diagnostic, Meta-to-Razorpay recovery, and multilingual AI voice receptionists.',
    priority: '0.85',
    changefreq: 'weekly',
    pageKey: 'blog',
  },
  ...BLOG_POSTS.map((post) => ({
    path: post.customPath || `/blog/${post.slug}`,
    title: `${post.title} | Growthryx`,
    description: post.description,
    priority: post.customPath ? '0.88' : '0.80',
    changefreq: 'weekly',
    pageKey: 'blogPost' as const,
    blogSlug: post.slug,
  })),
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | Growthryx',
    description: 'Privacy policy and data handling commitments for Growthryx.',
    priority: '0.30',
    changefreq: 'yearly',
    pageKey: 'privacy',
  },
  {
    path: '/terms-and-conditions',
    title: 'Terms & Conditions | Growthryx',
    description: 'Terms and conditions for Growthryx software, workshops, and advisory services.',
    priority: '0.30',
    changefreq: 'yearly',
    pageKey: 'terms',
  },
  {
    path: '/refund-policy',
    title: 'Refund Policy | Growthryx',
    description: 'Workshop and custom software refund guidelines for Growthryx.',
    priority: '0.30',
    changefreq: 'yearly',
    pageKey: 'refund',
  },
  {
    path: '/cookie-policy',
    title: 'Cookie Policy | Growthryx',
    description: 'Cookie and analytics transparency notice for Growthryx.',
    priority: '0.30',
    changefreq: 'yearly',
    pageKey: 'cookies',
  },
  {
    path: '/security',
    title: 'Security & Compliance | Growthryx',
    description: 'Encryption, role-based access, and audit logging standards at Growthryx.',
    priority: '0.30',
    changefreq: 'yearly',
    pageKey: 'security',
  },
];

export const SEO_ROUTES: SeoRouteMeta[] = BASE_SEO_ROUTES.map((route) => {
  const ov = OVERRIDES.routeMetaOverrides?.[route.path];
  if (!ov) return route;
  return {
    ...route,
    title: ov.title?.trim() || route.title,
    description: ov.description?.trim() || route.description,
  };
});

export function normalizePathname(raw: string): string {
  const clean = (raw || '/').split('?')[0].split('#')[0].replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export function matchRoute(pathname: string): SeoRouteMeta {
  const p = normalizePathname(pathname);
  return SEO_ROUTES.find((r) => r.path === p) || SEO_ROUTES[0];
}

export function buildJsonLd(meta: SeoRouteMeta): Record<string, unknown> {
  const canonicalUrl = `${DOMAIN}${meta.path === '/' ? '/' : meta.path}`;
  const org = {
    '@type': 'Organization',
    '@id': `${DOMAIN}/#organization`,
    name: 'Growthryx',
    legalName: 'Growthryx',
    url: DOMAIN,
    logo: `${DOMAIN}/icon-512.png`,
    foundingDate: '2006',
    founder: { '@type': 'Person', name: 'MR William', jobTitle: 'Founder & Owner' },
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'One World Trade Center',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10007',
      addressCountry: 'US',
    },
    description:
      'Founded by MR William in 2006 (nearly 21 years of operating history), Growthryx builds custom 24/7 AI operating systems, AI workforces, custom software, websites, and CRM systems for small businesses and enterprises worldwide.',
    telephone: '+91-9310256515',
    email: 'hello@growthryx.com',
    areaServed: ['US', 'IN', 'GB', 'AE', 'SG', 'AU', 'CA', 'DE', 'Worldwide'],
    knowsAbout: [
      'Custom AI Operating Systems',
      '24/7 AI Employees & Agents',
      'Business Kundli Diagnostic Workshop',
      'WhatsApp Business API Automation',
      'AI Voice Receptionists',
      'Meta Ads & Razorpay Revenue Recovery',
      'Custom Software & ERP Integration',
    ],
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${DOMAIN}/#website`,
    name: 'Growthryx',
    url: `${DOMAIN}/`,
    inLanguage: 'en',
  };

  const breadcrumbs = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
      ...(meta.path !== '/'
        ? [{ '@type': 'ListItem', position: 2, name: meta.title.replace(' | Growthryx', ''), item: canonicalUrl }]
        : []),
    ],
  };

  const graph: Record<string, unknown>[] = [org, website, breadcrumbs];

  if (meta.pageKey === 'home' || meta.pageKey === 'software') {
    graph.push({
      '@type': 'ItemList',
      name: 'Growthryx 5-Engine AI Product Suite',
      itemListElement: SITE_CONFIG.products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'SoftwareApplication',
          name: p.name,
          url: `${DOMAIN}/products/${p.slug}`,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web, Cloud, WhatsApp, Telephony',
          description: p.summary,
          featureList: p.highlights.join(', '),
          publisher: { '@id': `${DOMAIN}/#organization` },
        },
      })),
    });
  }

  if (meta.pageKey === 'home') {
    const extraFaqs = Array.isArray(OVERRIDES.extraHomeFaqs) ? OVERRIDES.extraHomeFaqs : [];
    const baseFaqs = [
      {
        q: 'How does Growthryx build a custom 24/7 AI operating system for my business?',
        a: 'We begin with our 1-Day Business Kundli Diagnostic to map lead, sales, delivery, and team leaks, then wire VoxDesk AI, LeadClose AI, CoreSync OS, OpsTrack AI, and DealFlow CRM around your exact workflow in 7 to 14 days.',
      },
      {
        q: 'Does Growthryx serve both small businesses and large enterprises?',
        a: 'Yes. Small businesses deploy plug-and-play 24/7 AI receptionists, WhatsApp closers, and payment recovery, while enterprises connect all 5 departments with SAP, Tally, Zoho, and Salesforce.',
      },
      {
        q: 'Do we need an internal technical team?',
        a: 'No. Growthryx handles setup, integrations, testing, and ongoing monitoring end to end.',
      },
      ...extraFaqs,
    ];
    graph.push({
      '@type': 'FAQPage',
      mainEntity: baseFaqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }

  if (meta.pageKey === 'product' && meta.productSlug) {
    const prod = SITE_CONFIG.products.find((p) => p.slug === meta.productSlug);
    if (prod) {
      graph.push({
        '@type': 'SoftwareApplication',
        name: prod.name,
        url: canonicalUrl,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Cloud, WhatsApp, Telephony',
        description: prod.description,
        featureList: prod.highlights.join(', '),
        publisher: { '@id': `${DOMAIN}/#organization` },
      });
    }
  }

  if (meta.pageKey === 'workshop') {
    graph.push({
      '@type': 'Course',
      name: 'Growthryx 1-Day Business Kundli Diagnostic & AI System Workshop',
      description: meta.description,
      provider: { '@id': `${DOMAIN}/#organization` },
      url: canonicalUrl,
    });
  }

  if (meta.pageKey === 'services' || meta.pageKey === 'plans') {
    graph.push({
      '@type': 'Service',
      name: meta.title.replace(' | Growthryx', ''),
      description: meta.description,
      provider: { '@id': `${DOMAIN}/#organization` },
      url: canonicalUrl,
      areaServed: 'Worldwide',
    });
  }

  if (meta.pageKey === 'blogPost' && meta.blogSlug) {
    const post = BLOG_POSTS.find((b) => b.slug === meta.blogSlug);
    if (post) {
      graph.push({
        '@type': 'Article',
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: { '@type': 'Person', name: 'MR William' },
        publisher: { '@id': `${DOMAIN}/#organization` },
        mainEntityOfPage: canonicalUrl,
      });
      if (post.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: post.faqs.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
          })),
        });
      }
    }
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

export function renderHeadTags(meta: SeoRouteMeta): string {
  const canonical = `${DOMAIN}${meta.path === '/' ? '/' : meta.path}`;
  const robots = meta.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const jsonLd = JSON.stringify(buildJsonLd(meta));
  const esc = (s: string) =>
    s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const gscMeta = OVERRIDES.gscVerification?.trim()
    ? [`<meta name="google-site-verification" content="${esc(OVERRIDES.gscVerification.trim())}" />`]
    : [];
  const bingMeta = OVERRIDES.bingVerification?.trim()
    ? [`<meta name="msvalidate.01" content="${esc(OVERRIDES.bingVerification.trim())}" />`]
    : [];

  return [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    ...gscMeta,
    ...bingMeta,
    `<meta name="robots" content="${robots}" />`,
    `<meta name="googlebot" content="${robots}" />`,
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${meta.pageKey === 'blogPost' ? 'article' : 'website'}" />`,
    `<meta property="og:site_name" content="Growthryx" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${DOMAIN}/icon-512.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${DOMAIN}/icon-512.png" />`,
    `<script type="application/ld+json">${jsonLd}</script>`,
  ].join('\n  ');
}
