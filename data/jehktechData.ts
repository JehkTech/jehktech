export interface AgencyProject {
  id: string;
  title: string;
  category: 'clients' | 'saas' | 'fintech';
  tag: string;
  description: string;
  stack: string[];
  url?: string;
  github?: string;
}

export interface StudioRole {
  period: string;
  title: string;
  organization: string;
  description: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export const AGENCY_BRAND = {
  name: 'JehkTech®',
  founder: 'Jehoiachin Katemangwe',
  email: 'jehoiachinkatemangwe1@gmail.com',
  github: 'https://github.com/JehkTech',
  netlifyHub: 'https://jehktech.netlify.app/',
  introLine1: 'Hey there, welcome to JehkTech,',
  introLine2: 'Spatial Systems, AI SaaS & Precision Engineering',
  defaultPrompt:
    'Precision under pressure. We engineer spatial web systems, AI SaaS products, and fintech infrastructure. Now, what are we building?',
};

export const TOPIC_PROMPTS: Record<string, string> = {
  clients:
    'Shipping production infrastructure across logistics, transit, and retail: Platinum Courier across all 10 provinces of Zambia, JOIN contactless transit & Merchant Pay, Car Guy Zambia, and Mamastops.',
  saas:
    'Building autonomous AI SaaS tools: AI-DB Track for PostgreSQL/MSSQL backup autopilot, OnboardAI for client scoping intelligence, StatusHub for SSE monitoring, and Luminous Pixels.',
  fintech:
    'Engineering systematic trading and cashless payment rails: R0TK Trading Journal, MT5 Trade Copier with automated risk caps, Midnight Opening Gap research, and 5 live payment integrations.',
  studio:
    'Founded by Jehoiachin Katemangwe — Systems Architect, UI/UX Designer, and QA Automation Engineer. TypeScript, React, Next.js, Node.js, PostgreSQL, Prisma, Python, Playwright & Figma.',
};

export const AGENCY_PROJECTS: AgencyProject[] = [
  {
    id: 'platinum-courier',
    title: 'Platinum Courier Services',
    category: 'clients',
    tag: 'Client · Nationwide Logistics',
    description:
      'Nationwide parcel courier and dispatch platform covering all 10 provinces of Zambia with live waybill tracking, quote estimation, pickup scheduling, and staff operations.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Dispatch Ops'],
  },
  {
    id: 'join-platform',
    title: 'JOIN Digital Solutions',
    category: 'clients',
    tag: 'Client · Transit Operations',
    description:
      'Transport operations platform built for transit agencies and operators to deploy contactless fares, live route analytics, AI verification, and automated compliance reconciliation.',
    stack: ['React', 'Node.js', 'AI Verification', 'Route Analytics'],
    url: 'https://joindemo.netlify.app/',
  },
  {
    id: 'join-merchant-pay',
    title: 'JOIN Smart Transit Merchant Pay',
    category: 'clients',
    tag: 'Client · Contactless Pay',
    description:
      'Tap. Pay. Go. Merchant and driver payment interface for the JOIN Smart Transit network featuring OTP onboarding, role presets, and real-time fare settlement.',
    stack: ['TypeScript', 'OTP Flows', 'Role Presets', 'Settlement'],
  },
  {
    id: 'malik-car-guy',
    title: 'Car Guy Zambia (Malik)',
    category: 'clients',
    tag: 'Client · Automotive Retail',
    description:
      'Brand storefront and installation booking platform for Car Guy in Lusaka, Zambia — showcasing Power X audio, Android Auto head units, and custom vehicle interiors.',
    stack: ['React', 'Storefront UX', 'Booking Flow'],
  },
  {
    id: 'ai-db-track',
    title: 'AI-DB Track',
    category: 'saas',
    tag: 'AI SaaS · Database Autopilot',
    description:
      'AI-powered autopilot for PostgreSQL and MSSQL backups featuring automated scheduling, checksum integrity verification, test restores, and GDPR/HIPAA compliance tracking.',
    stack: ['PostgreSQL', 'MSSQL', 'Automated Restores', 'Compliance'],
  },
  {
    id: 'onboard-ai',
    title: 'OnboardAI',
    category: 'saas',
    tag: 'AI SaaS · Client Intelligence',
    description:
      'AI-powered client onboarding intelligence platform turning client intake forms into structured scoping reports, project workflows, and conversion telemetry.',
    stack: ['Next.js', 'TypeScript', 'AI Scoping', 'Telemetry'],
  },
  {
    id: 'statushub',
    title: 'StatusHub',
    category: 'saas',
    tag: 'AI SaaS · Observability',
    description:
      'Webhook management and API status monitoring platform with server-sent event streaming, PostgreSQL GIN full-text search, caching, and rate limiting.',
    stack: ['Node.js', 'SSE Streaming', 'PostgreSQL GIN', 'Rate Limiting'],
  },
  {
    id: 'luminous-pixels',
    title: 'Luminous Pixels',
    category: 'saas',
    tag: 'AI SaaS · Automation Agency',
    description:
      'AI automation agency platform serving ambitious businesses globally with custom workflow pipelines, Sanity CMS content architecture, lead capture, and automated outreach.',
    stack: ['React', 'Sanity CMS', 'Workflow Automation'],
    url: 'https://luminuouspixels.netlify.app/',
  },
  {
    id: 'trading',
    title: 'R0TK Trading Journal',
    category: 'fintech',
    tag: 'Fintech · Systematic Trading',
    description:
      'Full-stack systematic trading journal and analytics engine backing the R0TK methodology with strict risk limits, drawdown telemetry, and 3-6-9 harmonic studies.',
    stack: ['TypeScript', 'PostgreSQL', 'Supabase', 'Risk Telemetry'],
    github: 'https://github.com/JehkTech/r0tk_journal',
  },
  {
    id: 'mamastops',
    title: 'Mamastops Logistics & Payments',
    category: 'fintech',
    tag: 'Fintech · Cargo & Cashless Rails',
    description:
      'Cargo-Truck Marketplace UI/UX and Playwright end-to-end verification across five live cashless integrations (E-Toll, BookNow, NRFA, Airtel Money V2, M-Pesa Mozambique, WhatsApp OTP).',
    stack: ['Figma', 'Playwright E2E', 'Airtel Money V2', 'M-Pesa'],
    github: 'https://github.com/JehkTech',
  },
  {
    id: 'mt5-copier',
    title: 'MT5 Trade Copier',
    category: 'fintech',
    tag: 'Fintech · Execution Guardrails',
    description:
      'Python trade copier mirroring positions across prop accounts while enforcing daily and per-trade risk caps automatically. Paired with Midnight Opening Gap research on Zenodo.',
    stack: ['Python', 'MetaTrader 5', 'Risk Limits', 'Market Research'],
  },
];

