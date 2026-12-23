export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  periodNote?: string;
  highlights: string[];
  tags: string[];
}

export const PROFILE = {
  name: 'M. Ziyad Ahmad',
  shortName: 'MZA',
  heroLine1: 'M. ZIYAD',
  heroLine2: 'AHMAD',
  role: 'Full Stack Developer | BTech CSE Student',
  headline: 'Building ideas into digital experiences.',
  supportingCopy:
    'Full Stack Developer and Computer Science student exploring the intersection of software engineering, modern web technologies, and creative problem-solving.',
  availability: 'Open to Software & Full Stack Internship Opportunities',
  aboutParagraph:
    'I am a second-year BTech Computer Science and Engineering student at B. S. Abdur Rahman Crescent Institute of Science and Technology. I enjoy building web applications and exploring technologies that turn ideas into practical digital solutions. Through internships, academic projects, and technical certifications, I have been developing my skills in full-stack development, programming, databases, and emerging technologies. I am continuously learning, experimenting, and working toward becoming a capable software developer.',
  college: 'B. S. Abdur Rahman Crescent Institute of Science and Technology',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  educationPeriod: '2024–2028 (Expected)',
  currentYear: 'Second Year',
  location: 'Thanjavur, Tamil Nadu, India',
  email: 'ziyadfayaad@gmail.com',
  phone: '+91 6382939069',
  phoneHref: 'tel:+916382939069',
  githubUrl: 'https://github.com/ZIYADAHMAD17',
  githubUsername: 'ZIYADAHMAD17',
  primaryLiveProject: 'https://relata-crm.vercel.app/',
  linkedInPlaceholder: 'Profile URL coming soon',
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'dexaz',
    company: 'Dexaz',
    role: 'Project Developer Intern',
    period: '2025–2026',
    highlights: [
      'Developing and maintaining full-stack web applications.',
      'Building responsive frontend interfaces.',
      'Implementing backend logic and API integrations.',
      'Designing and managing MySQL databases.',
      'Debugging and optimizing application performance.',
      'Collaborating with team members to deliver scalable solutions.',
    ],
    tags: ['Full Stack', 'Frontend UI', 'REST APIs', 'MySQL', 'Performance'],
  },
  {
    id: 'codetech',
    company: 'CodeTech IT Solutions',
    role: 'Full Stack Development Intern',
    period: 'Internship',
    periodNote: 'Dates unverified — omitted intentionally',
    highlights: [
      'Developed full-stack web applications for practical business use cases.',
      'Built a CRM application for managing customers, contacts, tasks, and business activities.',
      'Developed an Event Management Portal with event creation, registration, and management features.',
      'Implemented a real-time support chat application.',
      'Integrated Supabase for database management, authentication, and backend functionality.',
      'Used GitHub and Vercel for version control and deployment.',
    ],
    tags: ['CRM', 'Event Portal', 'Live Chat', 'Supabase', 'GitHub', 'Vercel'],
  },
];

export const EDUCATION_TIMELINE = [
  {
    year: '2024',
    title: 'Program Commenced',
    detail: 'Enrolled in BTech Computer Science and Engineering at Crescent Institute.',
    status: 'completed' as const,
  },
  {
    year: '2025',
    title: 'Core Foundations & First Internship',
    detail: 'Completed Advanced C++ Training (IIT Bombay Spoken Tutorial) and began Project Developer internship work at Dexaz.',
    status: 'completed' as const,
  },
  {
    year: '2026',
    title: 'Second Year — Active Builder',
    detail: 'Shipped full-stack apps (Relata-CRM, EventSphere, AirGuard, Nexus Support, Billing) and earned certifications across AI/ML, Cloud, Security, Linux, and PostgreSQL.',
    status: 'current' as const,
  },
  {
    year: '2028',
    title: 'Graduation (Expected)',
    detail: 'Completion of Bachelor of Technology in Computer Science and Engineering.',
    status: 'upcoming' as const,
  },
];

