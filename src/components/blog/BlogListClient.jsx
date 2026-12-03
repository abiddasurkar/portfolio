'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { articles } from '@/data/articlesData';

export default function BlogListClient() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['All', ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors border ${
              selectedCategory === cat
                ? 'bg-[#172554] text-white border-[#172554] dark:bg-sky-400 dark:text-slate-950 dark:border-sky-400'
                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-700/50 dark:bg-slate-900 dark:text-slate-300 dark:border-white/10 dark:hover:border-sky-400/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((article) => (
          <article
            key={article.slug}
            className="rounded-3xl border bg-white border-slate-200/90 hover:border-blue-700/40 dark:bg-slate-900/75 dark:border-white/10 dark:hover:border-sky-400/40 p-6 sm:p-7 flex flex-col justify-between transition-all shadow-sm hover:-translate-y-0.5"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-blue-700/10 text-blue-800 dark:bg-sky-400/15 dark:text-sky-300 border border-blue-700/25 dark:border-sky-400/25">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>

              <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5 leading-snug">
                <Link
                  href={`/blog/${article.slug}/`}
                  className="hover:text-blue-800 dark:hover:text-sky-400 transition-colors"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
                {article.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {article.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/blog/${article.slug}/`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-800 hover:text-blue-700 dark:text-sky-400 dark:hover:text-sky-300 ml-auto whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Read Article</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
