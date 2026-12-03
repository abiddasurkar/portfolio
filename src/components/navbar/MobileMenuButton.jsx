'use client';

import React from 'react';
import { Menu, X } from 'lucide-react';

const MobileMenuButton = React.memo(({ isOpen, onToggle }) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="lg:hidden p-2.5 rounded-xl border transition-all duration-200 bg-white border-slate-200 text-slate-700 hover:bg-slate-100 dark:bg-slate-900 dark:border-white/10 dark:text-slate-200 dark:hover:bg-slate-800"
      aria-label={isOpen ? 'Close menu' : 'Open menu'}
      aria-expanded={isOpen}
      aria-controls="mobile-nav"
    >
      {isOpen ? (
        <X className="w-5 h-5" aria-hidden="true" />
      ) : (
        <Menu className="w-5 h-5" aria-hidden="true" />
      )}
    </button>
  );
});

MobileMenuButton.displayName = 'MobileMenuButton';

export default MobileMenuButton;
