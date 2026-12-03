import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  ExternalLink,
  Layers,
  Tag,
  Zap,
  BookOpen,
} from 'lucide-react';
import { projects } from '@/data/profileData';
import { articles } from '@/data/articlesData';
import { SITE_URL, USER_PROFILE, buildPageMetadata } from '@/lib/siteConfig';
import { JsonLd } from '@/components/common/JsonLd';
import { PortfolioIcon } from '@/components/common/PortfolioIcon';
import { GithubIcon } from '@/components/common/SocialIcons';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.id === slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return buildPageMetadata({
    title: `${project.title} — Case Study`,
    description: `${project.description} Built with ${project.tech}.`,
    keywords: [project.title, project.category, ...project.tech.split(', '), USER_PROFILE.name],
    canonical: `/projects/${project.id}/`,
    type: 'article',
  });
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.id === slug);

  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];
  const relatedArticles = articles.filter((a) => a.relatedProjectSlug === project.id);
  const techList = project.tech.split(', ');

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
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
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects/` },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `${SITE_URL}/projects/${project.id}/`,
          },
        ],
      },
    ],
  };

  return (
    <article className="py-8 sm:py-12 relative z-10">
      <JsonLd data={caseStudySchema} />

      <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
          <Link href="/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Home
          </Link>
          <span>/</span>
          <Link href="/projects/" className="hover:text-emerald-600 dark:hover:text-emerald-400">
            Projects
          </Link>
          <span>/</span>
          <span className="text-zinc-900 dark:text-white truncate">{project.title}</span>
        </nav>

        <div className="rounded-3xl border shadow-xl overflow-hidden bg-white border-zinc-200 dark:bg-zinc-900/80 dark:border-white/10">
          <div className="bg-zinc-900 p-6 sm:p-10 text-white border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2.5 mb-5 font-mono text-xs">
              <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {project.status}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-200">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-zinc-200">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {project.date}
              </span>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 flex-shrink-0">
                <PortfolioIcon name={project.icon} className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
                  {project.title}
                </h1>
                <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10 space-y-8">
            {project.flowSteps && project.flowSteps.length > 0 && (
              <section aria-labelledby="pipeline-heading">
                <h2
                  id="pipeline-heading"
                  className="text-sm font-mono font-semibold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2"
                >
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  SYSTEM ARCHITECTURE FLOW
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.flowSteps.map((step, i) => (
                    <div
                      key={step}
                      className="p-3.5 rounded-2xl border bg-zinc-50 border-zinc-200 dark:bg-zinc-950/60 dark:border-white/10"
                    >
                      <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-1">
                        0{i + 1}
                      </div>
                      <div className="text-sm font-semibold text-zinc-900 dark:text-white">
                        {step}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.problem && (
                <section className="p-5 rounded-2xl border bg-zinc-50/80 border-zinc-200 dark:bg-zinc-950/50 dark:border-white/10">
                  <h2 className="text-base font-bold text-zinc-900 dark:text-white mb-2">
                    Problem Statement
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {project.problem}
                  </p>
                </section>
              )}

              {project.architecture && (
                <section className="p-5 rounded-2xl border bg-zinc-50/80 border-zinc-200 dark:bg-zinc-950/50 dark:border-white/10">
                  <h2 className="text-base font-bold text-zinc-900 dark:text-white mb-2">
                    Architecture &amp; Solution
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {project.architecture}
                  </p>
                </section>
              )}
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                  Key Engineering Highlights
                </h2>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-600 dark:text-zinc-300"
                    >
                      <Zap className="w-4 h-4 text-emerald-500 mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.deepDive && project.deepDive.length > 0 && (
              <section className="p-5 sm:p-6 rounded-2xl border bg-zinc-50/70 border-zinc-200 dark:bg-zinc-950/50 dark:border-white/10">
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                  Engineering Deep Dive &amp; Implementation Notes
                </h2>
                <div className="space-y-3 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                  {project.deepDive.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            )}

            {relatedArticles.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                  Related Engineering Articles
                </h2>
                <div className="space-y-2.5">
                  {relatedArticles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/blog/${article.slug}/`}
                      className="flex items-center justify-between gap-3 p-4 rounded-2xl border bg-zinc-50 border-zinc-200 hover:border-emerald-400 dark:bg-zinc-950/60 dark:border-white/10 dark:hover:border-emerald-500/40 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-xs text-emerald-700 dark:text-emerald-400 mb-0.5">
                          {article.category} • {article.readTime}
                        </div>
                        <div className="font-semibold text-sm text-zinc-900 dark:text-white truncate">
                          {article.title}
                        </div>
                      </div>
                      <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {techList.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-xl font-mono text-xs font-medium border bg-zinc-50 border-zinc-200 text-zinc-700 dark:bg-zinc-800 dark:border-white/10 dark:text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-zinc-200 dark:border-white/10">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm border bg-zinc-50 border-zinc-200 text-zinc-800 hover:bg-zinc-100 dark:bg-zinc-800 dark:border-white/15 dark:text-white transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>View Source on GitHub</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Demo</span>
                </a>
              )}
              <Link
                href="/projects/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm border border-zinc-200 text-zinc-700 hover:bg-zinc-50 dark:border-white/15 dark:text-zinc-300 dark:hover:bg-white/5 ml-auto transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>All Projects</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          <Link
            href={`/projects/${prevProject.id}/`}
            className="p-4 rounded-2xl border bg-white border-zinc-200 hover:border-emerald-400 dark:bg-zinc-900/60 dark:border-white/10 dark:hover:border-emerald-500/40 transition-colors flex items-center gap-3"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-zinc-500">Previous Case Study</div>
              <div className="font-semibold text-sm text-zinc-900 dark:text-white truncate">
                {prevProject.title}
              </div>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.id}/`}
            className="p-4 rounded-2xl border bg-white border-zinc-200 hover:border-emerald-400 dark:bg-zinc-900/60 dark:border-white/10 dark:hover:border-emerald-500/40 transition-colors flex items-center justify-end text-right gap-3"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-zinc-500">Next Case Study</div>
              <div className="font-semibold text-sm text-zinc-900 dark:text-white truncate">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
