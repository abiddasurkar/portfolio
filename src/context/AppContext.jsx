'use client';

import { createContext, useContext } from 'react';
import { USER_PROFILE, withBasePath } from '@/lib/siteConfig';

const AppContext = createContext(null);

const initialUser = {
  ...USER_PROFILE,
  resumeUrl: withBasePath(USER_PROFILE.resumePath),
  profileImage: withBasePath(USER_PROFILE.profileImagePath),
};

export function AppProvider({ children }) {
  return (
    <AppContext.Provider value={{ user: initialUser }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
