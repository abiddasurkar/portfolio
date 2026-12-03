'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, Briefcase, BookOpen, Mail } from 'lucide-react';

const NAV_ICON_MAP = { Home, User, Briefcase, BookOpen, Mail };

function normalizePath(path) {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

const NavLink = React.memo(({ path, label, iconName }) => {
  const pathname = usePathname();
  const normCurrent = normalizePath(pathname);
  const normTarget = normalizePath(path);
  const isActive =
    normTarget === '/projects' || normTarget === '/blog'
      ? normCurrent === normTarget || normCurrent.startsWith(`${normTarget}/`)
      : normCurrent === normTarget;

  const Icon = NAV_ICON_MAP[iconName] || Home;

  return (
    <Link
      href={path}
      className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
        isActive
          ? 'bg-zinc-900 text-white shadow-sm dark:bg-emerald-500/15 dark:text-emerald-300 dark:border dark:border-emerald-500/30'
          : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/60 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-white/5 border border-transparent'
      }`}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon
        className={`w-4 h-4 ${
          isActive ? 'text-emerald-400 dark:text-emerald-300' : 'text-zinc-400 dark:text-zinc-500'
        }`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </Link>
  );
});

NavLink.displayName = 'NavLink';

export default NavLink;
