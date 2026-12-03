import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Single desktop nav link.
 *
 * Reads `useLocation` internally so the parent doesn't need to pass
 * `isActive` as a prop — this also means only links whose active state
 * actually changed will re-render on route transitions.
 *
 * React.memo prevents re-render if `path`, `label`, `icon`, or `isDark`
 * haven't changed.
 */
const NavLink = React.memo(({ path, label, icon: Icon, isDark }) => {
  const { pathname } = useLocation();
  const isActive = pathname === path;

  return (
    <Link
      to={path}
      className={`relative flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all duration-500 group min-w-[100px] justify-center ${
        isActive
          ? isDark
            ? 'text-white'
            : 'text-gray-900'
          : isDark
          ? 'text-gray-300 hover:text-white'
          : 'text-gray-700 hover:text-gray-900'
      }`}
      aria-current={isActive ? 'page' : undefined}
    >
      {/* Animated background layer */}
      <div
        className={`absolute inset-0 rounded-xl transition-all duration-500 ${
          isActive
            ? isDark
              ? 'bg-gradient-to-r from-cyan-500/30 to-purple-500/30 border border-cyan-500/40 shadow-lg shadow-cyan-500/20'
              : 'bg-gradient-to-r from-cyan-100/50 to-purple-100/50 border border-cyan-300/50 shadow-md shadow-cyan-300/20'
            : isDark
            ? 'group-hover:bg-white/10 border border-transparent'
            : 'group-hover:bg-gray-200/30 border border-transparent'
        }`}
        aria-hidden="true"
      />

      {/* Icon */}
      <Icon
        className={`w-4 h-4 relative z-10 transition-all duration-300 ${
          isActive
            ? 'text-cyan-300 scale-110'
            : isDark
            ? 'text-gray-400 group-hover:text-cyan-200 group-hover:scale-110'
            : 'text-gray-500 group-hover:text-cyan-600 group-hover:scale-110'
        }`}
        aria-hidden="true"
      />

      {/* Label */}
      <span className="relative z-10 transition-all duration-300 group-hover:translate-x-0.5">
        {label}
      </span>
    </Link>
  );
});

NavLink.displayName = 'NavLink';

export default NavLink;