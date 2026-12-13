export interface ProjectItem {
  id: string;
  index: string;
  year: string;
  title: string;
  discipline: string;
  summary: string;
  challenge: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  image: string;
  url?: string;
  linkLabel?: string;
  sections: { heading: string; points: string[] }[];
  accentTone: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location: string;
  description: string;
  url?: string;
}

export interface CapabilityGroup {
  category: string;
  items: { name: string; role: string }[];
}

export const PROFILE = {
  name: 'Sattwik Panja',
  shortMark: 'SP.',
  title: 'Web Developer & Creative Technologist',
  location: 'West Bengal, India',
  timezone: 'Asia/Kolkata',
  email: 'sattwikpanja.2003.bittu@gmail.com',
  phone: '+91 84790 25946',
  phoneRaw: '8479025946',
  bio: "I'm a passionate creator with a strong interest in technology, design, and storytelling. I blend creative direction with full-stack engineering to craft impactful, memorable digital experiences.",
  availability: 'Available for Select Commissions & 2026 Roles',
  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering',
      institution: 'Techno India University',
      location: 'West Bengal, India',
      period: '2022 — 2026',
    },
    {
      degree: 'M.Tech in Data Science',
      institution: 'B. P. Poddar Institute of Management & Technology',
      location: 'West Bengal, India',
      period: '2026 — 2028',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bharat-estates',
    index: '01',
    year: '2026',
    title: 'BharatEstates',
    discipline: 'Luxury Real Estate Platform & Headless CMS',
    summary:
      'A property discovery portal for the Indian market, paired with EstateCMS, an admin console for listings, homepage layout and sales leads.',
    challenge:
      'Serving Indian buyers and NRIs with local pricing, RERA details and calculators while keeping the whole site editable from one console.',
    architecture:
      'React 19 and Vite with Tailwind CSS v4, React Router layouts for the public site and admin, GSAP motion and a localStorage data store with JSON backup.',
    highlights: [
      'Lakh and crore pricing, RERA badges and filtered property search',
      'EMI, stamp duty and rental yield calculators',
      'Admin console with drag-and-drop homepage builder and lead pipeline',
    ],
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'GSAP'],
    image: '/assets/projects/bharat-estates.webp',
    accentTone: '#C5A262',
    url: 'https://constructiongd.netlify.app/',
    sections: [
      {
        heading: 'Property discovery',
        points: [
          'Pricing in lakhs and crores, with super built-up and carpet area and price per sq.ft.',
          'RERA badges with registration numbers',
          'Filters for city, property type, BHK, budget and sale or rent',
          'Project, township, developer, city and locality pages',
          'Saved properties, enquiry forms and WhatsApp contact',
        ],
      },
      {
        heading: 'Buyer tools',
        points: [
          'Home loan EMI calculator',
          'State-wise stamp duty and registration calculator',
          'Rental yield estimator',
          'NRI and investment advisory pages, plus a guides blog',
        ],
      },
      {
        heading: 'EstateCMS console',
        points: [
          'Dashboard for portfolio value, leads and inventory',
          'Drag-and-drop homepage builder across 12 sections',
          'Editing for listings, projects, developers, locations and media',
          'Lead pipeline with status stages',
          'SEO settings and JSON backup and restore',
        ],
      },
    ],
  },
  {
    id: 'elan-atelier',
    index: '02',
    year: '2026',
    title: 'ÉLAN Atelier',
    discipline: 'Luxury Fashion E-Commerce Storefront',
    summary:
      'An editorial storefront for a fashion house, pairing pinned scroll storytelling with a full shopping and order-tracking flow.',
    challenge:
      'Keeping the pace and feel of a fashion editorial while still making filtering, sizing, cart and checkout quick to use.',
    architecture:
      'React 19 and Vite with Tailwind CSS, GSAP ScrollTrigger, Framer Motion and Lenis, React Router, and localStorage for cart, wishlist and orders.',
    highlights: [
      'Pinned three-act scroll story and seasonal collection showcase',
      'Filterable catalog with quick view, search and size guide',
      'Cart, promo codes, cash-on-delivery checkout and order tracking',
    ],
    stack: ['React', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis'],
    image: '/assets/projects/elan-atelier.webp',
    accentTone: '#C4A484',
    url: 'https://elan-shop.netlify.app/',
    sections: [
      {
        heading: 'Editorial storefront',
        points: [
          'Scroll-driven campaign hero with parallax',
          'Pinned three-act brand story',
          'Seasonal collection showcase and day-to-night styling diary',
          'Shop-the-look with one-click add to bag',
        ],
      },
      {
        heading: 'Shopping',
        points: [
          '22 pieces across four collections, priced in rupees',
          'Filters for category, price, size, colour and stock, synced to the URL',
          'Quick view and search across names, materials and descriptions',
          'Image zoom, size and fit guide with unit toggle',
        ],
      },
      {
        heading: 'Cart to delivery',
        points: [
          'Slide-over cart with promo codes and free-shipping progress',
          'Cash-on-delivery checkout with validation',
          'Order tracking with a four-stage timeline',
          'Wishlist kept between visits',
        ],
      },
    ],
  },
  {
    id: 'redefiners-hq',
    index: '03',
    year: '2026',
    title: 'ReDefiners HQ',
    discipline: 'Internal Operations & Management System',
    summary:
      'A role-based workspace for the ReDefiners team to run projects, tasks, clients, leads and creative requests in one place.',
    challenge:
      'Giving each person exactly the access they should have, enforced on the server and in the database, not only hidden in the interface.',
    architecture:
      'Next.js and React frontend with an Express API and Zod validation, on Supabase PostgreSQL with Row Level Security.',
    highlights: [
      'Projects and multi-assignee tasks, plus client and lead tracking',
      'Roles with per-user permission overrides and default deny',
      'Lockout protection for the last Super Admin, covered by tests',
    ],
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Express', 'Supabase'],
    image: '/assets/projects/redefiners-hq.webp',
    accentTone: '#8A9A7B',
    url: 'https://redefiners-hq.vercel.app/login',
    linkLabel: 'Open login page',
    sections: [
      {
        heading: 'Workspace',
        points: [
          'Dashboard with a queue of your assigned tasks',
          'Project lifecycle tracking with member roles',
          'Cross-project task board with multiple assignees',
          'Client and lead records, and a creative request workflow',
        ],
      },
      {
        heading: 'Access control',
        points: [
          'Four system roles and 30 permissions across 8 modules',
          'Per-user allow and deny overrides, default deny',
          'Protection against removing the last Super Admin',
          'Mandatory password change on first login',
        ],
      },
      {
        heading: 'Security',
        points: [
          'Checks in the API and in PostgreSQL Row Level Security',
          'Zod validation on every change request',
          'Rate limiting, security headers and a strict origin allowlist',
          'Internal errors are never returned to the client',
        ],
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: 'JULY 2026 — PRESENT',
    role: 'Product Developer',
    organization: 'QJ Consulting',
    location: 'India',
    description:
      'Building and shipping product features end to end: from interface and front-end architecture through to the services behind them.',
    url: 'https://qjconsulting.in/',
  },
  {
    period: 'INTERNSHIP',
    role: 'Web Development Intern',
    organization: 'Careers360',
    location: 'Remote / India',
    description:
      'Contributed to production web interfaces, responsive UI components, and content-driven user journeys at scale.',
  },
  {
    period: 'INTERNSHIP',
    role: 'Software & Web Intern',
    organization: 'DSS Nexus',
    location: 'India',
    description:
      'Collaborated on frontend architecture, API integration, and iterative UI refinements in an agile engineering workflow.',
  },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    category: 'Frontend & Motion',
    items: [
      { name: 'React & TypeScript', role: 'Component Architecture' },
      { name: 'JavaScript (ES2024)', role: 'Application Logic' },
      { name: 'Tailwind CSS', role: 'Design Systems & Tokens' },
      { name: 'Framer Motion & Lenis', role: 'Choreography & Inertia' },
    ],
  },
  {
    category: 'Creative Web & Core',
    items: [
      { name: 'Scroll-driven Motion', role: 'Pinned Stories & Parallax' },
      { name: 'Semantic HTML5 & A11y', role: 'Accessible Markup' },
      { name: 'Modern CSS Architecture', role: 'Fluid Grid & Typography' },
      { name: 'Vite Tooling', role: 'Optimized Bundling' },
    ],
  },
  {
    category: 'Backend & Data',
    items: [
      { name: 'PHP', role: 'Server-Side Workflows' },
      { name: 'MySQL', role: 'Relational Modeling' },
      { name: 'Firebase', role: 'Realtime Sync & Auth' },
      { name: 'REST APIs & Chart.js', role: 'Telemetry Integration' },
    ],
  },
];
