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
  Copy,
  Check,
} from 'lucide-react';
import { useAppContext } from '@/context/AppContext';
import { GithubIcon, LinkedinIcon } from '@/components/common/SocialIcons';

export default function ContactClient() {
  const { user } = useAppContext();
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleChange = (e) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(user.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard unavailable
    }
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
      <div className="text-center mb-10">
        <p className="font-mono text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
          DIRECT CONTACT
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-3">
          Get In Touch
        </h1>
        <p className="text-zinc-600 dark:text-zinc-300 text-base sm:text-lg max-w-2xl mx-auto">
          Open to Full Stack AI Engineering, Next.js Architecture, and Multi-Agent LLM consulting opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 p-7 rounded-3xl border bg-white border-zinc-200/90 shadow-lg dark:bg-zinc-900/75 dark:border-white/10">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-2.5">
            <MessageCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span>Contact Details</span>
          </h2>

          <div className="space-y-5">
            {contactItems.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 bg-zinc-900 text-emerald-400 dark:bg-emerald-500/15 dark:border dark:border-emerald-500/30">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-zinc-500 dark:text-zinc-400 text-xs font-mono mb-0.5">{label}</p>
                  {href ? (
                    <a
                      href={href}
                      className="text-sm font-medium break-all text-zinc-800 hover:text-emerald-600 dark:text-zinc-100 dark:hover:text-emerald-400 transition-colors"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-zinc-800 dark:text-zinc-100">{value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="mt-6 w-full py-2.5 px-4 rounded-xl border text-sm font-medium flex items-center justify-center gap-2 transition-colors bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-800 dark:bg-zinc-800/70 dark:hover:bg-zinc-800 dark:border-white/10 dark:text-zinc-200"
          >
            {copiedEmail ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span>Email Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Copy Email Address</span>
              </>
            )}
          </button>

          <div className="mt-7 pt-7 border-t border-zinc-200 dark:border-white/10">
            <p className="text-zinc-500 dark:text-zinc-400 text-xs font-mono mb-3">PROFILES</p>
            <div className="flex gap-2.5">
              <a
                href={user.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-xl border bg-zinc-50 border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-emerald-400/50 dark:bg-zinc-800/60 dark:border-white/10 dark:text-zinc-300 dark:hover:text-white transition-colors"
              >
                <GithubIcon className="w-5 h-5" />
              </a>
              <a
                href={user.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl border bg-zinc-50 border-zinc-200 text-zinc-700 hover:text-zinc-900 hover:border-emerald-400/50 dark:bg-zinc-800/60 dark:border-white/10 dark:text-zinc-300 dark:hover:text-white transition-colors"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 p-7 rounded-3xl border bg-white border-zinc-200/90 shadow-lg dark:bg-zinc-900/75 dark:border-white/10">
          <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">
            Send a Message
          </h2>

          {submitted && (
            <div className="mb-6 p-4 rounded-2xl flex items-start gap-3 animate-slideDown border bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300">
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
                  className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300"
                >
                  Your Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-500 dark:bg-zinc-950/60 dark:border-white/10 dark:text-white dark:placeholder-zinc-500"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300"
                >
                  Your Email *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border focus:ring-2 focus:ring-emerald-500 focus:border-transparent bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-500 dark:bg-zinc-950/60 dark:border-white/10 dark:text-white dark:placeholder-zinc-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300"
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
                className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-emerald-500 bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-500 dark:bg-zinc-950/60 dark:border-white/10 dark:text-white dark:placeholder-zinc-500"
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300"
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
                className="w-full px-4 py-3 rounded-xl border focus:ring-2 focus:ring-emerald-500 resize-none bg-zinc-50 border-zinc-300 text-zinc-900 placeholder-zinc-500 dark:bg-zinc-950/60 dark:border-white/10 dark:text-white dark:placeholder-zinc-500"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl font-semibold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:text-zinc-950 dark:hover:bg-emerald-400 transition-colors flex items-center justify-center gap-2"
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
