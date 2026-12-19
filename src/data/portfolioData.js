/**
 * Central portfolio data configuration for Boda Pravalika.
 * Concise, factual copy backed by GitHub repositories and uploaded certificates.
 */

export const personalInfo = {
  name: 'Boda Pravalika',
  initials: 'BP',
  greeting: "Hello, I'm Boda Pravalika",
  shortTitle: 'Aspiring Web Developer',
  professionalTitle: 'Aspiring Web Developer | Computer Science Fresher',
  experienceLevel: 'Fresher',
  careerObjective:
    'To start my career in the IT industry, strengthen my technical skills, and contribute to real-world software projects while continuously learning.',
  heroDescription:
    "I'm a Computer Science fresher focused on building clean, practical web applications. I work with React, Next.js, Node.js, PostgreSQL, and Tableau to turn ideas into working software.",
  aboutIntro:
    "I'm Boda Pravalika, a B.Tech Computer Science fresher at KLMCEW (2023–2027) passionate about full-stack web development and data analytics. Through projects like ConcertBooking and Food Genie, and internships at WebStack Academy and SmartBridge, I've built practical skills across frontend, backend, and databases.",
  highlights: [
    { label: 'Education', value: 'B.Tech CSE (2023–2027)' },
    { label: 'Focus', value: 'Full-Stack Web Development' },
    { label: 'Projects', value: '3 Verified Projects' },
    { label: 'Internships', value: 'WSA (MERN) & SmartBridge (Tableau)' },
  ],
};

export const skillCategories = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    accent: 'blue',
    items: [
      { name: 'JavaScript (ES6+)', evidence: 'ConcertBooking & MERN internship' },
      { name: 'TypeScript', evidence: 'Food-Genie (Next.js App Router)' },
      { name: 'Python', evidence: 'IBM Python 101 for Data Science' },
      { name: 'SQL', evidence: 'PostgreSQL queries in ConcertBooking' },
      { name: 'Java', evidence: 'Web development with Java Spring' },
    ],
  },
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    accent: 'purple',
    items: [
      { name: 'React & React Router', evidence: 'ConcertBooking & Food-Genie UI' },
      { name: 'Next.js 15', evidence: 'Food-Genie App Router & SSR' },
      { name: 'Tailwind CSS', evidence: 'Responsive component styling' },
      { name: 'HTML5 & CSS3', evidence: 'Semantic markup & layouts' },
      { name: 'Vite', evidence: 'Modern frontend build tooling' },
    ],
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    accent: 'blue',
    items: [
      { name: 'Node.js', evidence: 'REST APIs & server logic' },
      { name: 'Express.js', evidence: 'ConcertBooking backend API' },
      { name: 'JWT, bcryptjs & Zod', evidence: 'Auth, RBAC & request validation' },
      { name: 'Server-Sent Events', evidence: 'Live seat inventory updates' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    accent: 'purple',
    items: [
      { name: 'PostgreSQL (Neon)', evidence: 'Transactions & row-level locks' },
      { name: 'Supabase', evidence: 'Food-Genie auth & PostgreSQL' },
      { name: 'Prisma ORM', evidence: 'Schema & migrations' },
      { name: 'MongoDB', evidence: 'MERN Stack internship' },
    ],
  },
  {
    id: 'tools-and-technologies',
    title: 'Tools and Technologies',
    accent: 'blue',
    items: [
      { name: 'VS Code', evidence: 'Primary development environment' },
      { name: 'Git & GitHub', evidence: 'Version control & GitHub Pages' },
      { name: 'Tableau', evidence: 'SmartBridge 120-hr BI internship' },
      { name: 'Vercel', evidence: 'Production web deployments' },
    ],
  },
];

export const educationList = [
  {
    id: 'undergrad',
    qualification: 'B.Tech in Computer Science and Engineering',
    institution: 'Kandula Lakshumma Memorial College of Engineering for Women (JNTU Anantapur)',
    academicYear: '2023 – 2027',
    verifiedBadge: 'JNTU Anantapur • Verified Credentials',
    details:
      'Pursuing B.Tech in Computer Science and Engineering under JNTUA. Completed the 4-week Quantum Fundamentals Program (1 academic credit, WISER & Qubitech).',
  },
];

