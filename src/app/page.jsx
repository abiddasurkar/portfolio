import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Code,
  Cpu,
  BookOpen,
  CheckCircle2,
} from 'lucide-react';
import { USER_PROFILE, withBasePath } from '@/lib/siteConfig';
import { projects } from '@/data/profileData';
import { articles } from '@/data/articlesData';
import HomeProjectsCarousel from '@/components/home/HomeProjectsCarousel';
import QuickRecruiterBar from '@/components/home/QuickRecruiterBar';

export default function HomePage() {
  const executiveMetrics = [
    { value: '4+ Yrs', label: 'Synechron Tenure' },
    { value: '89%+', label: 'Agentic BPMN Accuracy' },
    { value: '16+', label: 'Enterprise Pages Modernized' },
    { value: `${projects.length}`, label: 'Documented Case Studies' },
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Asymmetric Executive Split Hero */}
      <section className="py-8 md:py-14">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Narrative & Primary Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex max-w-full items-center gap-2.5 px-3.5 py-1.5 rounded-full border bg-white border-slate-200 text-slate-700 dark:bg-slate-900 dark:border-white/10 dark:text-slate-300 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-blue-700 dark:bg-sky-400 flex-shrink-0 animate-pulse" />
                <span className="font-mono text-xs">
                  Mashreq Bank (UAE) via Synechron · Open to AI &amp; Full-Stack Roles
                </span>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-sm font-semibold text-blue-800 dark:text-sky-400">
                  {USER_PROFILE.name} — {USER_PROFILE.title}
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-slate-50 leading-[1.08]">
                  Engineering{' '}
                  <span className="bg-gradient-to-r from-[#172554] via-blue-700 to-sky-600 dark:from-sky-300 dark:via-blue-400 dark:to-amber-200 bg-clip-text text-transparent">
                    Agentic AI Systems
                  </span>{' '}
                  &amp; Scalable Web Apps.
                </h1>
              </div>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Delivering enterprise AI governance platforms, multi-agent LLM orchestration, and high-craft Next.js &amp; Python (FastAPI) systems — currently consulting for Mashreq Bank (UAE) via Synechron.
              </p>

              {/* 10-Second Recruiter Scan Quick Actions */}
              <QuickRecruiterBar />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/projects/"
                  className="px-6 py-3 rounded-xl font-semibold text-sm bg-blue-900 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 shadow-sm transition-all inline-flex items-center gap-2 group"
                >
                  <span>Explore {projects.length} Case Studies</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/about/"
                  className="px-6 py-3 rounded-xl font-semibold text-sm border border-slate-300 bg-white text-slate-800 hover:border-blue-800/50 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-400/50 transition-all"
                >
                  Experience &amp; Dossier
                </Link>

                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl font-semibold text-sm text-slate-600 hover:text-blue-900 dark:text-slate-400 dark:hover:text-sky-300 transition-colors"
                >
                  Contact →
                </Link>
              </div>
            </div>

            {/* Right Column: Executive Profile Card with Real Portrait */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border bg-white border-slate-200/90 shadow-xl dark:bg-slate-900/80 dark:border-white/10 p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <Image
                      src={withBasePath(USER_PROFILE.profileImagePath)}
                      alt={`${USER_PROFILE.name} — ${USER_PROFILE.title}`}
                      width={112}
                      height={132}
                      priority
                      className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl object-cover object-[center_12%] border-2 border-blue-900/40 dark:border-sky-400/40 shadow-md"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-blue-800 dark:text-sky-400 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                      <span>Active Consultant</span>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white truncate">
                      {USER_PROFILE.name}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Consultant · Synechron
                    </p>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      React · Next.js · FastAPI · LangGraph
                    </p>
                  </div>
                </div>

                {/* Key Verified Metrics Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {executiveMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-3.5 rounded-2xl border bg-slate-50 border-slate-200/80 dark:bg-slate-950/60 dark:border-white/10"
                    >
                      <div className="text-xl sm:text-2xl font-bold font-mono text-blue-950 dark:text-sky-400">
                        {metric.value}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Clients & Employer Logos */}
      <section className="py-6 border-y border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-slate-900/40" aria-label="Organizations and Enterprise Clients">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <p className="font-mono text-xs font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
              Experience &amp; Enterprise Clients
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 flex-1 md:max-w-3xl">
              {[
                {
                  name: 'Synechron',
                  role: 'Employer · 4+ Years',
                  abbr: 'SYN',
                  href: 'https://www.synechron.com',
                  badgeClass: 'bg-blue-950 text-sky-300 border-blue-800/70',
                },
                {
                  name: 'Mashreq Bank',
                  role: 'Current Client · UAE',
                  abbr: 'MB',
                  href: 'https://www.mashreq.com',
                  badgeClass: 'bg-amber-600/15 text-amber-700 border-amber-500/30 dark:text-amber-300',
                },
                {
                  name: 'Everest Re',
                  role: 'Former Client · Reinsurance',
                  abbr: 'ER',
                  href: 'https://www.everestglobal.com',
                  badgeClass: 'bg-sky-600/15 text-sky-800 border-sky-500/30 dark:text-sky-300',
                },
              ].map((org) => (
                <a
                  key={org.name}
                  href={org.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-4 py-2.5 rounded-2xl border bg-white/90 border-slate-200/90 hover:border-blue-800/40 dark:bg-slate-900/70 dark:border-white/10 dark:hover:border-sky-400/40 transition-colors"
                >
                  <span
                    className={`w-9 h-9 rounded-xl border font-mono text-xs font-bold flex items-center justify-center flex-shrink-0 ${org.badgeClass}`}
                    aria-hidden="true"
                  >
                    {org.abbr}
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                      {org.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {org.role}
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dual-Discipline Bento */}
      <section className="py-10 md:py-14" aria-labelledby="dual-disciplines-heading">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs font-semibold text-blue-800 dark:text-sky-400 mb-1">
                CORE CAPABILITIES
              </p>
              <h2
                id="dual-disciplines-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
              >
                Two Disciplines, One Full-Stack AI Engineer
              </h2>
            </div>
            <Link
              href="/about/"
              className="text-sm font-medium text-blue-800 dark:text-sky-400 hover:underline"
            >
              View full skills matrix →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl p-6 sm:p-8 border bg-white border-slate-200/90 shadow-sm dark:bg-slate-900/65 dark:border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-blue-900/10 border border-blue-900/20 text-blue-800 dark:bg-sky-500/15 dark:border-sky-400/30 dark:text-sky-400 flex items-center justify-center flex-shrink-0">
                  <Code className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  Frontend &amp; UX Architecture
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-5">
                <li>• Next.js, React, TypeScript &amp; Tailwind CSS component architectures</li>
                <li>• Migrated 16+ legacy jQuery reinsurance screens with Kendo React Grid</li>
                <li>• 6-agent Figma-to-React UI generation supporting MUI, shadcn/ui &amp; Tailwind</li>
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Kendo UI'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl p-6 sm:p-8 border bg-white border-slate-200/90 shadow-sm dark:bg-slate-900/65 dark:border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-sky-600/10 border border-sky-600/25 text-sky-700 dark:bg-amber-500/15 dark:border-amber-400/30 dark:text-amber-300 flex items-center justify-center flex-shrink-0">
                  <Cpu className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  AI Agents &amp; Cloud Systems
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-5">
                <li>• Enterprise Agentic Studio &amp; LLM governance guardrails for Mashreq Bank UAE</li>
                <li>• 8-agent Pega-to-Camunda BPMN pipeline achieving 89%+ mapping accuracy</li>
                <li>• Python, FastAPI, LangGraph, Azure OpenAI, Claude, pgvector, Kafka &amp; AKS</li>
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {['Python', 'FastAPI', 'LangGraph', 'Azure OpenAI', 'Docker & AKS'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Engineering Showcase */}
      <section className="py-10 md:py-16">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs font-semibold text-blue-800 dark:text-sky-400 mb-1">
                SELECTED WORK
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Featured Case Studies
              </h2>
            </div>
            <Link
              href="/projects/"
              className="text-sm font-medium text-blue-800 dark:text-sky-400 hover:underline"
            >
              Browse all {projects.length} projects →
            </Link>
          </div>

          <HomeProjectsCarousel />
        </div>
      </section>

      {/* Technical Writing & Published Research */}
      <section className="py-10 pb-20">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
          <div className="rounded-3xl p-6 sm:p-8 border bg-white border-slate-200/90 dark:bg-slate-900/65 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <p className="font-mono text-xs font-semibold text-blue-800 dark:text-sky-400 mb-1">
                  ENGINEERING WRITING
                </p>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Architecture Deep Dives
                </h2>
              </div>
              <Link
                href="/blog/"
                className="text-sm font-medium text-blue-800 dark:text-sky-400 hover:underline"
              >
                Read all {articles.length} articles →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {articles.slice(0, 3).map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}/`}
                  className="p-4 rounded-2xl border bg-slate-50/75 border-slate-200/80 hover:border-blue-700/40 dark:bg-slate-950/60 dark:border-white/10 dark:hover:border-sky-400/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-[11px] text-blue-800 dark:text-sky-400 mb-1.5">
                      {article.category} • {article.readTime}
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {article.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl p-6 sm:p-8 border bg-white border-slate-200/90 dark:bg-slate-900/65 dark:border-white/10">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 mb-3">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>PUBLISHED RESEARCH</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2">
              Face Mask Detection System (IJIRSET, Oct 2021)
            </h3>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
              Peer-reviewed computer vision research built with TensorFlow, OpenCV, and Flask achieving 95% real-time detection accuracy during B.E. IT at the University of Mumbai.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
