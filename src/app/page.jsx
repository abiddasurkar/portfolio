import Link from 'next/link';
import Image from 'next/image';
import {
  MapPin,
  Mail,
  Phone,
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
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border bg-white border-zinc-200 text-zinc-700 dark:bg-zinc-900 dark:border-white/10 dark:text-zinc-300 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-xs">
                  Mashreq Bank (UAE) via Synechron · Open to AI &amp; Full-Stack Roles
                </span>
              </div>

              <div className="space-y-3">
                <p className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  {USER_PROFILE.name} — {USER_PROFILE.title}
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.08]">
                  Engineering{' '}
                  <span className="bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-600 dark:from-emerald-400 dark:via-teal-300 dark:to-sky-400 bg-clip-text text-transparent">
                    Agentic AI Systems
                  </span>{' '}
                  &amp; Scalable Web Apps.
                </h1>
              </div>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-2xl">
                {USER_PROFILE.bio}
              </p>

              {/* Contact Metadata Row */}
              <div className="flex flex-wrap gap-3 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  {USER_PROFILE.location}
                </span>
                <span>•</span>
                <a
                  href={`mailto:${USER_PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  {USER_PROFILE.email}
                </a>
                <span>•</span>
                <a
                  href={`tel:${USER_PROFILE.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  {USER_PROFILE.phone}
                </a>
              </div>

              {/* 10-Second Recruiter Scan Quick Actions */}
              <QuickRecruiterBar />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/projects/"
                  className="px-6 py-3 rounded-xl font-semibold text-sm bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 shadow-sm transition-all inline-flex items-center gap-2 group"
                >
                  <span>Explore {projects.length} Case Studies</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link
                  href="/about/"
                  className="px-6 py-3 rounded-xl font-semibold text-sm border border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-white/30 transition-all"
                >
                  Experience &amp; Dossier
                </Link>

                <Link
                  href="/contact/"
                  className="px-5 py-3 rounded-xl font-semibold text-sm text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
                >
                  Contact →
                </Link>
              </div>
            </div>

            {/* Right Column: Executive Profile Card with Real Portrait */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border bg-white border-zinc-200/90 shadow-xl dark:bg-zinc-900/80 dark:border-white/10 p-6 space-y-6">
                <div className="flex items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <Image
                      src={withBasePath(USER_PROFILE.profileImagePath)}
                      alt={`${USER_PROFILE.name} — ${USER_PROFILE.title}`}
                      width={112}
                      height={132}
                      priority
                      className="w-24 h-28 sm:w-28 sm:h-32 rounded-2xl object-cover object-[center_12%] border-2 border-emerald-500/40 shadow-md"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-emerald-700 dark:text-emerald-400 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Active Consultant</span>
                    </div>
                    <h2 className="text-xl font-bold text-zinc-900 dark:text-white truncate">
                      {USER_PROFILE.name}
                    </h2>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">
                      Consultant · Synechron
                    </p>
                    <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                      React · Next.js · FastAPI · LangGraph
                    </p>
                  </div>
                </div>

                {/* Key Verified Metrics Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {executiveMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="p-3.5 rounded-2xl border bg-zinc-50 border-zinc-200/80 dark:bg-zinc-950/60 dark:border-white/10"
                    >
                      <div className="text-xl sm:text-2xl font-bold font-mono text-zinc-900 dark:text-emerald-400">
                        {metric.value}
                      </div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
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

      {/* Dual-Discipline Bento */}
      <section className="py-10 md:py-14" aria-labelledby="dual-disciplines-heading">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                CORE CAPABILITIES
              </p>
              <h2
                id="dual-disciplines-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white"
              >
                Two Disciplines, One Full-Stack AI Engineer
              </h2>
            </div>
            <Link
              href="/about/"
              className="text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              View full skills matrix →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl p-6 sm:p-8 border bg-white border-zinc-200/90 shadow-sm dark:bg-zinc-900/60 dark:border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-400 flex items-center justify-center">
                  <Code className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  Frontend &amp; UX Architecture
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 mb-5">
                <li>• Next.js, React, TypeScript &amp; Tailwind CSS component architectures</li>
                <li>• Migrated 16+ legacy jQuery reinsurance screens with Kendo React Grid</li>
                <li>• 6-agent Figma-to-React UI generation supporting MUI, shadcn/ui &amp; Tailwind</li>
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Kendo UI'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs bg-zinc-100 text-zinc-700 border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl p-6 sm:p-8 border bg-white border-zinc-200/90 shadow-sm dark:bg-zinc-900/60 dark:border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/25 text-teal-700 dark:text-teal-400 flex items-center justify-center">
                  <Cpu className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
                  AI Agents &amp; Cloud Systems
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-zinc-600 dark:text-zinc-300 mb-5">
                <li>• Enterprise Agentic Studio &amp; LLM governance guardrails for Mashreq Bank UAE</li>
                <li>• 8-agent Pega-to-Camunda BPMN pipeline achieving 89%+ mapping accuracy</li>
                <li>• Python, FastAPI, LangGraph, Azure OpenAI, Claude, pgvector, Kafka &amp; AKS</li>
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {['Python', 'FastAPI', 'LangGraph', 'Azure OpenAI', 'Docker & AKS'].map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs bg-zinc-100 text-zinc-700 border border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-white/10"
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
              <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                SELECTED WORK
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                Featured Case Studies
              </h2>
            </div>
            <Link
              href="/projects/"
              className="text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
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
          <div className="rounded-3xl p-6 sm:p-8 border bg-white border-zinc-200/90 dark:bg-zinc-900/60 dark:border-white/10">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <div>
                <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                  ENGINEERING WRITING
                </p>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                  Architecture Deep Dives
                </h2>
              </div>
              <Link
                href="/blog/"
                className="text-sm font-medium text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                Read all {articles.length} articles →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {articles.slice(0, 3).map((article) => (
                <Link
                  key={article.slug}
                  href={`/blog/${article.slug}/`}
                  className="p-4 rounded-2xl border bg-zinc-50/70 border-zinc-200/80 hover:border-emerald-500/40 dark:bg-zinc-950/60 dark:border-white/10 dark:hover:border-emerald-500/40 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-[11px] text-emerald-700 dark:text-emerald-400 mb-1.5">
                      {article.category} • {article.readTime}
                    </div>
                    <h3 className="font-bold text-sm text-zinc-900 dark:text-white mb-2 line-clamp-2">
                      {article.title}
                    </h3>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                    {article.summary}
                  </p>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl p-6 sm:p-8 border bg-white border-zinc-200/90 dark:bg-zinc-900/60 dark:border-white/10">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 mb-3">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>PUBLISHED RESEARCH</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white mb-2">
              Face Mask Detection System (IJIRSET, Oct 2021)
            </h3>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-3xl">
              Peer-reviewed computer vision research built with TensorFlow, OpenCV, and Flask achieving 95% real-time detection accuracy during B.E. IT at the University of Mumbai.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
