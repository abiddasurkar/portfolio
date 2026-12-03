import { Home, User, Briefcase, Mail } from 'lucide-react';

/**
 * Static nav link definitions.
 * Defined at module level — never re-allocated on re-render.
 */
export const NAV_LINKS = [
  { path: '/',         label: 'Home',     icon: Home     },
  { path: '/about',    label: 'About',    icon: User     },
  { path: '/projects', label: 'Projects', icon: Briefcase },
  { path: '/contact',  label: 'Contact',  icon: Mail     },
];