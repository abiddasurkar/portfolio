import {
  Briefcase,
  GraduationCap,
  Award,
  Code,
  Settings,
  BarChart3,
  TestTube,
  Smartphone,
  Cloud,
  BookOpen,
  DollarSign,
  Database,
  Monitor,
  MessageCircle,
  Pencil,
  User
} from 'lucide-react';


export const experience = [
  {
    id: 1,
    title: 'Consultant - Full Stack AI Engineer',
    company: 'Mashreq (via Synechron)',
    location: 'Pune, India · Client: Mashreq Bank, UAE',
    duration: 'April 2026 – Present',
    employmentType: 'Full-time',
    roles: ['Full Stack AI Engineer', 'AI Governance & Agentic Workflows', 'Cloud & Platform'],
    achievements: [
      'Delivering an AI governance and agentic workflow platform for Mashreq Bank, UAE, enabling design, orchestration, and enterprise deployment of AI agent workflows',
      'Integrated LLM and embedding models with throughput allocation and orchestration for GenAI use cases across multiple environments',
      'Deployed and managed containerized workloads on Azure Kubernetes Service (AKS) using Docker',
      'Developed full-stack features using React, Next.js, and Python (FastAPI)',
      'Authored structured test cases and validation workflows for platform guardrails and orchestration logic'
    ],
    technologies: [
      'React', 'Next.js', 'Python', 'FastAPI', 'LLMs', 'Agentic Workflows',
      'Azure Kubernetes Service (AKS)', 'Docker', 'TypeScript', 'REST APIs'
    ],
    icon: Briefcase,
    companyUrl: 'https://www.mashreq.com',
    highlight: true
  },
  {
    id: 2,
    title: 'Consultant - Frontend Developer',
    company: 'Everest (via Synechron)',
    location: 'Pune, India',
    duration: 'March 2024 – July 2025',
    employmentType: 'Full-time',
    roles: ['React Developer', 'UI Modernization Lead'],
    achievements: [
      'Modernized a legacy jQuery front-end application for a global reinsurance client to a React-based architecture',
      'Redesigned and consolidated 16+ fragmented pages into a single, unified interface using Kendo React components and Kendo Grid',
      'Improved application performance, maintainability, and user experience through modern component architecture',
      'Collaborated with backend teams to ensure secure, seamless API integration during the migration'
    ],
    technologies: [
      'React', 'TypeScript', 'JavaScript', 'Kendo UI', 'Kendo Grid',
      'HTML5', 'CSS3', 'REST APIs', 'jQuery Migration'
    ],
    icon: Briefcase,
    companyUrl: 'https://www.everestglobal.com',
    highlight: false
  },
  {
    id: 3,
    title: 'Junior Associate',
    company: 'Synechron',
    location: 'Pune, India',
    duration: 'November 2022 – March 2024',
    employmentType: 'Full-time',
    roles: ['Full-Stack Developer', 'UI Engineer'],
    achievements: [
      'Transitioned from foundational training to delivering production-ready web products',
      'Built reusable UI components and analytics dashboards, enhancing overall application architecture',
      'Gained hands-on experience with MongoDB and RESTful APIs for end-to-end feature delivery',
      'Applied modern JavaScript and responsive design principles across enterprise modules'
    ],
    technologies: [
      'React', 'JavaScript (ES6+)', 'MongoDB', 'REST APIs',
      'HTML5', 'CSS3', 'Responsive Design'
    ],
    icon: Briefcase,
    companyUrl: 'https://www.synechron.com',
    highlight: false
  }
];

export const education = [
  {
    id: 1,
    degree: 'B.E. in Information Technology',
    institution: 'Finolex Academy of Management & Technology (University of Mumbai)',
    location: 'Ratnagiri / Mumbai, India',
    duration: '2019 – 2022',
    score: 'CGPA: 8.7/10',
    courses: [
      'Advanced Web Technologies',
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Software Engineering',
      'Cloud Computing'
    ],
    achievements: [
      'Published research paper: “Face Mask Detection System” (IJIRSET, Oct 2021)',
      'Developed Face Mask Detection System using TensorFlow, OpenCV, and Flask (95% accuracy)',
      'Active member of Coding Club and Tech Society'
    ],
    icon: GraduationCap,
    institutionUrl: 'https://famt.ac.in'
  },
  {
    id: 2,
    degree: 'Professional Certificate, Information Technology',
    institution: 'QSpiders - Software Testing Training Institute',
    location: 'India',
    duration: 'June 2022 – November 2022',
    score: 'Completed',
    courses: [
      'Software Testing Fundamentals',
      'Manual & Automation Testing',
      'SQL & Core Java',
      'SDLC & QA Workflows'
    ],
    achievements: [
      'Completed intensive software testing and QA engineering training'
    ],
    icon: GraduationCap,
    institutionUrl: 'https://qspiders.com'
  },
  {
    id: 3,
    degree: 'Diploma in Engineering, Information Technology',
    institution: 'Maharashtra State Board of Technical Education (MSBTE)',
    location: 'Mumbai, India',
    duration: 'March 2017 – March 2019',
    score: '77%',
    courses: [
      'Web Development Fundamentals',
      'Programming in C & C++',
      'Computer Networks',
      'Object-Oriented Programming'
    ],
    achievements: [
      'Top 5% of graduating class',
      'Completed industrial training at a local software firm'
    ],
    icon: GraduationCap,
    institutionUrl: 'https://msbte.org.in'
  }
];

