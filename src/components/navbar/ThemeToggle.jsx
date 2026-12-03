'use client';

import React from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = React.memo(({ isDark, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="p-2.5 rounded-xl border transition-all duration-200 bg-white border-slate-200 hover:border-blue-800/40 text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:border-white/10 dark:hover:border-sky-400/40 dark:text-slate-300 dark:hover:bg-slate-800"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <Sun className="hidden dark:block w-4 h-4 text-sky-400" aria-hidden="true" />
      <Moon className="block dark:hidden w-4 h-4 text-blue-900" aria-hidden="true" />
    </button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';

export default ThemeToggle;
