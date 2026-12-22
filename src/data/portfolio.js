export const PROFILE = {
  name: 'Parth',
  initials: 'P',
  role: 'Full Stack Developer',
  tagline: 'Full-stack developer building MERN web apps and responsive interfaces — from database schema to polished UI.',
  education: 'BCA (IGNOU)',
  training: 'Full Stack Web Development – Dice Academy',
  location: 'India',
  timezone: 'Asia/Kolkata',
  availability: 'Open to Opportunities',
  // Contact & exact social profile links
  email: 'hello@parth.dev',
  resumeUrl: '/resume/Parth_Resume.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/parth-bhatnagar-/',
  githubUrl: 'https://github.com/parthbhat-stack08',
  leetcodeUrl: 'https://leetcode.com/u/Parth_bhatt08/',
};

export const SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: PROFILE.linkedinUrl,
    bg: '#a990ff',
    sh: '#6346ba',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: PROFILE.githubUrl,
    bg: '#ffcf3d',
    sh: '#b88c00',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: PROFILE.leetcodeUrl,
    bg: '#6fe3c1',
    sh: '#2d997b',
  },
];

export const NAV_LINKS = [
  { id: 'about', num: '01', label: 'About' },
  { id: 'journey', num: '02', label: 'Journey' },
  { id: 'projects', num: '03', label: 'Projects' },
  { id: 'skills', num: '04', label: 'Skills' },
  { id: 'contact', num: '05', label: 'Contact' },
];

export const HERO_MARQUEE = [
  'PARTH',
  'FULL STACK DEVELOPER',
  'MERN STACK',
  'REACT.JS & NODE.JS',
  'MONGODB & MONGOOSE',
  'REST APIS & JWT',
  'GSAP MOTION',
  'BCA @ IGNOU',
  'DICE ACADEMY',
];

export const ABOUT_NOTES = [
  {
    value: '05',
    label: 'projects built & documented end-to-end',
    accent: '#ffcf3d',
    pinColor: '#ff5a36',
    rotate: '-2.2deg',
  },
  {
    value: 'MERN',
    label: 'core stack across Mongo, Express, React & Node',
    accent: '#6fe3c1',
    pinColor: '#3a5bff',
    rotate: '1.8deg',
  },
  {
    value: 'BCA',
    label: 'undergraduate CS foundations at IGNOU',
    accent: '#ff8cc6',
    pinColor: '#ff5a36',
    rotate: '1.4deg',
  },
  {
    value: 'Dice',
    label: 'Academy Full Stack Web Development training',
    accent: '#8fb1ff',
    pinColor: '#3a5bff',
    rotate: '-1.6deg',
  },
];

export const JOURNEY_STATIONS = [
  {
    id: 'ignou',
    station: 'STN 01 · ACADEMICS',
    commit: 'a10f4c2',
    badge: 'IGNOU',
    title: 'Bachelor of Computer Applications',
    subtitle: 'BCA · Undergraduate Degree',
    period: 'Foundation Track',
    accent: '#8fb1ff',
    icon: 'cap',
    summary:
      'Building strong computer science fundamentals through IGNOU while pairing academic coursework directly with hands-on web engineering projects.',
    highlights: [
      'Core foundations in programming logic, DBMS, web technologies, and software engineering principles.',
      'Self-directed study rhythm translating theory into practical full-stack architecture.',
    ],
    tags: ['BCA', 'IGNOU', 'CS Fundamentals', 'DBMS'],
  },
  {
    id: 'dice',
    station: 'STN 02 · TRAINING',
    commit: 'd82b91e',
    badge: 'Dice Academy',
    title: 'Full Stack Web Development',
    subtitle: 'Structured Intensive Training',
    period: 'MERN Specialization',
    accent: '#ffcf3d',
    icon: 'code',
    summary:
      'Completed practical Full Stack Web Development training at Dice Academy covering modern frontend craft, RESTful backend services, and MongoDB data modeling.',
    highlights: [
      'Mastered React.js, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB & Mongoose workflows.',
      'Practiced JWT authentication, REST API architecture, Git/GitHub collaboration, and GSAP animations.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
  },
  {
    id: 'builds',
    station: 'STN 03 · SHIPPED WORK',
    commit: 'e47c10a',
    current: true,
    badge: 'Portfolio Builds',
    title: '5 Applied Web Products',
    subtitle: 'MERN Platforms · Live Client Site · React Apps',
    period: 'Active Workbench',
    accent: '#6fe3c1',
    icon: 'rocket',
    summary:
      'Applied every skill across five real projects — full-stack platforms like BlogSphere and Workora, a live salon website for Ginnie Makeovers, and focused React applications.',
    highlights: [
      'Full-stack CRUD, auth flows, and schema design in BlogSphere and Workora.',
      'Production-ready UI craft and GSAP choreography for Ginnie Makeovers, Weather App & E-commerce Login.',
    ],
    tags: ['BlogSphere', 'Workora', 'Ginnie Makeovers', 'GSAP'],
  },
];

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All Projects', dot: '#ffcf3d' },
  { id: 'mern', label: 'MERN Stack', dot: '#a990ff' },
  { id: 'live', label: 'Client / Live', dot: '#6fe3c1' },
  { id: 'react', label: 'React Apps', dot: '#ff5a36' },
];

