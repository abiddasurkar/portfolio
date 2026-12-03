'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, Briefcase, BookOpen, Mail } from 'lucide-react';
import { isRouteActive } from './navLinks';

const NAV_ICON_MAP = { Home, User, Briefcase, BookOpen, Mail };

const NavLink = React.memo(({ path, label, iconName }) => {
  const pathname = usePathname();
  const isActive = isRouteActive(pathname, path);
  const Icon = NAV_ICON_MAP[iconName] || Home;

  return (
    <Link
      href={path}
      className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
        isActive
          ? 'bg-[#172554] text-white shadow-sm dark:bg-sky-500/15 dark:text-sky-300 dark:border dark:border-sky-400/30'
          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-white/5 border border-transparent'
      }`}
      aria-current={isActive ? 'page' : undefined}
    >
      <Icon
        className={`w-4 h-4 ${
          isActive ? 'text-sky-300 dark:text-sky-300' : 'text-slate-400 dark:text-slate-500'
        }`}
        aria-hidden="true"
      />
      <span>{label}</span>
    </Link>
  );
});

NavLink.displayName = 'NavLink';

export default NavLink;
