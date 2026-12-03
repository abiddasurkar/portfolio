import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ThemeScript } from '@/components/common/ThemeScript';
import Navbar from '@/components/navbar';
import Footer from '@/components/common/Footer';
import ScrollToTop from '@/components/common/ScrollToTop';
import BackgroundEffects from '@/components/common/BackgroundEffects';
import { JsonLd } from '@/components/common/JsonLd';
import { SITE_URL, USER_PROFILE, withBasePath } from '@/lib/siteConfig';
import { experience, education, skills } from '@/data/profileData';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-mono',
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${USER_PROFILE.name} — ${USER_PROFILE.title} | React, Next.js & Agentic AI`,
    template: `%s | ${USER_PROFILE.name}`,
  },
  description: USER_PROFILE.shortSummary,
  keywords: USER_PROFILE.keywords,
  authors: [{ name: USER_PROFILE.name, url: SITE_URL }],
  creator: USER_PROFILE.name,
  alternates: {
    canonical: './',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: `${USER_PROFILE.name} Portfolio`,
    title: `${USER_PROFILE.name} — ${USER_PROFILE.title}`,
    description: USER_PROFILE.shortSummary,
    images: [
      {
        url: `${SITE_URL}${USER_PROFILE.ogImagePath}`,
        width: 512,
        height: 512,
        alt: `${USER_PROFILE.name} — ${USER_PROFILE.title}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${USER_PROFILE.name} — ${USER_PROFILE.title}`,
    description: USER_PROFILE.shortSummary,
    images: [`${SITE_URL}${USER_PROFILE.ogImagePath}`],
  },
  icons: {
    icon: [
      { url: withBasePath('/icon.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/favicon.ico'), sizes: '64x64 48x48 32x32 16x16' },
    ],
    shortcut: withBasePath('/favicon.ico'),
    apple: withBasePath('/logo192.png'),
  },
  manifest: withBasePath('/manifest.webmanifest'),
};

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f6' },
    { media: '(prefers-color-scheme: dark)', color: '#080c14' },
  ],
};

export default function RootLayout({ children }) {
  const knowsAbout = Array.from(
    new Set(skills.flatMap((group) => group.items.map((item) => item.name)))
  );

  const personSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${USER_PROFILE.name} — ${USER_PROFILE.title}`,
        description: USER_PROFILE.shortSummary,
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: USER_PROFILE.name,
        jobTitle: USER_PROFILE.title,
        url: SITE_URL,
        image: `${SITE_URL}${USER_PROFILE.profileImagePath}`,
        email: USER_PROFILE.email,
        telephone: USER_PROFILE.phone,
        description: USER_PROFILE.shortSummary,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Pune',
          addressRegion: 'Maharashtra',
          addressCountry: 'IN',
        },
        worksFor: {
          '@type': 'Organization',
          name: experience[0].company,
          url: experience[0].companyUrl,
        },
        alumniOf: education.map((edu) => ({
          '@type': 'EducationalOrganization',
          name: edu.institution,
          url: edu.institutionUrl,
        })),
        sameAs: [USER_PROFILE.linkedin, USER_PROFILE.github],
        knowsAbout,
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
        <JsonLd data={personSchema} />
      </head>
      <body className="font-sans min-h-screen flex flex-col relative overflow-x-hidden transition-colors duration-300 bg-[#FAF9F6] text-slate-900 dark:bg-[#080c14] dark:text-slate-100">
        <AppProvider>
          <ThemeProvider>
            <BackgroundEffects />
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
            <ScrollToTop />
          </ThemeProvider>
        </AppProvider>
      </body>
    </html>
  );
}
