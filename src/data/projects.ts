export type ProjectLayout =
  | 'featured'
  | 'wide-left'
  | 'wide-right'
  | 'horizontal-row'
  | 'offset-left'
  | 'offset-right'
  | 'index-row';

export interface ProjectItem {
  id: string;
  repoName: string;
  secondaryRepoName?: string;
  secondaryRepoUrl?: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  layout: ProjectLayout;
  overview: string;
  problemStatement?: string;
  features: string[];
  stack: string[];
  languages: string[];
  githubUrl: string;
  liveUrl?: string;
  context?: string;
  accentLabel?: string;
  previewModules?: {
    id: string;
    label: string;
    route: string;
    description: string;
    metrics?: { label: string; value: string }[];
    items?: { title: string; meta: string; tag: string }[];
  }[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'relata-crm',
    repoName: 'Relata-CRM',
    index: '01',
    title: 'Relata-CRM',
    subtitle: 'Full-Stack Customer Relationship & Operations Platform',
    category: 'CRM / SaaS',
    year: '2026',
    layout: 'featured',
    context: 'CodeTech IT Solutions · Flagship Case Study',
    accentLabel: 'FEATURED CASE STUDY',
    overview:
      'Relata is a full-stack CRM web application designed to organize customer relationships, organizations, tasks, meetings, documents, and invoices inside a role-gated workspace. Built with React 19, TypeScript, and Supabase, it separates executive dashboards and directory management from day-to-day employee task execution.',
    problemStatement:
      'Growing teams often scatter client records, follow-up meetings, task boards, and invoicing across disconnected tools. Relata consolidates these core workflows into a single browser-based workspace with structured authentication, role-aware routes, and fast keyboard navigation.',
    features: [
      'Role-based protected routing separating Admin/CEO views (/dashboard, /people, /organizations) from employee task workflows.',
      'People & Contacts directory with dedicated individual profile views (/people/:id).',
      'Task management workspace powered by drag-and-drop sorting (@dnd-kit).',
      'Meetings scheduler, Documents hub, and Invoices module within a unified layout.',
      'Interactive analytics views rendered with Recharts.',
      'Keyboard-driven Command Palette (CommandPalette.tsx) for instant route navigation.',
      'Supabase-backed authentication, data management, and dark/light theme context.',
    ],
    stack: [
      'React 19',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase',
      'React Router',
      'Framer Motion',
      'Recharts',
      '@dnd-kit',
      'Radix UI',
      'React Hook Form',
      'Zod',
    ],
    languages: ['TypeScript', 'JavaScript', 'CSS', 'HTML'],
    githubUrl: 'https://github.com/ZIYADAHMAD17/Relata-CRM',
    liveUrl: 'https://relata-crm.vercel.app/',
    previewModules: [
      {
        id: 'dashboard',
        label: 'Dashboard',
        route: '/dashboard',
        description: 'Admin-gated overview aggregating workspace modules, navigation, and Recharts analytics.',
        metrics: [
          { label: 'Access Guard', value: 'adminOnly' },
          { label: 'Router', value: 'RR v7' },
          { label: 'Backend', value: 'Supabase' },
        ],
        items: [
          { title: 'Executive Overview', meta: 'Route: /dashboard', tag: 'Admin' },
          { title: 'Analytics Module', meta: 'Route: /analytics · Recharts', tag: 'Charts' },
          { title: 'Organizations Index', meta: 'Route: /organizations', tag: 'Admin' },
        ],
      },
      {
        id: 'people',
        label: 'People',
        route: '/people',
        description: 'Contact directory linking to individual relationship profiles via dynamic routes.',
        metrics: [
          { label: 'List Route', value: '/people' },
          { label: 'Profile Route', value: '/people/:id' },
          { label: 'Validation', value: 'Zod' },
        ],
        items: [
          { title: 'PeopleList.tsx', meta: 'Searchable contact directory', tag: 'CRM' },
          { title: 'PersonProfile.tsx', meta: 'Detailed contact record view', tag: 'Profile' },
          { title: 'Organizations.tsx', meta: 'Company account records', tag: 'B2B' },
        ],
      },
      {
        id: 'tasks',
        label: 'Tasks',
        route: '/tasks',
        description: 'Cross-role task board with drag-and-drop prioritization built with @dnd-kit.',
        metrics: [
          { label: 'DnD Engine', value: '@dnd-kit' },
          { label: 'Access', value: 'All Roles' },
          { label: 'Forms', value: 'RHF' },
        ],
        items: [
          { title: 'Tasks Workspace', meta: 'Route: /tasks · Sortable board', tag: 'DnD' },
          { title: 'Meetings Schedule', meta: 'Route: /meetings', tag: 'Ops' },
          { title: 'Documents & Invoices', meta: 'Routes: /documents · /invoices', tag: 'Billing' },
        ],
      },
      {
        id: 'palette',
        label: 'Cmd Palette',
        route: '⌘K',
        description: 'Quick-jump command palette component for navigating Dashboard, People, Tasks, and Meetings.',
        metrics: [
          { label: 'Component', value: 'CommandPalette' },
          { label: 'Motion', value: 'Framer' },
          { label: 'Icons', value: 'Lucide' },
        ],
        items: [
          { title: 'Go to Dashboard', meta: 'Navigate → /dashboard', tag: 'CMD' },
          { title: 'Go to People', meta: 'Navigate → /people', tag: 'CMD' },
          { title: 'Go to Tasks & Meetings', meta: 'Navigate → /tasks · /meetings', tag: 'CMD' },
        ],
      },
    ],
  },
  {
    id: 'eventsphere',
    repoName: 'EVENTSPHERE-EMP',
    index: '02',
    title: 'EventSphere',
    subtitle: 'Event Creation, Ticketing & Convention Management Platform',
    category: 'Event SaaS',
    year: '2026',
    layout: 'wide-left',
    context: 'CodeTech IT Solutions',
    overview:
      'An event management portal where coordinators launch, schedule, and analyze conventions while attendees register, receive QR-backed 3D flip tickets, and claim verifiable credentials.',
    features: [
      'Event lifecycle pages with dedicated listings and detail views (/events, /events/:id).',
      'Interactive scheduling powered by FullCalendar (day, time grid, interaction plugins).',
      'QR code ticket generation, attendee tracking, speakers, sponsors, and Leaflet venue maps.',
      'Analytics charts (Recharts), documents, certificates, tasks, and protected dashboard routes.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'FullCalendar', 'Leaflet', 'QRCode', 'TanStack Query'],
    languages: ['TypeScript', 'CSS', 'JavaScript', 'HTML'],
    githubUrl: 'https://github.com/ZIYADAHMAD17/EVENTSPHERE-EMP',
    liveUrl: 'https://eventsphere-emp.vercel.app',
  },
  {
    id: 'airguard',
    repoName: 'Airguardnew',
    secondaryRepoName: 'AIRGUARD',
    secondaryRepoUrl: 'https://github.com/ZIYADAHMAD17/AIRGUARD',
    index: '03',
    title: 'AirGuard',
    subtitle: 'Air Pollution Monitoring & Predictive Analytics System',
    category: 'Data Science / ML',
    year: '2026',
    layout: 'wide-right',
    context: 'Essentials of Data Science · Full-Stack ML App',
    overview:
      'End-to-end environmental analytics and machine learning platform built with a FastAPI + Scikit-learn backend and a React 19 + Recharts dashboard to audit air quality datasets, forecast PM2.5 levels, and classify AQI health categories.',
    features: [
      'Automatic CSV dataset discovery (city_day.csv) and browser-based multi-dataset uploader.',
      'Exploratory data analysis: descriptive statistics, IQR outliers, correlation matrices, and city rankings.',
      'Chronological PM2.5 forecasting models and leak-free AQI health bucket classification.',
      'Decoupled FastAPI REST backend with Pydantic validation and interactive React frontend.',
    ],
    stack: ['Python', 'FastAPI', 'Scikit-learn', 'Pandas', 'NumPy', 'React 19', 'TypeScript', 'Recharts', 'Tailwind CSS'],
    languages: ['TypeScript', 'Python', 'CSS', 'HTML'],
    githubUrl: 'https://github.com/ZIYADAHMAD17/Airguardnew',
    liveUrl: 'https://airguardnew.vercel.app',
  },
  {
    id: 'nexus-support',
    repoName: 'nexus-support',
    index: '04',
    title: 'Nexus Support',
    subtitle: 'Real-Time Customer Support & Ticketing Platform',
    category: 'Support / Chat',
    year: '2026',
    layout: 'horizontal-row',
    context: 'CodeTech IT Solutions',
    overview:
      'A dark-mode customer support platform bringing together live messaging, Kanban/list ticket management, customer profiles, a searchable knowledge base, and analytics.',
    features: [
      'Real-time Live Chat workspace (/chat) with typing indicators, online status, and file sharing.',
      'Ticket management (/tickets) supporting Kanban and list views with priority tagging.',
      'Customer CRM directory (/customers) and searchable Knowledge Base (/knowledge).',
      'Analytics dashboard (/analytics) built with Recharts and Supabase backend integration.',
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Radix UI', 'Framer Motion', 'Recharts'],
    languages: ['TypeScript', 'JavaScript', 'CSS', 'HTML'],
    githubUrl: 'https://github.com/ZIYADAHMAD17/nexus-support',
  },
  {
    id: 'billing-system',
    repoName: 'billing-',
    index: '05',
    title: 'Automated Billing System',
    subtitle: 'Invoice Lifecycle, Clients & Recurring Billing App',
    category: 'FinTech / Next.js',
    year: '2026',
    layout: 'offset-left',
    context: 'CodeTech IT Solutions',
    overview:
      'Full-stack Next.js 16 invoicing and billing application with Prisma ORM schema design for clients, payment terms, recurring schedules, PDF invoice rendering, and Stripe integration.',
    features: [
      'Relational Prisma schema covering Users, Clients, Invoices (DRAFT/SENT/PAID/OVERDUE/CANCELLED), and Recurring schedules.',
      'Credential authentication using NextAuth and bcryptjs password hashing.',
      'Automated PDF invoice generation with @react-pdf/renderer.',
      'Stripe SDK integration and Zod-validated forms.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma ORM', 'SQLite', 'NextAuth', 'Stripe', '@react-pdf/renderer', 'Tailwind CSS'],
    languages: ['TypeScript', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/ZIYADAHMAD17/billing-',
    liveUrl: 'https://billing-tau-seven.vercel.app',
  },
  {
    id: 'dexaz-task-emp',
    repoName: 'dexaz-task-emp',
    index: '06',
    title: 'Dexaz Task & Employee Hub',
    subtitle: 'Internal Workforce, Attendance & Task Portal',
    category: 'Workforce / Ops',
    year: '2026',
    layout: 'offset-right',
    context: 'Dexaz Internship',
    overview:
      'An employee and task management web application featuring dashboards, task tracking, attendance, leave requests, notices, internal messaging, and global search.',
    features: [
      'Dedicated pages for Dashboard, Tasks, Employees, Notices, and Settings.',
      'Attendance tracking and Leave Management workflows.',
      'Internal Messages view and SearchResults page with command-menu (cmdk) support.',
      'Built with Supabase, TanStack React Query, Radix UI, and Vitest test runner.',
    ],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'TanStack Query', 'Radix UI', 'Framer Motion'],
    languages: ['TypeScript', 'CSS', 'HTML', 'JavaScript'],
    githubUrl: 'https://github.com/ZIYADAHMAD17/dexaz-task-emp',
    liveUrl: 'https://dexaz-task-emp.vercel.app',
  },
  {
    id: 'dbms-library',
    repoName: 'DBMS-PROJECT',
    index: '07',
    title: 'Library Management System',
    subtitle: 'Express & MySQL Relational Database Application',
    category: 'DBMS / Backend',
    year: '2026',
    layout: 'index-row',
    context: 'Academic DBMS Project',
    overview:
      'Node.js and Express backend paired with a MySQL relational database (mysql2) providing user signup/authentication with bcrypt password hashing and static HTML/CSS/JS client views.',
    features: [
      'REST API routes (/api/signup and database endpoints) connected via mysql2.',
      'Secure password hashing with bcrypt against a relational LOGIN schema.',
      'Environment-configured Express server with CORS and static frontend delivery.',
    ],
    stack: ['Node.js', 'Express', 'MySQL', 'bcrypt', 'JavaScript', 'HTML', 'CSS'],
    languages: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/ZIYADAHMAD17/DBMS-PROJECT',
  },
  {
    id: 'student-management',
    repoName: 'tamil-project',
    secondaryRepoName: 'tamil-stumng',
    secondaryRepoUrl: 'https://github.com/ZIYADAHMAD17/tamil-stumng',
    index: '08',
    title: 'Student Management System',
    subtitle: 'Multi-Role Academic Portal & Python/MySQL Companion',
    category: 'Full Stack / Python',
    year: '2026',
    layout: 'index-row',
    context: 'Web Portal + Desktop CRUD Suite',
    overview:
      'Dual-interface student management project combining a React 19 + Supabase web portal (Admin, Faculty, Student, and Parent dashboards with attendance tracking) and a Python/Tkinter + MySQL CRUD desktop companion.',
    features: [
      'Role-gated web dashboards for Admin, Faculty, Student, and Parent accounts.',
      'Attendance management module with Recharts visualizations.',
      'Companion Python/Tkinter application backed by mysql-connector-python with login, CRUD, attendance, and results modules.',
    ],
    stack: ['React 19', 'TypeScript', 'Supabase', 'Python', 'Tkinter', 'MySQL', 'Tailwind CSS'],
    languages: ['TypeScript', 'Python', 'PLpgSQL', 'CSS', 'HTML'],
    githubUrl: 'https://github.com/ZIYADAHMAD17/tamil-project',
  },
];

