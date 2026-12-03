import React from 'react';
import { Menu, X } from 'lucide-react';

/**
 * Hamburger / close button for mobile.
 *
 * Stateless — `isOpen` and `onToggle` come from parent.
 * Memoized so it doesn't re-render from unrelated parent state changes.
 *
 * `onToggle` must be a stable reference (useCallback) to keep memo effective.
 */
const MobileMenuButton = React.memo(({ isOpen, onToggle, isDark }) => {
  return (
    <button
      onClick={onToggle}
      className={`lg:hidden p-2 sm:p-3 rounded-2xl backdrop-blur-xl border transition-all duration-500 group relative ${
        isDark
          ? 'bg-gray-800/70 border-white/10 hover:bg-gray-700/70'
          : 'bg-white/70 border-gray-200/50 hover:bg-gray-100/70'
      }`}
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="mobile-nav"
    >
      {/* Glow — more intense when menu is open */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl blur-md transition-all duration-500 ${
          isOpen
            ? isDark
              ? 'opacity-60 scale-105'
              : 'opacity-50 scale-105'
            : `opacity-0 scale-95 ${
                isDark ? 'group-hover:opacity-40' : 'group-hover:opacity-30'
              } group-hover:scale-105`
        }`}
        aria-hidden="true"
      />

      {/* Icon swap */}
      <div className="relative z-10 transform transition-all duration-500">
        {isOpen ? (
          <X
            className={`w-5 h-5 sm:w-6 sm:h-6 scale-110 ${isDark ? 'text-white' : 'text-gray-900'}`}
            aria-hidden="true"
          />
        ) : (
          <Menu
            className={`w-5 h-5 sm:w-6 sm:h-6 transition-colors duration-300 ${
              isDark
                ? 'text-gray-300 group-hover:text-white'
                : 'text-gray-700 group-hover:text-gray-900'
            }`}
            aria-hidden="true"
          />
        )}
      </div>
    </button>
  );
});

MobileMenuButton.displayName = 'MobileMenuButton';

export default MobileMenuButton;