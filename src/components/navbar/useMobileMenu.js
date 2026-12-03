'use client';

import { useState, useEffect, useCallback } from 'react';
import { usePathname } from 'next/navigation';

export function useMobileMenu() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState(null);
  const isOpen = openForPath === pathname;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const toggle = useCallback(() => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  }, [pathname]);

  const close = useCallback(() => setOpenForPath(null), []);

  return { isOpen, toggle, close };
}
