export type ServiceId =
  | 'seo'
  | 'web-development'
  | 'mobile-app-development'
  | 'software-development'
  | 'ui-ux-design'
  | 'digital-marketing'
  | 'technical-seo'
  | 'speed-optimization';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName:
    | 'Search'
    | 'Globe'
    | 'Smartphone'
    | 'Code2'
    | 'Layers'
    | 'TrendingUp'
    | 'Cpu'
    | 'Gauge';
  deliverables: string[];
  technologies: string[];
  typicalTimeline: string;
  expectedOutcome: string;
}

export type ProjectCategory = 'All' | 'Web & Software' | 'Mobile & UI/UX' | 'SEO & Growth';

export interface ConceptProject {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  isConcept: true;
  conceptLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  primaryMetric: string;
  secondaryMetric: string;
  year: string;
  servicesUsed: string[];
  relatedServiceId: ServiceId;
  overview: string;
  challenge: string;
  solution: string;
  targetOutcomes: {
    label: string;
    value: string;
    note: string;
  }[];
  techStack: string[];
}

export interface WhyChooseUsItem {
  index: string;
  title: string;
  description: string;
  iconName: 'Cpu' | 'Compass' | 'MonitorSmartphone' | 'Gauge' | 'Users' | 'ShieldCheck';
}

export interface SampleTestimonial {
  id: string;
  name: string;
  role: string;
  organization: string;
  serviceArea: string;
  quote: string;
  outcome: string;
}

