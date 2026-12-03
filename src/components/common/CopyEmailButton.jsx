'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { USER_PROFILE } from '@/lib/siteConfig';

export default function CopyEmailButton({
  email = USER_PROFILE.email,
  label = 'Copy Email',
  copiedLabel = 'Email Copied',
  className = '',
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center justify-center gap-2 transition-all ${className}`}
    >
      {copied ? (
        <>
          <Check className="w-4 h-4 text-blue-700 dark:text-sky-400 flex-shrink-0" aria-hidden="true" />
          <span>{copiedLabel}</span>
        </>
      ) : (
        <>
          <Copy className="w-4 h-4 text-blue-800 dark:text-sky-400 flex-shrink-0" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
