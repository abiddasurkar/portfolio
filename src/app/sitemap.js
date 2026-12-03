import { SITE_URL } from '@/lib/siteConfig';
import { projects } from '@/data/profileData';
import { articles } from '@/data/articlesData';

export const dynamic = 'force-static';

export default function sitemap() {
  const lastModified = new Date('2026-12-03');

  const staticRoutes = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/projects/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: `${SITE_URL}/blog/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/llms.txt`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ];

  const projectRoutes = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}/`,
    lastModified: new Date(project.date || '2026-12-03'),
    changeFrequency: 'monthly',
    priority: project.featured ? 0.85 : 0.75,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${SITE_URL}/blog/${article.slug}/`,
    lastModified: new Date(article.publishedAt || '2026-12-03'),
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
