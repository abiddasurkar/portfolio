import { SITE_URL } from '@/lib/siteConfig';

export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
      },
      {
        userAgent: ['Googlebot', 'Google-Extended', 'GPTBot', 'OAI-SearchBot', 'PerplexityBot', 'ClaudeBot', 'Anthropic-AI', 'Applebot-Extended'],
        allow: '/',
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