export const certifications = [
  {
    id: 1,
    name: 'Meta Front-End Developer Professional Certificate',
    issuer: 'Meta via Coursera',
    date: 'Jan 2025',
    credentialUrl: 'https://coursera.org/verify/professional-cert/meta-frontend-developer',
    category: 'Frontend Development',
    icon: Award
  },
  {
    id: 2,
    name: 'Meta Front-End Developer Certificate',
    issuer: 'Coursera',
    date: 'Feb 2025',
    credentialUrl: 'https://coursera.org/verify/meta-frontend-cert',
    category: 'Frontend Development',
    icon: Award
  },
  {
    id: 3,
    name: 'React – The Complete Guide 2024 (incl. Next.js, Redux)',
    issuer: 'Udemy',
    date: 'Nov 2024',
    credentialId: 'UC-f95122b3-d22b-4a73-8845-ec8dd8ed1db0',
    category: 'Frontend Development',
    icon: Award
  },
  {
    id: 4,
    name: 'Programming with JavaScript',
    issuer: 'Meta',
    date: 'Nov 2024',
    credentialId: '1SHMXZQK7XU2',
    category: 'JavaScript',
    icon: Award
  },
  {
    id: 5,
    name: 'Create Your First Python Program',
    issuer: 'Coursera Project Network',
    date: 'Nov 2024',
    credentialId: '1VQ3G85SHMLB',
    category: 'Python',
    icon: Award
  },
  {
    id: 6,
    name: 'Introduction to Node.js (LFW111)',
    issuer: 'The Linux Foundation',
    date: 'Oct 2024',
    credentialId: 'LF-afmewpuuqy',
    category: 'Backend Development',
    icon: Award
  },
  {
    id: 7,
    name: 'Developing Secure Software (LFD121)',
    issuer: 'The Linux Foundation',
    date: '2024',
    credentialId: 'LF-hn5yf0n6tp',
    category: 'Software Security',
    icon: Award
  },
  {
    id: 8,
    name: 'Programming for Everybody (Getting Started with Python)',
    issuer: 'University of Michigan via Coursera',
    date: '2021',
    category: 'Python',
    icon: Award
  },
  {
    id: 9,
    name: 'Machine Learning Foundations: A Case Study Approach',
    issuer: 'University of Washington via Coursera',
    date: '2021',
    category: 'AI & Machine Learning',
    icon: Award
  },
  {
    id: 10,
    name: 'Modern JavaScript: ES6 Basics',
    issuer: 'Coursera',
    date: '2021',
    category: 'JavaScript',
    icon: Award
  },
  {
    id: 11,
    name: 'IT Security: Defense Against the Digital Dark Arts',
    issuer: 'Google',
    date: '2020',
    credentialId: 'ZX3VPWSSTH4S',
    category: 'Cybersecurity',
    icon: Award
  },
  {
    id: 12,
    name: 'Introduction to Cloud Identity',
    issuer: 'Google Cloud',
    date: '2020',
    credentialId: 'U5QSJ5NKGADD',
    category: 'Cloud Computing',
    icon: Award
  },
  {
    id: 13,
    name: 'Technical Support Fundamentals',
    issuer: 'Google',
    date: '2020',
    category: 'IT Fundamentals',
    icon: Award
  }
];