export const projectsList = [
  {
    id: 'concert-booking',
    name: 'ConcertBooking',
    subtitle: 'Full-Stack Ticket & Seat Reservation App',
    badge: 'GitHub & Live Demo',
    shortDescription:
      'A full-stack concert booking app with an interactive numbered seat map, 120-second temporary seat holds backed by PostgreSQL transactions, idempotent booking confirmation, and an Organiser Dashboard.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express 5', 'PostgreSQL', 'Prisma', 'Vercel'],
    keyFeatures: [
      'Interactive seat map with 120-second PostgreSQL-locked holds to prevent double booking.',
      'Idempotent confirmation (CB-XXXXXXXX) and role-based Organiser Dashboard.',
    ],
    contribution:
      'Built the React frontend, Express 5 REST API, 9-table PostgreSQL schema, and Vercel deployment.',
    screenshot: './projects/concert-booking.png',
    screenshotAlt: 'Screenshot of the live ConcertBooking application',
    workflow: [
      {
        step: '01',
        title: 'Seat Map UI',
        tech: 'React + Tailwind',
        detail: 'Interactive venue seat selection & live catalog',
      },
      {
        step: '02',
        title: '120s Seat Hold',
        tech: 'Express 5 + Prisma',
        detail: 'PostgreSQL row-level transaction locks seats',
      },
      {
        step: '03',
        title: 'Booking Ticket',
        tech: 'Idempotent API',
        detail: 'Issues verified CB-XXXXXXXX confirmation code',
      },
      {
        step: '04',
        title: 'Organiser View',
        tech: 'SSE + RBAC',
        detail: 'Live seat inventory & organiser event controls',
      },
    ],
    githubUrl: 'https://github.com/pravalika1020/Concert-Booking',
    liveDemoUrl: 'https://concert-booking-client.vercel.app/',
  },
  {
    id: 'strategic-product-placement',
    name: 'Strategic Product Placement Analysis',
    subtitle: 'SmartBridge & APSCHE Data Analytics Project',
    badge: 'GitHub & Tableau',
    shortDescription:
      'A Tableau analytics project studying 1,000 retail records across 10 attributes to show how shelf placement, pricing, promotions, demographics, and foot traffic impact sales volume.',
    technologies: ['Tableau', 'Data Analytics', 'Calculated Fields', 'Kaggle Dataset'],
    keyFeatures: [
      'Interactive Tableau Dashboard filtered by category, demographics, and shelf position.',
      '8-visualization Tableau Story highlighting seasonal and promotional sales insights.',
    ],
    contribution:
      'Led Sprint-2 Dashboard & Visualization (USN-7) during the 120-hour SmartBridge & APSCHE Virtual Internship.',
    screenshot: './projects/strategic-product-placement.jpg',
    screenshotAlt: 'Screenshot of the Strategic Product Placement Analysis Tableau Dashboard',
    workflow: [
      {
        step: '01',
        title: 'Retail Dataset',
        tech: '1,000 Records',
        detail: '10 retail attributes ingested from Kaggle dataset',
      },
      {
        step: '02',
        title: 'Data Modeling',
        tech: 'Calculated Fields',
        detail: 'Shelf position, pricing & traffic metrics built',
      },
      {
        step: '03',
        title: 'BI Dashboard',
        tech: 'Tableau Filters',
        detail: 'Category, demographic & promotion comparisons',
      },
      {
        step: '04',
        title: 'Tableau Story',
        tech: '8 Visual Slides',
        detail: 'Actionable placement & seasonal sales insights',
      },
    ],
    githubUrl: 'https://github.com/233h1a05a1-droid/Strategic-Product-Placement-Analysis',
    liveDemoUrl:
      'https://public.tableau.com/views/productplacementanalysis-dashboard/Dashboard1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
    storyUrl:
      'https://public.tableau.com/views/productplacementanalysis-story/Story1?:language=en-US&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link',
    certificateId: 'VIP-DA-2026-0066',
    certificateImage: './certificates/11-smartbridge-apsche-tableau-internship.jpg',
  },
  {
    id: 'food-genie',
    name: 'Food Genie (CraveCraft)',
    subtitle: 'AI Food Ordering Platform • WSA / Emertxe Internship',
    badge: 'GitHub & Internship',
    shortDescription:
      'An AI-powered food ordering platform built with Next.js 15, TypeScript, Supabase, and OpenAI (CraveAI), featuring natural-language dish discovery, taste memory, cart optimization, and Razorpay checkout.',
    technologies: ['Next.js 15', 'TypeScript', 'Tailwind CSS', 'Supabase', 'OpenAI', 'Razorpay'],
    keyFeatures: [
      'CraveAI chat & voice ordering with persistent dietary/budget taste memory.',
      'Server-side paise pricing engine and multi-role customer, restaurant, and admin portals.',
    ],
    contribution:
      'Built the Next.js App Router UI, CraveAI assistant, taste profile context, and Razorpay checkout during the WSA internship (WMSI26_007).',
    screenshot: null,
    screenshotAlt: '',
    workflow: [
      {
        step: '01',
        title: 'CraveAI Input',
        tech: 'Next.js 15 + OpenAI',
        detail: 'Chat & voice dish discovery with taste memory',
      },
      {
        step: '02',
        title: 'Smart Matching',
        tech: 'TypeScript',
        detail: 'Filters menu by dietary & budget constraints',
      },
      {
        step: '03',
        title: 'Paise Pricing',
        tech: 'Supabase Auth + DB',
        detail: 'Server-side cart & order total computation',
      },
      {
        step: '04',
        title: 'Pay & Portals',
        tech: 'Razorpay + Roles',
        detail: 'Customer, restaurant & admin portal workflows',
      },
    ],
    githubUrl: 'https://github.com/pravalika1020/Food-Genie',
    liveDemoUrl: '',
    certificateId: 'WMSI26_007',
    internshipPeriod: '3 June 2026 – 3 July 2026',
    certificateImage: './certificates/10-wsa-mern-stack-internship.jpg',
  },
];

