import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

/**
 * Logo component.
 *
 * Hover state is intentionally kept LOCAL here.
 * Previously it lived in Navbar as `isHovered === 'logo'`, which caused
 * the entire Navbar tree to re-render on every mouse-enter/leave.
 * Now only Logo re-renders on hover.
 *
 * Wrapped in React.memo — will not re-render unless `name` or `isDark` changes.
 */
const Logo = React.memo(({ name, title, isDark }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to="/"
      className="flex items-center gap-2 sm:gap-3 group relative flex-shrink-0"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={`${name || 'Abid Dasurkar'} — home`}
    >
      {/* Icon wrapper */}
      <div className="relative">
        {/* Animated gradient ring — only renders glow when hovered */}
        <div
          className={`absolute -inset-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 rounded-full blur-sm transition-all duration-700 ${
            hovered ? 'opacity-75 scale-110' : 'opacity-0 scale-95'
          }`}
          aria-hidden="true"
        />

        {/* Icon container */}
        <div
          className={`relative p-2 rounded-full border transition-all duration-500 ${
            isDark
              ? 'bg-gray-900 border-white/10 group-hover:border-cyan-400/30'
              : 'bg-white border-gray-200/50 group-hover:border-cyan-400/50'
          }`}
        >
          <Sparkles
            className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-300 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-col min-w-0">
        <span
          className={`text-base sm:text-xl font-bold bg-gradient-to-r from-cyan-300 to-purple-400 bg-clip-text text-transparent transition-all duration-500 group-hover:from-cyan-200 group-hover:to-purple-300 group-hover:translate-x-1 truncate`}
        >
          {name || 'Abid Dasurkar'}
        </span>
        <span
          className={`text-xs font-medium transition-all duration-500 ${
            isDark
              ? 'text-gray-400 group-hover:text-cyan-300'
              : 'text-gray-600 group-hover:text-cyan-500'
          }`}
        >
          {title || 'Full Stack AI Engineer'}
        </span>
      </div>
    </Link>
  );
});

Logo.displayName = 'Logo';

export default Logo;