export const skills = [
  {
    category: "AI & Agentic Systems",
    icon: Monitor,
    items: [
      { name: "LLM Integration", icon: "🤖" },
      { name: "LangGraph", icon: "🕸️" },
      { name: "Agentic Workflows", icon: "⚡" },
      { name: "AI Governance & Guardrails", icon: "🛡️" },
      { name: "Embeddings & RAG", icon: "🧠" }
    ]
  },
  {
    category: "Frontend Development",
    icon: Code,
    items: [
      { name: "React", icon: "⚛️" },
      { name: "Next.js", icon: "▲" },
      { name: "TypeScript", icon: "🔷" },
      { name: "JavaScript (ES6+)", icon: "🟨" },
      { name: "Tailwind CSS", icon: "💨" },
      { name: "Material UI", icon: "🧩" },
      { name: "Kendo UI", icon: "🛠️" },
      { name: "Zustand", icon: "🐻" },
      { name: "Redux", icon: "📦" },
      { name: "Context API", icon: "🔗" }
    ]
  },
  {
    category: "Backend & Databases",
    icon: Database,
    items: [
      { name: "Python", icon: "🐍" },
      { name: "FastAPI", icon: "⚡" },
      { name: "Node.js", icon: "🟢" },
      { name: "Express.js", icon: "🚂" },
      { name: "PostgreSQL", icon: "🐘" },
      { name: "SQLAlchemy", icon: "🗄️" },
      { name: "Redis", icon: "🟥" },
      { name: "MongoDB", icon: "🍃" },
      { name: "REST APIs", icon: "🔌" },
      { name: "OAuth 2.0 & JWT", icon: "🔐" }
    ]
  },
  {
    category: "Cloud, Containers & DevOps",
    icon: Cloud,
    items: [
      { name: "Azure Kubernetes Service (AKS)", icon: "☸️" },
      { name: "Microsoft Azure", icon: "🔵" },
      { name: "Docker", icon: "🐳" },
      { name: "CI/CD Pipelines", icon: "🔄" },
      { name: "GitHub Actions", icon: "⚙️" },
      { name: "Nginx", icon: "🌐" },
      { name: "AWS", icon: "🟠" },
      { name: "Linux", icon: "🐧" }
    ]
  },
  {
    category: "Data Visualization",
    icon: BarChart3,
    items: [
      { name: "AG Grid", icon: "📋" },
      { name: "Recharts", icon: "📊" },
      { name: "Highcharts", icon: "📈" },
      { name: "Nivo", icon: "🎯" },
      { name: "Chart.js", icon: "📉" }
    ]
  },
  {
    category: "Mobile & Testing",
    icon: Smartphone,
    items: [
      { name: "React Native (Expo)", icon: "📱" },
      { name: "Jest", icon: "🃏" },
      { name: "React Testing Library", icon: "⚛️" },
      { name: "Pytest", icon: "🧪" },
      { name: "Cypress", icon: "🌲" },
      { name: "Postman", icon: "📬" }
    ]
  }
];

