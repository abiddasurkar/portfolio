'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ExternalLink, Layers, Zap } from 'lucide-react';
import { projects } from '@/data/profileData';
import { GithubIcon } from '@/components/common/SocialIcons';
import { PortfolioIcon } from '@/components/common/PortfolioIcon';

const SHOWCASE_PROJECTS = projects.slice(0, 6);

function getStatusClasses(status) {
  if (status === 'Completed') {
    return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300';
  }
  if (status === 'Active') {
    return 'bg-teal-500/10 border-teal-500/30 text-teal-700 dark:text-teal-300';
  }
  return 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300';
}

export default function HomeProjectsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  useEffect(() => {
    if (!isAutoPlay || SHOWCASE_PROJECTS.length === 0) return undefined;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % SHOWCASE_PROJECTS.length);
    }, 6500);
    return () => clearInterval(interval);
  }, [isAutoPlay]);

  const activeProject = SHOWCASE_PROJECTS[currentIndex];

  const selectProject = (index) => {
    setIsAutoPlay(false);
    setCurrentIndex(index);
  };

  const goPrev = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev - 1 + SHOWCASE_PROJECTS.length) % SHOWCASE_PROJECTS.length);
  };

  const goNext = () => {
    setIsAutoPlay(false);
    setCurrentIndex((prev) => (prev + 1) % SHOWCASE_PROJECTS.length);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Selector Rail */}
      <div className="lg:col-span-4 flex flex-col gap-2">
        {SHOWCASE_PROJECTS.map((project, index) => {
          const isSelected = index === currentIndex;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => selectProject(index)}
              className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center gap-3.5 ${
                isSelected
                  ? 'bg-zinc-900 text-white border-zinc-800 shadow-lg dark:bg-zinc-900 dark:border-emerald-500/40'
                  : 'bg-white/80 text-zinc-800 border-zinc-200/80 hover:border-zinc-300 dark:bg-zinc-900/40 dark:text-zinc-300 dark:border-white/10 dark:hover:border-white/20'
              }`}
            >
              <span
                className={`font-mono text-xs px-2 py-1 rounded-md ${
                  isSelected
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400'
                }`}
              >
                0{index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-sm truncate">{project.title}</div>
                <div
                  className={`text-xs truncate ${
                    isSelected ? 'text-zinc-300' : 'text-zinc-500 dark:text-zinc-400'
                  }`}
                >
                  {project.category}
                </div>
              </div>
              <ArrowRight
                className={`w-4 h-4 flex-shrink-0 transition-transform ${
                  isSelected ? 'text-emerald-400 translate-x-0.5' : 'opacity-30'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Spotlight Case Study Card */}
      <article className="lg:col-span-8 rounded-3xl border bg-white border-zinc-200/90 shadow-xl dark:bg-zinc-900/75 dark:border-white/10 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500" />

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-zinc-900 dark:bg-emerald-500/15 border border-zinc-800 dark:border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <PortfolioIcon name={activeProject.icon} className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  {activeProject.category} • {activeProject.date}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white tracking-tight">
                  {activeProject.title}
                </h3>
              </div>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-xs font-mono font-medium border ${getStatusClasses(
                activeProject.status
              )}`}
            >
              {activeProject.status}
            </span>
          </div>

          <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed mb-6">
            {activeProject.description}
          </p>

          {activeProject.flowSteps && activeProject.flowSteps.length > 0 && (
            <div className="mb-6 p-4 rounded-2xl border bg-zinc-50 border-zinc-200/80 dark:bg-zinc-950/60 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 mb-3">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ARCHITECTURE FLOW</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {activeProject.flowSteps.map((step, i) => (
                  <div
                    key={step}
                    className="px-3 py-2 rounded-xl border bg-white border-zinc-200 dark:bg-zinc-900 dark:border-white/10"
                  >
                    <div className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400">
                      0{i + 1}
                    </div>
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                      {step}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeProject.highlights && activeProject.highlights.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-6">
              {activeProject.highlights.slice(0, 4).map((h) => (
                <div
                  key={h}
                  className="flex items-start gap-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300"
                >
                  <Zap className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-5 border-t border-zinc-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {activeProject.tech.split(', ').map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg font-mono text-xs bg-zinc-100 text-zinc-700 border border-zinc-200 dark:bg-zinc-800/80 dark:text-zinc-300 dark:border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured project"
              className="p-2 rounded-xl border border-zinc-200 hover:bg-zinc-100 text-zinc-700 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured project"
              className="p-2 rounded-xl border border-zinc-200 hover:bg-zinc-100 text-zinc-700 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${activeProject.title} GitHub repository`}
                className="p-2 rounded-xl border border-zinc-200 hover:bg-zinc-100 text-zinc-700 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
            )}
            {activeProject.liveUrl && (
              <a
                href={activeProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${activeProject.title} live website`}
                className="p-2 rounded-xl border border-zinc-200 hover:bg-zinc-100 text-zinc-700 dark:border-white/10 dark:text-zinc-300 dark:hover:bg-zinc-800 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <Link
              href={`/projects/${activeProject.id}/`}
              className="px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 transition-colors"
            >
              Case Study →
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
