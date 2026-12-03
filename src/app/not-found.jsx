import Link from 'next/link';
import { Home, SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="text-center max-w-lg mx-auto rounded-3xl p-8 sm:p-10 border shadow-xl bg-white border-slate-200 dark:bg-slate-900/80 dark:border-white/10">
        <SearchX className="w-12 h-12 mx-auto mb-4 text-blue-800 dark:text-sky-400" aria-hidden="true" />
        <h1 className="text-7xl font-bold font-mono text-slate-900 dark:text-white mb-3">404</h1>
        <h2 className="text-xl font-semibold text-slate-800 dark:text-slate-200 mb-3">
          Page Not Found
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-8">
          The page you requested does not exist or has moved.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl font-semibold text-sm bg-blue-900 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 inline-flex items-center justify-center gap-2"
          >
            <Home className="w-4 h-4" />
            <span>Go Home</span>
          </Link>
          <Link
            href="/projects/"
            className="px-6 py-3 rounded-xl font-semibold text-sm border border-slate-300 text-slate-800 hover:bg-slate-50 dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5"
          >
            Browse Projects
          </Link>
        </div>
      </div>
    </div>
  );
}