export const STUDIO_ROLES: StudioRole[] = [
  {
    period: 'Current',
    title: 'Founder & Systems Architect',
    organization: 'JehkTech',
    description:
      'Umbrella studio spanning full-stack SaaS software products (AI-DB Track, StatusHub, OnboardAI), client digital infrastructure (Platinum Courier, JOIN Transit, Car Guy), and systematic trading tooling.',
  },
  {
    period: 'Logistics & Payments',
    title: 'UI/UX Designer & QA Automation Engineer',
    organization: 'Mamastops',
    description:
      'Designed Cargo-Truck Marketplace interfaces and automated end-to-end Playwright verification across five live cashless logistics payment integrations.',
  },
  {
    period: 'Enterprise & FinTech',
    title: 'Software Developer Intern',
    organization: 'Revenue & Financial Systems',
    description:
      'Contributed to the development and deployment of business applications interfacing with financial platforms for government revenue collection.',
  },
  {
    period: 'Education & Web',
    title: 'Python Bootcamp Tutor & Web Intern',
    organization: 'Engineering Instruction',
    description:
      'Facilitated Python bootcamps translating complex concepts into practical engineering workflows while shipping responsive frontend modules.',
  },
];

export const ENGINEERING_STACK: StackGroup[] = [
  {
    label: 'Frontend',
    items: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'MySQL'],
  },
  {
    label: 'Quality & Automation',
    items: ['Python', 'Playwright', 'Git'],
  },
  {
    label: 'Design',
    items: ['Figma', 'UI/UX Systems', 'Spatial 3D'],
  },
];
