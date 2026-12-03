import { useState, useEffect, useCallback } from 'react';

/**
 * Tracks whether the page has scrolled past a threshold.
 * Uses passive event listener for performance.
 */
export function useNavScroll(threshold = 20) {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > threshold);
  }, [threshold]);

  useEffect(() => {
    // Set initial value in case page is already scrolled on mount
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return isScrolled;
}