import React from 'react';
import { Link, useLocation } from 'react-router-dom';

/**
 * Mobile navigation drawer.
 * Lazy-loaded inside Navbar so its chunk is fetched only when opened.
 */
const MobileMenu = ({ isOpen, isDark, links, onClose }) => {
  const { pathname } = useLocation();

  if (!isOpen) return null;

  return (
    <div
      id="mobile-nav"
      className={`lg:hidden mt-2 mx-4 rounded-2xl border backdrop-blur-2xl shadow-2xl overflow-hidden transition-all duration-300 ${
        isDark
          ? 'bg-gray-900/95 border-white/10 shadow-black/40'
          : 'bg-white/95 border-gray-200/80 shadow-gray-200/50'
      }`}
    >
      <div className="p-3 space-y-1">
        {links.map(({ path, label, icon: Icon }) => {
          const isActive = pathname === path;
          return (
            <Link
              key={path}
              to={path}
              onClick={onClose}
              aria-current={isActive ? 'page' : undefined}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? isDark
                    ? 'bg-gradient-to-r from-cyan-500/25 to-purple-500/25 text-white border border-cyan-500/40'
                    : 'bg-gradient-to-r from-cyan-100 to-purple-100 text-gray-900 border border-cyan-300'
                  : isDark
                    ? 'text-gray-300 hover:bg-white/5 hover:text-white'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon
                className={`w-4 h-4 ${
                  isActive
                    ? 'text-cyan-400'
                    : isDark
                      ? 'text-gray-400'
                      : 'text-gray-500'
                }`}
                aria-hidden="true"
              />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileMenu;
