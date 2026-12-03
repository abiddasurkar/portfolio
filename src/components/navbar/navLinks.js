export const NAV_LINKS = [
  { path: '/', label: 'Home', iconName: 'Home' },
  { path: '/about/', label: 'About', iconName: 'User' },
  { path: '/projects/', label: 'Projects', iconName: 'Briefcase' },
  { path: '/blog/', label: 'Writing', iconName: 'BookOpen' },
  { path: '/contact/', label: 'Contact', iconName: 'Mail' },
];

export function normalizePath(path) {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

export function isRouteActive(currentPath, targetPath) {
  const normCurrent = normalizePath(currentPath);
  const normTarget = normalizePath(targetPath);
  if (normTarget === '/projects' || normTarget === '/blog') {
    return normCurrent === normTarget || normCurrent.startsWith(`${normTarget}/`);
  }
  return normCurrent === normTarget;
}
