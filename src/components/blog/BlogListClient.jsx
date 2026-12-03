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
                ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-emerald-500 dark:text-zinc-950 dark:border-emerald-500'
                : 'bg-white text-zinc-700 border-zinc-200 hover:border-emerald-400 dark:bg-zinc-900 dark:text-zinc-300 dark:border-white/10'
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
            className="rounded-3xl border bg-white border-zinc-200/90 hover:border-emerald-500/40 dark:bg-zinc-900/75 dark:border-white/10 dark:hover:border-emerald-500/40 p-6 sm:p-7 flex flex-col justify-between transition-all shadow-sm hover:-translate-y-0.5"
          >
            <div>
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25">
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

              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-2.5 leading-snug">
                <Link
                  href={`/blog/${article.slug}/`}
                  className="hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
                >
                  {article.title}
                </Link>
              </h2>

              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-5">
                {article.summary}
              </p>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {article.tags.slice(0, 4).map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md font-mono text-[11px] bg-zinc-100 text-zinc-700 border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/blog/${article.slug}/`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:text-emerald-600 dark:text-emerald-400 dark:hover:text-emerald-300 ml-auto"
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
