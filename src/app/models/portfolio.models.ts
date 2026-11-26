export interface NavItem {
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
  link?: string;
}

export interface CaseStudySection {
  title: string;
  icon?: string;
  body?: string;
  bullets?: string[];
}

export interface ProjectImage {
  url: string;
  caption: string;
  tag: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  featured?: boolean;
  tag?: string;
  description: string;
  problem: string;
  features: string[];
  stack: string[];
  highlights: string[];
  imageUrl?: string;
  galleryTitle?: string;
  images?: ProjectImage[];
  github?: string;
  liveUrl?: string;
  caseStudy: CaseStudySection[];
}

export const NAV_ITEMS: NavItem[] = [
  { href: '#top', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' }
];

export const CORE_TECH: string[] = [
  '.NET',
  'C#',
  'ASP.NET Core',
  'REST APIs',
  'PostgreSQL',
  'SQL Server',
  'Angular'
];

export const BIO_PARAGRAPHS: string[] = [
  "I'm a Full Stack Developer & Software Engineer focused on architecting and delivering reliable, scalable, and maintainable enterprise software using the .NET ecosystem and modern web & mobile technologies.",
  "My expertise spans backend engineering with C#, ASP.NET Core, Entity Framework Core, RESTful APIs, PostgreSQL, and SQL Server, alongside frontend development in Angular, TypeScript, and native Android application development.",
  "I excel at translating complex business requirements into high-performance software, architecting clean domain structures, enforcing robust authentication and validation, and engineering software built to scale."
];

export const SKILL_PILLARS: SkillPillar[] = [
  { title: '.NET & Full Stack', text: 'C#, ASP.NET Core MVC, Web API and modern frontend frameworks.' },
  { title: 'Backend Engineering', text: 'Clean Architecture, Repository Pattern, and scalable microservices.' },
  { title: 'REST API & Security', text: 'Secure JWT endpoints, custom middleware, and role-based access control.' },
  { title: 'Database Design', text: 'PostgreSQL, SQL Server, query optimization, and EF Core migrations.' }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'backend',
    items: [
      'C#',
      '.NET 8 / .NET 9',
      'ASP.NET Core',
      'ASP.NET Core MVC',
      'Web API',
      'REST APIs',
      'Entity Framework Core',
      'LINQ',
      'Dapper',
      'QuestPDF'
    ]
  },
  {
    title: 'database',
    items: [
      'PostgreSQL',
      'SQL Server',
      'SQL',
      'Database Normalization',
      'Stored Procedures',
      'Indexing & Optimization',
      'EF Core Migrations'
    ]
  },
  {
    title: 'architecture',
    items: [
      'Clean Architecture',
      'Repository Pattern',
      'Unit of Work',
      'Dependency Injection',
      'JWT Authentication',
      'Role-Based Access Control',
      'Custom Middleware',
      'MVC Pattern',
      'SOLID Principles'
    ]
  },
  {
    title: 'frontend',
    items: [
      'Angular',
      'TypeScript',
      'HTML5',
      'CSS3 / SCSS',
      'JavaScript (ES6+)',
      'Bootstrap',
      'Responsive UI Design',
      'Web APIs Integration'
    ]
  },
  {
    title: 'mobile',
    items: [
      'Android Development',
      'Java',
      'Android SDK',
      'Android Studio',
      'XML Layouts',
      'SQLite / Room',
      'REST API Integration',
      'Material Design'
    ]
  },
  {
    title: 'tools & cloud',
    items: [
      'Git',
      'GitHub',
      'Visual Studio',
      'VS Code',
      'Postman',
      'SMTP Email Integration',
      'IIS Deployment',
      'Docker Basics'
    ]
  }
];