export const PROJECTS = [
  {
    id: 'blogsphere',
    num: '01',
    title: 'BlogSphere',
    category: 'mern',
    badge: 'MERN Platform',
    badgeColor: '#a990ff',
    status: 'BUILT',
    urlBar: 'blogsphere.mern / full-stack',
    tagline: 'MERN Stack Blogging Platform',
    description:
      'A full-stack publishing platform built on the MERN stack where authors write, manage, and publish articles with secure JWT-based authentication and clean editorial typography.',
    highlights: [
      'RESTful Express.js API handling article CRUD, user registration, login, and protected write routes.',
      'MongoDB + Mongoose schemas modeling users, posts, slugs, timestamps, and author references.',
      'Responsive React.js reader and editor interface with clean Tailwind CSS layouts and clear feedback states.',
    ],
    architecture: [
      { stage: 'Client', detail: 'React.js + Tailwind CSS SPA with protected editor routes & optimistic UI states' },
      { stage: 'Auth Layer', detail: 'JWT token verification middleware guarding create, edit, and delete endpoints' },
      { stage: 'API Server', detail: 'Node.js + Express.js REST API with structured controllers & error handling' },
      { stage: 'Database', detail: 'MongoDB collections managed through Mongoose models & schema validation' },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'REST APIs', 'Tailwind CSS'],
    accent: '#a990ff',
    repoUrl: 'https://github.com/parthbhat-stack08',
    liveUrl: null,
  },
  {
    id: 'workora',
    num: '02',
    title: 'Workora',
    category: 'mern',
    badge: 'MERN Portal',
    badgeColor: '#ffcf3d',
    status: 'BUILT',
    urlBar: 'workora.mern / job-portal',
    tagline: 'MERN Stack Job Portal',
    description:
      'A full-stack job board connecting job seekers and recruiters with structured listings, category/keyword filtering, authenticated dashboards, and end-to-end application flows.',
    highlights: [
      'Express.js & MongoDB backend managing job postings, company metadata, and candidate applications.',
      'Role-aware flows supporting listing creation alongside clean candidate discovery and apply actions.',
      'Fast, filterable React.js interface designed for scannable job cards across desktop and mobile.',
    ],
    architecture: [
      { stage: 'Discovery UI', detail: 'React.js search & filter interface with responsive split-pane job inspection' },
      { stage: 'Auth & Roles', detail: 'JWT-secured sessions separating candidate actions from recruiter management' },
      { stage: 'REST Engine', detail: 'Node.js + Express endpoints for listing queries, pagination & applications' },
      { stage: 'Persistence', detail: 'Mongoose relational refs connecting Jobs, Users, and Application records' },
    ],
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs', 'JWT', 'Tailwind CSS'],
    accent: '#ffcf3d',
    repoUrl: 'https://github.com/parthbhat-stack08',
    liveUrl: null,
  },
  {
    id: 'ginnie-makeovers',
    num: '03',
    title: 'Ginnie Makeovers',
    category: 'live',
    badge: 'Live Website',
    badgeColor: '#6fe3c1',
    status: 'LIVE',
    urlBar: 'ginniemakeovers.com',
    tagline: 'Live Salon & Makeup Studio Website',
    description:
      'A live, production-deployed website crafted for Ginnie Makeovers — spotlighting bridal and studio beauty services with editorial pacing, smooth GSAP animations, and mobile-first inquiry flows.',
    highlights: [
      'Bespoke visual presentation tailored for a real beauty brand instead of a generic salon template.',
      'Scroll-driven GSAP choreography paired with responsive layouts across phones, tablets, and desktops.',
      'Clear service categorization, visual gallery framing, and friction-free booking call-to-actions.',
    ],
    architecture: [
      { stage: 'Visual System', detail: 'Editorial typography, warm studio palette & crisp photography framing' },
      { stage: 'Motion Layer', detail: 'GSAP reveals & transitions tuned for smooth 60fps mobile scrolling' },
      { stage: 'Components', detail: 'Modular React.js sections for services, lookbook showcase & contact CTAs' },
      { stage: 'Delivery', detail: 'Responsive production bundle built for fast first paint on mobile networks' },
    ],
    stack: ['React.js', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'GSAP'],
    accent: '#6fe3c1',
    repoUrl: 'https://github.com/parthbhat-stack08',
    liveUrl: '#contact',
  },
  {
    id: 'weather-app',
    num: '04',
    title: 'React Weather App',
    category: 'react',
    badge: 'Live API',
    badgeColor: '#8fb1ff',
    status: 'BUILT',
    urlBar: 'weather.react / forecast',
    tagline: 'Real-Time Weather Dashboard',
    description:
      'A sleek weather interface powered by live REST API data — letting users search any city worldwide to inspect current conditions, temperature trends, humidity, wind speed, and visual weather states.',
    highlights: [
      'Asynchronous REST API fetching with clean loading, empty-query, and city-not-found error states.',
      'Dynamic visual presentation adapting icons and condition accents to match live weather data.',
      'Focused responsive card layout putting scannable metrics front and center on any screen size.',
    ],
    architecture: [
      { stage: 'Input & State', detail: 'Controlled React search state with instant submit & clear error feedback' },
      { stage: 'API Client', detail: 'Fetch integration normalizing external weather REST payloads cleanly' },
      { stage: 'Condition Map', detail: 'Mapping weather codes to crisp iconography and color cues' },
      { stage: 'Responsive UI', detail: 'Adaptive grid reflowing metrics cleanly from widescreen to mobile' },
    ],
    stack: ['React.js', 'JavaScript', 'REST APIs', 'CSS', 'HTML'],
    accent: '#8fb1ff',
    repoUrl: 'https://github.com/parthbhat-stack08',
    liveUrl: null,
  },
  {
    id: 'ecommerce-login',
    num: '05',
    title: 'React E-commerce / Login System',
    category: 'react',
    badge: 'Auth + Cart',
    badgeColor: '#ff8cc6',
    status: 'BUILT',
    urlBar: 'shop-auth.react / storefront',
    tagline: 'Storefront & Authentication Flow',
    description:
      'A responsive React shopping and authentication interface combining product catalog browsing, cart management state, and structured login/registration validation with protected session patterns.',
    highlights: [
      'Clean sign-in / sign-up forms with client-side validation, password visibility toggle, and feedback states.',
      'Product browsing experience with category cues, add-to-cart controls, and live quantity/subtotal math.',
      'Modular component structure designed for easy integration with Node.js + JWT backend services.',
    ],
    architecture: [
      { stage: 'Auth Forms', detail: 'Validated Login / Register views managing session token lifecycle' },
      { stage: 'Protected Flow', detail: 'Route-level gating showing authenticated user dashboard & orders state' },
      { stage: 'Catalog & Cart', detail: 'Derived React state for cart items, quantities, and price totals' },
      { stage: 'Styling', detail: 'Tailwind CSS utility architecture keeping controls crisp and accessible' },
    ],
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'JWT', 'HTML', 'CSS'],
    accent: '#ff8cc6',
    repoUrl: 'https://github.com/parthbhat-stack08',
    liveUrl: null,
  },
];

