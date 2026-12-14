'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Cookie, X } from 'lucide-react';

const COOKIE_KEY = 'cc_cookie_consent';

export function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_KEY);
    if (!stored) {
      setVisible(true);
    }
  }, []);

  function accept() {
    localStorage.setItem(COOKIE_KEY, 'accepted');
    setVisible(false);
  }

  function decline() {
    localStorage.setItem(COOKIE_KEY, 'declined');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[70] p-4 sm:p-6"
    >
      <div className="mx-auto flex max-w-4xl flex-col gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-card-hover sm:flex-row sm:items-center sm:gap-6 sm:p-6">
        <div className="flex items-start gap-3 sm:flex-1">
          <Cookie className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden />
          <p className="text-sm leading-relaxed text-gray-mid">
            We use essential cookies to make our website work. We may also use third-party cookies
            from embedded services such as Google Maps. Read our{' '}
            <Link href="/cookie-policy" className="font-semibold text-navy underline hover:text-orange">
              Cookie Policy
            </Link>{' '}
            and{' '}
            <Link href="/privacy-policy" className="font-semibold text-navy underline hover:text-orange">
              Privacy Policy
            </Link>{' '}
            for more information.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={decline}
            className="rounded-full border border-navy-100 px-5 py-2.5 text-sm font-semibold text-navy transition-colors hover:border-orange hover:text-orange"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={accept}
            className="rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-orange-600"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={decline}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-gray-mid transition-colors hover:bg-gray-fog hover:text-navy sm:hidden"
            aria-label="Dismiss cookie notice"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
