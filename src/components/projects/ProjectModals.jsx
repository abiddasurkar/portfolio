'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { ExternalLink, X, Zap, BookOpen } from 'lucide-react';
import { GithubIcon } from '@/components/common/SocialIcons';

const subscribeNoop = () => () => {};
const getTrue = () => true;
const getFalse = () => false;

function ModalShell({ open, onClose, ariaLabel, maxWidthClass = 'max-w-2xl', children }) {
  const isClient = useSyncExternalStore(subscribeNoop, getTrue, getFalse);

  useEffect(() => {
    if (!open) {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      return undefined;
    }

    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    };
  }, [open, onClose]);

  if (!isClient || !open) return null;

  return createPortal(
    <>
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs animate-modal-fade"
        style={{ zIndex: 9998 }}
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 flex items-center justify-center p-4 overflow-y-auto"
        style={{ zIndex: 9999 }}
        onClick={onClose}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={ariaLabel}
          className={`${maxWidthClass} w-full animate-modal-scale`}
        >
          {children}
        </div>
      </div>
    </>,
    document.body
  );
}

export function ProjectModal({ project, open, onClose, onPreview }) {
  if (!project) return null;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      ariaLabel={`${project.title} details`}
      maxWidthClass="max-w-2xl my-8"
    >
      <div className="rounded-3xl shadow-2xl w-full overflow-hidden border bg-white border-slate-200 dark:bg-slate-900 dark:border-white/10">
        <div className="flex items-start justify-between p-6 border-b border-slate-200 dark:border-white/10">
          <div className="min-w-0 pr-3">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {project.title}
            </h2>
            <p className="font-mono text-xs text-blue-800 dark:text-sky-400 mt-1">
              {project.category} • {project.date}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5 flex-shrink-0"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[60vh] overflow-y-auto">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Overview</h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
              {project.description}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Technologies</h3>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {project.tech.split(', ').map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded-lg border bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-800 dark:border-white/10 dark:text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Highlights</h3>
              <div className="mt-2 space-y-2">
                {project.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <Zap className="w-4 h-4 text-blue-700 dark:text-sky-400 mt-0.5 flex-shrink-0" />
                    <span>{highlight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5 p-6 border-t border-slate-200 dark:border-white/10">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm border bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 dark:bg-slate-800 dark:border-white/10 dark:text-slate-200 whitespace-nowrap"
            >
              <GithubIcon className="w-4 h-4" />
              View Code
            </a>
          )}
          {project.liveUrl && (
            <button
              type="button"
              onClick={onPreview}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-medium text-sm border border-slate-200 bg-white text-slate-800 hover:bg-slate-50 dark:bg-slate-900 dark:border-white/15 dark:text-slate-200 whitespace-nowrap"
            >
              <ExternalLink className="w-4 h-4" />
              Live Preview
            </button>
          )}
          <Link
            href={`/projects/${project.id}/`}
            onClick={onClose}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-blue-900 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            Full Case Study
          </Link>
        </div>
      </div>
    </ModalShell>
  );
}

function PreviewFrame({ url, title }) {
  const [loading, setLoading] = useState(true);

  return (
    <div className="flex-1 relative bg-white overflow-hidden">
      {loading && (
        <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/75">
          <div className="flex flex-col items-center gap-3">
            <div className="w-9 h-9 border-4 border-sky-400 border-t-transparent rounded-full animate-spin" />
            <p className="text-sm text-slate-200">Loading preview…</p>
          </div>
        </div>
      )}
      <iframe
        src={url}
        title={title}
        className="w-full h-full border-0"
        onLoad={() => setLoading(false)}
        sandbox="allow-same-origin allow-scripts allow-popups allow-forms"
      />
    </div>
  );
}

export function WebsitePreviewModal({ project, open, onClose }) {
  if (!project || !project.liveUrl) return null;

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      ariaLabel={`${project.title} live preview`}
      maxWidthClass="max-w-5xl"
    >
      <div className="rounded-3xl shadow-2xl w-full h-[90vh] overflow-hidden border flex flex-col bg-white border-slate-200 dark:bg-slate-900 dark:border-white/10">
        <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-white/10 flex-shrink-0">
          <div className="flex-1 min-w-0 pr-4">
            <h3 className="font-semibold text-slate-900 dark:text-white">{project.title}</h3>
            <p className="font-mono text-xs truncate text-slate-500 dark:text-slate-400">{project.liveUrl}</p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-xl bg-blue-900 text-white text-xs sm:text-sm font-semibold hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
            >
              Open Full
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-white/5"
              aria-label="Close preview"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <PreviewFrame key={project.liveUrl} url={project.liveUrl} title={project.title} />
      </div>
    </ModalShell>
  );
}
