'use client';

import React from 'react';
import Link from 'next/link';
import { Terminal } from 'lucide-react';

const Logo = React.memo(({ name, title }) => {
  return (
    <Link
      href="/"
      className="flex items-center gap-3 group flex-shrink-0"
      aria-label={`${name || 'Abid Dasurkar'} — home`}
    >
      <div className="w-9 h-9 rounded-xl bg-zinc-900 dark:bg-emerald-500/15 border border-zinc-800 dark:border-emerald-500/30 flex items-center justify-center text-emerald-400 transition-transform duration-300 group-hover:scale-105">
        <Terminal className="w-4 h-4" aria-hidden="true" />
      </div>

      <div className="flex flex-col min-w-0">
        <span className="text-sm sm:text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-50 group-hover:text-emerald-700 dark:group-hover:text-emerald-300 transition-colors truncate">
          {name || 'Abid Dasurkar'}
        </span>
        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
          {title || 'Full Stack AI Engineer'}
        </span>
      </div>
    </Link>
  );
});

Logo.displayName = 'Logo';

export default Logo;
