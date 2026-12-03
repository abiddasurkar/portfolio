import BlogListClient from '@/components/blog/BlogListClient';
import PageHeader from '@/components/common/PageHeader';
import { JsonLd } from '@/components/common/JsonLd';
import { SITE_URL, USER_PROFILE, buildPageMetadata } from '@/lib/siteConfig';
import { articles } from '@/data/articlesData';

export const metadata = buildPageMetadata({
  title: 'Engineering Writing & AI Architecture Notes',
  description: `Technical engineering articles by ${USER_PROFILE.name} on multi-agent LangGraph pipelines, Azure OpenAI, FastAPI, AKS, enterprise React migrations, and Next.js optimization.`,
  canonical: '/blog/',
});

export default function BlogPage() {
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: `${USER_PROFILE.name} — Engineering Writing`,
    url: `${SITE_URL}/blog/`,
    author: { '@id': `${SITE_URL}/#person` },
    blogPost: articles.map((article) => ({
      '@type': 'TechArticle',
      headline: article.title,
      description: article.summary,
      datePublished: article.publishedAt,
      url: `${SITE_URL}/blog/${article.slug}/`,
      keywords: article.tags.join(', '),
      author: { '@id': `${SITE_URL}/#person` },
    })),
  };

  return (
    <div className="py-8 sm:py-12 relative z-10">
      <JsonLd data={blogSchema} />
      <div className="container mx-auto max-w-6xl px-4 sm:px-6">
        <PageHeader
          eyebrow="TECHNICAL WRITING"
          title="Engineering Architecture Notes"
          description="Deep dives into multi-agent AI pipelines, FastAPI backends, Azure AKS governance, and modern React & Next.js performance."
        />

        <BlogListClient />
      </div>
    </div>
  );
}