export const certificatesList = [
  {
    id: 'nptel-english-competitive-exams',
    name: 'NPTEL Elite Certification — English Language for Competitive Exams',
    organization: 'NPTEL / Indian Institute of Technology Madras (SWAYAM)',
    date: 'Jul–Oct 2025 (12-Week Course • 75% Score)',
    credentialId: 'NPTEL25HS137S1059201033',
    category: 'Certification',
    image: './certificates/12-nptel-english-competitive-exams.jpg',
    verifyUrl: '',
  },
  {
    id: 'wsa-mern-internship',
    name: 'MERN Stack Online Internship (Food Genie)',
    organization: 'WebStack Academy (WSA) / Emertxe',
    date: 'Jun 3 – Jul 3, 2026',
    credentialId: 'WMSI26_007',
    category: 'Internship',
    image: './certificates/10-wsa-mern-stack-internship.jpg',
    verifyUrl: '',
  },
  {
    id: 'smartbridge-tableau-internship',
    name: 'Data Analytics With Tableau (120-Hour Virtual Internship)',
    organization: 'SmartBridge & APSCHE',
    date: 'Jul 27, 2026',
    credentialId: 'VIP-DA-2026-0066',
    category: 'Internship',
    image: './certificates/11-smartbridge-apsche-tableau-internship.jpg',
    verifyUrl: '',
  },
  {
    id: 'novitech-fullstack',
    name: '30 Days MasterClass in Full Stack Development',
    organization: 'NoviTech R&D Pvt. Ltd.',
    date: 'Dec 2025 – Jan 2026',
    credentialId: 'NT_B10FSDET130',
    category: 'Training',
    image: './certificates/02-novitech-full-stack-development.jpg',
    verifyUrl: '',
  },
  {
    id: 'deloitte-data-analytics',
    name: 'Data Analytics Job Simulation',
    organization: 'Deloitte (via Forage)',
    date: 'Jul 1, 2026',
    credentialId: '8cBofynYxNxDj9YXj',
    category: 'Job Simulation',
    image: './certificates/09-deloitte-forage-data-analytics.jpg',
    verifyUrl: '',
  },
  {
    id: 'ibm-python-101',
    name: 'Python 101 for Data Science (PY0101EN)',
    organization: 'Cognitive Class (IBM)',
    date: 'Jan 31, 2025',
    credentialId: '512f67a748e7413fb8d407880ea8d99b',
    category: 'Programming',
    image: './certificates/01-ibm-python-101-data-science.jpg',
    verifyUrl: 'https://courses.cognitiveclass.ai/certificates/512f67a748e7413fb8d407880ea8d99b',
  },
];

export const contactInfo = {
  email: {
    value: 'pravalika8388@gmail.com',
  },
  linkedin: {
    value: 'https://www.linkedin.com/in/boda-pravalika-6513b3323',
    label: 'linkedin.com/in/boda-pravalika-6513b3323',
  },
  github: {
    value: 'https://github.com/pravalika1020',
    label: 'github.com/pravalika1020',
  },
  phone: {
    value: '7386579440',
    placeholder: '+91 XXXXX XXXXX (Optional)',
  },
  formEndpoint: '/api/contact',
  fallbackFormEndpoint: 'https://formsubmit.co/ajax/pravalika8388@gmail.com',
};
