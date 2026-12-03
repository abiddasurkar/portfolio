'use client';

import { Download } from 'lucide-react';
import { USER_PROFILE, withBasePath } from '@/lib/siteConfig';
import { GithubIcon, LinkedinIcon } from '@/components/common/SocialIcons';
import CopyEmailButton from '@/components/common/CopyEmailButton';

export default function QuickRecruiterBar() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={withBasePath(USER_PROFILE.resumePath)}
        download
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-[#172554] text-white hover:bg-blue-900 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 shadow-sm transition-all"
      >
        <Download className="w-4 h-4" />
        <span>Resume PDF (4 Yrs)</span>
      </a>

      <CopyEmailButton
        email={USER_PROFILE.email}
        label="Copy Email"
        copiedLabel="Email Copied"
        className="px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm border bg-white border-slate-200 text-slate-800 hover:border-blue-800/50 dark:bg-slate-900 dark:border-white/10 dark:text-slate-200 dark:hover:border-sky-400/50"
      />

      <a
        href={USER_PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm border bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-blue-800/40 dark:bg-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:text-white dark:hover:border-sky-400/40 transition-all"
      >
        <GithubIcon className="w-4 h-4" />
        <span>GitHub</span>
      </a>

      <a
        href={USER_PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm border bg-white border-slate-200 text-slate-700 hover:text-slate-900 hover:border-blue-800/40 dark:bg-slate-900 dark:border-white/10 dark:text-slate-300 dark:hover:text-white dark:hover:border-sky-400/40 transition-all"
      >
        <LinkedinIcon className="w-4 h-4" />
        <span>LinkedIn</span>
      </a>
    </div>
  );
}
