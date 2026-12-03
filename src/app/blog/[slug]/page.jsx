import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock, Layers } from 'lucide-react';
import { articles } from '@/data/articlesData';
import { projects } from '@/data/profileData';
import { SITE_URL, USER_PROFILE, buildPageMetadata } from '@/lib/siteConfig';
import { JsonLd } from '@/components/common/JsonLd';

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return { title: 'Article Not Found' };
  }

  return buildPageMetadata({
    title: article.title,
    description: article.summary,
    keywords: [...article.tags, article.category, USER_PROFILE.name],
    canonical: `/blog/${article.slug}/`,
    type: 'article',
  });
}

export default async function BlogDetailPage({ params }) {
  const { slug } = await params;
  const index = articles.findIndex((a) => a.slug === slug);

  if (index === -1) {
    notFound();
  }

  const article = articles[index];
  const prevArticle = articles[(index - 1 + articles.length) % articles.length];
  const nextArticle = articles[(index + 1) % articles.length];
  const relatedProject = projects.find((p) => p.id === article.relatedProjectSlug);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TechArticle',
        headline: article.title,
        description: article.summary,
        datePublished: article.publishedAt,
        dateModified: article.publishedAt,
        url: `${SITE_URL}/blog/${article.slug}/`,
        image: `${SITE_URL}${USER_PROFILE.ogImagePath}`,
        keywords: article.tags.join(', '),
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Writing', item: `${SITE_URL}/blog/` },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: `${SITE_URL}/blog/${article.slug}/`,
          },
        ],
      },
    ],
  };

  return (
    <article className="py-8 sm:py-12 relative z-10">
      <JsonLd data={articleSchema} />

      <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 font-mono text-xs flex items-center gap-2 text-slate-500 dark:text-slate-400"
        >
          <Link href="/" className="hover:text-blue-800 dark:hover:text-sky-400">
            Home
          </Link>
          <span>/</span>
          <Link href="/blog/" className="hover:text-blue-800 dark:hover:text-sky-400">
            Writing
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-white truncate">{article.title}</span>
        </nav>

        <div className="rounded-3xl border shadow-xl overflow-hidden bg-white border-slate-200 dark:bg-slate-900/80 dark:border-white/10">
          <header className="bg-gradient-to-r from-[#091124] via-[#172b52] to-[#0f172a] p-6 sm:p-10 text-white border-b border-white/10">
            <div className="flex flex-wrap items-center gap-2.5 mb-4 font-mono text-xs">
              <span className="px-3 py-1 rounded-full bg-sky-400/20 text-sky-200 border border-sky-400/35">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-slate-200">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {article.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-slate-200">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight mb-3 leading-tight">
              {article.title}
            </h1>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed">{article.summary}</p>
          </header>

          <div className="p-6 sm:p-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {section.heading}
                </h2>
                {section.paragraphs?.map((para) => (
                  <p
                    key={para}
                    className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="space-y-2 pt-1">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-700 dark:bg-sky-400 mt-2.5 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="pt-6 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs border bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-white/10 dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {relatedProject && (
                <Link
                  href={`/projects/${relatedProject.id}/`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-blue-900 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                >
                  <Layers className="w-4 h-4" aria-hidden="true" />
                  <span>Related: {relatedProject.title}</span>
                </Link>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
          <Link
            href={`/blog/${prevArticle.slug}/`}
            className="p-4 rounded-2xl border bg-white border-slate-200 hover:border-blue-700/50 dark:bg-slate-900/60 dark:border-white/10 dark:hover:border-sky-400/40 transition-colors flex items-center gap-3"
          >
            <ArrowLeft className="w-4 h-4 text-blue-800 dark:text-sky-400 flex-shrink-0" />
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-slate-500">Previous Article</div>
              <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                {prevArticle.title}
              </div>
            </div>
          </Link>

          <Link
            href={`/blog/${nextArticle.slug}/`}
            className="p-4 rounded-2xl border bg-white border-slate-200 hover:border-blue-700/50 dark:bg-slate-900/60 dark:border-white/10 dark:hover:border-sky-400/40 transition-colors flex items-center justify-end text-right gap-3"
          >
            <div className="min-w-0">
              <div className="font-mono text-[11px] text-slate-500">Next Article</div>
              <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                {nextArticle.title}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-blue-800 dark:text-sky-400 flex-shrink-0" />
          </Link>
        </div>
      </div>
    </article>
  );
}