export const SKILL_LAYERS = [
  {
    id: 'frontend',
    modKey: 'ESC',
    label: 'Frontend',
    shortLabel: 'Front',
    color: '#ffcf3d',
    skills: [
      {
        name: 'React.js',
        note: 'Component-driven SPAs, custom hooks, state flows, and responsive product UIs.',
        projects: ['blogsphere', 'workora', 'ginnie-makeovers', 'weather-app', 'ecommerce-login'],
      },
      {
        name: 'JavaScript',
        note: 'Modern ES6+ async/await, DOM APIs, REST fetching, and clean application logic.',
        projects: ['blogsphere', 'workora', 'ginnie-makeovers', 'weather-app', 'ecommerce-login'],
      },
      {
        name: 'HTML',
        note: 'Semantic markup, accessible document hierarchy, and SEO-friendly structure.',
        projects: ['ginnie-makeovers', 'weather-app', 'ecommerce-login'],
      },
      {
        name: 'CSS',
        note: 'Modern Grid, Flexbox, responsive breakpoints, custom properties, and micro-motion.',
        projects: ['ginnie-makeovers', 'weather-app', 'ecommerce-login'],
      },
      {
        name: 'Tailwind CSS',
        note: 'Rapid, consistent design systems with utility-first responsive styling.',
        projects: ['blogsphere', 'workora', 'ginnie-makeovers', 'ecommerce-login'],
      },
      {
        name: 'GSAP',
        note: 'ScrollTrigger timelines, choreographed reveals, and smooth 60fps UI motion.',
        projects: ['ginnie-makeovers'],
      },
    ],
  },
  {
    id: 'backend',
    modKey: 'TAB',
    label: 'Backend',
    shortLabel: 'Back',
    color: '#ff8cc6',
    skills: [
      {
        name: 'Node.js',
        note: 'Event-driven JavaScript runtime powering scalable web servers and APIs.',
        projects: ['blogsphere', 'workora'],
      },
      {
        name: 'Express.js',
        note: 'Clean route architecture, middleware pipelines, validation, and REST controllers.',
        projects: ['blogsphere', 'workora'],
      },
      {
        name: 'REST APIs',
        note: 'Predictable resource endpoints, HTTP status semantics, and async API integration.',
        projects: ['blogsphere', 'workora', 'weather-app'],
      },
      {
        name: 'JWT',
        note: 'Stateless token authentication, route protection, and session management patterns.',
        projects: ['blogsphere', 'workora', 'ecommerce-login'],
      },
    ],
  },
  {
    id: 'database',
    modKey: 'CAPS',
    label: 'Database',
    shortLabel: 'Data',
    color: '#6fe3c1',
    skills: [
      {
        name: 'MongoDB',
        note: 'Document-oriented storage designed for flexible MERN application payloads.',
        projects: ['blogsphere', 'workora'],
      },
      {
        name: 'Mongoose',
        note: 'Typed schemas, document references, validation rules, and clean query building.',
        projects: ['blogsphere', 'workora'],
      },
    ],
  },
  {
    id: 'workflow',
    modKey: 'SHIFT',
    label: 'Workflow',
    shortLabel: 'Tools',
    color: '#8fb1ff',
    skills: [
      {
        name: 'Git',
        note: 'Branching, clean commit history, diff reviews, and safe iterative development.',
        projects: ['blogsphere', 'workora', 'ginnie-makeovers', 'weather-app', 'ecommerce-login'],
      },
      {
        name: 'GitHub',
        note: 'Repository hosting, project documentation, collaboration, and versioned releases.',
        projects: ['blogsphere', 'workora', 'ginnie-makeovers', 'weather-app', 'ecommerce-login'],
      },
    ],
  },
];

