'use client';

import dynamic from 'next/dynamic';
import { useAppContext } from '@/context/AppContext';
import { useTheme } from '@/context/ThemeContext';
import { useNavScroll } from './useNavScroll';
import { useMobileMenu } from './useMobileMenu';
import { NAV_LINKS } from './navLinks';
import Logo from './Logo';
import NavLink from './NavLink';
import ThemeToggle from './ThemeToggle';
import MobileMenuButton from './MobileMenuButton';

const MobileMenu = dynamic(() => import('./MobileMenu'), { ssr: false });

export default function Navbar() {
  const isScrolled = useNavScroll();
  const { isOpen, toggle, close } = useMobileMenu();
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAppContext();

  return (
    <header>
      <nav
        className={`fixed top-0 left-0 right-0 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#FAF9F6]/85 dark:bg-[#080c14]/85 border-b border-slate-200/80 dark:border-white/10 backdrop-blur-xl py-3 shadow-sm'
            : 'bg-transparent py-4'
        }`}
        style={{ zIndex: 40 }}
        aria-label="Primary Navigation"
      >
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 flex items-center justify-between gap-4">
          <Logo name={user.name} title={user.title} />

          <div className="hidden lg:flex items-center gap-1 rounded-2xl p-1.5 border bg-white/80 border-slate-200/80 shadow-sm backdrop-blur-md dark:bg-slate-900/75 dark:border-white/10">
            {NAV_LINKS.map(({ path, label, iconName }) => (
              <NavLink key={path} path={path} label={label} iconName={iconName} />
            ))}
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
            <MobileMenuButton isOpen={isOpen} onToggle={toggle} />
          </div>
        </div>

        <MobileMenu isOpen={isOpen} links={NAV_LINKS} onClose={close} />
      </nav>

      <div className={isScrolled ? 'h-16 sm:h-20' : 'h-20 sm:h-24'} aria-hidden="true" />
    </header>
  );
}
