import React from 'react';
import { Sun, Moon } from 'lucide-react';

/**
 * Theme toggle button.
 *
 * Completely stateless — receives `isDark` and `onToggle` from parent.
 * React.memo ensures it only re-renders when the theme actually flips.
 *
 * `onToggle` should be stable (useCallback or from a context) to avoid
 * breaking memo.
 */
const ThemeToggle = React.memo(({ isDark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`p-2 sm:p-3 rounded-2xl backdrop-blur-xl border transition-all duration-500 group relative ${
        isDark
          ? 'bg-gray-800/70 border-white/10 hover:bg-gray-700/70'
          : 'bg-white/70 border-gray-200/50 hover:bg-gray-100/70'
      }`}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {/* Glow on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-2xl blur-md transition-all duration-500 opacity-0 scale-95 ${
          isDark ? 'group-hover:opacity-40' : 'group-hover:opacity-30'
        } group-hover:scale-105`}
        aria-hidden="true"
      />

      {/* Icon */}
      <div className="relative z-10 transform transition-all duration-500">
        {isDark ? (
          <Sun
            className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-400"
            aria-hidden="true"
          />
        ) : (
          <Moon
            className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700"
            aria-hidden="true"
          />
        )}
      </div>
    </button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';

export default ThemeToggle;