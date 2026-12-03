'use client';

import { createContext, useCallback, useContext, useSyncExternalStore } from 'react';

const ThemeContext = createContext(null);
const THEME_EVENT = 'portfolio-theme-change';
const OVERRIDE_KEY = 'portfolio-theme-override';

function syncThemeFromSystemIfUnpinned(matchesDark) {
  try {
    if (!localStorage.getItem(OVERRIDE_KEY)) {
      document.documentElement.classList.toggle('dark', matchesDark);
    }
  } catch {
    document.documentElement.classList.toggle('dark', matchesDark);
  }
}

function subscribe(callback) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const handleMediaChange = (e) => {
    syncThemeFromSystemIfUnpinned(e.matches);
    callback();
  };

  window.addEventListener(THEME_EVENT, callback);
  window.addEventListener('storage', callback);
  media.addEventListener('change', handleMediaChange);

  return () => {
    window.removeEventListener(THEME_EVENT, callback);
    window.removeEventListener('storage', callback);
    media.removeEventListener('change', handleMediaChange);
  };
}

function getSnapshot() {
  return document.documentElement.classList.contains('dark');
}

function getServerSnapshot() {
  return false;
}

export function ThemeProvider({ children }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggleTheme = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    document.documentElement.classList.toggle('dark', next);
    try {
      if (next === prefersDark) {
        localStorage.removeItem(OVERRIDE_KEY);
      } else {
        localStorage.setItem(OVERRIDE_KEY, next ? 'dark' : 'light');
      }
    } catch {
      // Storage unavailable
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
