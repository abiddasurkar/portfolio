import React, { Suspense, lazy, useCallback } from 'react';
import { useAppContext } from '../../../context/AppContext';
import { useTheme } from '../../../context/ThemeContext';

import { useNavScroll } from './useNavScroll';
import { useMobileMenu } from './useMobileMenu';
import { NAV_LINKS } from './navLinks';

import Logo from './Logo';
import NavLink from './NavLink';
import ThemeToggle from './ThemeToggle';
import MobileMenuButton from './MobileMenuButton';

/**
 * MobileMenu is lazy-loaded — its JS bundle is only fetched the first time
 * the user opens the mobile menu. On desktop it's never loaded at all.
 */
const MobileMenu = lazy(() => import('./MobileMenu'));

/**
 * Navbar — root composition component.
 *
 * This component owns NO local state of its own. All state lives in:
 *   - useNavScroll  → isScrolled
 *   - useMobileMenu → isOpen, toggle, close
 *   - ThemeContext  → isDark, toggleTheme
 *   - AppContext    → user
 *
 * Sub-components are all React.memo'd. The only things that trigger a
 * re-render here are changes to isScrolled or isOpen — both meaningful.
 *
 * toggleTheme comes from context and should already be stable (useCallback).
 * toggle/close from useMobileMenu are stable (useCallback inside the hook).
 */
const Navbar = () => {
  const isScrolled = useNavScroll();
  const { isOpen, toggle, close } = useMobileMenu();
  const { isDark, toggleTheme } = useTheme();
  const { user } = useAppContext();

  /**
   * Wrap toggleTheme in useCallback here as a safety net in case the
   * context doesn't already memoize it. ThemeToggle is memo'd, so a
   * new function reference on every render would break its bailout.
   */
  const stableToggleTheme = useCallback(() => {
    toggleTheme();
  }, [toggleTheme]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 transition-all duration-700 ${
          isScrolled
            ? `${
                isDark
                  ? 'bg-gray-900/90 border-white/10 shadow-purple-500/20'
                  : 'bg-white/90 border-gray-200/50 shadow-gray-200/50'
              } shadow-2xl py-3 border-b backdrop-blur-2xl`
            : 'bg-transparent py-4 sm:py-6'
        }`}
        style={{ zIndex: 40 }}
        role="banner"
      >
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between">

          {/* Logo — hover state is internal to Logo, doesn't touch this component */}
          <Logo name={user?.name} title={user?.title} isDark={isDark} />

          {/* Desktop nav links */}
          <div
            className={`hidden lg:flex items-center space-x-1 backdrop-blur-xl rounded-2xl px-3 py-2 border ${
              isDark
                ? 'bg-gray-800/60 border-white/10 shadow-2xl shadow-black/40'
                : 'bg-white/70 border-gray-200/50 shadow-gray-200/40'
            }`}
          >
            {NAV_LINKS.map(({ path, label, icon }) => (
              <NavLink
                key={path}
                path={path}
                label={label}
                icon={icon}
                isDark={isDark}
              />
            ))}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <ThemeToggle isDark={isDark} onToggle={stableToggleTheme} />
            <MobileMenuButton isOpen={isOpen} onToggle={toggle} isDark={isDark} />
          </div>

        </div>

        {/*
          MobileMenu is inside the <nav> so it participates in the
          nav's backdrop-blur context and stacking order.
          Suspense fallback is null — the menu button is already visible,
          there's nothing useful to show while the tiny chunk loads.
        */}
        <Suspense fallback={null}>
          <MobileMenu
            isOpen={isOpen}
            isDark={isDark}
            links={NAV_LINKS}
            onClose={close}
          />
        </Suspense>
      </nav>

      {/*
        Dynamic spacer prevents content from jumping under the fixed nav.
        Height matches the nav's py at each scroll state.
      */}
      <div
        className={`transition-all duration-700 ${
          isScrolled ? 'h-16 sm:h-20' : 'h-20 sm:h-28'
        }`}
        aria-hidden="true"
      />
    </>
  );
};

export default Navbar;