export const projects = [
  {
    id: 'job-hunter-ai',
    title: 'Job Hunter AI',
    description:
      'Autonomous AI agent and executive dashboard that continuously discovers, evaluates, and drafts tailored job applications across GCC countries with human-in-the-loop approvals.',
    problem:
      'Manually tracking GCC AI/full-stack roles across job boards, checking visa sponsorship signals, and tailoring truthful applications creates high friction and missed opportunities.',
    architecture:
      'A stateful LangGraph workflow orchestrated via Python & FastAPI with PostgreSQL checkpoint persistence, automated source discovery, truthfulness verification gates, and a React executive review dashboard deployed via GitHub Actions.',
    flowSteps: ['GCC Discovery', 'Relevance Scoring', 'Truthfulness Gate', 'Human Approval'],
    icon: 'Monitor',
    tech: 'Python, FastAPI, LangGraph, PostgreSQL, SQLAlchemy, React',
    highlights: [
      'LangGraph agentic workflow with PostgreSQL checkpoints',
      'Truthfulness quality gates & human-in-the-loop approvals',
      'Automated GCC job source discovery & visa detection',
      'CI/CD worker & dashboard deployment on GitHub Actions',
    ],
    category: 'AI/ML Application',
    date: '2026-10-29',
    status: 'Active',
    featured: true,
    deepDive: [
      'Designed explicit LangGraph graph nodes for source scraping, duplicate suppression, visa-sponsorship classification, resume tailoring, and human approval checkpoints persisted in PostgreSQL via SQLAlchemy.',
      'Enforced truthfulness guardrails before any draft leaves the system so generated resumes and answers never fabricate unverified metrics or employment history.',
      'Automated recurring source discovery workers and static dashboard sync using GitHub Actions workflows.',
    ],
    githubUrl: 'https://github.com/abiddasurkar/job-hunter-ai',
    liveUrl: null,
  },
  {
    id: 'biai',
    title: 'BIAI — AI Business Advisor',
    description:
      'End-to-end AI-powered Business Intelligence platform converting raw Excel/CSV business data into automated dashboards, KPIs, diagnostic insights, and conversational BI.',
    problem:
      'Small and mid-sized teams struggle to turn messy spreadsheets into reliable executive KPIs and diagnostic answers without dedicated BI analysts.',
    architecture:
      'A modular monorepo combining automated Excel/CSV schema ingestion, KPI computation pipelines, diagnostic insight synthesis, and a conversational BI React/TypeScript interface.',
    flowSteps: ['Excel/CSV Ingestion', 'KPI Computation', 'Diagnostic Insights', 'Conversational BI'],
    icon: 'BarChart3',
    tech: 'React, TypeScript, AI/ML, Automated KPIs, Conversational BI',
    highlights: [
      'Automated Excel/CSV ingestion & KPI generation',
      'Diagnostic insights & actionable recommendations',
      'Conversational business intelligence interface',
      'Modular monorepo architecture with automated tests',
    ],
    category: 'AI/ML Application',
    date: '2026-10-05',
    status: 'Active',
    featured: true,
    deepDive: [
      'Engineered an ingestion layer normalizing heterogeneous Excel and CSV sheets into clean analytical schemas without requiring manual ETL scripts.',
      'Separated deterministic KPI aggregation from LLM diagnostic synthesis so executive metric numbers remain exact while narrative explanations and recommendations stay conversational.',
      'Structured as a clean monorepo with automated test suites covering data ingestion edge cases and dashboard queries.',
    ],
    githubUrl: 'https://github.com/Wise-AIBI/BIAI',
    liveUrl: null,
  },
  {
    id: 'coupon-referral-marketplace',
    title: 'Coupon Referral Marketplace',
    description:
      'WhatsApp-native referral marketplace for verified coupon and referral code sharing with FastAPI backend and automated static sync.',
    problem:
      'Referral codes shared in chats expire silently or lack verification, making discovery tedious across messaging groups.',
    architecture:
      'FastAPI backend managing referral verification and submission APIs synced automatically to a fast React storefront via GitHub Actions CI/CD.',
    flowSteps: ['Submit / Verify', 'FastAPI Store', 'Automated Static Sync', 'WhatsApp Share'],
    icon: 'MessageCircle',
    tech: 'FastAPI, Python, React, GitHub Actions',
    highlights: [
      'WhatsApp-native coupon & referral sharing workflow',
      'FastAPI backend integrated with React frontend',
      'Automated static sync and GitHub Actions CI/CD',
    ],
    category: 'Web Application',
    date: '2026-09-20',
    status: 'Completed',
    featured: true,
    githubUrl: 'https://github.com/abiddasurkar/coupon-referral-marketplace',
    liveUrl: null,
  },
  {
    id: 'vulnerability-detector',
    title: 'Bug Bounty Scanner v6.0',
    description:
      'ML-powered security vulnerability scanner with preloaded singleton models, persistent Docker model caching, and a React frontend.',
    problem:
      'Cold-loading ML vulnerability classifiers on every scan introduces high startup latency in containerized security pipelines.',
    architecture:
      'Containerized Python backend preloading singleton ML models into a persistent Docker cache layer with health-check endpoints and a React inspection UI.',
    flowSteps: ['Target Input', 'Singleton ML Engine', 'Cached Weights', 'Vulnerability Report'],
    icon: 'Settings',
    tech: 'Python, Machine Learning, React, Docker',
    highlights: [
      'Singleton model preloading for 60–80% faster scans',
      'Container-ready Docker architecture with persistent cache',
      'Health checks and graceful fallback loading',
    ],
    category: 'AI/ML Application',
    date: '2025-11-30',
    status: 'Completed',
    featured: false,
    githubUrl: 'https://github.com/abiddasurkar/vulnerability-detector',
    liveUrl: null,
  },
  {
    id: 'pet-adoption',
    title: 'Pet Adoption Management System',
    description:
      'Full-stack MERN application covering the end-to-end pet adoption workflow from public browsing and filtering to applications and admin management.',
    problem:
      'Shelters and adopters need structured filtering, role-based access, and transparent application tracking instead of manual spreadsheets.',
    architecture:
      'React + Tailwind CSS frontend paired with Node.js/Express REST APIs, MongoDB persistence, and JWT-protected adopter and admin routes.',
    flowSteps: ['Browse & Filter', 'Adopt Application', 'JWT Auth', 'Admin Review'],
    icon: 'User',
    tech: 'React, Node.js, Express, MongoDB, Tailwind CSS, JWT',
    highlights: [
      'Search & filter pets by species, age, and breed',
      'Role-based JWT authentication & protected routes',
      'Admin dashboard for managing adoption requests',
    ],
    category: 'Web Application',
    date: '2025-11-23',
    status: 'Completed',
    featured: false,
    githubUrl: 'https://github.com/abiddasurkar/pet-adoption-frontend',
    liveUrl: null,
  },
  {
    id: 'progress-tracker',
    title: 'Progress Tracker Mobile App',
    description:
      'Cross-platform mobile productivity and progress tracking app built with Expo Router, TypeScript, and local AsyncStorage persistence.',
    problem:
      'Daily habit and milestone tracking requires an offline-capable mobile interface with clean tab navigation across iOS and Android.',
    architecture:
      'Expo Router file-based navigation in React Native & TypeScript with local AsyncStorage state persistence and structured insights screens.',
    flowSteps: ['Onboarding Auth', 'Task Tracking', 'AsyncStorage Sync', 'Insights View'],
    icon: 'Smartphone',
    tech: 'React Native, Expo, TypeScript, AsyncStorage',
    highlights: [
      'Tab-based navigation with insights & explore views',
      'Authentication flow & offline-first AsyncStorage',
      'Cross-platform iOS & Android support via Expo',
    ],
    category: 'Mobile Application',
    date: '2026-10-12',
    status: 'Completed',
    featured: false,
    githubUrl: 'https://github.com/abiddasurkar/progress-tracker',
    liveUrl: null,
  },
  {
    id: 'banking-dashboard',
    title: 'Enterprise Reinsurance & Banking UI',
    description:
      'Modernized legacy enterprise systems with React, Next.js, and Kendo React components for improved scalability, performance, and security.',
    problem:
      'Fragmented legacy jQuery enterprise screens slowed workflows, duplicated UI logic, and complicated maintenance across teams.',
    architecture:
      'Consolidated 16+ legacy pages into a modular React/Next.js architecture backed by Kendo React grids, OAuth 2.0/RBAC guards, and Azure Docker deployments.',
    flowSteps: ['Legacy Audit', 'React Component System', 'OAuth 2.0 / RBAC', 'Azure CI/CD'],
    icon: 'DollarSign',
    tech: 'React, Next.js, Kendo React, Azure, Docker',
    highlights: [
      'Migrated 16+ legacy pages to unified React architecture',
      'Improved performance by 25%',
      'OAuth 2.0 & RBAC integration',
    ],
    category: 'Web Application',
    date: '2024-11-15',
    status: 'Completed',
    featured: false,
    deepDive: [
      'Audited 16+ fragmented legacy jQuery modules to consolidate duplicated filtering, validation, and grid state into composable React + Kendo React Grid building blocks.',
      'Integrated enterprise authentication and role-based access control (OAuth 2.0 / SSO / RBAC) cleanly with backend .NET and REST services.',
      'Introduced route-level code splitting and optimized table rendering, reducing perceived latency by 25% across daily underwriter workflows.',
    ],
    githubUrl: 'https://github.com/abiddasurkar/banking-dashboard',
    liveUrl: 'https://abiddasurkar.github.io/banking-dashboard/',
  },
  {
    id: 'document-processing-system',
    title: 'Document Processing System',
    description:
      'AI-powered OCR and document extraction app using PDF.js, Tesseract.js, and AI chat for automated classification and validation workflows.',
    problem:
      'Extracting structured text from scanned PDFs and verifying document categories manually is slow and error-prone.',
    architecture:
      'Browser-based PDF.js rendering pipeline combined with Tesseract.js OCR text extraction and an interactive AI Q&A interface.',
    flowSteps: ['PDF Upload', 'PDF.js Render', 'Tesseract OCR', 'AI Q&A & Classify'],
    icon: 'BookOpen',
    tech: 'React, PDF.js, Tesseract.js, AI Chat',
    highlights: [
      'Client-side PDF rendering & Tesseract OCR extraction',
      'Interactive AI document Q&A chat',
      'Automated classification workflow',
    ],
    category: 'AI/ML Application',
    date: '2025-11-14',
    status: 'Completed',
    featured: false,
    githubUrl: 'https://github.com/abiddasurkar/document-processing-system',
    liveUrl: 'https://abiddasurkar.github.io/document-processing-system',
  },
  {
    id: 'multi-data-dashboard',
    title: 'Multi-Data Dashboard',
    description:
      'Real-time analytics dashboard aggregating weather, crypto, news, and COVID/country datasets with Recharts and Zustand state management.',
    problem:
      'Monitoring disparate public APIs across domains requires unified state management and clear visual comparisons.',
    architecture:
      'React + Tailwind CSS dashboard powered by Zustand stores and interactive Recharts charts across multiple live API feeds.',
    flowSteps: ['Multi-API Fetch', 'Zustand Store', 'Recharts Visuals', 'Live Filtering'],
    icon: 'BarChart3',
    tech: 'React, Recharts, Zustand, Tailwind CSS',
    highlights: [
      'Multi-source real-time data aggregation',
      'Interactive Recharts visualizations',
      'Clean state management with Zustand',
    ],
    category: 'Data Visualization',
    date: '2025-11-16',
    status: 'Completed',
    featured: false,
    githubUrl: 'https://github.com/abiddasurkar/multi-data-dashboard',
    liveUrl: 'https://abiddasurkar.github.io/multi-data-dashboard/',
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description:
      'Full-featured e-commerce storefront and admin panel with cart management, authentication, product search, and toast notifications.',
    problem:
      'Demonstrating clean storefront UX, cart state synchronization, and inventory control in a responsive web application.',
    architecture:
      'React storefront using Context API for cart and auth state alongside an inventory admin view styled with Tailwind CSS.',
    flowSteps: ['Catalog Search', 'Cart Context', 'Checkout Flow', 'Admin Inventory'],
    icon: 'DollarSign',
    tech: 'React, Context API, Tailwind CSS',
    highlights: [
      'Shopping cart & checkout workflow',
      'Admin panel for inventory management',
      'Product search and filtering',
    ],
    category: 'Web Application',
    date: '2025-11-15',
    status: 'Completed',
    featured: false,
    githubUrl: 'https://github.com/abiddasurkar/ecommerce-platform',
    liveUrl: 'https://abiddasurkar.github.io/ecommerce-platform',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio (Next.js)',
    description:
      'SEO and AI-crawler optimized static Next.js portfolio featuring App Router pre-rendering, Schema.org JSON-LD structured data, dynamic sitemap, and llms.txt.',
    problem:
      'Client-side SPAs ship an empty root shell to crawlers and suffer slower initial paint compared to static pre-rendered HTML.',
    architecture:
      'Next.js 16 App Router with output: export, server-rendered routes + static project case studies, Schema.org JSON-LD graphs, dynamic sitemap.xml/robots.txt, and /llms.txt.',
    flowSteps: ['Next.js Static Export', 'JSON-LD Graphs', 'Case Studies', 'llms.txt + Sitemap'],
    icon: 'User',
    tech: 'Next.js 16, React 19, Tailwind CSS, JSON-LD, llms.txt',
    highlights: [
      'Static export with near-instant First Contentful Paint',
      'Schema.org Person & ItemList JSON-LD for Google Search',
      'AI-friendly llms.txt & zero-JS readable semantic HTML',
    ],
    category: 'Portfolio Website',
    date: '2026-12-03',
    status: 'Completed',
    featured: true,
    deepDive: [
      'Migrated from client-side Create React App to Next.js 16 App Router static export (output: export), producing pre-rendered HTML for all routes, 11 project case studies, and technical articles.',
      'Added Schema.org Person, ProfilePage, ItemList, SoftwareApplication, TechArticle, FAQPage, and BreadcrumbList JSON-LD graphs alongside dynamic sitemap.xml, robots.txt, and /llms.txt.',
      'Built an automated Playwright Chrome E2E suite testing 7+ modules across root / and /portfolio basePath, plus a cross-platform Windows RSC segment path normalizer.',
    ],
    githubUrl: 'https://github.com/abiddasurkar/portfolio',
    liveUrl: 'https://abiddasurkar.github.io/portfolio/',
  },
];
