'use client';

import { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  User,
  Send,
  CheckCircle,
  MessageCircle,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { GithubIcon, LinkedinIcon } from '@/components/common/SocialIcons';
import CopyEmailButton from '@/components/common/CopyEmailButton';
import PageHeader from '@/components/common/PageHeader';

export default function ContactClient() {
  const { user } = useAppContext();
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formState.subject || `Portfolio Inquiry from ${formState.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    window.location.href = `mailto:${user.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const contactItems = [
    { icon: Mail, label: 'Email', value: user.email, href: `mailto:${user.email}` },
    { icon: Phone, label: 'Phone', value: user.phone, href: `tel:${user.phone}` },
    { icon: MapPin, label: 'Location', value: user.location },
    { icon: Clock, label: 'Response Time', value: 'Within 24 hours' },
  ];

  return (
    <div className="container mx-auto max-w-6xl px-4 sm:px-6 relative z-10 py-8 sm:py-12">
      <PageHeader
        eyebrow="DIRECT CONTACT"
        title="Get In Touch"
        description="Open to Full Stack AI Engineering, Next.js Architecture, and Multi-Agent LLM consulting opportunities."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 p-7 rounded-3xl border bg-white border-slate-200/90 shadow-lg dark:bg-slate-900/75 dark:border-white/10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2.5">
            <MessageCircle className="w-5 h-5 text-blue-800 dark:text-sky-400" />
            <span>Contact Details</span>
          </h2>

          <div className="space-y-5">
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-[#172554] text-sky-300 dark:bg-sky-500/15 dark:border dark:border-sky-400/30">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-mono mb-0.5">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-medium break-all text-slate-800 hover:text-blue-800 dark:text-slate-100 dark:hover:text-sky-400 transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-100">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <CopyEmailButton
            email={user.email}
            label="Copy Email Address"
            copiedLabel="Email Copied"
            className="mt-6 w-full py-2.5 px-4 rounded-xl border text-sm font-medium bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800 dark:bg-slate-800/70 dark:hover:bg-slate-800 dark:border-white/10 dark:text-slate-200"
          />

          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-white/10">
            <p className="text-slate-500 dark:text-slate-400 text-xs font-mono mb-2.5">OPEN TO</p>
            <div className="flex flex-wrap gap-1.5">
              {['Full-Stack AI Roles', 'Agentic Workflows', 'India · UAE / GCC · Remote'].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg font-mono text-[11px] border bg-slate-50 border-slate-200 text-slate-700 dark:bg-slate-950/60 dark:border-white/10 dark:text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-white/10">
            <p className="text-slate-500 dark:text-slate-400 text-xs font-mono mb-3">PROFILES</p>
            <div className="flex gap-2.5">
              <a
                href={user.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl border bg-slate-50 border-slate-200 text-slate-700 hover:text-blue-900 hover:border-blue-700/40 dark:bg-slate-800/60 dark:border-white/10 dark:text-slate-300 dark:hover:text-sky-300 transition-colors"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={user.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl border bg-slate-50 border-slate-200 text-slate-700 hover:text-blue-900 hover:border-blue-700/40 dark:bg-slate-800/60 dark:border-white/10 dark:text-slate-300 dark:hover:text-sky-300 transition-colors"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 p-7 rounded-3xl border bg-white border-slate-200/90 shadow-lg dark:bg-slate-900/75 dark:border-white/10">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
            Send a Message
          </h2>

          {submitted && (
            <div className="mb-6 p-4 rounded-2xl flex items-start gap-3 animate-slideDown border bg-blue-700/10 border-blue-700/30 text-blue-800 dark:bg-sky-400/15 dark:border-sky-400/30 dark:text-sky-300">
              <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-sm">Opening your email client</h3>
                <p className="text-xs sm:text-sm">
                  Your message is pre-filled to {user.email}.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300"
                >
                  Your Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-700 dark:focus:ring-sky-400 focus:border-transparent bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500 dark:bg-slate-950/60 dark:border-white/10 dark:text-white dark:placeholder-slate-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300"
                >
                  Your Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-700 dark:focus:ring-sky-400 focus:border-transparent bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500 dark:bg-slate-950/60 dark:border-white/10 dark:text-white dark:placeholder-slate-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300"
              >
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formState.subject}
                onChange={handleChange}
                placeholder="Full Stack AI role, consultation, collaboration..."
                className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-700 dark:focus:ring-sky-400 bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500 dark:bg-slate-950/60 dark:border-white/10 dark:text-white dark:placeholder-slate-500"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2 text-slate-700 dark:text-slate-300"
              >
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={formState.message}
                onChange={handleChange}
                placeholder="Tell me about the project or role..."
                required
                className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-blue-700 dark:focus:ring-sky-400 resize-none bg-slate-50 border-slate-300 text-slate-900 placeholder-slate-500 dark:bg-slate-950/60 dark:border-white/10 dark:text-white dark:placeholder-slate-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-semibold text-white bg-blue-900 hover:bg-blue-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300 transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Compose Email</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
