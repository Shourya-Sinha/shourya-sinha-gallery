export const identity = {
  name: 'Kumar Indrajeet',
  display: 'Shourya',
  title: 'Full-Stack + AI + Mobile Developer',
  experience: '5+ Years',
  location: 'Bihar, India',
  education: 'MCA in Cybersecurity',
  tagline: 'FULL-STACK ENGINEER / AI / MOBILE / CYBERSECURITY',
  heroHeading: ['Building', 'Digital', 'Experiences.'],
  heroSub:
    'I build scalable web applications, intelligent systems and mobile experiences that solve real-world problems.',
  summary: [
    'A software developer with 5+ years of experience building, maintaining and improving web applications, backend services, APIs and mobile applications.',
    'Strong experience with React.js, Node.js, Express.js, React Native, MongoDB, REST APIs, JWT authentication, RBAC, Redis and secure application development.',
    'Also experienced in IT administration, technical support, Linux and Windows environments, AI/ML fundamentals and cybersecurity concepts.',
  ],
  focus: [
    { icon: 'Layers', title: 'Full-Stack Development', desc: 'React, Node.js, Express and MongoDB — from interface to infrastructure.' },
    { icon: 'Smartphone', title: 'Mobile Applications', desc: 'React Native apps for Android & iOS with production workflows.' },
    { icon: 'BrainCircuit', title: 'AI / ML Integration', desc: 'Scikit-Learn & TensorFlow fundamentals applied to real products.' },
    { icon: 'ShieldCheck', title: 'Cybersecurity', desc: 'MCA in Cybersecurity — AES encryption, access control, secure design.' },
    { icon: 'ServerCog', title: 'IT Administration', desc: 'Windows & Linux environments, networks and technical support.' },
  ],
  stats: [
    { value: 5, suffix: '+', label: 'Years Experience' },
    { value: 10, suffix: '+', label: 'React Applications' },
    { value: 15, suffix: '+', label: 'Client Websites' },
    { value: 4, suffix: '', label: 'Engineering Roles' },
  ],
};

export interface ExperienceItem {
  id: string;
  year: string;
  period: string;
  role: string;
  company: string;
  short: string;
  bullets: string[];
  stack: string[];
  extra: string;
}

