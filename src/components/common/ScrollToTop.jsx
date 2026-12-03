'use client';

import { useEffect, useState } from 'react';
import { ChevronUp } from 'lucide-react';

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);
    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-40 p-3 rounded-xl border border-zinc-800 bg-zinc-900 text-emerald-400 shadow-lg hover:scale-105 hover:bg-zinc-800 dark:border-emerald-500/30 dark:bg-zinc-900/90 dark:hover:bg-zinc-800 transition-all"
      aria-label="Scroll to top"
    >
      <ChevronUp className="w-5 h-5" aria-hidden="true" />
    </button>
  );
}
