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
    return 'bg-blue-700/10 border-blue-700/30 text-blue-800 dark:bg-sky-400/15 dark:border-sky-400/30 dark:text-sky-300';
  }
  if (status === 'Active') {
    return 'bg-sky-500/10 border-sky-500/30 text-sky-700 dark:text-sky-300';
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
                  ? 'bg-[#172554] text-white border-blue-900 shadow-lg dark:bg-slate-900 dark:border-sky-400/40'
                  : 'bg-white/80 text-slate-800 border-slate-200/80 hover:border-blue-800/30 dark:bg-slate-900/45 dark:text-slate-300 dark:border-white/10 dark:hover:border-white/20'
              }`}
            >
              <span
                className={`font-mono text-xs px-2 py-1 rounded-md ${
                  isSelected
                    ? 'bg-sky-400/20 text-sky-300'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                0{index + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="font-semibold text-sm truncate">{project.title}</div>
                <div
                  className={`text-xs truncate ${
                    isSelected ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {project.category}
                </div>
              </div>
              <ArrowRight
                className={`w-4 h-4 flex-shrink-0 transition-transform ${
                  isSelected ? 'text-sky-300 translate-x-0.5' : 'opacity-30'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Spotlight Case Study Card */}
      <article className="lg:col-span-8 rounded-3xl border bg-white border-slate-200/90 shadow-xl dark:bg-slate-900/75 dark:border-white/10 p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#1e3a8a] via-blue-500 to-sky-400" />

        <div>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#172554] dark:bg-sky-500/15 border border-blue-900 dark:border-sky-400/30 text-sky-300 flex items-center justify-center flex-shrink-0">
                <PortfolioIcon name={activeProject.icon} className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {activeProject.category} • {activeProject.date}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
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

          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed mb-6">
            {activeProject.description}
          </p>

          {activeProject.flowSteps && activeProject.flowSteps.length > 0 && (
            <div className="mb-6 p-4 rounded-2xl border bg-slate-50 border-slate-200/80 dark:bg-slate-950/60 dark:border-white/10">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-blue-800 dark:text-sky-400 mb-3">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                <span>ARCHITECTURE FLOW</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {activeProject.flowSteps.map((step, i) => (
                  <div
                    key={step}
                    className="px-3 py-2 rounded-xl border bg-white border-slate-200 dark:bg-slate-900 dark:border-white/10 min-w-0"
                  >
                    <div className="font-mono text-[10px] text-blue-800 dark:text-sky-400">
                      0{i + 1}
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 truncate">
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
                  className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <Zap className="w-4 h-4 text-blue-700 dark:text-sky-400 mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-5 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {activeProject.tech.split(', ').map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg font-mono text-xs bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-white/10"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous featured project"
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next featured project"
              className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            {activeProject.githubUrl && (
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${activeProject.title} GitHub repository`}
                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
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
                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-100 text-slate-700 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
            <Link
              href={`/projects/${activeProject.id}/`}
              className="px-4 py-2 rounded-xl font-semibold text-xs sm:text-sm bg-[#172554] text-white hover:bg-blue-900 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors whitespace-nowrap"
            >
              Case Study →
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
