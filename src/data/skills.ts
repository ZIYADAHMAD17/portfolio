export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Web Development'
  | 'Databases'
  | 'Frameworks & Tools'
  | 'Other';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  source: 'Resume' | 'GitHub' | 'Resume & GitHub';
  connections: string[]; // Verified projects, internships, or certs
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All',
  'Programming',
  'Web Development',
  'Databases',
  'Frameworks & Tools',
  'Other',
];

export const SKILLS: SkillItem[] = [
  // Programming (Resume + Repo-verified TypeScript)
  {
    name: 'Python',
    category: 'Programming',
    source: 'Resume & GitHub',
    connections: ['AirGuard', 'Student Management System'],
  },
  {
    name: 'C++',
    category: 'Programming',
    source: 'Resume',
    connections: ['Advanced Cpp Training (IIT Bombay)'],
  },
  {
    name: 'TypeScript',
    category: 'Programming',
    source: 'GitHub',
    connections: ['Relata-CRM', 'EventSphere', 'Nexus Support', 'AirGuard', 'Automated Billing System'],
  },
  {
    name: 'JavaScript',
    category: 'Programming',
    source: 'Resume & GitHub',
    connections: ['Library Management System', 'BITS Pilani Web Certificate', 'Relata-CRM'],
  },

  // Databases (Resume + Repo-verified)
  {
    name: 'MySQL',
    category: 'Databases',
    source: 'Resume & GitHub',
    connections: ['Dexaz Internship', 'Library Management System', 'Student Management System'],
  },
  {
    name: 'PostgreSQL',
    category: 'Databases',
    source: 'Resume & GitHub',
    connections: ['RDBMS PostgreSQL Training (90%)', 'Supabase Projects'],
  },
  {
    name: 'Database Design',
    category: 'Databases',
    source: 'Resume',
    connections: ['Automated Billing System (Prisma)', 'Library Management System', 'Relata-CRM'],
  },
  {
    name: 'Supabase',
    category: 'Databases',
    source: 'GitHub',
    connections: ['Relata-CRM', 'EventSphere', 'Nexus Support', 'Dexaz Task Hub', 'Student Management System'],
  },
  {
    name: 'Prisma ORM',
    category: 'Databases',
    source: 'GitHub',
    connections: ['Automated Billing System'],
  },

  // Web Development (Resume)
  {
    name: 'HTML',
    category: 'Web Development',
    source: 'Resume & GitHub',
    connections: ['BITS Pilani Web Certificate', 'Library Management System'],
  },
  {
    name: 'CSS',
    category: 'Web Development',
    source: 'Resume & GitHub',
    connections: ['BITS Pilani Web Certificate', 'Library Management System'],
  },
  {
    name: 'Front-End Development',
    category: 'Web Development',
    source: 'Resume & GitHub',
    connections: ['Relata-CRM', 'EventSphere', 'Nexus Support', 'Dexaz Internship'],
  },
  {
    name: 'Back-End Development',
    category: 'Web Development',
    source: 'Resume & GitHub',
    connections: ['AirGuard (FastAPI)', 'Library Management System (Express)', 'Dexaz Internship'],
  },
  {
    name: 'Full Stack Development',
    category: 'Web Development',
    source: 'Resume & GitHub',
    connections: ['CodeTech IT Solutions', 'Dexaz Internship', 'Relata-CRM', 'EventSphere'],
  },

  // Frameworks & Tools (Verified directly from GitHub package.json / requirements.txt / internships)
  {
    name: 'React',
    category: 'Frameworks & Tools',
    source: 'GitHub',
    connections: ['Relata-CRM', 'EventSphere', 'Nexus Support', 'AirGuard', 'Dexaz Task Hub'],
  },
  {
    name: 'Next.js',
    category: 'Frameworks & Tools',
    source: 'GitHub',
    connections: ['Automated Billing System'],
  },
  {
    name: 'Tailwind CSS',
    category: 'Frameworks & Tools',
    source: 'GitHub',
    connections: ['Relata-CRM', 'EventSphere', 'AirGuard', 'Automated Billing System'],
  },
  {
    name: 'FastAPI',
    category: 'Frameworks & Tools',
    source: 'GitHub',
    connections: ['AirGuard'],
  },
  {
    name: 'Node.js & Express',
    category: 'Frameworks & Tools',
    source: 'GitHub',
    connections: ['Library Management System'],
  },
  {
    name: 'Scikit-learn & Pandas',
    category: 'Frameworks & Tools',
    source: 'GitHub',
    connections: ['AirGuard', 'AWS ML Foundations', 'Microsoft AI & ML'],
  },
  {
    name: 'GitHub & Vercel',
    category: 'Frameworks & Tools',
    source: 'Resume & GitHub',
    connections: ['CodeTech IT Solutions', '5 Live Vercel Deployments'],
  },

  // Other (Resume)
  {
    name: 'Problem Solving',
    category: 'Other',
    source: 'Resume',
    connections: ['Full-Stack Architecture', 'Data Analysis & Debugging'],
  },
  {
    name: 'Adaptive Learning',
    category: 'Other',
    source: 'Resume',
    connections: ['8 Verified Certifications across AI, Web, Security & Systems'],
  },
  {
    name: 'Quick Learner',
    category: 'Other',
    source: 'Resume',
    connections: ['Multi-stack Delivery (React, Next.js, FastAPI, Express, Python)'],
  },
  {
    name: 'Photography',
    category: 'Other',
    source: 'Resume',
    connections: ['Visual Composition & Editorial Eye'],
  },
  {
    name: 'Prompt Engineering',
    category: 'Other',
    source: 'Resume',
    connections: ['AI-assisted Workflows & Prototyping'],
  },
];