export const projects = [
  {
    id: 'job-hunter-ai',
    title: 'Job Hunter AI',
    description: 'Autonomous AI agent and executive dashboard that continuously discovers, evaluates, and drafts tailored job applications across GCC countries with human-in-the-loop approvals.',
    icon: Monitor,
    tech: 'Python, FastAPI, LangGraph, PostgreSQL, SQLAlchemy, React',
    highlights: [
      'LangGraph agentic workflow with PostgreSQL checkpoints',
      'Truthfulness quality gates & human-in-the-loop approvals',
      'Automated GCC job source discovery & visa detection',
      'CI/CD worker & dashboard deployment on GitHub Actions'
    ],
    category: 'AI/ML Application',
    date: '2026-10-29',
    status: 'Active',
    githubUrl: 'https://github.com/abiddasurkar/job-hunter-ai',
    liveUrl: null
  },
  {
    id: 'biai',
    title: 'BIAI — AI Business Advisor',
    description: 'End-to-end AI-powered Business Intelligence platform converting raw Excel/CSV business data into automated dashboards, KPIs, diagnostic insights, and conversational BI.',
    icon: BarChart3,
    tech: 'React, TypeScript, AI/ML, Automated KPIs, Conversational BI',
    highlights: [
      'Automated Excel/CSV ingestion & KPI generation',
      'Diagnostic insights & actionable recommendations',
      'Conversational business intelligence interface',
      'Modular monorepo architecture with automated tests'
    ],
    category: 'AI/ML Application',
    date: '2026-10-05',
    status: 'Active',
    githubUrl: 'https://github.com/Wise-AIBI/BIAI',
    liveUrl: null
  },
  {
    id: 'coupon-referral-marketplace',
    title: 'Coupon Referral Marketplace',
    description: 'WhatsApp-native referral marketplace for verified coupon and referral code sharing with FastAPI backend and automated static sync.',
    icon: MessageCircle,
    tech: 'FastAPI, Python, React, GitHub Actions',
    highlights: [
      'WhatsApp-native coupon & referral sharing workflow',
      'FastAPI backend integrated with React frontend',
      'Automated static sync and GitHub Actions CI/CD'
    ],
    category: 'Web Application',
    date: '2026-09-20',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/coupon-referral-marketplace',
    liveUrl: null
  },
  {
    id: 'vulnerability-detector',
    title: 'Bug Bounty Scanner v6.0',
    description: 'ML-powered security vulnerability scanner with preloaded singleton models, persistent Docker model caching, and a React frontend.',
    icon: Settings,
    tech: 'Python, Machine Learning, React, Docker',
    highlights: [
      'Singleton model preloading for 60–80% faster scans',
      'Container-ready Docker architecture with persistent cache',
      'Health checks and graceful fallback loading'
    ],
    category: 'AI/ML Application',
    date: '2025-11-30',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/vulnerability-detector',
    liveUrl: null
  },
  {
    id: 'pet-adoption',
    title: 'Pet Adoption Management System',
    description: 'Full-stack MERN application covering the end-to-end pet adoption workflow from public browsing and filtering to applications and admin management.',
    icon: User,
    tech: 'React, Node.js, Express, MongoDB, Tailwind CSS, JWT',
    highlights: [
      'Search & filter pets by species, age, and breed',
      'Role-based JWT authentication & protected routes',
      'Admin dashboard for managing adoption requests'
    ],
    category: 'Web Application',
    date: '2025-11-23',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/pet-adoption-frontend',
    liveUrl: null
  },
  {
    id: 'progress-tracker',
    title: 'Progress Tracker Mobile App',
    description: 'Cross-platform mobile productivity and progress tracking app built with Expo Router, TypeScript, and local AsyncStorage persistence.',
    icon: Smartphone,
    tech: 'React Native, Expo, TypeScript, AsyncStorage',
    highlights: [
      'Tab-based navigation with insights & explore views',
      'Authentication flow & offline-first AsyncStorage',
      'Cross-platform iOS & Android support via Expo'
    ],
    category: 'Mobile Application',
    date: '2026-10-12',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/progress-tracker',
    liveUrl: null
  },
  {
    id: 'banking-dashboard',
    title: 'Enterprise Reinsurance & Banking UI',
    description: 'Modernized legacy enterprise systems with React, Next.js, and Kendo React components for improved scalability, performance, and security.',
    icon: DollarSign,
    tech: 'React, Next.js, Kendo React, Azure, Docker',
    highlights: [
      'Migrated 16+ legacy pages to unified React architecture',
      'Improved performance by 25%',
      'OAuth 2.0 & RBAC integration'
    ],
    category: 'Web Application',
    date: '2024-11-15',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/banking-dashboard',
    liveUrl: 'https://abiddasurkar.github.io/banking-dashboard/'
  },
  {
    id: 'document-processing-system',
    title: 'Document Processing System',
    description: 'AI-powered OCR and document extraction app using PDF.js, Tesseract.js, and AI chat for automated classification and validation workflows.',
    icon: BookOpen,
    tech: 'React, PDF.js, Tesseract.js, AI Chat',
    highlights: [
      'Client-side PDF rendering & Tesseract OCR extraction',
      'Interactive AI document Q&A chat',
      'Automated classification workflow'
    ],
    category: 'AI/ML Application',
    date: '2025-11-14',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/document-processing-system',
    liveUrl: 'https://abiddasurkar.github.io/document-processing-system'
  },
  {
    id: 'multi-data-dashboard',
    title: 'Multi-Data Dashboard',
    description: 'Real-time analytics dashboard aggregating weather, crypto, news, and COVID/country datasets with Recharts and Zustand state management.',
    icon: BarChart3,
    tech: 'React, Recharts, Zustand, Framer Motion, Tailwind CSS',
    highlights: [
      'Multi-source real-time data aggregation',
      'Interactive Recharts visualizations',
      'Clean state management with Zustand'
    ],
    category: 'Data Visualization',
    date: '2025-11-16',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/multi-data-dashboard',
    liveUrl: 'https://abiddasurkar.github.io/multi-data-dashboard/'
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Platform',
    description: 'Full-featured e-commerce storefront and admin panel with cart management, authentication, product search, and toast notifications.',
    icon: DollarSign,
    tech: 'React, Context API, Tailwind CSS, Axios',
    highlights: [
      'Shopping cart & checkout workflow',
      'Admin panel for inventory management',
      'Product search and filtering'
    ],
    category: 'Web Application',
    date: '2025-11-15',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/ecommerce-platform',
    liveUrl: 'https://abiddasurkar.github.io/ecommerce-platform'
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio',
    description: 'Modern responsive portfolio website showcasing projects, AI engineering experience, and skills with smooth Framer Motion animations.',
    icon: User,
    tech: 'React, Tailwind CSS, Framer Motion, Chart.js',
    highlights: [
      'Responsive design with dark/light theme',
      'Smooth Framer Motion animations',
      'Interactive project carousel & skill breakdown'
    ],
    category: 'Portfolio Website',
    date: '2026-12-03',
    status: 'Completed',
    githubUrl: 'https://github.com/abiddasurkar/abiddasurkar',
    liveUrl: 'https://abiddasurkar.github.io/portfolio/'
  }
];
