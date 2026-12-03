'use client';

import React from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = React.memo(({ isDark, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="p-2.5 rounded-xl border transition-all duration-200 bg-white border-zinc-200 hover:border-zinc-300 text-zinc-700 hover:bg-zinc-100 dark:bg-zinc-900 dark:border-white/10 dark:hover:border-emerald-500/40 dark:text-zinc-300 dark:hover:bg-zinc-800"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <Sun className="hidden dark:block w-4 h-4 text-emerald-400" aria-hidden="true" />
      <Moon className="block dark:hidden w-4 h-4 text-zinc-700" aria-hidden="true" />
    </button>
  );
});

ThemeToggle.displayName = 'ThemeToggle';

export default ThemeToggle;
