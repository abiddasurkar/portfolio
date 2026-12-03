'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  MapPin,
  Download,
  ExternalLink,
  Award,
  Briefcase,
  GraduationCap,
  Target,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { experience, education, certifications, projects, skills } from '@/data/profileData';
import { portfolioFaqs } from '@/data/faqData';
import { PortfolioIcon } from '@/components/common/PortfolioIcon';

export default function AboutClient() {
  const { user } = useAppContext();
  const [activeTab, setActiveTab] = useState('skills');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [imageError, setImageError] = useState(false);

  const displayedCerts = showAllCerts ? certifications : certifications.slice(0, 6);

  const quickStats = [
    { count: experience.length, label: 'Roles', icon: Briefcase },
    { count: projects.length, label: 'Projects', icon: Target },
    { count: certifications.length, label: 'Certifications', icon: Award },
  ];

  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 relative z-10 py-8 sm:py-12 space-y-8">
      {/* Executive Profile Header */}
      <section className="rounded-3xl border bg-white border-slate-200/90 shadow-xl overflow-hidden dark:bg-slate-900/80 dark:border-white/10">
        <div className="h-24 sm:h-28 bg-gradient-to-r from-[#091124] via-[#1b3668] to-[#0f172a] relative">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(56,189,248,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />
        </div>

        <div className="px-6 sm:px-8 pb-8">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-10 -mt-12 sm:-mt-16">
            <div className="w-full max-w-[260px] mx-auto lg:mx-0 lg:w-64 flex flex-col items-stretch lg:flex-shrink-0">
              {!imageError ? (
                <Image
                  src={user.profileImage}
                  alt={`${user.name} — ${user.title}`}
                  width={256}
                  height={304}
                  priority
                  onError={() => setImageError(true)}
                  className="relative w-full h-64 sm:h-72 rounded-2xl border-4 border-white dark:border-slate-900 shadow-xl object-cover object-[center_12%] z-10"
                />
              ) : (
                <div className="relative w-full h-64 sm:h-72 rounded-2xl border-4 border-white dark:border-slate-900 shadow-xl bg-[#172554] flex items-center justify-center text-sky-300 text-3xl font-bold z-10">
                  AD
                </div>
              )}

              <div className="mt-4 w-full text-xs sm:text-sm">
                <div className="flex items-center justify-center lg:justify-start gap-2 w-full rounded-xl px-3.5 py-2.5 border bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-950/60 dark:text-slate-300 dark:border-white/10">
                  <MapPin className="w-4 h-4 flex-shrink-0 text-blue-800 dark:text-sky-400" />
                  <span className="truncate">{user.location}</span>
                </div>
              </div>
            </div>

            <div className="flex-1 min-w-0 text-center lg:text-left pt-2 lg:pt-20">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
                {user.name}
              </h1>
              <p className="text-lg font-mono font-semibold text-blue-800 dark:text-sky-400 mb-3">
                {user.title}
              </p>
              <p className="text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {user.tagline}
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6">
                <a
                  href={user.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-900 text-white hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 font-semibold text-sm shadow-sm transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Resume PDF</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-md mx-auto lg:mx-0">
                {quickStats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="text-center p-3.5 rounded-2xl border bg-slate-50 border-slate-200/80 dark:bg-slate-950/60 dark:border-white/10"
                    >
                      <Icon className="w-4 h-4 mx-auto mb-1.5 text-blue-800 dark:text-sky-400" />
                      <div className="text-lg sm:text-xl font-bold font-mono text-slate-900 dark:text-white">
                        {stat.count}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Impact */}
      <section className="rounded-3xl border bg-white border-slate-200/90 shadow-lg overflow-hidden dark:bg-slate-900/75 dark:border-white/10">
        <div className="p-6 sm:p-8 border-b border-slate-200 dark:border-white/10 bg-gradient-to-r from-[#091124] via-[#172b52] to-[#0f172a] text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-sky-300 mb-1">CAREER DOSSIER</p>
              <h2 className="text-2xl sm:text-3xl font-bold">
                4+ Years of Enterprise &amp; AI Engineering
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full font-mono text-xs bg-sky-400/15 text-sky-200 border border-sky-400/30">
              Nov 2022 – Present
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-3">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Career Story &amp; Engineering Philosophy
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                After graduating in Information Technology from the University of Mumbai and completing intensive software QA training at QSpiders in 2022, I joined Synechron as a Junior Associate building analytics modules and MongoDB-backed features.
              </p>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                From modernizing 16+ legacy jQuery reinsurance workflows for Everest to architecting multi-agent LangGraph platforms and Enterprise Agentic Studios for Mashreq Bank (UAE), my focus remains constant: pair fast, accessible interfaces with observable, guardrail-tested backends.
              </p>
            </div>

            <div className="lg:col-span-5">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">
                Core Production Domains
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'Enterprise Agentic Studio',
                  'Multi-Agent LLM Pipelines',
                  'AI Governance & Guardrails',
                  'React & Next.js Architecture',
                  'Python (FastAPI) & Kafka',
                  'Azure OpenAI & Azure PTU',
                  'Azure Kubernetes Service (AKS)',
                  'OAuth 2.0, SSO, JWT & PAT',
                ].map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs border bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-white/10 pt-8">
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Professional Timeline
            </h3>

            <div className="space-y-8">
              {experience.map((exp) => (
                <article
                  key={exp.id}
                  className="relative pl-6 sm:pl-8 border-l-2 border-blue-700/40 dark:border-sky-400/40"
                >
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-800 dark:bg-sky-400 border-4 border-[#FAF9F6] dark:border-slate-900" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h4 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      {exp.title}
                    </h4>
                    <span className="font-mono text-xs text-blue-800 dark:text-sky-400">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
                    {exp.company} • <span className="font-normal text-slate-500">{exp.location}</span>
                  </p>

                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-700 dark:bg-sky-400 mt-2 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg font-mono text-xs border bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-800/80 dark:text-slate-300 dark:border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Education Tabs */}
      <section className="rounded-3xl border bg-white border-slate-200/90 shadow-lg overflow-hidden dark:bg-slate-900/75 dark:border-white/10">
        <div className="flex border-b border-slate-200 dark:border-white/10" role="tablist">
          {['skills', 'education'].map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-6 py-4 font-semibold text-sm sm:text-base transition-colors ${
                activeTab === tab
                  ? 'bg-[#172554] text-white dark:bg-sky-500/15 dark:text-sky-300 border-b-2 border-blue-500 dark:border-sky-400'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50 dark:text-slate-400 dark:hover:text-white dark:hover:bg-white/5'
              }`}
            >
              {tab === 'skills' ? 'Technical Skills Matrix' : 'Education'}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8">
          <div className={activeTab === 'skills' ? 'grid grid-cols-1 md:grid-cols-2 gap-5' : 'hidden'}>
            {skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl p-5 border bg-slate-50/70 border-slate-200/80 dark:bg-slate-950/50 dark:border-white/10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-[#172554] dark:bg-sky-500/15 border border-blue-900 dark:border-sky-400/30 flex items-center justify-center text-sky-300 flex-shrink-0">
                    <PortfolioIcon name={group.icon} className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-2.5 py-1 rounded-lg font-mono text-xs border inline-flex items-center gap-1.5 bg-white text-slate-700 border-slate-200 dark:bg-slate-900 dark:text-slate-300 dark:border-white/10"
                    >
                      <span aria-hidden="true">{skill.icon}</span>
                      <span>{skill.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className={activeTab === 'education' ? 'space-y-5' : 'hidden'}>
            {education.map((edu) => (
              <div
                key={edu.id}
                className="rounded-2xl p-6 border bg-slate-50/70 border-slate-200/80 dark:bg-slate-950/50 dark:border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#172554] dark:bg-sky-500/15 border border-blue-900 dark:border-sky-400/30 flex items-center justify-center text-sky-300 flex-shrink-0">
                    <PortfolioIcon name={edu.icon} className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-blue-800 dark:text-sky-400 font-semibold text-sm mb-2">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 dark:bg-slate-900 dark:border-white/10">
                        {edu.duration}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 dark:bg-slate-900 dark:border-white/10">
                        {edu.location}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-blue-700/10 text-blue-800 dark:bg-sky-400/15 dark:text-sky-300 border border-blue-700/20 dark:border-sky-400/25">
                        {edu.score}
                      </span>
                    </div>
                    {edu.achievements && edu.achievements.length > 0 && (
                      <ul className="mt-3 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                        {edu.achievements.map((item, idx) => (
                          <li key={idx}>• {item}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="rounded-3xl border bg-white border-slate-200/90 shadow-lg p-6 sm:p-8 dark:bg-slate-900/75 dark:border-white/10">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
          <GraduationCap className="w-6 h-6 text-blue-800 dark:text-sky-400" />
          <span>Certifications ({certifications.length})</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedCerts.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl p-5 border bg-slate-50/70 border-slate-200/80 hover:border-blue-700/40 dark:bg-slate-950/50 dark:border-white/10 dark:hover:border-sky-400/35 transition-colors"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#172554] dark:bg-sky-500/15 border border-blue-900 dark:border-sky-400/30 flex items-center justify-center text-sky-300 flex-shrink-0">
                  <PortfolioIcon name={cert.icon} className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">{cert.issuer}</p>
                  <p className="text-xs font-mono text-slate-500 mt-0.5">{cert.date}</p>
                </div>
              </div>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-blue-800 hover:underline dark:text-sky-400"
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>

        {certifications.length > 6 && (
          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => setShowAllCerts((v) => !v)}
              className="px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 hover:border-blue-800/40 dark:border-white/15 dark:bg-slate-900 dark:text-slate-200 font-medium text-sm transition-colors"
            >
              {showAllCerts ? 'Show Less' : `Show All ${certifications.length} Certifications`}
            </button>
          </div>
        )}
      </section>

      {/* Frequently Asked Questions */}
      <section className="rounded-3xl border bg-white border-slate-200/90 shadow-lg p-6 sm:p-8 dark:bg-slate-900/75 dark:border-white/10">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Engineering &amp; Role FAQ
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {portfolioFaqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl p-5 border bg-slate-50/70 border-slate-200/80 dark:bg-slate-950/50 dark:border-white/10"
            >
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white mb-2">
                {faq.question}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