export const GROWTH_PATH: string[] = [
  'Foundation & Architecture',
  'Real-World Enterprise Systems',
  'Full Stack & Mobile Development',
  'Professional Software Engineering'
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Junior Software Engineer',
    org: 'Hats Off Solutions',
    place: 'Gandhinagar / Ahmedabad, Gujarat, India',
    badge: 'Current role',
    current: true,
    points: [
      'Developing and maintaining enterprise business applications utilizing .NET, C#, and ASP.NET Core with a strong emphasis on backend architecture and REST API development.',
      'Building database-driven workflows, implementing Entity Framework Core with PostgreSQL and SQL Server on maintainable, decoupled architectures.',
      'Designing and deploying secure role-based authentication, debugging production issues, and shipping reliable client-facing features adhering to modern software engineering standards.'
    ]
  },
  {
    role: 'Trainee Software Engineer',
    org: 'Unique IT Solution',
    place: 'Ahmedabad, Gujarat, India',
    badge: 'Earlier role',
    current: false,
    points: [
      'Developed and tested web application modules using HTML, CSS, JavaScript, and the .NET framework in active development workflows.',
      'Implemented the repository pattern and structured data access layers connecting PostgreSQL and SQL Server databases.',
      'Constructed RESTful API endpoints, validated inputs, and collaborated with senior engineers on application scalability and performance optimization.'
    ]
  },
  {
    role: 'Android Developer',
    org: 'Mobile Application Engineering',
    place: 'Ahmedabad / Rajkot, Gujarat, India',
    badge: 'Mobile role',
    current: false,
    points: [
      'Engineered native Android mobile applications with Java, XML layouts, and modern Android SDK components in Android Studio.',
      'Integrated RESTful APIs, executed asynchronous JSON network requests, and handled persistent local storage using SQLite and Room databases.',
      'Applied Material Design guidelines to deliver responsive, user-friendly mobile interfaces adapted for diverse Android screen densities and resolutions.',
      'Diagnosed and resolved lifecycle state issues, monitored background tasks, and performed rigorous device testing for maximum stability.'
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
  { title: 'Understand Requirement', text: 'Clarify the business problem, identify stakeholders, and define functional requirements.' },
  { title: 'Design Architecture', text: 'Select layered structures, repository boundaries, and clean patterns that remain easy to scale.' },
  { title: 'Build Backend', text: 'Implement robust controllers, business services, and repositories in C# and ASP.NET Core.' },
  { title: 'Design Database', text: 'Model normalized relational schemas with primary/foreign keys in PostgreSQL or SQL Server.' },
  { title: 'Implement APIs / Logic', text: 'Translate business requirements into secure, clean, and thoroughly tested API endpoints.' },
  { title: 'Authentication & Validation', text: 'Enforce JWT authentication, role-based access control, and strict request validation.' },
  { title: 'Testing & Debugging', text: 'Isolate edge cases, inspect logs, reproduce issues, and verify stability across environments.' },
  { title: 'Deployment / Delivery', text: 'Deliver documented, production-ready applications with seamless build pipelines.' }
];

export const SMALLER_PROJECTS: SmallerProject[] = [
  { name: 'Send WhatsApp Notification', text: 'Automated utility for dispatching structured WhatsApp messages with out use WhatsApp API.' },
  { name: 'E-Commerce Application (Android)', text: 'Native Android shopping application engineered in Java & Android SDK with interactive product catalogs and shopping cart workflows.' },
  { name: 'OTT Player (Android)', text: 'Native Android media streaming application featuring custom video player controls, channel playlists, and responsive Material UI.' },
  { name: 'Darshan University Clone', text: 'Responsive frontend clone of an academic institution portal with modern styling and navigation.' },
  { name: 'Snake & Tic-Tac-Toe Games', text: 'Interactive web games built with JavaScript, canvas rendering, and dynamic turn/score tracking algorithms.' }
];

export const GITHUB_BUILT_ITEMS: string[] = [
  'WhatshapMassageSend',
  'E-commerce-application-design',
  'OTT-player',
  'Darshan-Univesity',
  'SNAKE-GAME',
  'TIC---TAC---TOE-GAME',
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
    id: 'lucy-ai',
    name: 'LUCY AI',
    subtitle: 'Autonomous AI Voice Assistant & Desktop Automation System',
    featured: true,
    tag: 'Flagship AI',
    description: 'An advanced AI desktop assistant built with .NET 10 and C# WPF, featuring real-time Whisper speech recognition, System.Speech synthesis, local Ollama LLM intelligence (phi4, llama3.2), holographic UI, and automated desktop commands.',
    problem: 'Desktop users and developers need a hands-free, intelligent assistant that can listen to voice prompts, interact with local OS workflows, execute automation scripts, and integrate generative AI without latency or complex manual steps.',
    features: [
      'Continuous real-time speech recognition via Whisper and voice command parsing',
      'Natural audio speech synthesis response via System.Speech engine',
      'Local LLM inference via Ollama (phi4, llama3.2) for intelligent, private dialogue',
      'Desktop automation (launching applications, web searches, file management, system tasks)',
      'Holographic animated interface built with WPF adhering to the MVVM pattern',
      'Contextual conversation memory, audio troubleshooting pipelines, and rolling Serilog diagnostics'
    ],
    stack: [
      'C#',
      '.NET 10.0',
      'WPF',
      'CommunityToolkit.Mvvm',
      'Ollama (phi4 / llama3.2)',
      'System.Speech',
      'Whisper STT',
      'Serilog',
      'Dependency Injection'
    ],
    highlights: [
      'Asynchronous Event-Driven Voice Architecture',
      'Sub-second Speech Processing Pipeline',
      'Local Ollama AI Inference (phi4 / llama3.2)',
      'MVVM Architecture with CommunityToolkit'
    ],
    github: 'https://github.com/Sakhiya-Vishrut/LUCY-AI',
    imageUrl: '/projects/lucy/lucy-main.jpg',
    galleryTitle: 'Live System UI & Holographic Core',
    images: [
      {
        url: '/projects/lucy/lucy-main.jpg',
        caption: 'LUCY AI Holographic OS (.NET 10 & WPF) — Telemetry dashboard with active CPU/RAM monitoring, 3D particle core, and modular voice navigation.',
        tag: 'Main Interface'
      },
      {
        url: '/projects/lucy/lucy-speaking.jpg',
        caption: 'Voice Assistant Workspace — Continuous speech synthesis engine, multi-module system sidebar, and active AI conversation states.',
        tag: 'Speaking State'
      },
      {
        url: '/projects/lucy/lucy-listening.jpg',
        caption: 'Jarvis Voice OS Engine — Continuous speech engine running local Ollama phi4 inference with sub-second wake word response.',
        tag: 'Listening State'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'LUCY AI is an innovative desktop artificial intelligence assistant engineered in C# and .NET 10. Designed for hands-free productivity and futuristic human-computer interaction, it unifies real-time speech recognition, conversational LLM processing, voice audio synthesis, and automated operating system controls into a cohesive desktop application.'
      },
      {
        title: 'Core Architecture',
        body: 'The project implements a decoupled architecture composed of four primary layers: the Voice Pipeline (audio capture, speech recognition, and audio synthesis), the Intent & Command Engine (grammar matching and prompt structuring), the AI Brain (Ollama local inference and RESTful cloud LLMs), and the WPF Presentation Layer (holographic UI and real-time status telemetry).'
      },
      {
        title: 'Voice & Speech Pipeline',
        bullets: [
          'Automatic audio input device detection and volume threshold configuration.',
          'Custom wake-phrase detection ("Lucy") and hands-free conversational listening loops.',
          'High-fidelity SpeechSynthesizer integration for natural spoken responses.',
          'Sub-second turnaround time from voice command to spoken audio feedback.'
        ]
      },
      {
        title: 'Desktop Automation Engine',
        bullets: [
          'Process execution dispatcher for opening applications, tools, and system utilities.',
          'Automated web browser querying and dynamic URL navigation.',
          'System management routines including volume adjustments and window controls.',
          'Modular command registration enabling quick expansion of new voice intents.'
        ]
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Asynchronous task scheduling (async/await) ensures the holographic UI stays fluid at 60 FPS during AI inference.',
          'Modular provider pattern allows seamless switching between local Ollama models (phi4/llama3.2) and cloud LLM endpoints.',
          'Structured logging with rolling Serilog log files in a dedicated Logs directory for live diagnostics.',
          'Graceful degradation to offline fallback voice commands when internet connectivity is interrupted.'
        ]
      }
    ]
  },
  {
    id: 'iscon-gathiya',
    name: 'ISconGathiya',
    subtitle: 'Multi-Branch Restaurant Operations & Employee Attendance System',
    featured: true,
    tag: 'Enterprise System',
    description: 'A comprehensive web-based management platform for multi-branch restaurant operations, real-time employee attendance tracking with QR codes, shift scheduling, ClosedXML payroll export, and role-based administrative control.',
    problem: 'Managing staff attendance, shift timings, branch inventory, and role privileges across multiple physical restaurant branches manually resulted in operational discrepancies and delayed payroll calculation.',
    features: [
      'Multi-branch employee attendance logging with QR code clock-in and precise shift tracking',
      'Role-based access control (Admin, Branch Manager, Staff Members) via custom AuthManager middleware',
      'Automated payroll preparation and shift calculation summaries exported to Excel with ClosedXML',
      'Dynamic receipt and voucher generation via iText7 PDF library',
      'Centralized PostgreSQL database storing cross-branch records with Entity Framework Core',
      'Responsive management dashboard built with Bootstrap 5 and ASP.NET Core MVC'
    ],
    stack: [
      'ASP.NET Core MVC',
      'C# (.NET 8.0)',
      'Entity Framework Core',
      'PostgreSQL',
      'JWT Authentication',
      'AuthManager Middleware',
      'QRCoder',
      'ClosedXML',
      'iText7',
      'Bootstrap 5'
    ],
    highlights: [
      'Custom AuthManager Middleware',
      'QR Code Attendance Clock-in',
      'ClosedXML Payroll & Shift Export',
      'Clean Layered Architecture with Unit of Work'
    ],
    github: 'https://github.com/Sakhiya-Vishrut/IsconGathiya',
    imageUrl: '/projects/iscon-gathiya/employee-details.jpg',
    galleryTitle: 'Live Enterprise Portal & Operations UI',
    images: [
      {
        url: '/projects/iscon-gathiya/employee-details.jpg',
        caption: 'Employee Profile Details Modal — Real-time staff record viewer featuring Overview, Contact, Employment, and Documents tabs with branch and active status indicators.',
        tag: 'Employee Profile'
      },
      {
        url: '/projects/iscon-gathiya/attendance-list.jpg',
        caption: 'Branch Attendance Tracking — Live Present List segmented by branch and Day/Night shift toggles with instant search filtering and one-click employee sign-out.',
        tag: 'Attendance Tracker'
      },
      {
        url: '/projects/iscon-gathiya/employee-directory.jpg',
        caption: 'Centralized Employee Directory — Multi-criteria filtering across State, City, Shift, Branch, Name, and Staff ID with color-coded Day/Night shift rows and CRUD controls.',
        tag: 'Employee Directory'
      },
      {
        url: '/projects/iscon-gathiya/branch-management.jpg',
        caption: 'Multi-Branch Operations Ledger — Centralized store directory managing physical locations across Changodar, Chotila, Makarba, Vadodara, Gandhinagar, and more.',
        tag: 'Branch Directory'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'The ISconGathiya Management System is an enterprise management platform created to streamline operations across distributed restaurant branches. It unifies attendance recording, shift assignments, and branch administrative oversight into a secure, single-pane web solution.'
      },
      {
        title: 'Authentication & Security',
        body: 'Security is anchored by JSON Web Tokens (JWT) combined with a custom AuthManager middleware component. Every incoming HTTP request is intercepted to validate token claims, branch identity, and role permissions before access is granted to sensitive endpoints.'
      },
      {
        title: 'Core Functional Modules',
        bullets: [
          'Branch management module for adding, updating, and monitoring physical locations.',
          'QR Code-based employee attendance ledger with clock-in/clock-out timestamps and status filters.',
          'Role-based authorization segregating central headquarters from local store managers.',
          'Reporting views aggregating daily, weekly, and monthly attendance summaries exported with ClosedXML.'
        ]
      },
      {
        title: 'Database Architecture',
        body: 'PostgreSQL provides robust persistence via Entity Framework Core code-first migrations. The schema models branch-to-employee hierarchies with cascade protection, automated timestamp triggers, and indexed queries for instant dashboard loading.'
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Custom middleware centralization keeps controllers clean and eliminates repetitive auth checks.',
          'Repository pattern abstracts data access across Common, Data, Domain, and Service layers.',
          'Type-safe LINQ queries prevent SQL injection and ensure compile-time verification.',
          'Integrated QRCoder for instant physical badge scanning at store branches.'
        ]
      }
    ]
  },
  {
    id: 'ca-web',
    name: 'CA-Web',
    subtitle: 'Chartered Accountant Web Portal & Financial Practice Management',
    featured: false,
    tag: 'Financial Portal',
    description: 'An enterprise Server-Side Rendered (SSR) web portal engineered in Angular 21 for Chartered Accountant firms, featuring dedicated modules for GST compliance, Income Tax (ITR), Audit & Assurance, Corporate Advisory, Litigation, and automated client inquiry dispatch with EmailJS.',
    problem: 'Chartered Accountant firms manage hundreds of corporate and individual clients with strict statutory filing deadlines, fragmented client inquiries, and complex compliance services that required a modern, SEO-optimized advisory portal.',
    features: [
      'Built with Angular 21 utilizing Server-Side Rendering (@angular/ssr) for lightning-fast loads and SEO',
      'Comprehensive service divisions: GST Services, Income Tax Planning, Audit & Assurance, Litigation, Corporate Advisory',
      'Interactive client inquiry and consultation booking pipeline with asynchronous EmailJS integration',
      'SweetAlert2 interactive validation dialogs for client form submissions',
      'Modern responsive design with Bootstrap 5, Bootstrap Icons, and smooth AOS scroll animations',
      'Reactive state management and clean component architecture using modern Angular signals and RxJS'
    ],
    stack: [
      'Angular 21',
      'TypeScript',
      'Angular SSR (@angular/ssr)',
      'Bootstrap 5 & Icons',
      'RxJS',
      'SweetAlert2',
      'AOS Animations',
      'EmailJS (@emailjs/browser)',
      'HTML5 / CSS3'
    ],
    highlights: [
      'Angular 21 Server-Side Rendering (SSR)',
      'Automated Client Email Dispatch via EmailJS',
      'SweetAlert2 Interactive User Feedback',
      'Modular Financial Advisory Practice Divisions'
    ],
    github: SOCIAL_LINKS.github,
    liveUrl: 'https://www.saiyedassociates.com',
    imageUrl: '/projects/ca-web/hero-portal.jpg',
    galleryTitle: 'Live Angular 21 SSR Advisory Portal',
    images: [
      {
        url: '/projects/ca-web/hero-portal.jpg',
        caption: 'Saiyed & Associates Advisory Landing Page — Server-Side Rendered (SSR) Angular 21 financial portal featuring gold-accent navigation, interactive hero carousel, and practice highlights.',
        tag: 'Portal Hero'
      },
      {
        url: '/projects/ca-web/tax-services.jpg',
        caption: 'Income Tax & Audit Advisory Modules — Structured service showcase covering ITR Filing (AIS/26AS matching), Tax Planning, TDS Retainers (Forms 24Q/26Q/27Q), Section 44AB Tax Audits, Scrutiny Defense, and Corporate MAT/DTAA Consultancy.',
        tag: 'Tax & Audit'
      },
      {
        url: '/projects/ca-web/gst-workflow.png',
        caption: 'GST Compliance Process Timeline — Step-by-step GST return pipeline illustrating invoice verification, GSTR-2B ITC reconciliations, liability estimation, and GSTR-1/GSTR-3B filing.',
        tag: 'GST Workflow'
      },
      {
        url: '/projects/ca-web/office-locator.jpg',
        caption: 'Interactive Office Locator & Client Connect — Embedded Google Maps integration pinpointing the Ahmedabad advisory office alongside one-click directions and Contact FAQ support.',
        tag: 'Office Locator'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'CA-Web is an enterprise web portal engineered specifically for Chartered Accountant firms to present their professional advisory services, streamline client consultation inquiries, and automate statutory compliance communication with corporate and individual taxpayers.'
      },
      {
        title: 'Angular 21 SSR Architecture',
        body: 'Engineered with Angular 21 and the modern @angular/ssr package backed by Express. Server-Side Rendering delivers pre-rendered HTML to client browsers, achieving sub-second initial paint times, stellar Core Web Vitals, and optimal search engine discoverability for statutory tax advisory terms.'
      },
      {
        title: 'Specialized Practice Divisions',
        bullets: [
          'GST Service Module: GST registrations, monthly/quarterly return filings (GSTR-1, GSTR-3B), and input tax credit reconciliations.',
          'Income Tax Planning: ITR filing for individuals and corporate entities, TDS calculations, and advance tax planning.',
          'Audit & Assurance: Statutory company audits, internal operational audits, and compliance certifications.',
          'Corporate Advisory & Litigation: Representation before tax authorities, appeals, and company law advisory.'
        ]
      },
      {
        title: 'Client Inquiry & Email Pipeline',
        body: 'Client inquiry workflows are powered by direct @emailjs/browser integration, allowing clients to submit consultation requests that are routed directly to the firm\'s partners. Submissions are validated reactively and paired with SweetAlert2 interactive modals for instant visual feedback.'
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Component modularity cleanly decouples each service division (Advisory, Audit, GST, Income Tax, Litigation).',
          'Angular Router with pre-loading guarantees smooth, instantaneous navigation without page reloads.',
          'AOS (Animate on Scroll) provides elegant entrance animations for section cards and compliance roadmaps.',
          'Mobile-first responsive styling with Bootstrap 5 ensures seamless accessibility across all smartphone and tablet devices.'
        ]
      }
    ]
  },
  {
    id: 'nopcommerce-project',
    name: 'nopCommerce E-Commerce Platform',
    subtitle: 'Enterprise Multi-Store E-Commerce & Custom Plugin Architecture',
    featured: false,
    tag: 'E-Commerce Solution',
    description: 'A scalable, enterprise-grade e-commerce application developed on the nopCommerce .NET framework, customized with tailored payment provider plugins (Razorpay, Stripe), automated inventory synchronization, and multi-store catalog management.',
    problem: 'Standard e-commerce templates lack enterprise customization for specialized B2B pricing tiers, regional payment providers, warehouse stock replenishment, and multi-store inventory synchronizations.',
    features: [
      'Custom nopCommerce plugin development in .NET adhering to onion architecture',
      'Multi-store catalog management with category-specific pricing, attributes, and tiered discounts',
      'Payment gateway integration with custom webhooks, Razorpay, and Stripe payment processing',
      'Automated order lifecycle management with instant customer invoice notifications',
      'High-performance product filtering using LINQ queries and distributed caching layers',
      'REST API endpoints for ERP systems and companion mobile shopping applications'
    ],
    stack: [
      'nopCommerce (.NET 8.0)',
      'ASP.NET Core',
      'C#',
      'Entity Framework Core',
      'SQL Server / PostgreSQL',
      'Custom Plugin Architecture',
      'Razor / ViewComponents',
      'Razorpay & Stripe',
      'REST APIs',
      'LINQ'
    ],
    highlights: [
      'Modular Plugin Architecture',
      'Inversion of Control & Dependency Injection',
      'Event-Driven Order Processing Consumers',
      'High-Volume Product Catalog Optimization'
    ],
    github: SOCIAL_LINKS.github,
    imageUrl: '/projects/nopcommerce/storefront-featured.jpg',
    galleryTitle: 'Live Storefront & Enterprise Admin Console',
    images: [
      {
        url: '/projects/nopcommerce/storefront-featured.jpg',
        caption: 'E-Commerce Storefront Showcase — Responsive Featured Products grid displaying configurable desktops, electronics, smartphones, and virtual gift cards with star ratings and cart controls.',
        tag: 'Storefront UI'
      },
      {
        url: '/projects/nopcommerce/category-catalog.jpg',
        caption: 'Multi-Faceted Catalog & Filtering — Category navigation featuring left-rail filters (Categories, Manufacturers, Popular Tags), sorting, display pagination, and rental/purchase actions.',
        tag: 'Category Filter'
      },
      {
        url: '/projects/nopcommerce/admin-orders.png',
        caption: 'Sales & Order Fulfillment Console — Admin orders dashboard tracking payment, shipping, and order statuses alongside revenue summaries, Excel export/import, and PDF invoice printing.',
        tag: 'Orders & PDF'
      },
      {
        url: '/projects/nopcommerce/admin-products.png',
        caption: 'Catalog Inventory Management — Administrative product directory managing SKUs, pricing, live stock quantities, publication toggles, bulk product editing, and PDF catalog generation.',
        tag: 'Product Grid'
      },
      {
        url: '/projects/nopcommerce/scheduled-tasks.png',
        caption: 'System Scheduled Tasks & Integrations — Automated background task scheduler managing Avalara tax rates, GDPR retention, Brevo & PayPal Zettle plugin syncs, currency rates, and email queues.',
        tag: 'System Tasks'
      },
      {
        url: '/projects/nopcommerce/product-config.png',
        caption: 'Modular Product Configuration Engine — Granular admin control panels covering pricing, shipping, inventory, multimedia, product attributes, downloadable goods, rentals, subscriptions, and SEO.',
        tag: 'Product Config'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'An enterprise e-commerce platform built upon the open-source nopCommerce .NET framework, architected to handle complex commercial catalogs, custom pricing engines, regional payment gateways, and third-party enterprise integrations.'
      },
      {
        title: 'Custom Plugin Engineering',
        body: 'Developed custom plugins adhering to nopCommerce standards without modifying the core codebase. Plugins implement interfaces such as IPaymentMethod, IDiscountProvider, and INotificationConsumer, ensuring flawless future framework upgrades.'
      },
      {
        title: 'Catalog & Performance Tuning',
        bullets: [
          'Configured multi-tier product hierarchies with dynamic specifications and attributes.',
          'Leveraged distributed memory caching to maintain sub-second product page loads.',
          'Integrated secure payment webhooks with automated idempotent order reconciliation.',
          'Implemented responsive storefront styling tailored for both mobile shoppers and desktop buyers.'
        ]
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Strict adherence to onion architecture decouples domain entities from infrastructure.',
          'Event-driven consumer pattern handles asynchronous background emails and inventory updates.',
          'LINQ query projection prevents over-fetching on large product catalogs.',
          'Database indexing on SKU, product tags, and category IDs ensures fast filtering.'
        ]
      }
    ]
  },
  {
    id: 'logistic-management',
    name: 'Logistic Management',
    subtitle: 'Fleet Operations, Freight Dispatch & Billing Automation System',
    featured: true,
    tag: 'Flagship Platform',
    description: 'A full-stack transportation and logistics management system for fleet companies, handling end-to-end vehicle scheduling, driver allocations, freight memos, automated QuestPDF invoices, EPPlus dispatch logs, and SMTP email alerts.',
    problem: 'Logistics companies juggle hundreds of vehicles, fluctuating driver commissions, multi-city freight trips, and billing records across fragmented spreadsheets, causing billing delays and dispatch bottlenecks.',
    features: [
      'Complete vehicle fleet directory and driver assignment management',
      'Freight memo generation, trip tracking, and dispatch scheduling',
      'Labour payment and driver trip allowance tracking with balance calculation',
      'Automated PDF invoice generation using QuestPDF document engine',
      'Dispatch reporting with EPPlus and ClosedXML Excel exports',
      'Automated dispatch alerts and status notifications via Gmail SMTP integration'
    ],
    stack: [
      'ASP.NET Core MVC (.NET 8.0)',
      'C#',
      'Entity Framework Core 9',
      'PostgreSQL (Npgsql 9)',
      'JWT Authentication',
      'QuestPDF',
      'EPPlus & ClosedXML',
      'QRCoder',
      'Gmail SMTP',
      'Bootstrap 5'
    ],
    highlights: [
      '5-Layer Clean Architecture',
      'Repository Pattern with Dependency Injection',
      'High-Speed QuestPDF Document Engine',
      'Automated SMTP Email Dispatch Pipeline'
    ],
    github: SOCIAL_LINKS.github,
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'Logistic Management (formerly Logistic Management) delivers end-to-end operational visibility for logistics and fleet transportation companies, unifying vehicle tracking, driver commissions, freight consignments, and invoice delivery into a high-performance web platform.'
      },
      {
        title: 'Multi-Layered Architecture',
        body: 'Built on ASP.NET Core MVC with clean separation of concerns across 5 dedicated layers: Logistic Management (Web Controllers), Logistic Management.Service (business logic), Logistic Management.Data (repositories), Logistic Management.Domain (entities & DTOs), and Logistic Management.Postgres (database context & EF Core 9 migrations).'
      },
      {
        title: 'Automated Document Generation',
        body: 'Invoices, freight delivery memos, and labour payment vouchers are generated dynamically as high-resolution PDFs using QuestPDF, alongside automated Excel dispatch logs generated via EPPlus and ClosedXML.'
      },
      {
        title: 'Key Operational Modules',
        bullets: [
          'Vehicle fleet directory tracking registration, insurance, fitness, and capacity.',
          'Driver management recording license validity, contact details, and trip allowances.',
          'Freight dispatching tracking sender, receiver, destination, rate per ton, and total freight.',
          'Consignment tracking with QR code labels generated dynamically with QRCoder.'
        ]
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Repository pattern abstracts PostgreSQL database operations to keep controllers lightweight.',
          'Asynchronous database queries (async/await) handle concurrent dispatch entries under heavy traffic.',
          'Soft delete patterns retain historical trip and invoice records for taxation audits.',
          'Automated SMTP email service sends instant PDF invoices to clients upon dispatch completion.'
        ]
      }
    ]
  },
  {
    id: 'crl-erp-metacortax',
    name: 'CRL ERP Metacortex',
    subtitle: 'Enterprise Resource Planning & IT Operations Management System',
    featured: false,
    tag: 'Enterprise ERP',
    description: 'A multi-layered enterprise ERP and administrative control panel engineered with clean domain-driven architecture in .NET 8 and Angular, managing sales leads, two-factor authentication (TOTP), client contracts, billing invoices, and employee delegation.',
    problem: 'Growing enterprise IT organizations struggle with disparate tools for sales pipelines, project milestones, internal staff allocation, and financial tracking, needing a unified, high-security ERP system.',
    features: [
      'Multi-project enterprise solution (Common, Domain, Data, Postgres, Service, Web)',
      'Two-factor authentication (TOTP OTP verification and QR code pairing via Otp.NET and QRCoder)',
      'Sales lead management & CRM conversion pipeline with automated status stages',
      'Client contract management & service milestone delivery tracking',
      'Angular 17+ single-page dashboard with TailwindCSS, Lucide icons, and Chart.js analytics',
      'Granular role-based security, NLog audit logging, and AutoMapper DTO transformations'
    ],
    stack: [
      'ASP.NET Core (.NET 8.0)',
      'C#',
      'Entity Framework Core',
      'PostgreSQL (Npgsql)',
      'JWT Bearer Authentication',
      'Otp.NET & QRCoder (2FA TOTP)',
      'AutoMapper',
      'NLog',
      'Angular 17+ SPA',
      'TailwindCSS'
    ],
    highlights: [
      'Domain-Driven Design (DDD) & Clean Architecture',
      'Two-Factor Authentication (TOTP via Otp.NET)',
      'Dedicated PostgreSQL Persistence Library',
      'Angular 17+ Analytics Dashboard'
    ],
    github: SOCIAL_LINKS.github,
    imageUrl: '/projects/crl-erp/erp-cashflow.png',
    galleryTitle: 'Live Enterprise ERP & Financial Suite',
    images: [
      {
        url: '/projects/crl-erp/erp-cashflow.png',
        caption: 'AR Aging & Cash Flow Command Center — Real-time accounts receivable donut breakdown (₹26.25 L), 30-day Cash Flow forecast graph, and 5-stage Orders Pipeline tracking.',
        tag: 'AR & Cash Flow'
      },
      {
        url: '/projects/crl-erp/erp-dashboard.png',
        caption: 'Executive Sales & Inventory Overview — Multi-metric KPI sparklines (428 Items, 42 Active Customers, 18 Low Stock Alerts), Monthly Sales bars, and YoY Revenue Trends.',
        tag: 'Sales Analytics'
      },
      {
        url: '/projects/crl-erp/tax-compliance.jpg',
        caption: 'GST & Tax Compliance Engine — Automated return summaries (GSTR-1, GSTR-2B, GSTR-3B, GSTR-9) displaying Output Tax, Input Tax Credit (ITC), Net Tax Payable, and variance ledgers.',
        tag: 'GST Compliance'
      },
      {
        url: '/projects/crl-erp/invoice-reports.jpg',
        caption: 'Invoice Reports & Billing Directory — Filterable invoice explorer (Sales, Paid, Overdue, Credit/Debit Notes) with amount totals, client details, and document export actions.',
        tag: 'Invoice Reports'
      },
      {
        url: '/projects/crl-erp/product-inventory.png',
        caption: 'Purchase & Product Inventory Manager — Enterprise SKU directory displaying total inventory valuation (₹4.69 Cr), category badges, low/out-of-stock status filters, and stock counts.',
        tag: 'Inventory Hub'
      },
      {
        url: '/projects/crl-erp/profit-loss.png',
        caption: 'Profit & Loss Executive Statement — Automated P&L breakdown tracking Revenue, COGS, Gross Margin (55.14%), Operating Profit, and scheduled PDF/Excel/CSV report exports.',
        tag: 'Profit & Loss'
      },
      {
        url: '/projects/crl-erp/system-settings.jpg',
        caption: 'Modular ERP Settings Architecture — Unified configuration hub spanning Company, Product, Inventory, Sales, Purchase, Finance & Tax, and multi-tier Workflow Approvals.',
        tag: 'ERP Settings'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'CRL ERP Metacortex is an enterprise-scale resource planning and administrative control platform designed to orchestrate client engagements, internal operations, staff allocation, and financial accounting within an IT enterprise.'
      },
      {
        title: 'Clean Architecture Structure',
        body: 'The solution is divided into modular assemblies: MetacortexITAdminPanel.Domain (business entities), MetacortexITAdminPanel.Data (interfaces & contracts), MetacortexITAdminPanel.Postgres (database context & EF Core migrations), MetacortexITAdminPanel.Service (business services), and the Web administration panel.'
      },
      {
        title: 'Two-Factor Security & Modules',
        bullets: [
          'Two-factor authentication using Otp.NET and QRCoder for secure TOTP authenticator app pairing.',
          'Lead tracking pipeline from initial qualification to contract conversion.',
          'Client portfolio management recording project requirements, scopes, and SLAs.',
          'Invoice generation module calculating taxes, milestone billing, and payment receipts.'
        ]
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Separation of persistence into a dedicated Postgres assembly isolates DB technology.',
          'Domain entities are protected with private setters and encapsulated business methods.',
          'Service layer enforces validation and transaction boundaries before committing data.',
          'Comprehensive NLog audit logging records user actions across all administrative endpoints.'
        ]
      }
    ]
  },
  {
    id: 'appointment-management',
    name: 'Appointment Management',
    subtitle: 'Consultant Scheduling, Multi-Gateway Payments & Booking Portal',
    featured: false,
    tag: 'Booking Platform',
    description: 'A complete appointment scheduling and consultant booking web platform built with ASP.NET Core and Entity Framework Core, featuring real-time slot calendar availability, dual payment gateway processing (Razorpay & Stripe), Google SSO, and automated PDF booking confirmation receipts.',
    problem: 'Service providers and healthcare consultants lose revenue due to manual booking clashes, unconfirmed appointments without upfront payment, and lack of automated PDF appointment slips.',
    features: [
      'Interactive appointment calendar with dynamic slot availability calculation',
      'Automated conflict detection preventing double-booking across all providers',
      'Dual payment gateway integration (Razorpay & Stripe) for instant consultation fees',
      'Google Social Login (OAuth 2.0) and email/password with BCrypt hashing',
      'Automated PDF booking confirmation receipts generated with QuestPDF & DinkToPdf',
      'Role-based scheduling calendar with real-time status management'
    ],
    stack: [
      'ASP.NET Core (.NET 8.0)',
      'C#',
      'Entity Framework Core 8',
      'PostgreSQL (Npgsql)',
      'JWT Authentication & BCrypt',
      'Google OAuth 2.0 SSO',
      'Razorpay & Stripe.net',
      'QuestPDF & DinkToPdf',
      'AutoMapper & NLog'
    ],
    highlights: [
      '3-Tier Architecture (Entity, Repository, Web)',
      'Dual Payment Gateways (Razorpay & Stripe)',
      'Google OAuth 2.0 Single Sign-On',
      'Automated QuestPDF Appointment Slips'
    ],
    github: SOCIAL_LINKS.github,
    imageUrl: '/projects/appointment-management/booking-hero.png',
    galleryTitle: 'Live Online Booking & Vendor Portal',
    images: [
      {
        url: '/projects/appointment-management/booking-hero.png',
        caption: 'Online Appointment Booking Hero — Service-based business booking portal showcasing live revenue trends, order analytics (890 sales, 1,234 visitors), and instant scheduling CTAs.',
        tag: 'Booking Hero'
      },
      {
        url: '/projects/appointment-management/solutions-menu.png',
        caption: 'Multi-Industry Solutions Directory — Categorized solutions tailored by business size (Individuals, Small Business, Enterprise) and industry vertical (Healthcare, Education, Wellness, Retail).',
        tag: 'Solutions Menu'
      },
      {
        url: '/projects/appointment-management/vendor-setup.jpg',
        caption: 'Vendor Onboarding & Setup Pipeline — Streamlined account provisioning and service configuration flow guiding vendors from signup to live appointment calendar scheduling.',
        tag: 'Vendor Setup'
      },
      {
        url: '/projects/appointment-management/contact-map.jpg',
        caption: 'Client Inquiry & Office Map Connect — Interactive contact form paired with embedded Google Maps location preview and instant WhatsApp support trigger.',
        tag: 'Contact & Map'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'A dedicated appointment scheduling and booking management system built to eliminate scheduling friction for clinics, consultancies, and service businesses handling high daily appointment volumes with upfront payment security.'
      },
      {
        title: '3-Tier Solution Structure',
        body: 'Structured into AppoitmentManagement.Entity (domain entities), AppoitmentManagement.Repository (database access and business logic wrappers), and AppoitmentManagement (presentation controllers and razor views), adhering to the repository pattern.'
      },
      {
        title: 'Payment Integration & Security',
        bullets: [
          'Integrated Razorpay and Stripe.net payment gateways with automated webhook verification.',
          'Google OAuth 2.0 Single Sign-On alongside BCrypt-hashed credentials.',
          'Automated generation of PDF consultation passes and payment receipts via QuestPDF.',
          'Dynamic algorithm evaluates doctor/staff working hours, breaks, and existing reservations.'
        ]
      },
      {
        title: 'Engineering Decisions',
        bullets: [
          'Repository abstraction allows seamless database swapping between PostgreSQL and SQL Server.',
          'Model state validation and custom data annotations prevent invalid appointment submissions.',
          'NLog logging pipeline captures payment processing events and authorization failures.',
          'Responsive grid layout facilitates on-the-go appointment checks on mobile devices.'
        ]
      }
    ]
  }
];