export const experience: ExperienceItem[] = [
  {
    id: 'csdt',
    year: '2019',
    period: 'February 2019 – March 2020',
    role: 'Frontend Developer',
    company: 'CSDT IT Solutions',
    short: 'First deployments',
    bullets: [
      'Built responsive websites for 15+ clients.',
      'Used HTML, CSS, JavaScript and Bootstrap.',
      'Worked on client requirements, debugging and delivery.',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    extra: 'Foundation years — shipping client sites end-to-end, from requirement to delivery.',
  },
  {
    id: 'fillip',
    year: '2020',
    period: 'June 2020 – July 2022',
    role: 'React Developer',
    company: 'Fillip Software',
    short: 'Scaling with React',
    bullets: [
      'Developed and maintained 10+ React applications.',
      'Used React Hooks and Context API.',
      'Built reusable components and integrated Node.js services.',
      'Debugged and maintained production applications.',
    ],
    stack: ['React', 'Hooks', 'Context API', 'Node.js'],
    extra: 'Production React at scale — reusable component systems and live service integrations.',
  },
  {
    id: 'wanli',
    year: '2023',
    period: 'April 2023 – February 2026',
    role: 'Full Stack Developer',
    company: 'Wanli Piao Xiang Co. Ltd.',
    short: 'Full-stack ownership',
    bullets: [
      'Developed a workforce-management platform.',
      'Built attendance, salary, employee onboarding and approval workflows.',
      'Implemented JWT authentication and role-based access control.',
      'Used AES encryption for sensitive employee documents.',
      'Developed a multivendor e-commerce platform.',
      'Integrated payment services and vendor dashboards.',
    ],
    stack: ['React', 'React Native', 'Node.js', 'Express', 'MongoDB', 'JWT', 'AES'],
    extra: 'Owned two platforms end-to-end — secure workforce ops and multivendor commerce.',
  },
  {
    id: 'ananta',
    year: '2026',
    period: 'March 2026 – Present',
    role: 'IT Administrator',
    company: 'Ananta Infratech Solutions',
    short: 'Current time',
    bullets: [
      'IT administration and technical support.',
      'Windows and Linux installation and troubleshooting.',
      'LAN, Wi-Fi, printers and business software support.',
      'CRM and workforce-management application development.',
    ],
    stack: ['Windows', 'Linux', 'LAN / Wi-Fi', 'CRM Development'],
    extra: 'Engineering plus infrastructure — keeping business systems and networks running.',
  },
];

export interface Skill {
  name: string;
  icon: string;
  desc: string;
}
export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'frontend',
    title: 'Frontend',
    icon: 'MonitorSmartphone',
    skills: [
      { name: 'React.js', icon: 'SiReact', desc: 'Component-driven UIs with hooks, context and modern patterns.' },
      { name: 'React Native', icon: 'SiReact', desc: 'Cross-platform Android & iOS applications.' },
      { name: 'Redux', icon: 'SiRedux', desc: 'Predictable state containers for complex apps.' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', desc: 'Utility-first styling and design systems.' },
      { name: 'Material UI', icon: 'SiMui', desc: 'Accessible React components, themed and customized.' },
      { name: 'HTML5', icon: 'SiHtml5', desc: 'Semantic, accessible markup.' },
      { name: 'CSS3', icon: 'SiCss3', desc: 'Modern layout, animation and responsive design.' },
      { name: 'Bootstrap', icon: 'SiBootstrap', desc: 'Rapid responsive prototyping.' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    icon: 'Server',
    skills: [
      { name: 'Node.js', icon: 'SiNodedotjs', desc: 'Event-driven services and APIs in production.' },
      { name: 'Express.js', icon: 'SiExpress', desc: 'Routing, middleware and REST service layers.' },
      { name: 'REST APIs', icon: 'Webhook', desc: 'Versioned, documented HTTP interfaces.' },
      { name: 'Socket.io', icon: 'SiSocketdotio', desc: 'Realtime bidirectional communication.' },
      { name: 'JWT', icon: 'SiJsonwebtokens', desc: 'Stateless signed authentication tokens.' },
      { name: 'RBAC', icon: 'UserCheck', desc: 'Role-based access control across resources.' },
      { name: 'API Gateway', icon: 'Network', desc: 'Single entry point routing to services.' },
      { name: 'Microservices', icon: 'Boxes', desc: 'Decomposed, independently deployable services.' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    skills: [
      { name: 'MongoDB', icon: 'SiMongodb', desc: 'Document modelling, aggregation and indexing.' },
      { name: 'Redis', icon: 'SiRedis', desc: 'Caching, sessions and fast ephemeral state.' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code2',
    skills: [
      { name: 'JavaScript ES6+', icon: 'SiJavascript', desc: 'Modern language features across the stack.' },
      { name: 'Python', icon: 'SiPython', desc: 'ML experiments, scripting and automation.' },
      { name: 'C', icon: 'SiC', desc: 'Systems fundamentals and memory-level thinking.' },
      { name: 'Unix Shell', icon: 'SiGnubash', desc: 'Shell scripting for ops and automation.' },
    ],
  },
  {
    id: 'ai',
    title: 'AI & Machine Learning',
    icon: 'BrainCircuit',
    skills: [
      { name: 'Scikit-Learn', icon: 'SiScikitlearn', desc: 'Classical ML — classification, evaluation, pipelines.' },
      { name: 'TensorFlow', icon: 'SiTensorflow', desc: 'Neural networks and model training.' },
      { name: 'NumPy', icon: 'SiNumpy', desc: 'Vectorized numerical computing.' },
      { name: 'Pandas', icon: 'SiPandas', desc: 'Data wrangling and analysis.' },
    ],
  },
  {
    id: 'security',
    title: 'Cybersecurity & IT',
    icon: 'ShieldCheck',
    skills: [
      { name: 'AES Encryption', icon: 'LockKeyhole', desc: 'Symmetric encryption for sensitive documents.' },
      { name: 'Access Control', icon: 'KeyRound', desc: 'Least-privilege authorization design.' },
      { name: 'Security Fundamentals', icon: 'Shield', desc: 'Threat models, hardening and secure defaults.' },
      { name: 'Windows', icon: 'MonitorCog', desc: 'Installation, administration, troubleshooting.' },
      { name: 'Linux', icon: 'SiLinux', desc: 'Server environments and shell operations.' },
      { name: 'LAN', icon: 'Network', desc: 'Local network setup and diagnostics.' },
      { name: 'Wi-Fi', icon: 'Wifi', desc: 'Wireless configuration and coverage tuning.' },
      { name: 'Network Troubleshooting', icon: 'Router', desc: 'Connectivity, printers and business software support.' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    skills: [
      { name: 'Git', icon: 'SiGit', desc: 'Version control and branching workflows.' },
      { name: 'GitHub', icon: 'SiGithub', desc: 'Collaboration, reviews and CI.' },
      { name: 'Postman', icon: 'SiPostman', desc: 'API design, testing and documentation.' },
      { name: 'Docker', icon: 'SiDocker', desc: 'Containerized builds and environments.' },
    ],
  },
];

export interface Project {
  id: string;
  index: string;
  title: string;
  kind: string;
  badge: string;
  overview: string;
  features: string[];
  stack: { name: string; icon: string }[];
  mockup: 'workforce' | 'classifier' | 'graph' | 'stream' | 'friday';
  github?: string;
  live?: string;
  private?: boolean;
}

export const projects: Project[] = [
  {
    id: 'attack-path',
    index: '01',
    title: 'Intelligent Graph-Based Attack Path Discovery',
    kind: 'AUTONOMOUS SECURITY / PLATFORM',
    badge: 'FLAGSHIP · v2.5 · PUBLIC REPO',
    overview:
      'A production-hardened, 121-engine autonomous attack-graph platform. It turns raw findings into weighted attack graphs, quantifies risk in money, auto-fixes, hunts threats and generates zero-trust policies — with 100% free local AI.',
    features: [
      '121 selectable detection engines',
      'Autonomous BOT — scheduled scan & auto-fix',
      'Dijkstra critical paths to crown jewels',
      'FAIR + 4,000× Monte Carlo financial risk',
      'Threat-hunting query library',
      'Zero-trust policy generation',
      'Live WebSocket + SQLite persistence + metrics',
    ],
    stack: [
      { name: 'Python', icon: 'SiPython' },
      { name: 'FastAPI', icon: 'SiFastapi' },
      { name: 'React', icon: 'SiReact' },
      { name: 'Vite', icon: 'SiVite' },
      { name: 'SQLite', icon: 'SiSqlite' },
      { name: 'Docker', icon: 'SiDocker' },
    ],
    mockup: 'graph',
    github: 'https://github.com/Shourya-Sinha/Intelligent-Graph-Based-Attack-Path-Discovery',
  },
  {
    id: 'workforce',
    index: '02',
    title: 'Workforce & Finance Management Platform',
    kind: 'ENTERPRISE / MOBILE + WEB',
    badge: 'CLIENT · PRIVATE CODEBASE',
    overview:
      'A workforce operations platform covering people, attendance, money and approvals — with encrypted document storage and financial visibility across sites.',
    features: [
      'Employee management & onboarding',
      'Attendance tracking',
      'Salary and advance management',
      'Approval workflows',
      'AES-encrypted employee documents',
      'Financial dashboards',
      'Site expenditure & revenue tracking',
    ],
    stack: [
      { name: 'React Native', icon: 'SiReact' },
      { name: 'Node.js', icon: 'SiNodedotjs' },
      { name: 'Express.js', icon: 'SiExpress' },
      { name: 'MongoDB', icon: 'SiMongodb' },
      { name: 'JWT', icon: 'SiJsonwebtokens' },
      { name: 'AES', icon: 'LockKeyhole' },
      { name: 'Redux', icon: 'SiRedux' },
    ],
    mockup: 'workforce',
    private: true,
  },
  {
    id: 'classifier',
    index: '03',
    title: 'Adversarial Attack & Self-Improving URL Classifier',
    kind: 'AI / SECURITY RESEARCH',
    badge: 'RESEARCH · MCA CYBERSECURITY',
    overview:
      'A malicious-URL classifier studied under adversarial perturbation — probing model weaknesses and retraining iteratively so the model improves against its own attackers.',
    features: [
      'Malicious URL classification',
      'Adversarial perturbation evaluation',
      'Model weakness analysis',
      'Iterative retraining',
    ],
    stack: [
      { name: 'Python', icon: 'SiPython' },
      { name: 'Scikit-Learn', icon: 'SiScikitlearn' },
      { name: 'TensorFlow', icon: 'SiTensorflow' },
      { name: 'NumPy', icon: 'SiNumpy' },
      { name: 'Pandas', icon: 'SiPandas' },
    ],
    mockup: 'classifier',
    private: true,
  },
  {
    id: 'streamnova',
    index: '04',
    title: 'StreamNova',
    kind: 'AUDIO + VIDEO / PLATFORM',
    badge: 'PRODUCTION · PRIVATE CODEBASE',
    overview:
      'An audio and video platform — a streaming-focused product build. The repository is private, so the full architecture walkthrough is available on request.',
    features: [
      'Unified audio + video platform',
      'Streaming-first product experience',
    ],
    stack: [],
    mockup: 'stream',
    private: true,
  },
  {
    id: 'friday',
    index: '05',
    title: 'Friday — Personal Digital Assistant',
    kind: 'PERSONAL AI / LOCAL ASSISTANT',
    badge: 'PERSONAL · LOCAL-FIRST · PRIVATE',
    overview:
      'A personal, full-featured digital assistant that runs locally on your own machine — private by design. A personal build; the codebase stays private.',
    features: [
      'Local-first — runs on your own machine',
      'Full-featured digital assistant',
    ],
    stack: [],
    mockup: 'friday',
    private: true,
  },
];

export interface Delivery {
  id: string;
  repo: string;
  title: string;
  client: string;
  language?: string;
  overview: string;
  features: string[];
  stack: { name: string; icon: string }[];
  github?: string;
  live?: string;
  private?: boolean;
  tree?: string[];
}

export const deliveries: Delivery[] = [
  {
    id: 'neuraread-admin',
    repo: 'NeuraRead_Admin_Panel',
    title: 'NeuraRead Admin Panel',
    client: 'NEURAREAD · ADMIN CONSOLE',
    language: 'JavaScript',
    overview:
      'MERN admin panel for the NeuraRead native application — a MUI-driven console to run books, users and platform statistics, backed by an Express API.',
    features: [
      'Authentication & admin sessions',
      'Book management routes',
      'User management',
      'Platform statistics dashboard',
      'Paginated data lists',
    ],
    stack: [
      { name: 'React', icon: 'SiReact' },
      { name: 'Node.js', icon: 'SiNodedotjs' },
      { name: 'Express.js', icon: 'SiExpress' },
      { name: 'MongoDB', icon: 'SiMongodb' },
      { name: 'MUI', icon: 'SiMui' },
      { name: 'Redux', icon: 'SiRedux' },
    ],
    github: 'https://github.com/Shourya-Sinha/NeuraRead_Admin_Panel',
    tree: ['NeuraReadAdmin/', 'server/'],
  },
  {
    id: 'bookish-palace',
    repo: 'bookish-palace',
    title: 'Bookish Palace',
    client: 'CLIENT DELIVERY',
    overview:
      'A delivered client build. The repository is private — full scope, stack and walkthrough are shared on request.',
    features: [],
    stack: [],
    private: true,
  },
  {
    id: 'neuraread-reader',
    repo: 'NeuraRead_BookReader_App',
    title: 'NeuraRead Book Reader App',
    client: 'NEURAREAD · MOBILE',
    language: 'JavaScript',
    overview:
      'React Native reader for Android & iOS — talks to a hosted render API, with Redux state and permission handling across old and new Android versions.',
    features: [
      'Android + iOS from one codebase',
      'PDF reading (react-native-pdf)',
      'Redux + persisted state',
      'JWT-based sessions',
      'Contacts & file-storage access',
      'Version-aware Android permissions',
    ],
    stack: [
      { name: 'React Native', icon: 'SiReact' },
      { name: 'Redux', icon: 'SiRedux' },
      { name: 'Axios', icon: 'SiAxios' },
      { name: 'JWT', icon: 'SiJsonwebtokens' },
      { name: 'Android', icon: 'SiAndroid' },
      { name: 'iOS', icon: 'SiApple' },
    ],
    github: 'https://github.com/Shourya-Sinha/NeuraRead_BookReader_App',
    tree: ['android/', 'ios/', 'Redux/', 'CustomScreens/'],
  },
  {
    id: 'multivendor',
    repo: 'MultivenderClientTest',
    title: 'Multivendor Commerce Client',
    client: 'MULTIVENDOR · WEB',
    language: 'JavaScript',
    overview:
      'MERN multivendor build with an admin panel — a feature-rich React + Vite storefront client, with a live demo on GitHub Pages.',
    features: [
      'Multivendor storefront workflows',
      'Admin dashboard panel',
      'MUI + Ant Design component systems',
      'Multi-language i18n (react-i18next)',
      'Live demo on GitHub Pages',
    ],
    stack: [
      { name: 'React', icon: 'SiReact' },
      { name: 'Vite', icon: 'SiVite' },
      { name: 'MUI', icon: 'SiMui' },
      { name: 'Ant Design', icon: 'SiAntdesign' },
      { name: 'Node.js', icon: 'SiNodedotjs' },
      { name: 'MongoDB', icon: 'SiMongodb' },
    ],
    github: 'https://github.com/Shourya-Sinha/MultivenderClientTest',
    live: 'https://shourya-sinha.github.io/MultivenderClientTest',
    tree: ['src/pages/', 'src/layouts/', 'src/routes/'],
  },
  {
    id: 'bhawani-admin',
    repo: 'bhawani_construction_admin_panel',
    title: 'Bhawani Construction Admin Panel',
    client: 'CONSTRUCTION · WEB',
    language: 'JavaScript',
    overview:
      'Admin panel for a construction company site — an experiment in running an admin layer on a statically hosted GitHub page, with Axios calls out to the server.',
    features: [
      'Company sections — hero, services, projects, clients',
      'Sidebar-driven admin navigation',
      'Axios server-call layer',
      'Static GitHub Pages hosting target',
    ],
    stack: [
      { name: 'React', icon: 'SiReact' },
      { name: 'Vite', icon: 'SiVite' },
      { name: 'Axios', icon: 'SiAxios' },
    ],
    github: 'https://github.com/Shourya-Sinha/bhawani_construction_admin_panel',
    tree: ['src/components/', 'src/callServer/'],
  },
  {
    id: 'telegram-wallet',
    repo: 'Telegram-Blockchain-Transactions',
    title: 'Red Envelope Wallet · Telegram Mini App',
    client: 'FINTECH · TELEGRAM',
    language: 'TypeScript',
    overview:
      'Custodial Telegram Mini App wallet and crypto red-envelope system. Everyday actions stay off-chain on a PostgreSQL double-entry ledger; TRC20 USDT moves only at deposit and withdrawal boundaries.',
    features: [
      'grammY Telegram bot + Mini App wallet',
      'Group red-envelope send & claim flows',
      'PostgreSQL double-entry ledger (Prisma)',
      'TRC20 USDT gateway via TronWeb',
      'BullMQ workers + admin ops console',
      'BigInt minor-unit money utilities',
    ],
    stack: [
      { name: 'TypeScript', icon: 'SiTypescript' },
      { name: 'React', icon: 'SiReact' },
      { name: 'Express.js', icon: 'SiExpress' },
      { name: 'PostgreSQL', icon: 'SiPostgresql' },
      { name: 'Prisma', icon: 'SiPrisma' },
      { name: 'Telegram', icon: 'SiTelegram' },
    ],
    github: 'https://github.com/Shourya-Sinha/Telegram-Blockchain-Transactions',
    tree: ['apps/backend/', 'apps/frontend/', 'apps/admin/', 'packages/shared/'],
  },
];

export interface Credential {
  id: string;
  title: string;
  issuer: string;
  period: string;
  status: string;
  detail: string;
  icon: string;
  note: string;
  image?: string;
  pdf?: string;
  credential?: string;
}

export const education: Credential[] = [
  {
    id: 'mca',
    title: 'MCA in Cybersecurity',
    issuer: 'Amrita Vishwa Vidyapeetham',
    period: 'October 2024 – September 2026',
    status: 'Completed',
    detail: 'GPA: 9.03 / 10',
    icon: 'GraduationCap',
    note: 'Master of Computer Applications with a cybersecurity specialization — secure systems, networks and applied ML.',
  },
  {
    id: 'bsc',
    title: 'B.Sc. in Information Technology',
    issuer: 'Sunrise University, Rajasthan',
    period: '2018',
    status: 'Completed',
    detail: 'Information Technology',
    icon: 'GraduationCap',
    note: 'Undergraduate foundation in computing, programming and information systems.',
  },
];

export const certifications: Credential[] = [
  {
    id: 'nvidia-cabling',
    title: 'Structured Cabling for AI Factories',
    issuer: 'NVIDIA',
    period: '2026',
    status: 'Certified',
    detail: 'Issued 03 Dec 2026',
    icon: 'Award',
    note: 'NVIDIA certificate of completion for structured cabling design in AI-factory / data-centre environments.',
    image: '/certificates/nvidia-structured-cabling.jpg',
    pdf: '/certificates/nvidia-structured-cabling.pdf',
    credential: 'NVIDIA Global Education Services',
  },
  {
    id: 'amrita-devops',
    title: 'Why DevOps? Breaking Down Silos, Building Success',
    issuer: 'Amrita Vishwa Vidyapeetham · AHEAD CS',
    period: '2025',
    status: 'Participation',
    detail: '30 May 2025 · Webinar',
    icon: 'Award',
    note: 'Certificate of participation in the DevOps webinar hosted by Amrita AHEAD CS with industry speakers from HeyCloud and Oracle.',
    image: '/certificates/amrita-devops.jpg',
    pdf: '/certificates/amrita-devops.pdf',
    credential: 'Amrita AHEAD CS',
  },
  {
    id: 'internshala-backend',
    title: 'Back-end Web Development',
    issuer: 'Internshala',
    period: '2024',
    status: 'Certified',
    detail: '08 Apr 2024',
    icon: 'Award',
    note: 'Full-stack backend training: Node + Express, RESTful APIs, MongoDB/MySQL and a complete e-commerce project.',
    image: '/certificates/internshala-backend.jpg',
    pdf: '/certificates/internshala-backend.pdf',
    credential: '934mvidueiq',
  },
  {
    id: 'internshala-frontend',
    title: 'Front-end Web Development',
    issuer: 'Internshala',
    period: '2024',
    status: 'Certified',
    detail: '01 Feb 2024',
    icon: 'Award',
    note: 'Frontend training: semantic HTML, CSS, Bootstrap and dynamic JavaScript modules.',
    image: '/certificates/internshala-frontend.jpg',
    pdf: '/certificates/internshala-frontend.pdf',
    credential: 'htdmvehaa1w',
  },
  {
    id: 'infosys-reactjs',
    title: 'React JS',
    issuer: 'Infosys Springboard',
    period: '2022',
    status: 'Certified',
    detail: '30 Nov 2022',
    icon: 'Award',
    note: 'Verified Infosys course completion in React JS.',
    image: '/certificates/infosys-reactjs.jpg',
    pdf: '/certificates/infosys-reactjs.pdf',
    credential: 'verify.onwingspan.com',
  },
  {
    id: 'infosys-nodejs',
    title: 'Node.js',
    issuer: 'Infosys Springboard',
    period: '2022',
    status: 'Certified',
    detail: '30 Nov 2022',
    icon: 'Award',
    note: 'Verified Infosys course completion in Node.js.',
    image: '/certificates/infosys-nodejs.jpg',
    pdf: '/certificates/infosys-nodejs.pdf',
    credential: 'verify.onwingspan.com',
  },
  {
    id: 'launched-global',
    title: 'Mentorship Program — Cyber Security',
    issuer: 'Launched Global',
    period: 'Mentorship',
    status: 'Completed',
    detail: 'Certificate ID LEDCCN12987',
    icon: 'Award',
    note: 'Certificate of course completion for the Cyber Security mentorship / internship with Launched Global (Skill India aligned).',
    image: '/certificates/launched-global-mentorship.jpg',
    pdf: '/certificates/launched-global-mentorship.pdf',
    credential: 'LEDCCN12987',
  },
  {
    id: 'learnvern-c',
    title: 'C Language in Hindi',
    issuer: 'LearnVern',
    period: '2019',
    status: 'Certified',
    detail: '19 Jun 2019 · LV87301',
    icon: 'Award',
    note: 'Early foundational certification in C programming.',
    image: '/certificates/learnvern-c-language.jpg',
    credential: 'LV87301',
  },
];

export const services = [
  { icon: 'Globe', title: 'Full-Stack Web Development', desc: 'Complete web products — React frontends, Node.js APIs, MongoDB data layers, deployed and maintained.' },
  { icon: 'Smartphone', title: 'Android & iOS Apps', desc: 'Native-quality mobile applications from a single codebase, published to both stores.' },
  { icon: 'Layers', title: 'React Native & Flutter', desc: 'Cross-platform builds with the right framework for your product and team.' },
  { icon: 'Database', title: 'CMS Development', desc: 'Custom content management tailored to your workflow — not a bloated template.' },
  { icon: 'BrainCircuit', title: 'AI-Enabled CMS Solutions', desc: 'Content systems with intelligent assistance — classification, generation hooks, automation.' },
  { icon: 'Plug', title: 'API Development & Integration', desc: 'REST APIs, third-party integrations, payments and realtime services.' },
  { icon: 'MessageSquare', title: 'Chat Applications', desc: 'Realtime messaging with Socket.io — presence, rooms and delivery states.' },
  { icon: 'Ticket', title: 'Customer Ticketing Systems', desc: 'Support desks with queues, priorities, SLAs and agent workflows.' },
  { icon: 'SearchCheck', title: 'SEO & Website Optimization', desc: 'Core Web Vitals, semantic markup and performance tuning that ranks.' },
  { icon: 'LifeBuoy', title: 'Online Software Support', desc: 'Remote debugging, maintenance and upgrades for running systems.' },
  { icon: 'ServerCog', title: 'IT Support & Administration', desc: 'Business software, users and systems administration done properly.' },
  { icon: 'MonitorCog', title: 'Windows & Linux Support', desc: 'Installation, hardening and troubleshooting across both environments.' },
  { icon: 'Network', title: 'Network & WAN Configuration', desc: 'LAN, Wi-Fi and WAN setup — routing, coverage and diagnostics.' },
];

export const navSections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
] as const;

export type SectionId = (typeof navSections)[number]['id'] | 'traffic';
