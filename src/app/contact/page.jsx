import ContactClient from '@/components/contact/ContactClient';
import { USER_PROFILE, buildPageMetadata } from '@/lib/siteConfig';

export const metadata = buildPageMetadata({
  title: 'Contact',
  description: `Contact ${USER_PROFILE.name} (${USER_PROFILE.title}) for Full Stack AI, React, Next.js, FastAPI, or cloud architecture collaborations.`,
  canonical: '/contact/',
});

export default function ContactPage() {
  return <ContactClient />;
}
