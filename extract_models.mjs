import fs from 'fs';

// Let's create the portfolio data directly from our extracted app code.
// Let's verify all arrays from app_code_pretty.js:
// Om: Nav items
// fg: Core technologies
// og: About bio paragraphs
// rg: About 4 pillars
// dg: Skills categories
// Am: Growth path
// hg: Experience items
// mg: Education items
// vg: Workflow steps
// yg: Smaller projects
// gg: GitHub built items
// _g: Major projects with full case studies

const portfolioDataTs = `export interface NavItem {
  href: string;
  label: string;
}

export interface SkillPillar {
  title: string;
  text: string;
}

export interface SkillCategory {
  title: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  org: string;
  place: string;
  badge: string;
  current: boolean;
  points: string[];
}

export interface EducationItem {
  degree: string;
  school: string;
  years: string;
}

export interface WorkflowStep {
  title: string;
  text: string;
}

export interface SmallerProject {
  name: string;
  text: string;
}

export interface CaseStudySection {
  title: string;
  body?: string;
  bullets?: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  featured?: boolean;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  highlights: string[];
  github?: string;
  liveUrl?: string;
  caseStudy: CaseStudySection[];
}

export const NAV_ITEMS: NavItem[] = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' }
];

export const CORE_TECH: string[] = [
  '.NET',
  'C#',
  'ASP.NET Core',
  'REST APIs',
  'PostgreSQL',
  'SQL'
];

export const BIO_PARAGRAPHS: string[] = [
  "I'm a software engineer focused on building reliable, maintainable and business-oriented applications with the .NET ecosystem.",
  "My strongest area is backend and full-stack development using C#, ASP.NET Core, Entity Framework Core, REST APIs and relational databases. I enjoy turning business requirements into practical software, working through authentication, database design, APIs, business logic and application structure that can grow.",
  "I keep learning modern development practices and exploring emerging technologies."
];

export const SKILL_PILLARS: SkillPillar[] = [
  { title: '.NET Development', text: 'C#, ASP.NET Core and MVC applications.' },
  { title: 'Backend Engineering', text: 'Layered, maintainable application structure.' },
  { title: 'REST API Development', text: 'Secure, well-structured API endpoints.' },
  { title: 'Database Design', text: 'PostgreSQL and SQL Server with EF Core.' }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { title: 'backend', items: ['C#', '.NET', 'ASP.NET Core', 'ASP.NET Core MVC', 'REST APIs', 'Entity Framework Core', 'LINQ'] },
  { title: 'database', items: ['PostgreSQL', 'SQL Server', 'SQL'] },
  { title: 'architecture', items: ['Dependency Injection', 'Repository Pattern', 'JWT Authentication', 'Role-Based Access Control', 'MVC Architecture'] },
  { title: 'frontend', items: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'] },
  { title: 'tools', items: ['Git', 'GitHub'] },
  { title: 'basic', items: ['Java'] }
];

export const GROWTH_PATH: string[] = [
  'Learning',
  'Real Projects',
  'Professional Engineering',
  'Software Development'
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Junior Software Engineer',
    org: 'Hats Off Solutions',
    place: 'Gandhinagar / Ahmedabad, Gujarat, India',
    badge: 'Current role',
    current: true,
    points: [
      'Developing business applications with .NET and C#, with a focus on backend and REST API development.',
      'Building database-driven applications and enterprise workflows on maintainable architecture.',
      'Debugging, shipping features and following modern software development practices.'
    ]
  },
  {
    role: 'Trainee Software Engineer',
    org: 'Unique IT Solution',
    place: 'Ahmedabad, India',
    badge: 'Earlier role',
    current: false,
    points: [
      'Worked with HTML, CSS, JavaScript and .NET on real application work.',
      'Used the repository pattern and clean project structure with PostgreSQL and SQL Server.',
      'Built RESTful APIs and collaborated with senior developers on scalable applications.'
    ]
  }
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'Parul University, Vadodara',
    years: '2025 – 2027'
  },
  {
    degree: 'Bachelor of Science in Information Technology',
    school: 'Saurashtra University, Rajkot',
    years: '2022 – 2025'
  }
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  { title: 'Understand Requirement', text: 'Clarify the business problem and who uses the system.' },
  { title: 'Design Architecture', text: 'Choose a layered structure that stays easy to change.' },
  { title: 'Build Backend', text: 'Controllers, services and repositories in C# and ASP.NET Core.' },
  { title: 'Design Database', text: 'Model relationships in PostgreSQL or SQL Server.' },
  { title: 'Implement APIs / Logic', text: 'Turn business rules into tested, readable code.' },
  { title: 'Authentication & Validation', text: 'JWT, role-based access and input validation.' },
  { title: 'Testing & Debugging', text: 'Reproduce, isolate and fix issues properly.' },
  { title: 'Deployment / Delivery', text: 'Hand over a working, documented feature.' }
];

export const SMALLER_PROJECTS: SmallerProject[] = [
  { name: 'Send WhatsApp Notification', text: 'A project for sending WhatsApp notifications.' },
  { name: 'Darshan University Clone', text: 'A front-end clone of a university website.' },
  { name: 'Snake Game', text: 'The classic Snake game.' },
  { name: 'Tic-Tac-Toe Game', text: 'The classic two-player Tic-Tac-Toe game.' },
  { name: 'Calculator', text: 'A calculator application.' }
];

export const GITHUB_BUILT_ITEMS: string[] = [
  'Logistic Management',
  'Iscon Gathiya Management System',
  'Send WhatsApp Notification',
  'Darshan University Clone',
  'Snake Game',
  'Tic-Tac-Toe',
  'Calculator'
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/Sakhiya-Vishrut',
  linkedin: 'https://www.linkedin.com/in/vishrut-sakhiya/',
  email: 'sakhiyavishrut.me@gmail.com',
  phone: '+91 7573008353',
  phoneTel: 'tel:+917573008353',
  location: 'Ahmedabad, Gujarat, India',
  resume: '/resume/Vishrut-Sakhiya-Resume.pdf'
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'Logistic Management',
    name: 'Logistic Management',
    subtitle: 'Transport & Logistics Management System',
    featured: true,
    description: 'A full-stack transportation management system for logistics companies to manage vehicles, drivers, freights and invoices.',
    problem: 'Logistics companies juggle vehicles, drivers, freight and billing across scattered records. Logistic Management brings these workflows into one secure, database-driven system.',
    features: [
      'Vehicle, driver and freight management',
      'Invoice management and invoice generation',
      'Freight memo and labour payment management',
      'Secure JWT authentication',
      'Automated email notifications'
    ],
    stack: [
      'ASP.NET Core MVC',
      'Entity Framework Core',
      'PostgreSQL',
      'JWT Authentication',
      'QuestPDF',
      'C#',
      'SMTP'
    ],
    highlights: [
      'Dependency Injection',
      'Repository Pattern',
      'Modular architecture',
      'PDF / document generation'
    ],
    github: SOCIAL_LINKS.github,
    caseStudy: [
      {
        title: 'Overview',
        body: 'Logistic Management is a full-stack web application built with ASP.NET Core MVC for logistics companies. It covers the day-to-day records of a transport business — vehicles, drivers, freights and invoices — in a single system.'
      },
      {
        title: 'Architecture',
        body: "A layered design keeps responsibilities separate: controllers handle requests, services hold business logic, repositories wrap data access and Entity Framework Core talks to PostgreSQL. Dependencies are wired through ASP.NET Core's built-in Dependency Injection."
      },
      {
        title: 'Authentication',
        body: 'Access is protected with JWT authentication, so only signed-in users can reach business data and workflows.'
      },
      {
        title: 'Modules',
        bullets: [
          'Vehicle management',
          'Driver management',
          'Freight management',
          'Freight memo',
          'Labour payment management',
          'Invoice management'
        ]
      },
      {
        title: 'Database',
        body: 'PostgreSQL stores the business data, accessed through Entity Framework Core and the repository pattern so queries stay out of controllers.'
      },
      {
        title: 'Notifications',
        body: 'Automated email notifications are sent over SMTP using a Gmail SMTP integration.'
      },
      {
        title: 'Document Generation',
        body: 'Invoices and related documents are generated as PDFs with QuestPDF.'
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Repository pattern to isolate data access and keep controllers thin.',
          'Dependency Injection for loosely coupled, replaceable services.',
          'Modular structure so each business area can evolve independently.',
          'JWT-based authentication for secure access to business workflows.'
        ]
      }
    ]
  },
  {
    id: 'iscon-gathiya',
    name: 'Iscon Gathiya Management System',
    subtitle: 'Attendance & branch operations',
    description: 'A web-based management system for employee attendance, branch operations and secure user authentication.',
    problem: 'Branch-based businesses need attendance and operations tracked in one place with access limited by role.',
    features: [
      'Employee attendance',
      'Branch management',
      'Role-based access control',
      'JWT authentication with custom middleware'
    ],
    stack: [
      '.NET Core MVC',
      'C#',
      'Entity Framework Core',
      'PostgreSQL',
      'JWT Authentication',
      'LINQ',
      'HTML',
      'CSS',
      'JavaScript',
      'Bootstrap'
    ],
    highlights: [
      'Custom AuthManager middleware',
      'Dependency Injection',
      'LINQ-based data operations',
      'Maintainable project structure'
    ],
    github: SOCIAL_LINKS.github,
    caseStudy: [
      {
        title: 'Overview',
        body: 'A web-based system for managing employee attendance and branch operations, with secure authentication and database management.'
      },
      {
        title: 'Authentication',
        body: 'JWT authentication combined with a custom AuthManager middleware enforces role-based access control across the application.'
      },
      {
        title: 'Functionality',
        bullets: [
          'Employee attendance',
          'Branch management',
          'User authentication',
          'Role-based access control',
          'Database management'
        ]
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Custom middleware for centralised authentication.',
          'Dependency Injection for a scalable backend.',
          'LINQ for readable data operations with Entity Framework Core.',
          'A maintainable project structure.'
        ]
      }
    ]
  },
  {
    id: 'draw-management',
    name: 'Draw Management System',
    subtitle: 'Companies, members & draw schemes',
    description: 'A management platform for companies, members, users and draw schemes with automated winner selection and EMI handling.',
    problem: 'Running draw schemes by hand makes winner selection, eligibility checks and monthly instalments error-prone.',
    features: [
      'Random winner selection with eligibility validation',
      'Member-to-scheme assignment',
      'Monthly EMI generation',
      'Instalment receipt generation'
    ],
    stack: [
      '.NET Core MVC',
      'C#',
      'Entity Framework Core',
      'PostgreSQL',
      'JWT Authentication',
      'LINQ',
      'HTML',
      'CSS',
      'JavaScript',
      'Bootstrap'
    ],
    highlights: [
      'Business logic implementation',
      'Automated winner selection',
      'Database relationships',
      'Maintainable MVC architecture'
    ],
    github: SOCIAL_LINKS.github,
    caseStudy: [
      {
        title: 'Overview',
        body: 'A management platform covering company, member, user, scheme and draw scheme management.'
      },
      {
        title: 'Functionality',
        bullets: [
          'Company, member, user and scheme management',
          'Draw scheme management',
          'Random winner selection',
          'Eligibility validation',
          'Member-to-scheme assignment',
          'Monthly EMI generation',
          'Installment receipt generation',
          'Soft delete and validation'
        ]
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Business rules for eligibility and winner selection implemented in code.',
          'Relational modelling of companies, members and schemes.',
          'Authentication on top of a maintainable MVC architecture.',
          'Soft delete to preserve records.'
        ]
      }
    ]
  }
];
`;

fs.writeFileSync('src/app/models/portfolio.models.ts', portfolioDataTs, 'utf8');
console.log('Saved src/app/models/portfolio.models.ts');
