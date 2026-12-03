'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  MapPin,
  Mail,
  Download,
  Calendar,
  Zap,
  ExternalLink,
  Award,
  Briefcase,
  GraduationCap,
  Code,
  Phone,
  Target,
  Rocket,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { experience, education, certifications, projects, skills } from '@/data/profileData';
import { portfolioFaqs } from '@/data/faqData';
import { PortfolioIcon } from '@/components/common/PortfolioIcon';
import { GithubIcon, LinkedinIcon } from '@/components/common/SocialIcons';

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
      <section className="rounded-3xl border bg-white border-zinc-200/90 shadow-xl overflow-hidden dark:bg-zinc-900/80 dark:border-white/10">
        <div className="h-24 sm:h-28 bg-gradient-to-r from-zinc-900 via-emerald-950 to-zinc-900 relative">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />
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
                  className="relative w-full h-64 sm:h-72 rounded-2xl border-4 border-white dark:border-zinc-900 shadow-xl object-cover object-[center_12%] z-10"
                />
              ) : (
                <div className="relative w-full h-64 sm:h-72 rounded-2xl border-4 border-white dark:border-zinc-900 shadow-xl bg-zinc-900 flex items-center justify-center text-emerald-400 text-3xl font-bold z-10">
                  AD
                </div>
              )}

              <div className="flex flex-col gap-2.5 mt-4 w-full text-sm">
                <div className="flex items-center gap-2.5 w-full rounded-xl px-3.5 py-2.5 border bg-zinc-50 text-zinc-700 border-zinc-200 dark:bg-zinc-950/60 dark:text-zinc-300 dark:border-white/10">
                  <MapPin className="w-4 h-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="truncate">{user.location}</span>
                </div>
                <a
                  href={`mailto:${user.email}`}
                  className="flex items-center gap-2.5 w-full rounded-xl px-3.5 py-2.5 border bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-emerald-500/40 dark:bg-zinc-950/60 dark:text-zinc-300 dark:border-white/10 transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span className="truncate">{user.email}</span>
                </a>
                {user.phone && (
                  <a
                    href={`tel:${user.phone}`}
                    className="flex items-center gap-2.5 w-full rounded-xl px-3.5 py-2.5 border bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-emerald-500/40 dark:bg-zinc-950/60 dark:text-zinc-300 dark:border-white/10 transition-colors"
                  >
                    <Phone className="w-4 h-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" />
                    <span className="truncate">{user.phone}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="flex-1 text-center lg:text-left pt-2 lg:pt-20">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-2">
                {user.name}
              </h1>
              <p className="text-lg font-mono font-semibold text-emerald-700 dark:text-emerald-400 mb-3">
                {user.title}
              </p>
              <p className="text-sm sm:text-base max-w-2xl mx-auto lg:mx-0 text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                {user.tagline}
              </p>

              <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-6">
                <a
                  href={user.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-800/80 dark:text-white transition-colors text-sm font-medium"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={user.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 bg-white text-zinc-800 hover:border-zinc-300 dark:border-white/10 dark:bg-zinc-800/80 dark:text-white transition-colors text-sm font-medium"
                >
                  <LinkedinIcon className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={user.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 font-semibold text-sm shadow-sm transition-colors"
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
                      className="text-center p-3.5 rounded-2xl border bg-zinc-50 border-zinc-200/80 dark:bg-zinc-950/60 dark:border-white/10"
                    >
                      <Icon className="w-4 h-4 mx-auto mb-1.5 text-emerald-600 dark:text-emerald-400" />
                      <div className="text-lg sm:text-xl font-bold font-mono text-zinc-900 dark:text-white">
                        {stat.count}
                      </div>
                      <div className="text-xs text-zinc-600 dark:text-zinc-400">{stat.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Impact */}
      <section className="rounded-3xl border bg-white border-zinc-200/90 shadow-lg overflow-hidden dark:bg-zinc-900/75 dark:border-white/10">
        <div className="p-6 sm:p-8 border-b border-zinc-200 dark:border-white/10 bg-zinc-900 text-white">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-xs text-emerald-400 mb-1">CAREER DOSSIER</p>
              <h2 className="text-2xl sm:text-3xl font-bold">
                4+ Years of Enterprise &amp; AI Engineering
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full font-mono text-xs bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
              Nov 2022 – Present
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                Engineering Overview
              </h3>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed mb-5">
                {user.bio}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {[
                  'React & Next.js',
                  'Python (FastAPI)',
                  'LangGraph & LangChain',
                  'Azure OpenAI & Claude',
                  'AI Governance & Guardrails',
                  'PostgreSQL & pgvector',
                  'WebSockets & Kafka',
                  'Docker & Azure AKS',
                  'TypeScript',
                  'Tailwind CSS & Kendo UI',
                  'OAuth 2.0, SSO & JWT',
                ].map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg font-mono text-xs border bg-zinc-50 text-zinc-700 border-zinc-200 dark:bg-zinc-800/80 dark:text-zinc-300 dark:border-white/10"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-3">
                Verified Outcomes
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: '4+', label: 'Years Experience', icon: Calendar },
                  { value: '16+', label: 'Pages Modernized', icon: Code },
                  { value: '89%+', label: 'Agent BPMN Accuracy', icon: Zap },
                  { value: '25%', label: 'Efficiency Gain', icon: Rocket },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-2xl border bg-zinc-50 border-zinc-200/80 dark:bg-zinc-950/60 dark:border-white/10"
                  >
                    <stat.icon className="w-4 h-4 mb-2 text-emerald-600 dark:text-emerald-400" />
                    <div className="text-xl font-bold font-mono text-zinc-900 dark:text-emerald-400">
                      {stat.value}
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-200 dark:border-white/10 pt-8">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white mb-6">
              Professional Timeline
            </h3>

            <div className="space-y-8">
              {experience.map((exp) => (
                <article
                  key={exp.id}
                  className="relative pl-6 sm:pl-8 border-l-2 border-emerald-500/40"
                >
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#FAF9F6] dark:border-zinc-900" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                    <h4 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white">
                      {exp.title}
                    </h4>
                    <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
                      {exp.duration}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-3">
                    {exp.company} • <span className="font-normal text-zinc-500">{exp.location}</span>
                  </p>

                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-600 dark:text-zinc-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg font-mono text-xs border bg-zinc-50 text-zinc-700 border-zinc-200 dark:bg-zinc-800/80 dark:text-zinc-300 dark:border-white/10"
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
      <section className="rounded-3xl border bg-white border-zinc-200/90 shadow-lg overflow-hidden dark:bg-zinc-900/75 dark:border-white/10">
        <div className="flex border-b border-zinc-200 dark:border-white/10" role="tablist">
          {['skills', 'education'].map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-6 py-4 font-semibold text-sm sm:text-base transition-colors ${
                activeTab === tab
                  ? 'bg-zinc-900 text-white dark:bg-emerald-500/15 dark:text-emerald-300 border-b-2 border-emerald-500'
                  : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-50 dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/5'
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
                className="rounded-2xl p-5 border bg-zinc-50/70 border-zinc-200/80 dark:bg-zinc-950/50 dark:border-white/10"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-zinc-900 dark:bg-emerald-500/15 border border-zinc-800 dark:border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <PortfolioIcon name={group.icon} className="w-4 h-4" />
                  </div>
                  <h3 className="text-base font-bold text-zinc-900 dark:text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-2.5 py-1 rounded-lg font-mono text-xs border flex items-center gap-1.5 bg-white text-zinc-700 border-zinc-200 dark:bg-zinc-900 dark:text-zinc-300 dark:border-white/10"
                    >
                      <span>{skill.icon}</span>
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
                className="rounded-2xl p-6 border bg-zinc-50/70 border-zinc-200/80 dark:bg-zinc-950/50 dark:border-white/10"
              >
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-zinc-900 dark:bg-emerald-500/15 border border-zinc-800 dark:border-emerald-500/30 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <PortfolioIcon name={edu.icon} className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1">
                      {edu.degree}
                    </h3>
                    <p className="text-emerald-700 dark:text-emerald-400 font-semibold text-sm mb-2">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-400">
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-zinc-200 dark:bg-zinc-900 dark:border-white/10">
                        {edu.duration}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-white border border-zinc-200 dark:bg-zinc-900 dark:border-white/10">
                        {edu.location}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20">
                        {edu.score}
                      </span>
                    </div>
                    {edu.achievements && edu.achievements.length > 0 && (
                      <ul className="mt-3 space-y-1 text-sm text-zinc-600 dark:text-zinc-300">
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
      <section className="rounded-3xl border bg-white border-zinc-200/90 shadow-lg p-6 sm:p-8 dark:bg-zinc-900/75 dark:border-white/10">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-3">
          <GraduationCap className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          <span>Certifications ({certifications.length})</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayedCerts.map((cert) => (
            <div
              key={cert.id}
              className="rounded-2xl p-5 border bg-zinc-50/70 border-zinc-200/80 hover:border-emerald-400/50 dark:bg-zinc-950/50 dark:border-white/10 dark:hover:border-emerald-500/30 transition-colors"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-zinc-900 dark:bg-emerald-500/15 border border-zinc-800 dark:border-emerald-500/30 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <PortfolioIcon name={cert.icon} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-zinc-900 dark:text-white">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">{cert.issuer}</p>
                  <p className="text-xs font-mono text-zinc-500 mt-0.5">{cert.date}</p>
                </div>
              </div>
              {cert.credentialUrl && (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 hover:underline dark:text-emerald-400"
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
              className="px-5 py-2.5 rounded-xl border border-zinc-300 bg-white text-zinc-800 hover:border-zinc-400 dark:border-white/15 dark:bg-zinc-900 dark:text-zinc-200 font-medium text-sm transition-colors"
            >
              {showAllCerts ? 'Show Less' : `Show All ${certifications.length} Certifications`}
            </button>
          </div>
        )}
      </section>

      {/* Frequently Asked Questions */}
      <section className="rounded-3xl border bg-white border-zinc-200/90 shadow-lg p-6 sm:p-8 dark:bg-zinc-900/75 dark:border-white/10">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-6">
          Engineering &amp; Role FAQ
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {portfolioFaqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl p-5 border bg-zinc-50/70 border-zinc-200/80 dark:bg-zinc-950/50 dark:border-white/10"
            >
              <h3 className="font-bold text-sm sm:text-base text-zinc-900 dark:text-white mb-2">
                {faq.question}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
