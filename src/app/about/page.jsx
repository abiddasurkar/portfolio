import AboutClient from '@/components/about/AboutClient';
import { JsonLd } from '@/components/common/JsonLd';
import { SITE_URL, USER_PROFILE, buildPageMetadata } from '@/lib/siteConfig';
import { experience } from '@/data/profileData';
import { portfolioFaqs } from '@/data/faqData';

export const metadata = buildPageMetadata({
  title: 'About, Experience & Skills',
  description: `Career timeline, technical skills, education, and certifications of ${USER_PROFILE.name}, Full Stack AI Engineer at Synechron serving Mashreq Bank UAE.`,
  canonical: '/about/',
});

export default function AboutPage() {
  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        url: `${SITE_URL}/about/`,
        mainEntity: {
          '@id': `${SITE_URL}/#person`,
        },
        about: experience.map((role) => ({
          '@type': 'Role',
          roleName: role.title,
          startDate: role.duration,
          description: role.achievements.join(' '),
        })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: portfolioFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={profilePageSchema} />
      <AboutClient />
    </>
  );
}
