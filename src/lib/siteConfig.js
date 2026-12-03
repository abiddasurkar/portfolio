export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || 'https://abiddasurkar.github.io/portfolio'
).replace(/\/$/, '');

/**
 * Prefix static asset paths under /public with Next.js basePath when configured.
 */
export function withBasePath(path) {
  if (!path) return BASE_PATH || '/';
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${normalized}`;
}

export const USER_PROFILE = {
  name: 'Abid Dasurkar',
  title: 'Full Stack AI Engineer',
  tagline:
    'Full Stack AI Engineer | React, Next.js & Python (FastAPI) | LangGraph Multi-Agent Systems | Azure AKS & Docker',
  shortSummary:
    'Full Stack AI Engineer with 4 years of experience at Synechron (serving Mashreq Bank, UAE & global financial clients) building enterprise Agentic Studios, multi-agent LangGraph/Azure OpenAI/Claude pipelines, React/Next.js applications, and containerized Python (FastAPI) workloads on Azure Kubernetes Service (AKS).',
  bio: `Full Stack AI Engineer at Synechron (Client: Mashreq Bank, UAE) with 4+ years of experience building enterprise web applications, multi-agent AI platforms, and AI governance workflows. Proficient in React, Next.js, TypeScript, Python (FastAPI), LangGraph, Azure OpenAI, Claude, PostgreSQL/pgvector, WebSockets, Kafka, and Docker on Azure Kubernetes Service (AKS).`,
  email: 'abiddasurkar@gmail.com',
  phone: '+91 8275434589',
  location: 'Pune, Maharashtra, India',
  github: 'https://github.com/abiddasurkar',
  linkedin: 'https://www.linkedin.com/in/abiddasurkar/',
  resumePath: '/ABID_FullStack_Developer_4Yrs_Experience.pdf',
  profileImagePath: '/user.jpg',
  ogImagePath: '/user.jpg',
  keywords: [
    'Abid Dasurkar',
    'Full Stack AI Engineer',
    'AI Governance Platform',
    'Agentic Workflows',
    'Next.js Developer',
    'React Developer',
    'Python FastAPI Developer',
    'LangGraph Multi-Agent Systems',
    'Azure OpenAI',
    'Claude AI',
    'pgvector',
    'WebSockets',
    'Kafka',
    'Azure Kubernetes Service',
    'Docker',
    'Mashreq Bank',
    'Synechron',
    'Pune India',
  ],
};

export function buildPageMetadata({ title, description, canonical, keywords, type = 'website' }) {
  const fullUrl = canonical === '/' ? SITE_URL : `${SITE_URL}${canonical}`;
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical },
    openGraph: {
      type,
      locale: 'en_US',
      url: fullUrl,
      siteName: `${USER_PROFILE.name} Portfolio`,
      title: `${title} — ${USER_PROFILE.name}`,
      description,
      images: [
        {
          url: `${SITE_URL}${USER_PROFILE.ogImagePath}`,
          width: 512,
          height: 512,
          alt: `${USER_PROFILE.name} — ${USER_PROFILE.title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — ${USER_PROFILE.name}`,
      description,
      images: [`${SITE_URL}${USER_PROFILE.ogImagePath}`],
    },
  };
}
