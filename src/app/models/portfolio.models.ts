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
    subtitle: 'Voice-Activated Desktop Assistant & Windows Automation (.NET 10 + Python)',
    featured: true,
    tag: 'Desktop AI',
    description: 'A Windows desktop AI assistant built with .NET 10, C# WPF (MVVM), and a Python voice bridge. Combines local Whisper speech recognition (faster-whisper), Windows System.Speech synthesis, local Ollama LLM inference (phi4, llama3.2), system telemetry, and voice-driven OS automation.',
    problem: 'Running voice control, offline speech-to-text, local LLM inference, and Windows automation in a responsive desktop interface without freezing the UI thread or depending exclusively on cloud connectivity.',
    features: [
      'Continuous microphone capture (sounddevice) and local Whisper STT (faster-whisper base.en / tiny.en) bridged into .NET 10 via PythonBridgeService',
      'Local LLM inference via Ollama REST API (phi4, llama3.2, qwen2.5, deepseek-r1, mistral, gemma3) with built-in offline intent and knowledge-base fallback',
      'Windows voice automation launching apps (Chrome, VS Code, Visual Studio, Spotify, WhatsApp, Calculator, Notepad), YouTube playback, Google search, volume keys via user32.dll, screenshots, lock screen, and voice-confirmed shutdown/restart',
      'Live CPU, RAM, battery, and network telemetry (SystemMetricsService), background file indexing, and persistent JSON memory storage',
      'Custom animated WPF holographic controls (Hologram3DControl & LucyParticleHologramControl) backed by CommunityToolkit.Mvvm and rolling Serilog logs'
    ],
    stack: [
      'C#',
      '.NET 10',
      'WPF',
      'CommunityToolkit.Mvvm',
      'Python',
      'faster-whisper',
      'Ollama API',
      'System.Speech',
      'Serilog'
    ],
    highlights: [
      'Hybrid C# (.NET 10 WPF) & Python (faster-whisper) Voice Bridge',
      'Local Ollama LLM Inference with Offline Fallback Engine',
      'MVVM Architecture with Dependency Injection & IOptions Config',
      'Win32 API & Process Automation with Safety Confirmation'
    ],
    github: 'https://github.com/Sakhiya-Vishrut/LUCY-AI',
    imageUrl: '/projects/lucy/lucy-main.jpg',
    galleryTitle: 'Live System UI & Holographic Core',
    images: [
      {
        url: '/projects/lucy/lucy-main.jpg',
        caption: 'LUCY AI Desktop Interface (.NET 10 & WPF) — System telemetry dashboard monitoring live CPU/RAM usage alongside the interactive holographic core and module controls.',
        tag: 'Main Interface'
      },
      {
        url: '/projects/lucy/lucy-speaking.jpg',
        caption: 'Voice Response State — System.Speech synthesis feedback with modular navigation and active assistant status indicators.',
        tag: 'Speaking State'
      },
      {
        url: '/projects/lucy/lucy-listening.jpg',
        caption: 'Listening & Ollama Core — Continuous voice capture running local Ollama phi4 inference and "Lucy" wake-word detection.',
        tag: 'Listening State'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'LUCY AI is a Windows desktop assistant developed in C# (.NET 10 WPF) paired with a Python voice-processing script (voice_engine.py). Configured through appsettings.json and Microsoft.Extensions.Hosting dependency injection, it handles wake-word speech input, local LLM queries, spoken TTS responses, and Windows automation tasks.'
      },
      {
        title: 'Layered Service Architecture',
        body: 'The solution separates responsibilities across dedicated service modules: VoiceEngineService and PythonBridgeService manage speech capture and TTS events; AIBrainService queries local Ollama endpoints (http://localhost:11434/api/generate); WindowsAutomationService dispatches OS actions; and MainViewModel binds telemetry, subtitles, and module states to WPF views.'
      },
      {
        title: 'Voice & Local AI Pipeline',
        bullets: [
          'sounddevice captures 16kHz microphone audio and streams events over JSON IPC from voice_engine.py to .NET.',
          'faster-whisper runs local CPU transcription (base.en with automatic fallback to tiny.en).',
          'System.Speech.Synthesis provides primary spoken responses with pyttsx3 available as a Python TTS fallback.',
          'Ollama inference supports hot-switching configured models (phi4, llama3.2, qwen2.5, deepseek-r1, mistral, gemma3).'
        ]
      },
      {
        title: 'Desktop Automation & Telemetry',
        bullets: [
          'Opens installed desktop tools and web targets (Chrome, VS Code, Visual Studio, Spotify, WhatsApp, YouTube, Google search).',
          'Controls Windows master volume and mute via user32.dll keybd_event P/Invoke, lock screen, and screenshot capture.',
          'Requires explicit voice confirmation ("yes" / "confirm") before executing system shutdown or restart commands.',
          'Tracks live CPU/RAM metrics, indexes user directories asynchronously, persists facts in LocalApplicationData JSON, and logs to rolling Serilog files.'
        ]
      }
    ]
  },
  {
    id: 'iscon-gathiya',
    name: 'ISconGathiya',
    subtitle: 'Multi-Branch Workforce, Branch & Shift Attendance Management System',
    featured: true,
    tag: 'Enterprise System',
    description: 'An ASP.NET Core 8 MVC web application built with C#, Entity Framework Core, Dapper, and PostgreSQL to manage distributed restaurant branches, employee directories, and Day/Night shift attendance tracking across locations.',
    problem: 'Coordinating staff records, Day/Night shift attendance, absentee tracking, and temporary branch transfers across multiple retail branches required a centralized database-backed web portal with role-based access control.',
    features: [
      'Multi-branch location management (BranchController) with encoded branch IDs, create/edit forms, and AJAX grid filtering across cities and states',
      'Shift-segmented attendance tracking (AttendanceController) supporting Day/Night shift selection, live Present and Absent views, employee sign-out, absence reason updates, and inter-branch staff transfers (ChangeBranch)',
      'Centralized Employee Directory (EmployeeController) with multi-criteria location, shift, and branch filters plus tabbed employee detail views (Overview, Contact, Employment, Documents)',
      '6-project clean layered architecture (Common, Data, Domain, Postgres, Service, Web MVC) combining Entity Framework Core 8 with Dapper stored-data access',
      'JWT cookie authentication, custom AuthManager authorization, IMemoryCache caching, and NLog diagnostics'
    ],
    stack: [
      'ASP.NET Core MVC',
      'C# (.NET 8)',
      'Entity Framework Core',
      'Dapper',
      'PostgreSQL',
      'JWT Auth',
      'NLog',
      'Bootstrap'
    ],
    highlights: [
      '6-Layer Solution (Common, Data, Domain, Postgres, Service, Web)',
      'Dual ORM Strategy: EF Core 8 (Npgsql) + DapperService',
      'Day/Night Shift Attendance & Inter-Branch Transfers',
      'JWT Cookie Authentication & Custom AuthManager'
    ],
    github: 'https://github.com/Sakhiya-Vishrut/IsconGathiya',
    imageUrl: '/projects/iscon-gathiya/employee-details.jpg',
    galleryTitle: 'Live Enterprise Portal & Operations UI',
    images: [
      {
        url: '/projects/iscon-gathiya/employee-details.jpg',
        caption: 'Employee Profile Details Modal — Staff record viewer featuring Overview, Contact, Employment, and Documents tabs with branch assignment and active status.',
        tag: 'Employee Profile'
      },
      {
        url: '/projects/iscon-gathiya/attendance-list.jpg',
        caption: 'Branch Attendance Tracker — Live Present list segmented by branch and Day/Night shift toggles with instant search filtering and employee sign-out actions.',
        tag: 'Attendance Tracker'
      },
      {
        url: '/projects/iscon-gathiya/employee-directory.jpg',
        caption: 'Centralized Employee Directory — Multi-criteria filtering across State, City, Shift, Branch, Name, and Staff ID with Day/Night shift rows and CRUD actions.',
        tag: 'Employee Directory'
      },
      {
        url: '/projects/iscon-gathiya/branch-management.jpg',
        caption: 'Multi-Branch Operations Ledger — Store directory managing physical branch records across Gujarat locations including Changodar, Chotila, Makarba, Vadodara, and Gandhinagar.',
        tag: 'Branch Directory'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'ISconGathiya is an internal operations and workforce management web platform built with ASP.NET Core 8 MVC and PostgreSQL. It centralizes branch records, staff onboarding profiles, and daily Day/Night shift attendance workflows in a single administrative interface.'
      },
      {
        title: 'Multi-Project Architecture',
        body: 'The codebase follows a decoupled 6-project layout: IsconGathiya (MVC Controllers, Razor Views, Mappers, ViewModels), IsconGathiya.Service (Branch, Employee, Attendance, Location & Account repositories plus MemoryCacheManager), IsconGathiya.Data (DapperService), IsconGathiya.Domain (EF Core ApplicationDbContext & DataModels), IsconGathiya.Postgres, and IsconGathiya.Common (Auth, Crypto, Email, Logging helpers).'
      },
      {
        title: 'Core Functional Modules',
        bullets: [
          'AttendanceController: Shift-based employee lookup (GetEmployeesByShift), attendance submission, Present/Absent dashboards, sign-out recording, reason updates, and inter-branch transfers.',
          'BranchController: Branch directory listing and encoded-ID add/edit forms with SweetAlert TempData feedback notifications.',
          'EmployeeController: Filterable staff directory with cascaded Country/State/City lookups (LocationRepository) and detail modal partials.',
          'Global exception handling middleware in Program.cs dispatching structured diagnostic error reports in non-development environments.'
        ]
      },
      {
        title: 'Data & Security Layer',
        bullets: [
          'Uses Npgsql Entity Framework Core 8 alongside Dapper for high-efficiency filtered grid queries.',
          'System.IdentityModel.Tokens.Jwt handles token generation and claim decoding for authenticated sessions.',
          'MemoryCacheManager reduces repeated database lookups across location and branch dropdown datasets.'
        ]
      }
    ]
  },
  {
    id: 'ca-web',
    name: 'CA-Web (Saiyed & Associates)',
    subtitle: 'Chartered Accountant Advisory Website (Angular 21 SSR)',
    featured: false,
    tag: 'Financial Portal',
    description: 'A live Server-Side Rendered (SSR) web portal engineered with Angular 21, Express 5, TypeScript, and Bootstrap 5 for a Chartered Accountancy practice, showcasing statutory service divisions and EmailJS-powered client inquiry dispatch.',
    problem: 'A Chartered Accountancy firm needed a fast, search-indexable web presence organizing specialized Tax, Audit, GST, Litigation, and Advisory practices alongside direct consultation inquiries without maintaining a custom backend mail server.',
    features: [
      'Angular 21 application with Server-Side Rendering (@angular/ssr + Express 5), robots.txt, and sitemap.xml for SEO',
      'Dedicated routes across practice areas: Advisory & Consultancy, Audit & Assurance, GST Services, Income Tax, Litigation, About Us, and Contact Us',
      'Direct client consultation form integrated with @emailjs/browser, template-driven validation, and SweetAlert2 confirmation/error modals',
      'Responsive Bootstrap 5 and Bootstrap Icons UI enhanced with AOS scroll reveal animations and custom Web Animations API transitions'
    ],
    stack: [
      'Angular 21',
      'TypeScript',
      'Angular SSR',
      'Express',
      'Bootstrap 5',
      'EmailJS',
      'SweetAlert2',
      'AOS',
      'RxJS'
    ],
    highlights: [
      'Live Production Deployment at saiyedassociates.com',
      'Angular 21 SSR with Express 5 Node Engine',
      'EmailJS Consultation Pipeline + SweetAlert2 Feedback',
      '7 Standalone Practice & Informational Routes'
    ],
    liveUrl: 'https://www.saiyedassociates.com',
    imageUrl: '/projects/ca-web/hero-portal.jpg',
    galleryTitle: 'Live Angular 21 SSR Advisory Portal',
    images: [
      {
        url: '/projects/ca-web/hero-portal.jpg',
        caption: 'Saiyed & Associates Advisory Landing Page — Server-Side Rendered (SSR) Angular 21 portal with responsive navigation and practice highlights.',
        tag: 'Portal Hero'
      },
      {
        url: '/projects/ca-web/tax-services.jpg',
        caption: 'Tax & Audit Advisory Modules — Service cards detailing ITR Filing (AIS/26AS matching), Tax Planning, TDS Retainers, Tax Audit Assistance (Section 44AB), Scrutiny Defense, and Corporate Tax Consultancy.',
        tag: 'Tax & Audit'
      },
      {
        url: '/projects/ca-web/gst-workflow.png',
        caption: 'GST Compliance Workflow — Visual breakdown of GST registration, return preparation, ITC reconciliation, and statutory filing stages.',
        tag: 'GST Workflow'
      },
      {
        url: '/projects/ca-web/office-locator.jpg',
        caption: 'Office Locator & Client Inquiry — Contact page pairing direct consultation dispatch (EmailJS + SweetAlert2) with office location details.',
        tag: 'Contact & Map'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'CA-Web is the live corporate website for Saiyed & Associates, built with Angular 21 standalone components and Angular SSR. It organizes the firm\'s statutory accounting and tax advisory practices into clear, navigable pages with direct client inquiry delivery.'
      },
      {
        title: 'Angular 21 SSR Architecture',
        body: 'Uses @angular/ssr with an Express 5 Node server (server.ts) to pre-render routes cleanly for search engines and fast initial paint, paired with static sitemap.xml and robots.txt configuration.'
      },
      {
        title: 'Practice Routes & Client Inquiry Flow',
        bullets: [
          'Routes configured in app.routes.ts: Home, About-Us, Contact-Us, Consultancy-and-advisory, Audit-Assurance, GST-services, Income-Tax, and Litigation.',
          'ContactUsComponents validates consultation forms with Angular FormsModule and dispatches messages via @emailjs/browser.',
          'Provides clear success and error dialog feedback using SweetAlert2 with disabled submit state during async requests.'
        ]
      }
    ]
  },
  {
    id: 'nopcommerce-project',
    name: 'nopCommerce E-Commerce Platform',
    subtitle: 'Enterprise Storefront & Admin Commerce Workspace',
    featured: false,
    tag: 'E-Commerce Solution',
    description: 'An e-commerce storefront and administrative management implementation on the nopCommerce .NET platform, featuring multi-category product browsing, order fulfillment consoles, SKU inventory controls, and scheduled system task orchestration.',
    problem: 'Managing configurable product catalogs, faceted storefront discovery, fulfillment statuses, and recurring background maintenance tasks across an online retail operation in one unified platform.',
    features: [
      'Responsive storefront showcase displaying featured products, customer star ratings, pricing, cart, wishlist, and comparison controls',
      'Multi-faceted catalog filtering by Categories, Manufacturers, Popular Tags, price/name sorting, and page-size controls',
      'Admin Orders & Sales Console tracking order, payment, and shipping statuses alongside revenue summaries, Excel import/export, and PDF invoices',
      'Granular Admin Product Catalog & Scheduled Tasks configuration covering SKU stock levels, attributes, rentals, SEO metadata, tax updates, GDPR retention, and email queues'
    ],
    stack: [
      'nopCommerce',
      'ASP.NET Core',
      'C#',
      'Entity Framework Core',
      'SQL Server',
      'Razor Views',
      'LINQ'
    ],
    highlights: [
      'Storefront Featured Grid & Multi-Faceted Catalog Filters',
      'Admin Order Fulfillment with PDF & Excel Workflows',
      'Granular SKU, Attribute, Rental & SEO Configuration',
      'Automated Scheduled Background Task Management'
    ],
    imageUrl: '/projects/nopcommerce/storefront-featured.jpg',
    galleryTitle: 'Live Storefront & Enterprise Admin Console',
    images: [
      {
        url: '/projects/nopcommerce/storefront-featured.jpg',
        caption: 'E-Commerce Storefront Showcase — Featured Products grid displaying configurable hardware, electronics, and virtual gift cards with star ratings and cart controls.',
        tag: 'Storefront UI'
      },
      {
        url: '/projects/nopcommerce/category-catalog.jpg',
        caption: 'Multi-Faceted Catalog & Filtering — Category browsing featuring left-rail filters (Categories, Manufacturers, Popular Tags), sorting, pagination, and add-to-cart actions.',
        tag: 'Category Filter'
      },
      {
        url: '/projects/nopcommerce/admin-orders.png',
        caption: 'Sales & Order Fulfillment Console — Admin orders dashboard tracking payment, shipping, and order statuses alongside revenue summaries, Excel export/import, and PDF invoices.',
        tag: 'Orders & PDF'
      },
      {
        url: '/projects/nopcommerce/admin-products.png',
        caption: 'Catalog Inventory Management — Administrative product directory managing SKUs, pricing, stock quantities, publication toggles, and bulk editing.',
        tag: 'Product Grid'
      },
      {
        url: '/projects/nopcommerce/scheduled-tasks.png',
        caption: 'System Scheduled Tasks — Background task scheduler managing tax rate updates, GDPR retention, currency rate syncs, and email queue dispatch.',
        tag: 'System Tasks'
      },
      {
        url: '/projects/nopcommerce/product-config.png',
        caption: 'Modular Product Configuration — Admin configuration panels spanning pricing, shipping, inventory, product attributes, downloadable goods, rentals, subscriptions, and SEO.',
        tag: 'Product Config'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'An e-commerce implementation built on the nopCommerce .NET framework, configured to run both a customer-facing storefront and a back-office administration suite for catalog, order, and system management.'
      },
      {
        title: 'Storefront & Discovery Experience',
        bullets: [
          'Displays structured product grids with ratings, pricing, wishlist, compare, and cart actions.',
          'Provides faceted category filtering by Categories, Manufacturers, and Popular Tags alongside sort order and pagination options.'
        ]
      },
      {
        title: 'Admin Operations & Scheduled Tasks',
        bullets: [
          'Order console monitors payment and fulfillment lifecycles with PDF invoice download and Excel export/import tools.',
          'Product catalog configuration manages SKU tracking, stock thresholds, pricing rules, shipping properties, and SEO settings.',
          'Built-in scheduler automates background tax syncs, email queues, currency rate refreshes, and data retention tasks.'
        ]
      }
    ]
  },
  {
    id: 'logistic-management',
    name: 'Logistic Management',
    subtitle: 'Fleet Operations, Freight Dispatch, Lorry Reports & Billing System',
    featured: true,
    tag: 'Flagship Platform',
    description: 'A multi-layer fleet and freight operations web application (TransportGuru) built in ASP.NET Core 8 MVC, Entity Framework Core 9, and PostgreSQL, covering bookings, freight memos, dispatch challans, labour payments, QuestPDF invoices, Excel exports, and SMTP alerts.',
    problem: 'Fleet operators managing depots, divisions, vehicles, drivers, bookings, freight memos, labour rates, and multi-party billing (consigner, consignee, customer) needed an integrated system replacing manual dispatch sheets and billing calculations.',
    features: [
      '22+ MVC operational controllers covering Companies, Depots, Divisions, Transporters, Vehicles, Drivers, Consigners, Consignees, Customers, Bookings, and Team Members',
      'End-to-end consignment workflows: Freight Memos, Customer Freight & Rate matrices, Dispatch Challans, Invoices, and Lorry Reports',
      'Labour and per-labour rate management with automated Labour Payment calculations and reporting',
      'Dynamic PDF invoice generation using QuestPDF alongside ClosedXML, EPPlus, and OpenXML Excel workbook exports across invoices, challans, memos, and lorry reports',
      'JWT cookie-backed authentication (AuthToken), AutoMapper 14 DTO mapping, QRCoder utilities, and Gmail SMTP email notifications'
    ],
    stack: [
      'ASP.NET Core MVC',
      'C# (.NET 8)',
      'Entity Framework Core 9',
      'PostgreSQL',
      'JWT Auth',
      'QuestPDF',
      'ClosedXML',
      'EPPlus',
      'AutoMapper',
      'QRCoder',
      'SMTP Email'
    ],
    highlights: [
      '6-Assembly Layered Solution (Common, Data, Domain, Postgres, Service, Web)',
      'QuestPDF Invoices + ClosedXML & EPPlus Excel Exports',
      '22+ Operational Controllers (Freight, Challan, Labour, Lorry)',
      'JWT Cookie Authentication & Gmail SMTP Dispatch'
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'Logistic Management (TransportGuru) is an enterprise transport and freight operations web application engineered in ASP.NET Core 8 MVC with Entity Framework Core 9 and PostgreSQL. It centralizes depot setup, fleet and driver records, consignment bookings, freight billing, labour settlements, and document export pipelines.'
      },
      {
        title: 'Multi-Layered Architecture',
        body: 'Structured across 6 assemblies: TransportGuru (MVC Controllers & Views), TransportGuru.Service (22+ scoped repositories & login auth), TransportGuru.Data (repository contracts), TransportGuru.Domain (EF Core ApplicationDbContext & entities), TransportGuru.Postgres, and TransportGuru.common (EmailSender & shared constants).'
      },
      {
        title: 'PDF, Excel & Email Pipelines',
        bullets: [
          'InvoiceController generates formatted PDF invoices with QuestPDF (Community license) alongside Excel exports.',
          'DispatchChallanController, FreightMemoController, InvoiceController, and LorryReportController export structured .xlsx reports via ClosedXML and EPPlus.',
          'EmailSender dispatches HTML operational notifications to team members and system users over configured SMTP (smtp.gmail.com).'
        ]
      },
      {
        title: 'Core Operational Modules',
        bullets: [
          'Master Data: Company, Depot, Division, Transporter, Vehicle Category, Vehicle, Driver, Customer, Consigner, and Consignee management.',
          'Dispatch & Billing: BookController, CustomerFreightController, RateController, FreightMemoController, DispatchChallanController, and InvoiceController.',
          'Labour & Analytics: LabourController, RatePerLabourController, LabourPaymentController, LorryReportController, and DasboardController secured via cookie-stored JWT tokens.'
        ]
      }
    ]
  },
  {
    id: 'crl-erp-metacortax',
    name: 'Nexo7 ERP',
    subtitle: 'Modular Financial Analytics & Business Operations SPA (Angular 17)',
    featured: false,
    tag: 'Enterprise ERP',
    description: 'A modular Angular 17 and TypeScript enterprise resource planning single-page application built with TailwindCSS, Chart.js, jsPDF, and Lucide icons, spanning 33 lazy-loaded feature modules for financial dashboards, GST reporting, AR aging, invoicing, inventory, and multi-company workflows.',
    problem: 'Enterprise dealers and finance teams require a single unified browser interface combining real-time cash flow, AR aging, GST return breakdowns, inventory tracking, client-side PDF document output, and role/theme preferences without navigating disconnected spreadsheets.',
    features: [
      '33 lazy-loaded Angular 17 feature modules covering Dashboard, Invoices, Estimates, Credit/Debit Notes, Delivery Challans, Purchase Orders, Bills, Orders, Payments, Expenses, Products, Inventory, and Customer Portal',
      'Interactive analytics powered by Chart.js and ng2-charts including AR Aging buckets, 30-day Cash Flow forecasts, Monthly Sales, Orders Pipeline, YoY Revenue, Profit & Loss, Balance Sheet, and MRR reports',
      'GST & Tax Compliance views modeling GSTR-1, GSTR-2B, GSTR-3B, and GSTR-9 summaries alongside Bank Reconciliation and Revenue Recognition',
      'Custom client-side PDF engine (PdfService + jsPDF) for invoices, quotes, orders, credit/debit notes, and financial reports, plus ThermalReceiptService for printable receipts',
      'Multi-Company context switching (CompanyContextService), responsive layout controls, dark/light theme service, and Roles & Permissions configuration'
    ],
    stack: [
      'Angular 17',
      'TypeScript',
      'TailwindCSS',
      'SCSS',
      'Chart.js',
      'ng2-charts',
      'jsPDF',
      '@lucide/angular',
      'RxJS'
    ],
    highlights: [
      '33 Lazy-Loaded Angular 17 Feature Modules',
      'Chart.js & ng2-charts Financial Visualization Suite',
      'Client-Side jsPDF Engine & Thermal Receipt Printing',
      'Multi-Company Context & Reactive Signals Architecture'
    ],
    imageUrl: '/projects/crl-erp/erp-cashflow.png',
    galleryTitle: 'Live Enterprise ERP & Financial Suite',
    images: [
      {
        url: '/projects/crl-erp/erp-cashflow.png',
        caption: 'AR Aging & Cash Flow Command Center — Interactive Chart.js accounts receivable breakdown, 30-day Cash Flow forecast graph, and 5-stage Orders Pipeline.',
        tag: 'AR & Cash Flow'
      },
      {
        url: '/projects/crl-erp/erp-dashboard.png',
        caption: 'Executive Sales & Inventory Overview — Multi-metric KPI cards with sparklines, Monthly Sales bars, and Revenue trends built in Angular 17 & TailwindCSS.',
        tag: 'Sales Analytics'
      },
      {
        url: '/projects/crl-erp/tax-compliance.jpg',
        caption: 'GST & Tax Compliance Engine — Structured GSTR-1, GSTR-2B, GSTR-3B, and GSTR-9 summary views showing Output Tax, Input Tax Credit (ITC), and Net Tax Payable.',
        tag: 'GST Compliance'
      },
      {
        url: '/projects/crl-erp/invoice-reports.jpg',
        caption: 'Invoice Reports & Billing Directory — Filterable invoice, credit/debit note, and payment report views with jsPDF export and print actions.',
        tag: 'Invoice Reports'
      },
      {
        url: '/projects/crl-erp/product-inventory.png',
        caption: 'Purchase & Product Inventory Manager — SKU inventory listing with valuation totals, category filters, and low/out-of-stock status indicators.',
        tag: 'Inventory Hub'
      },
      {
        url: '/projects/crl-erp/profit-loss.png',
        caption: 'Profit & Loss Executive Statement — P&L statement tracking Revenue, COGS, Gross Margin, Operating Profit, and downloadable PDF reports.',
        tag: 'Profit & Loss'
      },
      {
        url: '/projects/crl-erp/system-settings.jpg',
        caption: 'Modular ERP Settings Architecture — Unified configuration interface covering Company, Product, Inventory, Sales, Purchase, Finance & Tax, and Workflow preferences.',
        tag: 'ERP Settings'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'Nexo7 ERP (ERP-Pro) is an Angular 17 dealer and financial ERP frontend application styled with TailwindCSS and SCSS. Every operational and reporting domain is organized as an independent lazy-loaded Angular feature module under app-routing.module.ts.'
      },
      {
        title: 'Modular Frontend Architecture (33 Feature Modules)',
        body: 'Built around core singleton services (CompanyContextService, DocumentService, ErpAccessService, LayoutService, PdfService, PdfPreviewService, ThermalReceiptService, ThemeService) using Angular Signals and RxJS to coordinate company context, dark/light themes, sidebar access, and live document previews.'
      },
      {
        title: 'Financial Analytics & Reporting Suite',
        bullets: [
          'Visualizes AR Aging buckets, Cash Flow, Monthly Sales, Inventory trends, and YoY Revenue using Chart.js 4.5 and ng2-charts.',
          'Dedicated reporting modules for Summary, Profit & Loss, Balance Sheet, Cash Flow, AR Aging, GST Summary, Expenses, Payments, Invoices, and MRR.',
          'Covers full sales-to-purchase lifecycle modules: Estimates, Orders, Invoices, Credit/Debit Notes, Delivery Challans, Purchase Orders, and Bills.'
        ]
      },
      {
        title: 'Document & Receipt Generation',
        bullets: [
          'PdfService integrates jsPDF with a modular report/invoice template builder generating downloadable PDF blobs for invoices, quotes, challans, POs, bills, and financial reports.',
          'ThermalReceiptService builds formatted POS thermal print layouts respecting configured paper width and currency formatting.'
        ]
      }
    ]
  },
  {
    id: 'appointment-management',
    name: 'Appointment Management',
    subtitle: 'SaaS Client Booking, Vendor Subscriptions & Razorpay Invoicing Platform',
    featured: false,
    tag: 'Booking Platform',
    description: 'An ASP.NET Core 8 MVC multi-tenant booking and vendor subscription platform built with Entity Framework Core 8, PostgreSQL, Razorpay checkout verification, DinkToPdf HTML-to-PDF invoices, JWT cookie auth, BCrypt, NLog, and automated SMTP notifications.',
    problem: 'Service businesses and consultants needed a multi-tenant web portal combining customer appointment request approvals/rescheduling, reminder emails, active subscription gating, and verified online plan checkout with downloadable PDF invoices.',
    features: [
      'Customer & Client appointment workflows (ClientController, CustomerController, DashboardController) handling booking requests, approvals, rejections, rescheduling, shown-up/follow-up tracking, and manual/scheduled reminders',
      'Vendor subscription checkout (PaymentController & PaymentRepository) integrating Razorpay order creation and constant-time HMAC-SHA256 signature verification',
      'HTML-to-PDF subscription invoice generation via PdfHelper (DinkToPdf / libwkhtmltox) with sequential invoice numbering (INV-yyyyMMddXXX)',
      'HTML-templated SMTP email dispatch (MailService) for subscription activation, appointment reminders, approval/rejection updates, and reschedules',
      'JWT cookie authentication (AuthValidator), BCrypt.Net password hashing, AutoMapper, NLog exception logging, and cascaded Country/State/City endpoints'
    ],
    stack: [
      'ASP.NET Core MVC',
      'C# (.NET 8)',
      'Entity Framework Core 8',
      'PostgreSQL',
      'Razorpay',
      'DinkToPdf',
      'JWT Auth',
      'BCrypt',
      'AutoMapper',
      'NLog',
      'SMTP Email'
    ],
    highlights: [
      '3-Project Structure (Entity, Repository, Web MVC)',
      'Razorpay Order Creation & HMAC-SHA256 Signature Verification',
      'DinkToPdf Invoice Generation & SMTP HTML Email Templates',
      'JWT Cookie Auth + BCrypt Credential Security'
    ],
    imageUrl: '/projects/appointment-management/booking-hero.png',
    galleryTitle: 'Live Online Booking & Vendor Portal',
    images: [
      {
        url: '/projects/appointment-management/booking-hero.png',
        caption: 'BookingMyAppointment Landing Page — Service business booking portal introducing real-time scheduling and vendor onboarding.',
        tag: 'Booking Hero'
      },
      {
        url: '/projects/appointment-management/solutions-menu.png',
        caption: 'Industry Solutions Navigation — Service categories tailored for individuals, growing businesses, and enterprise appointment workflows.',
        tag: 'Solutions Menu'
      },
      {
        url: '/projects/appointment-management/vendor-setup.jpg',
        caption: 'Vendor Onboarding & Pricing Flow — Client registration and Monthly/Annual subscription plan activation via Razorpay checkout.',
        tag: 'Vendor Setup'
      },
      {
        url: '/projects/appointment-management/contact-map.jpg',
        caption: 'Contact & Inquiry Portal — Customer outreach and vendor support pages backed by SMTP mail templates.',
        tag: 'Contact & Map'
      }
    ],
    caseStudy: [
      {
        title: 'Project Overview',
        body: 'Appointment Management (BookingMyAppointment) is a multi-tenant ASP.NET Core 8 MVC web platform built on PostgreSQL that enables service providers to manage customer appointments, send automated status notifications, and activate recurring plans via Razorpay.'
      },
      {
        title: '3-Tier Solution Structure',
        body: 'Organized into AppoitmentManagement.Entity (ApplicationDbContext, DataModels, ViewModels), AppoitmentManagement.Repository (AccountRepository, ClientRepository, CustomerRepository, PaymentRepository, JwtTokenRepository, MailService), and AppoitmentManagement (Controllers, Razor Views, PdfHelper, AutoMapper).'
      },
      {
        title: 'Razorpay Billing & PDF Invoices',
        bullets: [
          'AccountController checks IsPlanActive before redirecting unpaid clients to SignupPricing and PaymentController.Checkout.',
          'PaymentRepository creates Razorpay orders in integer sub-units (paise/cents) and verifies callback signatures using constant-time HMAC-SHA256 comparison.',
          'Confirmed payments issue sequential INV-yyyyMMddXXX records in PostgreSQL, generate PDF invoices via DinkToPdf (libwkhtmltox), and email NewSubscription.html confirmations.'
        ]
      },
      {
        title: 'Appointment & Security Workflows',
        bullets: [
          'CustomerController processes appointment status transitions (Approved, Rejected, Re-Schedule, ShownUp, FollowUp) and triggers ReminderMail notifications.',
          'Authenticates users with BCrypt.Net password checks, JWT tokens stored in the AuthValidator cookie, NLog diagnostics, and global SMTP error reporting.'
        ]
      }
    ]
  }
];
