'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Grid,
  List,
  X,
  SearchX,
  ExternalLink,
  Calendar,
  Tag,
  Eye,
} from 'lucide-react';
import { projects } from '@/data/profileData';
import { ProjectModal, WebsitePreviewModal } from './ProjectModals';
import { GithubIcon } from '@/components/common/SocialIcons';

function getStatusClasses(status) {
  if (status === 'Completed') {
    return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300';
  }
  if (status === 'Active') {
    return 'bg-teal-500/10 border-teal-500/30 text-teal-700 dark:text-teal-300';
  }
  return 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300';
}

export default function ProjectsClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [sortOption, setSortOption] = useState('newest');

  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const categoriesWithCounts = useMemo(() => {
    const counts = projects.reduce((acc, project) => {
      const cat = project.category || 'Other';
      acc[cat] = (acc[cat] || 0) + 1;
      return acc;
    }, {});

    return [
      { name: 'All', count: projects.length },
      ...Object.entries(counts).map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filteredProjects = useMemo(() => {
    let filtered = projects;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tech.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'All') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    const sorted = [...filtered];
    if (sortOption === 'newest') {
      sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortOption === 'oldest') {
      sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortOption === 'alphabetical') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }
    return sorted;
  }, [searchQuery, selectedCategory, sortOption]);

  const openDetails = (project) => {
    setSelectedProject(project);
    setModalOpen(true);
  };

  const openPreview = () => {
    setModalOpen(false);
    setPreviewOpen(true);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSortOption('newest');
  };

  const hasActiveFilters = Boolean(searchQuery || selectedCategory !== 'All');

  return (
    <>
      <div className="rounded-3xl shadow-lg border bg-white/85 border-zinc-200/90 dark:bg-zinc-900/75 dark:border-white/10">
        <div className="p-4 sm:p-6 border-b border-zinc-200 dark:border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by name, tech, or description..."
                aria-label="Search projects"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm sm:text-base bg-zinc-50 text-zinc-900 placeholder-zinc-500 border border-zinc-200 dark:bg-zinc-950/60 dark:text-white dark:placeholder-zinc-500 dark:border-white/10"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-emerald-600 dark:hover:text-emerald-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex gap-2 justify-between sm:justify-start">
              <select
                aria-label="Sort projects"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value)}
                className="px-3.5 py-2 rounded-xl text-sm bg-zinc-50 text-zinc-900 border border-zinc-200 dark:bg-zinc-950/60 dark:text-white dark:border-white/10"
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="alphabetical">Alphabetical</option>
              </select>

              <div className="flex gap-1 rounded-xl p-1 bg-zinc-100 dark:bg-zinc-950/60 border border-zinc-200 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid'
                      ? 'bg-zinc-900 text-white dark:bg-emerald-500 dark:text-zinc-950'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-label="List view"
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'list'
                      ? 'bg-zinc-900 text-white dark:bg-emerald-500 dark:text-zinc-950'
                      : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* 1-Click Always-Visible Category Pills */}
          <div className="flex overflow-x-auto pb-1 scrollbar-hide">
            <div className="flex gap-2 min-w-max">
              {categoriesWithCounts.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap flex items-center gap-2 ${
                    selectedCategory === cat.name
                      ? 'bg-zinc-900 text-white dark:bg-emerald-500 dark:text-zinc-950'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
                  }`}
                >
                  {cat.name}
                  <span className="font-mono text-xs opacity-75">{cat.count}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
            <div>
              Showing{' '}
              <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                {filteredProjects.length}
              </span>{' '}
              of{' '}
              <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-200">
                {projects.length}
              </span>{' '}
              projects
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-emerald-700 dark:text-emerald-400 font-medium flex items-center gap-1"
              >
                <X className="w-3.5 h-3.5" />
                Clear all filters
              </button>
            )}
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {filteredProjects.length > 0 ? (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'
                  : 'space-y-4'
              }
            >
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className={`group transition-all duration-200 hover:-translate-y-0.5 border bg-zinc-50/70 border-zinc-200/90 hover:border-emerald-500/40 dark:bg-zinc-950/60 dark:border-white/10 dark:hover:border-emerald-500/40 rounded-2xl p-5 flex flex-col justify-between ${
                    viewMode === 'list' ? 'sm:flex-row sm:items-center gap-6' : ''
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2.5">
                      <Link
                        href={`/projects/${project.id}/`}
                        className="font-bold text-lg line-clamp-1 text-zinc-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors"
                      >
                        {project.title}
                      </Link>
                      <span
                        className={`flex-shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium border ${getStatusClasses(
                          project.status
                        )}`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-300 line-clamp-3 mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.tech
                        .split(', ')
                        .slice(0, 4)
                        .map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-md font-mono text-[11px] border bg-white text-zinc-700 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                    </div>
                  </div>

                  <div
                    className={`flex items-center justify-between gap-3 pt-3 ${
                      viewMode === 'grid'
                        ? 'border-t border-zinc-200/80 dark:border-white/10'
                        : 'sm:flex-col sm:items-end'
                    }`}
                  >
                    <div className="flex items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(project.date).getFullYear()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {project.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/projects/${project.id}/`}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/10 text-emerald-700 border border-emerald-500/25 hover:bg-emerald-500/20 dark:text-emerald-300 transition-colors"
                      >
                        Case Study
                      </Link>
                      <button
                        type="button"
                        onClick={() => openDetails(project)}
                        aria-label={`Quick view ${project.title}`}
                        className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-emerald-400 dark:bg-zinc-900 dark:border-white/10 dark:text-zinc-300 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-300 dark:bg-zinc-900 dark:border-white/10 dark:text-zinc-300 transition-colors"
                        >
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} live website`}
                          className="p-1.5 rounded-lg bg-white border border-zinc-200 text-zinc-700 hover:border-zinc-300 dark:bg-zinc-900 dark:border-white/10 dark:text-zinc-300 transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 rounded-2xl border bg-zinc-50 border-zinc-200 dark:bg-zinc-950/60 dark:border-white/10">
              <SearchX className="w-12 h-12 mx-auto mb-3 text-zinc-400" />
              <h2 className="text-xl font-semibold mb-2 text-zinc-900 dark:text-white">
                No projects found
              </h2>
              <p className="text-sm mb-5 text-zinc-600 dark:text-zinc-400">
                {searchQuery
                  ? `No projects match "${searchQuery}"`
                  : 'Try adjusting your filters'}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="px-5 py-2.5 bg-zinc-900 text-white dark:bg-emerald-500 dark:text-zinc-950 rounded-xl font-medium text-sm"
                >
                  Clear All Filters
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        open={modalOpen && Boolean(selectedProject)}
        onClose={() => setModalOpen(false)}
        onPreview={openPreview}
      />

      <WebsitePreviewModal
        project={selectedProject}
        open={previewOpen && Boolean(selectedProject)}
        onClose={() => setPreviewOpen(false)}
      />
    </>
  );
}
