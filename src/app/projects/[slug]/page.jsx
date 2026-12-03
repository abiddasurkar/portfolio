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
        <nav aria-label="Breadcrumb" className="mb-6 font-mono text-xs flex items-center gap-2 text-slate-500 dark:text-slate-400">
          <Link href="/" className="hover:text-blue-800 dark:hover:text-sky-400">
            Home
          </Link>
          <span>/</span>
          <Link href="/projects/" className="hover:text-blue-800 dark:hover:text-sky-400">
            Projects
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-white truncate">{project.title}</span>
        </nav>

        <div className="rounded-3xl border shadow-xl overflow-hidden bg-white border-slate-200 dark:bg-slate-900/80 dark:border-white/10">
          <div className="bg-gradient-to-r from-[#091124] via-[#172b52] to-[#0f172a] p-6 sm:p-10 text-white border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2.5 mb-5 font-mono text-xs">
              <span className="px-3 py-1 rounded-full bg-sky-400/20 text-sky-200 border border-sky-400/35">
                {project.status}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-slate-200">
                <Tag className="w-3.5 h-3.5" aria-hidden="true" />
                {project.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-slate-200">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {project.date}
              </span>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-300 flex-shrink-0">
                <PortfolioIcon name={project.icon} className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
                  {project.title}
                </h1>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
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
                  className="text-sm font-mono font-semibold text-blue-800 dark:text-sky-400 mb-3 flex items-center gap-2"
                >
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  SYSTEM ARCHITECTURE FLOW
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {project.flowSteps.map((step, i) => (
                    <div
                      key={step}
                      className="p-3.5 rounded-2xl border bg-slate-50 border-slate-200 dark:bg-slate-950/60 dark:border-white/10 min-w-0"
                    >
                      <div className="text-xs font-mono text-blue-800 dark:text-sky-400 mb-1">
                        0{i + 1}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-white break-words">
                        {step}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {project.problem && (
                <section className="p-5 rounded-2xl border bg-slate-50/80 border-slate-200 dark:bg-slate-950/50 dark:border-white/10">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    Problem Statement
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.problem}
                  </p>
                </section>
              )}

              {project.architecture && (
                <section className="p-5 rounded-2xl border bg-slate-50/80 border-slate-200 dark:bg-slate-950/50 dark:border-white/10">
                  <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                    Architecture &amp; Solution
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.architecture}
                  </p>
                </section>
              )}
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Key Engineering Highlights
                </h2>
                <ul className="space-y-2.5">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300"
                    >
                      <Zap className="w-4 h-4 text-blue-700 dark:text-sky-400 mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {project.deepDive && project.deepDive.length > 0 && (
              <section className="p-5 sm:p-6 rounded-2xl border bg-slate-50/70 border-slate-200 dark:bg-slate-950/50 dark:border-white/10">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Engineering Deep Dive &amp; Implementation Notes
                </h2>
                <div className="space-y-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {project.deepDive.map((para) => (
                    <p key={para}>{para}</p>
                  ))}
                </div>
              </section>
            )}

            {relatedArticles.length > 0 && (
              <section>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                  Related Engineering Articles
                </h2>
                <div className="space-y-2.5">
                  {relatedArticles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/blog/${article.slug}/`}
                      className="flex items-center justify-between gap-3 p-4 rounded-2xl border bg-slate-50 border-slate-200 hover:border-blue-700/50 dark:bg-slate-950/60 dark:border-white/10 dark:hover:border-sky-400/40 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="font-mono text-xs text-blue-800 dark:text-sky-400 mb-0.5">
                          {article.category} • {article.readTime}
                        </div>
                        <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                          {article.title}
                        </div>
                      </div>
                      <BookOpen className="w-4 h-4 text-blue-800 dark:text-sky-400 flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Tech Stack</h2>
              <div className="flex flex-wrap gap-2">
                {techList.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-xl font-mono text-xs font-medium border bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-white/10 dark:text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200 dark:border-white/10">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm border bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 dark:bg-slate-800 dark:border-white/15 dark:text-white transition-colors"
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
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-blue-900 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Live Demo</span>
                </a>
              )}
              <Link
                href="/projects/"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm border border-slate-200 text-slate-700 hover:bg-slate-50 dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5 ml-auto transition-colors"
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
            className="p-4 rounded-2xl border bg-white border-slate-200 hover:border-blue-700/50 dark:bg-slate-900/60 dark:border-white/10 dark:hover:border-sky-400/40 transition-colors flex items-center gap-3"
          >
            <ArrowLeft className="w-4 h-4 text-blue-800 dark:text-sky-400 flex-shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-slate-500">Previous Case Study</div>
              <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                {prevProject.title}
              </div>
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.id}/`}
            className="p-4 rounded-2xl border bg-white border-slate-200 hover:border-blue-700/50 dark:bg-slate-900/60 dark:border-white/10 dark:hover:border-sky-400/40 transition-colors flex items-center justify-end text-right gap-3"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-slate-500">Next Case Study</div>
              <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-blue-800 dark:text-sky-400 flex-shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