export const TERMINAL_COMMANDS = {
  help: [
    'Available commands:',
    '  about     — quick intro & background',
    '  skills    — full technical stack (14 tools)',
    '  projects  — list all 5 shipped builds',
    '  edu       — education & Dice Academy training',
    '  status    — current availability',
    '  contact   — how to reach Parth',
    '  coffee    — developer fuel log',
    '  roll      — roll a d20 for luck',
    '  clear     — reset console output',
  ],
  about: [
    'Parth — Full Stack Developer',
    'Building complete web apps on the MERN stack with clean UI craft,',
    'REST API architecture, JWT auth, and GSAP motion.',
  ],
  skills: [
    'Frontend : React.js · JavaScript · HTML · CSS · Tailwind CSS · GSAP',
    'Backend  : Node.js · Express.js · REST APIs · JWT',
    'Database : MongoDB · Mongoose',
    'Workflow : Git · GitHub',
  ],
  projects: [
    '01  BlogSphere                    [MERN]  Blogging platform',
    '02  Workora                       [MERN]  Job portal',
    '03  Ginnie Makeovers              [LIVE]  Salon website',
    '04  React Weather App             [API]   Live weather dashboard',
    '05  React E-commerce/Login System [AUTH]  Storefront & login flow',
  ],
  edu: [
    'Degree   : BCA (IGNOU)',
    'Training : Full Stack Web Development — Dice Academy',
  ],
  status: [
    '● Open to Opportunities',
    'Available for full-stack developer roles, internships & builds.',
  ],
  contact: [
    `Email    : ${PROFILE.email} (editable in src/data/portfolio.js)`,
    `LinkedIn : ${PROFILE.linkedinUrl}`,
    `GitHub   : ${PROFILE.githubUrl}`,
    `LeetCode : ${PROFILE.leetcodeUrl}`,
    `Resume   : ${PROFILE.resumeUrl}`,
  ],
  coffee: [
    '☕ Brew status: warm & caffeinated.',
    'Best paired with clean Express routes and crisp Tailwind grids.',
  ],
  whoami: ['parth@dev — full-stack developer (MERN · React · Node.js · GSAP)'],
  ls: ['about.md   journey.map   projects/   skills.kbd   contact.card'],
  'sudo hire parth': [
    '✓ Permission granted. Smart move.',
    'Scroll to #contact or run `contact` to start the conversation.',
  ],
};
