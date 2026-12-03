import { SITE_URL } from '@/lib/siteConfig';
import { projects } from '@/data/profileData';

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
      url: `${SITE_URL}/contact/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  const projectRoutes = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}/`,
    lastModified: new Date(project.date || '2026-12-03'),
    changeFrequency: 'monthly',
    priority: project.featured ? 0.85 : 0.75,
  }));

  return [...staticRoutes, ...projectRoutes];
}
