export interface ServiceItemData {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  iconName: 'Globe' | 'Smartphone' | 'Layers' | 'PenTool' | 'Sparkles' | 'ShoppingBag';
  overview: string;
  idealFor: string;
  deliverables: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  techStack: string[];
}

export const servicesData: ServiceItemData[] = [
  {
    id: 'website-development',
    number: '01',
    slug: 'website-development',
    title: 'Website Development',
    shortDescription: 'Modern, responsive, high-performance websites.',
    iconName: 'Globe',
    overview:
      'We craft fast, editorial-grade websites and web applications engineered for clarity, search visibility, and conversion across desktop and mobile devices.',
    idealFor: 'Startups, creators, and modern companies launching a distinctive digital presence.',
    deliverables: [
      'Custom responsive frontend architecture',
      'Interactive animations & micro-interactions',
      'Technical SEO & Core Web Vitals optimization',
      'CMS or headless content integration',
    ],
    capabilities: [
      {
        title: 'Editorial & Brand Websites',
        description: 'Bespoke visual storytelling with intentional typography and clean motion.',
      },
      {
        title: 'Performance Engineering',
        description: 'Lightweight bundles, semantic markup, and responsive layouts built for speed.',
      },
      {
        title: 'Full-Stack Web Apps',
        description: 'Dynamic portals, dashboards, and interactive customer experiences.',
      },
    ],
    techStack: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 'mobile-app-development',
    number: '02',
    slug: 'mobile-app-development',
    title: 'Mobile App Development',
    shortDescription: 'Powerful applications for Android and iOS.',
    iconName: 'Smartphone',
    overview:
      'From MVP launch to cross-platform scale, we build fluid iOS and Android experiences with thoughtful gestures, offline resilience, and clean API integration.',
    idealFor: 'Consumer startups, SaaS companions, and service businesses going mobile-first.',
    deliverables: [
      'Cross-platform iOS & Android codebase',
      'Native-feel navigation & gesture polish',
      'Push notifications & real-time sync',
      'App Store & Play Store release readiness',
    ],
    capabilities: [
      {
        title: 'Cross-Platform Engineering',
        description: 'Shared business logic with platform-faithful ergonomics on both iOS and Android.',
      },
      {
        title: 'Real-Time Features',
        description: 'Live booking flows, chat, feeds, and instant state synchronization.',
      },
      {
        title: 'API & Cloud Integration',
        description: 'Secure authentication, payments, and scalable backend connectivity.',
      },
    ],
    techStack: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'REST / GraphQL'],
  },
  {
    id: 'custom-software-saas',
    number: '03',
    slug: 'custom-software-saas',
    title: 'Custom Software & SaaS',
    shortDescription: 'Scalable digital solutions for businesses.',
    iconName: 'Layers',
    overview:
      'We architect tailored software platforms, multi-tenant SaaS products, and internal operational tools designed around your exact workflows and growth roadmap.',
    idealFor: 'Founders building SaaS products and teams replacing fragmented spreadsheets.',
    deliverables: [
      'Product architecture & database schema',
      'Role-based access control & auth',
      'Subscription billing & tenant isolation',
      'Admin dashboards & analytics views',
    ],
    capabilities: [
      {
        title: 'Multi-Tenant SaaS Platforms',
        description: 'Clean onboarding, workspace management, and modular subscription tiers.',
      },
      {
        title: 'Workflow Automation Tools',
        description: 'Custom portals that unify approvals, reporting, and customer operations.',
      },
      {
        title: 'Maintainable Codebases',
        description: 'Typed APIs, clean component systems, and deployment-ready infrastructure.',
      },
    ],
    techStack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Prisma'],
  },
  {
    id: 'ui-ux-design',
    number: '04',
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    shortDescription: 'Beautiful, intuitive user experiences.',
    iconName: 'PenTool',
    overview:
      'We combine sharp editorial visual direction with user-centered product thinking to design interfaces that feel effortless, memorable, and unmistakably yours.',
    idealFor: 'Teams elevating product usability, rebranding, or validating a new concept visually.',
    deliverables: [
      'User flows & information architecture',
      'High-fidelity Figma prototypes',
      'Reusable design system & tokens',
      'Developer-ready component specs',
    ],
    capabilities: [
      {
        title: 'Product Discovery & Wireframes',
        description: 'Structured journeys that remove friction before a single line of code is written.',
      },
      {
        title: 'Visual Identity & UI Craft',
        description: 'Expressive typography, disciplined whitespace, and cohesive color hierarchy.',
      },
      {
        title: 'Interactive Prototyping',
        description: 'Clickable flows to test real scenarios with stakeholders and early users.',
      },
    ],
    techStack: ['Figma', 'Design Tokens', 'Prototyping', 'Accessibility WCAG'],
  },
  {
    id: 'ai-automation',
    number: '05',
    slug: 'ai-automation',
    title: 'AI & Automation',
    shortDescription: 'Intelligent digital solutions powered by AI.',
    iconName: 'Sparkles',
    overview:
      'We integrate modern LLM capabilities, document analysis, smart assistants, and automated workflows directly into practical user-facing products.',
    idealFor: 'Forward-thinking startups and businesses turning manual knowledge work into guided software.',
    deliverables: [
      'LLM prompt & evaluation pipelines',
      'Document parsing & structured extraction',
      'Conversational & copilot UI patterns',
      'Automated webhook & API orchestration',
    ],
    capabilities: [
      {
        title: 'Applied AI Features',
        description: 'Resume analysis, semantic matching, summarization, and contextual Q&A.',
      },
      {
        title: 'Reliable Structured Outputs',
        description: 'Deterministic schemas, streaming feedback, and transparent loading states.',
      },
      {
        title: 'Operational Automation',
        description: 'Connecting forms, CRMs, notifications, and AI triage into seamless flows.',
      },
    ],
    techStack: ['Google Gemini API', 'TypeScript', 'Node.js', 'Streaming UI', 'REST APIs'],
  },
  {
    id: 'ecommerce-development',
    number: '06',
    slug: 'ecommerce-development',
    title: 'E-commerce Development',
    shortDescription: 'Online stores designed to convert and grow.',
    iconName: 'ShoppingBag',
    overview:
      'We build fast, editorial digital storefronts with intuitive product discovery, friction-free checkout, and flexible catalog management.',
    idealFor: 'Modern D2C brands, independent labels, and specialty retailers scaling online.',
    deliverables: [
      'Custom storefront & product detail UX',
      'Cart, checkout & payment gateway setup',
      'Inventory & order management integration',
      'Mobile-first speed & conversion polish',
    ],
    capabilities: [
      {
        title: 'Brand-First Storefronts',
        description: 'Shopping experiences that feel like an editorial lookbook rather than a generic template.',
      },
      {
        title: 'Seamless Checkout Flows',
        description: 'Clear pricing, instant cart feedback, and trusted payment integrations.',
      },
      {
        title: 'Growth-Ready Foundations',
        description: 'Structured product metadata, analytics hooks, and smooth catalog filtering.',
      },
    ],
    techStack: ['React', 'Next.js', 'Stripe / Razorpay', 'Headless CMS', 'Tailwind CSS'],
  },
];
