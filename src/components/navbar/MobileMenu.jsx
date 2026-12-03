'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, Briefcase, BookOpen, Mail } from 'lucide-react';

const ICON_MAP = { Home, User, Briefcase, BookOpen, Mail };

function normalizePath(path) {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

export default function MobileMenu({ isOpen, links, onClose }) {
  const pathname = usePathname();
  const normCurrent = normalizePath(pathname);

  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav"
      className="lg:hidden mt-2 mx-4 rounded-2xl border backdrop-blur-xl shadow-xl overflow-hidden animate-slideDown bg-white/95 border-zinc-200 dark:bg-zinc-900/95 dark:border-white/10"
    >
      <div className="p-2.5 space-y-1">
        {links.map(({ path, label, iconName }) => {
          const normTarget = normalizePath(path);
          const isActive =
            normTarget === '/projects' || normTarget === '/blog'
              ? normCurrent === normTarget || normCurrent.startsWith(`${normTarget}/`)
              : normCurrent === normTarget;
          const Icon = ICON_MAP[iconName] || Home;
          return (
            <Link
              key={path}
              href={path}
              onClick={onClose}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-zinc-900 text-white dark:bg-emerald-500/15 dark:text-emerald-300 dark:border dark:border-emerald-500/30'
                  : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/5'
              }`}
            >
              <Icon className="w-4 h-4" aria-hidden="true" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