export const HERO_SAMPLE_STATS = [
  {
    value: '18+',
    label: 'Concept Blueprints',
    detail: 'Sample architectures across web, mobile, and SaaS',
  },
  {
    value: '98 / 100',
    label: 'Target Performance Score',
    detail: 'Sample Lighthouse baseline for production builds',
  },
  {
    value: '< 1.2s',
    label: 'Target First Contentful Paint',
    detail: 'Sample benchmark via asset & edge optimization',
  },
  {
    value: '8',
    label: 'Core Studio Disciplines',
    detail: 'Integrated engineering, design, and organic growth',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'seo',
    index: '01',
    title: 'Search Engine Optimization (SEO)',
    shortDescription:
      'Data-backed keyword architecture, search intent mapping, and on-page content systems built to compound qualified organic traffic.',
    fullDescription:
      'We build search visibility from the ground up rather than chasing short-lived algorithm tricks. Our SEO practice pairs semantic topic clustering with high-converting landing page architecture so your brand captures high-intent commercial and informational queries.',
    iconName: 'Search',
    deliverables: [
      'Comprehensive search intent & competitor gap audit',
      'Semantic topic cluster and internal linking blueprint',
      'On-page metadata, heading hierarchy, and schema markup',
      'Monthly organic pipeline and ranking attribution reporting',
    ],
    technologies: ['Google Search Console', 'Schema.org JSON-LD', 'Semrush / Ahrefs', 'GA4 Attribution'],
    typicalTimeline: '3–6 months compounding engagement',
    expectedOutcome: 'Sustainable growth in non-branded organic impressions and qualified inbound leads.',
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Website Development',
    shortDescription:
      'Custom-engineered marketing websites and commerce platforms built with clean semantic markup, crisp responsiveness, and zero bloat.',
    fullDescription:
      'Every Nexora website is engineered for clarity, conversion, and long-term maintainability. We avoid fragile page-builder templates in favor of modular React, Next.js, and TypeScript architectures tailored to your brand identity and business workflows.',
    iconName: 'Globe',
    deliverables: [
      'Custom responsive frontend architecture across all viewports',
      'Headless CMS or structured content management integration',
      'Accessible WCAG AA compliant navigation and interactive flows',
      'Automated CI/CD deployment and production monitoring setup',
    ],
    technologies: ['React 19', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    typicalTimeline: '4–8 weeks',
    expectedOutcome: 'A fast, reliable web presence that converts visitors and scales cleanly with your team.',
  },
  {
    id: 'mobile-app-development',
    index: '03',
    title: 'Mobile App Development',
    shortDescription:
      'Cross-platform iOS and Android applications designed for fluid 60fps gestures, offline resilience, and intuitive daily use.',
    fullDescription:
      'We architect mobile experiences that feel native on every screen size. From consumer commerce apps to field-service operational tools, we focus on low-latency state management, secure authentication, and clean touch ergonomics.',
    iconName: 'Smartphone',
    deliverables: [
      'iOS and Android application architecture & build pipeline',
      'Biometric authentication, push notifications, and offline sync',
      'Accessible mobile gesture and >=44px touch-target design',
      'App Store and Google Play release preparation',
    ],
    technologies: ['React Native', 'Expo', 'Swift / Kotlin Bridges', 'REST & GraphQL'],
    typicalTimeline: '8–14 weeks',
    expectedOutcome: 'Dependable mobile software with high retention and low crash rates.',
  },
  {
    id: 'software-development',
    index: '04',
    title: 'Software Development',
    shortDescription:
      'Bespoke SaaS platforms, client portals, and internal operational systems engineered with strict security and clean APIs.',
    fullDescription:
      'When off-the-shelf tools create operational bottlenecks, we design and ship custom web software tailored to your exact domain rules. Our engineers emphasize clear database modeling, automated testing, and role-based access control.',
    iconName: 'Code2',
    deliverables: [
      'System architecture, data schema, and API specification',
      'Full-stack application logic with role-based access control',
      'Third-party billing, CRM, and webhook integrations',
      'Automated test coverage and handover documentation',
    ],
    technologies: ['Node.js', 'PostgreSQL', 'TypeScript', 'Docker'],
    typicalTimeline: '8–16 weeks',
    expectedOutcome: 'Maintainable, secure software that streamlines workflows and reduces manual overhead.',
  },
  {
    id: 'ui-ux-design',
    index: '05',
    title: 'UI/UX Design',
    shortDescription:
      'Research-driven user flows, wireframes, and scalable component design systems crafted for effortless comprehension and visual polish.',
    fullDescription:
      'Good design eliminates friction before a single line of production code is written. We map user journeys, run usability critiques, and assemble cohesive Figma design systems with clear typography, contrast discipline, and interactive prototypes.',
    iconName: 'Layers',
    deliverables: [
      'User journey mapping and information architecture',
      'Interactive clickable prototypes for stakeholder validation',
      'Production Figma design system with tokens and states',
      'Developer-ready specifications and accessibility audit',
    ],
    technologies: ['Figma', 'Design Tokens', 'WCAG AA Contrast', 'Interactive Prototyping'],
    typicalTimeline: '3–6 weeks',
    expectedOutcome: 'Clear, consistent product interfaces that shorten onboarding and raise user trust.',
  },
  {
    id: 'digital-marketing',
    index: '06',
    title: 'Digital Marketing',
    shortDescription:
      'Full-funnel acquisition campaigns, conversion rate optimization, and transparent analytics connecting spend directly to pipeline.',
    fullDescription:
      'We align messaging, landing page design, and paid or organic distribution channels into one measurable growth engine. Instead of vanity impressions, we focus on cost-per-qualified-lead, funnel drop-off diagnostics, and clear attribution.',
    iconName: 'TrendingUp',
    deliverables: [
      'Multi-channel campaign strategy and audience segmentation',
      'Dedicated conversion landing pages and A/B test hypotheses',
      'Server-side conversion tracking and UTM governance',
      'Bi-weekly performance reviews with clear ROI reporting',
    ],
    technologies: ['Google Ads', 'LinkedIn Campaign Manager', 'GA4', 'Conversion Rate Optimization'],
    typicalTimeline: 'Ongoing monthly sprints',
    expectedOutcome: 'Predictable customer acquisition grounded in clean attribution data.',
  },
  {
    id: 'technical-seo',
    index: '07',
    title: 'Technical SEO',
    shortDescription:
      'Crawl budget engineering, structured data schemas, canonical architecture, and log-level indexing diagnostics for complex sites.',
    fullDescription:
      'Large websites and single-page applications often lose organic visibility due to hidden crawl traps, duplicate parameter URLs, or slow hydration. We audit server responses, XML sitemaps, rendering paths, and Schema.org graphs so search engines index your highest-value pages cleanly.',
    iconName: 'Cpu',
    deliverables: [
      'Full site crawl diagnostics and indexation health report',
      'Canonicalization, redirect chains, and hreflang remediation',
      'Automated JSON-LD structured data implementation',
      'JavaScript rendering and dynamic sitemap optimization',
    ],
    technologies: ['Screaming Frog', 'JSON-LD', 'Robots & Sitemap Specs', 'Edge Redirects'],
    typicalTimeline: '2–4 weeks audit + implementation',
    expectedOutcome: 'Cleaner crawl efficiency, richer search snippets, and higher index coverage.',
  },
  {
    id: 'speed-optimization',
    index: '08',
    title: 'Website Speed Optimization',
    shortDescription:
      'Core Web Vitals tuning, bundle splitting, image pipelines, and caching strategies that turn sluggish pages into sub-second experiences.',
    fullDescription:
      'Page speed directly impacts both conversion rates and search rankings. We profile main-thread blocking scripts, eliminate layout shifts (CLS), optimize font loading, compress media into next-gen formats, and configure CDN edge caching.',
    iconName: 'Gauge',
    deliverables: [
      'Core Web Vitals (LCP, INP, CLS) bottleneck profiling',
      'JavaScript bundle reduction and critical CSS extraction',
      'Responsive image format & lazy-loading pipeline setup',
      'HTTP/3, Brotli compression, and edge cache headers',
    ],
    technologies: ['Lighthouse', 'WebPageTest', 'Vite / Code Splitting', 'Cloudflare Edge Cache'],
    typicalTimeline: '1–3 weeks',
    expectedOutcome: 'Faster perceived load times, lower bounce rates, and passing Core Web Vitals.',
  },
];

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'alder-treasury',
    slug: 'alder-treasury-platform',
    title: 'Alder Treasury & Analytics Platform',
    category: 'Web & Software',
    isConcept: true,
    conceptLabel: 'Concept Project · Demonstration Case Study',
    summary:
      'An enterprise treasury and multi-currency reporting workspace engineered as a concept blueprint for real-time financial visibility.',
    image: '/src/assets/images/project_fintech_platform_1796024687750.jpg',
    imageAlt: 'Laptop displaying the Alder Treasury financial analytics web platform concept',
    primaryMetric: '99 / 100 Target Lighthouse',
    secondaryMetric: '< 180ms Concept API Query',
    year: '2026',
    servicesUsed: ['Software Development', 'UI/UX Design', 'Website Development'],
    relatedServiceId: 'software-development',
    overview:
      'Alder Treasury is a studio concept project demonstrating how complex multi-entity cash flow tables, forecasting graphs, and role-based approval queues can feel calm, readable, and fast on desktop and tablet screens.',
    challenge:
      'Legacy financial portals frequently bury critical liquidity metrics behind nested modals, slow server-rendered tables, and inconsistent tabular alignment.',
    solution:
      'We designed a high-contrast dark-navy navigation shell paired with a crisp white analytical canvas, strict tabular-numeral typography, keyboard-accessible filtering, and virtualized row rendering.',
    targetOutcomes: [
      {
        label: 'Target Lighthouse Performance',
        value: '99 / 100',
        note: 'Sample benchmark on simulated ledger dataset',
      },
      {
        label: 'Target Table Render Time',
        value: '42 ms',
        note: 'Sample metric across 5,000 tabular rows',
      },
      {
        label: 'Accessibility Standard',
        value: 'WCAG AA',
        note: 'Keyboard navigation & contrast verified',
      },
    ],
    techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Node.js API', 'PostgreSQL'],
  },
  {
    id: 'aurelia-mobile',
    slug: 'aurelia-commerce-mobile',
    title: 'Aurelia Editorial Mobile Commerce',
    category: 'Mobile & UI/UX',
    isConcept: true,
    conceptLabel: 'Concept Project · Demonstration Case Study',
    summary:
      'A mobile-first retail app concept focused on tactile product discovery, one-handed checkout ergonomics, and instant image transitions.',
    image: '/src/assets/images/project_commerce_mobile_1796024686839.jpg',
    imageAlt: 'Smartphone resting on dark slate displaying the Aurelia mobile commerce app concept',
    primaryMetric: '3-Step Concept Checkout',
    secondaryMetric: '60fps Native Scroll Target',
    year: '2026',
    servicesUsed: ['Mobile App Development', 'UI/UX Design'],
    relatedServiceId: 'mobile-app-development',
    overview:
      'Aurelia is an editorial commerce mobile concept created to demonstrate clean typographic hierarchy, generous touch targets, and friction-free bag management on iOS and Android devices.',
    challenge:
      'Many retail apps overwhelm shoppers with promotional popups, cramped product cards, and slow multi-page checkout forms.',
    solution:
      'Our concept removes promotional clutter in favor of clean 2-column lookbook grids, instant variant switching, persistent thumb-zone navigation, and an express 3-step checkout sheet.',
    targetOutcomes: [
      {
        label: 'Checkout Flow Steps',
        value: '3 Steps',
        note: 'Concept reduction from 7-screen legacy flow',
      },
      {
        label: 'Minimum Touch Target',
        value: '48 px',
        note: 'Ergonomic thumb-zone controls throughout',
      },
      {
        label: 'Frame Pacing Target',
        value: '60 fps',
        note: 'Compositor-only drawer and sheet transitions',
      },
    ],
    techStack: ['React Native', 'TypeScript', 'Figma Design System', 'Stripe Mobile SDK'],
  },
  {
    id: 'vanguard-seo-suite',
    slug: 'vanguard-search-speed-suite',
    title: 'Vanguard Technical SEO & Speed Architecture',
    category: 'SEO & Growth',
    isConcept: true,
    conceptLabel: 'Concept Project · Demonstration Case Study',
    summary:
      'A technical SEO, Core Web Vitals, and search indexing architecture blueprint built to showcase enterprise crawl and speed diagnostics.',
    image: '/src/assets/images/project_saas_analytics_1796024688405.jpg',
    imageAlt: 'Ultrawide monitor displaying the Vanguard technical SEO and web performance concept',
    primaryMetric: '0.9s Target LCP',
    secondaryMetric: '100% Concept Schema Coverage',
    year: '2026',
    servicesUsed: ['Technical SEO', 'Website Speed Optimization', 'Search Engine Optimization (SEO)'],
    relatedServiceId: 'technical-seo',
    overview:
      'Vanguard illustrates Nexora Digital Studio’s methodology for auditing large content platforms—unifying crawl health, Core Web Vitals telemetry, and structured data validation into one clear workflow.',
    challenge:
      'Marketing teams often struggle to connect technical engineering fixes—like eliminating render-blocking scripts or fixing canonical chains—directly to organic search impressions.',
    solution:
      'This concept maps crawl efficiency, LCP/INP latency budgets, and automated JSON-LD schema rules alongside prioritized developer remediation tickets.',
    targetOutcomes: [
      {
        label: 'Target Largest Contentful Paint',
        value: '0.9 s',
        note: 'Sample goal after font & image pipeline tuning',
      },
      {
        label: 'Target Cumulative Layout Shift',
        value: '0.00',
        note: 'Explicit media aspect ratios & reserved slots',
      },
      {
        label: 'Crawl Error Budget',
        value: '< 0.2%',
        note: 'Automated redirect & canonical validation',
      },
    ],
    techStack: ['Next.js SSR', 'Schema.org JSON-LD', 'Cloudflare Workers', 'Lighthouse CI'],
  },
  {
    id: 'mediconnect-portal',
    slug: 'mediconnect-patient-portal',
    title: 'MediConnect Scheduling & Patient Portal',
    category: 'Web & Software',
    isConcept: true,
    conceptLabel: 'Concept Project · Demonstration Case Study',
    summary:
      'A responsive cross-device healthcare scheduling and records portal concept designed for clarity, accessibility, and patient trust.',
    image: '/src/assets/images/project_medtech_portal_1796024687498.jpg',
    imageAlt: 'Laptop and tablet displaying the MediConnect patient portal and calendar concept',
    primaryMetric: 'WCAG AA Verified Contrast',
    secondaryMetric: 'Cross-Device Sync Concept',
    year: '2026',
    servicesUsed: ['UI/UX Design', 'Website Development', 'Software Development'],
    relatedServiceId: 'ui-ux-design',
    overview:
      'MediConnect is a demonstration concept showcasing how clinical appointment booking, physician messaging, and visit summaries can be unified across desktop and tablet interfaces without visual clutter.',
    challenge:
      'Patient portals frequently suffer from dense tables, low-contrast labels, and confusing multi-step calendar pickers that frustrate non-technical users.',
    solution:
      'We structured a calm two-tone layout with generous spacing, clear appointment confirmation states, accessible date selection controls, and unmistakable primary actions.',
    targetOutcomes: [
      {
        label: 'Booking Completion Target',
        value: '< 45 s',
        note: 'Sample streamlined 2-click slot selection',
      },
      {
        label: 'Contrast Ratio Baseline',
        value: '>= 7:1',
        note: 'Enhanced readability for primary clinical text',
      },
      {
        label: 'Responsive Breakpoints',
        value: 'Mobile–4K',
        note: 'Unified layout system across tablet and desktop',
      },
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'REST API Architecture'],
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    index: '01',
    title: 'Modern Technology',
    description:
      'We build on proven, type-safe web and mobile stacks—React, TypeScript, Next.js, and modern cloud runtimes—avoiding brittle legacy plugins.',
    iconName: 'Cpu',
  },
  {
    index: '02',
    title: 'Creative Solutions',
    description:
      'Every interface is tailored to your brand positioning and customer workflow rather than recycled from generic multi-purpose templates.',
    iconName: 'Compass',
  },
  {
    index: '03',
    title: 'Responsive Design',
    description:
      'Layouts adapt seamlessly from 360px smartphones to 1440px+ desktop monitors with crisp typography and ergonomic touch targets.',
    iconName: 'MonitorSmartphone',
  },
  {
    index: '04',
    title: 'Performance Optimization',
    description:
      'Sub-second asset delivery, lean JavaScript bundles, and Core Web Vitals discipline are engineered into every release from day one.',
    iconName: 'Gauge',
  },
  {
    index: '05',
    title: 'User-Focused Approach',
    description:
      'Information architecture, contrast accessibility, and clear calls to action keep real human visitors oriented and confident.',
    iconName: 'Users',
  },
  {
    index: '06',
    title: 'Reliable Support',
    description:
      'Post-launch maintenance, transparent communication, and documented codebases ensure your team is never left guessing.',
    iconName: 'ShieldCheck',
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    name: 'Elena Vance',
    role: 'VP of Digital Operations (Sample Profile)',
    organization: 'Northbridge Logistics Group (Sample)',
    serviceArea: 'Website Development · Technical SEO',
    quote:
      'Before partnering on a unified architecture, our regional landing pages suffered from duplicate URLs and slow mobile load times. Rebuilding on a clean component system cut load time in half and made organic search our top inbound channel.',
    outcome: 'Representative example of web architecture + technical SEO impact',
  },
  {
    id: 'sample-2',
    name: 'Marcus Chen',
    role: 'Head of Product (Sample Profile)',
    organization: 'Veridian Health Systems (Sample)',
    serviceArea: 'UI/UX Design · Software Development',
    quote:
      'Our legacy scheduling portal required constant phone support because patients couldn’t find open slots on mobile. The redesigned interface simplified booking into two clear steps and cut support tickets within weeks.',
    outcome: 'Representative example of user-focused product redesign',
  },
  {
    id: 'sample-3',
    name: 'Claire Lindqvist',
    role: 'Founder (Sample Profile)',
    organization: 'Atelier Nord Commerce (Sample)',
    serviceArea: 'Mobile App Development · Speed Optimization',
    quote:
      'Every millisecond counts in retail. Stripping out bloated third-party scripts and introducing a structured image pipeline made browsing feel instantaneous across both our web storefront and companion mobile app.',
    outcome: 'Representative example of speed optimization & mobile commerce',
  },
];
