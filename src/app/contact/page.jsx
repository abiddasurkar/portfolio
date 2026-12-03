import ContactClient from '@/components/contact/ContactClient';
import { USER_PROFILE } from '@/lib/siteConfig';

export const metadata = {
  title: 'Contact',
  description: `Contact ${USER_PROFILE.name} (${USER_PROFILE.title}) for Full Stack AI, React, Next.js, FastAPI, or cloud architecture collaborations.`,
  alternates: {
    canonical: '/contact/',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
