import Link from 'next/link';
import { Mail, Globe, Briefcase } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/common/SocialIcons';
import { USER_PROFILE, withBasePath } from '@/lib/siteConfig';

export default function Footer() {
  const socialLinks = [
    { icon: GithubIcon, href: USER_PROFILE.github, label: 'GitHub' },
    { icon: LinkedinIcon, href: USER_PROFILE.linkedin, label: 'LinkedIn' },
    { icon: Briefcase, href: 'https://wuzzuf.net/me/Dasurkar-Abid-6e7f4971be', label: 'Wuzzuf' },
    { icon: Globe, href: 'https://himalayas.app/@abiddasurkar', label: 'Himalayas' },
    { icon: Mail, href: `mailto:${USER_PROFILE.email}`, label: 'Email' },
  ];

  return (
    <footer className="relative border-t border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-[#080c14]/85 backdrop-blur-md">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {USER_PROFILE.name}{' '}
              <span className="font-mono text-xs text-blue-800 dark:text-sky-400">
                — {USER_PROFILE.title}
              </span>
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              © 2026 Abid Dasurkar • Next.js Static Export + Tailwind CSS
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex items-center flex-wrap justify-center gap-4 text-xs font-medium">
            <Link href="/about/" className="text-slate-600 hover:text-blue-800 dark:text-slate-400 dark:hover:text-sky-400 transition-colors">
              About
            </Link>
            <Link href="/projects/" className="text-slate-600 hover:text-blue-800 dark:text-slate-400 dark:hover:text-sky-400 transition-colors">
              Projects
            </Link>
            <Link href="/blog/" className="text-slate-600 hover:text-blue-800 dark:text-slate-400 dark:hover:text-sky-400 transition-colors">
              Writing
            </Link>
            <Link href="/contact/" className="text-slate-600 hover:text-blue-800 dark:text-slate-400 dark:hover:text-sky-400 transition-colors">
              Contact
            </Link>
            <a href={withBasePath('/sitemap.xml')} className="font-mono text-slate-500 hover:text-blue-800 dark:text-slate-400 dark:hover:text-sky-400 transition-colors">
              sitemap.xml
            </a>
            <a href={withBasePath('/llms.txt')} className="font-mono text-slate-500 hover:text-blue-800 dark:text-slate-400 dark:hover:text-sky-400 transition-colors">
              llms.txt
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-blue-900 hover:border-blue-700/40 dark:border-white/10 dark:text-slate-400 dark:hover:text-sky-300 dark:hover:border-sky-400/40 transition-colors"
              >
                <Icon className="w-4 h-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
