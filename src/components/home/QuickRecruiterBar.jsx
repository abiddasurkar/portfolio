'use client';

import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { USER_PROFILE, withBasePath } from '@/lib/siteConfig';
import { GithubIcon, LinkedinIcon } from '@/components/common/SocialIcons';

export default function QuickRecruiterBar() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(USER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <a
        href={withBasePath(USER_PROFILE.resumePath)}
        download
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 shadow-sm transition-all"
      >
        <Download className="w-4 h-4" />
        <span>Resume PDF (4 Yrs)</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs sm:text-sm border bg-white border-zinc-200 text-zinc-800 hover:border-emerald-500/50 dark:bg-zinc-900 dark:border-white/10 dark:text-zinc-200 dark:hover:border-emerald-500/50 transition-all"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-emerald-500" />
            <span>Email Copied</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>Copy Email</span>
          </>
        )}
      </button>

      <a
        href={USER_PROFILE.github}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm border bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-zinc-300 dark:bg-zinc-900 dark:border-white/10 dark:text-zinc-300 dark:hover:text-white dark:hover:border-white/25 transition-all"
      >
        <GithubIcon className="w-4 h-4" />
        <span>GitHub</span>
      </a>

      <a
        href={USER_PROFILE.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl font-medium text-xs sm:text-sm border bg-white border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-zinc-300 dark:bg-zinc-900 dark:border-white/10 dark:text-zinc-300 dark:hover:text-white dark:hover:border-white/25 transition-all"
      >
        <LinkedinIcon className="w-4 h-4" />
        <span>LinkedIn</span>
      </a>
    </div>
  );
}
