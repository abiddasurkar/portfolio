import ProjectsClient from '@/components/projects/ProjectsClient';
import { JsonLd } from '@/components/common/JsonLd';
import { SITE_URL, USER_PROFILE, buildPageMetadata } from '@/lib/siteConfig';
import { projects } from '@/data/profileData';

export const metadata = buildPageMetadata({
  title: 'Projects — AI Agents, Full-Stack & Enterprise Web Apps',
  description: `Explore ${projects.length} AI/ML, full-stack, mobile, and enterprise web engineering projects built by ${USER_PROFILE.name} using Python, FastAPI, LangGraph, React, Next.js, and Docker.`,
  canonical: '/projects/',
});

export default function ProjectsPage() {
  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${USER_PROFILE.name} — Software & AI Engineering Projects`,
    url: `${SITE_URL}/projects/`,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'SoftwareApplication',
        name: project.title,
        applicationCategory: project.category,
        description: project.description,
        datePublished: project.date,
        url: `${SITE_URL}/projects/${project.id}/`,
        codeRepository: project.githubUrl,
        programmingLanguage: project.tech,
        author: { '@id': `${SITE_URL}/#person` },
      },
    })),
  };

  return (
    <div className="py-8 sm:py-12 relative z-10">
      <JsonLd data={itemListSchema} />
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center mb-10">
          <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
            PORTFOLIO INDEX
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
            Projects &amp; Case Studies
          </h1>
          <p className="max-w-2xl mx-auto text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
            Multi-agent AI platforms, enterprise banking modernization, security tools, and full-stack applications.
          </p>
        </div>

        <ProjectsClient />
      </div>
    </div>
  );
}
