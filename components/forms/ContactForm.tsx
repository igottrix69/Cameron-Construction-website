'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { fieldBase, Label, FieldError } from './Field';
import { cn } from '@/lib/utils';

const schema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  subject: z.string().min(2, 'Please add a subject'),
  message: z.string().min(10, 'Please enter at least 10 characters'),
  privacyConsent: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to the Privacy Policy to submit this form' }),
  }),
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  async function onSubmit(_data: FormValues) {
    if (honeypot) return;
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    reset();
    setTimeout(() => setSubmitted(false), 6000);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot field — hidden from real users, traps bots */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name" required>
            Name
          </Label>
          <input
            id="name"
            className={fieldBase}
            placeholder="Your full name"
            aria-required="true"
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
            {...register('name')}
          />
          <FieldError id="name-error" message={errors.name?.message} />
        </div>
        <div>
          <Label htmlFor="email" required>
            Email
          </Label>
          <input
            id="email"
            type="email"
            className={fieldBase}
            placeholder="you@example.com"
            aria-required="true"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="phone">Phone</Label>
          <input id="phone" className={fieldBase} placeholder="+675 ..." {...register('phone')} />
        </div>
        <div>
          <Label htmlFor="subject" required>
            Subject
          </Label>
          <input
            id="subject"
            className={fieldBase}
            placeholder="How can we help?"
            aria-required="true"
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            {...register('subject')}
          />
          <FieldError id="subject-error" message={errors.subject?.message} />
        </div>
      </div>

      <div>
        <Label htmlFor="message" required>
          Message
        </Label>
        <textarea
          id="message"
          rows={5}
          className={cn(fieldBase, 'resize-y')}
          placeholder="Tell us about your project..."
          aria-required="true"
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          {...register('message')}
        />
        <FieldError id="message-error" message={errors.message?.message} />
      </div>

      <div>
        <label className="flex items-start gap-3 text-sm text-gray-mid">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-navy-200 text-orange accent-orange"
            aria-required="true"
            aria-invalid={!!errors.privacyConsent}
            aria-describedby={errors.privacyConsent ? 'privacy-error' : undefined}
            {...register('privacyConsent')}
          />
          <span>
            I agree to the{' '}
            <Link href="/privacy-policy" className="font-semibold text-navy underline hover:text-orange" target="_blank">
              Privacy Policy
            </Link>
            . My information will be used only to respond to this enquiry.
          </span>
        </label>
        <FieldError id="privacy-error" message={errors.privacyConsent?.message} />
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(232,88,42,0.7)] transition-all hover:-translate-y-0.5 hover:bg-orange-600 disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Sending...
            </>
          ) : (
            <>
              Send Message <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        {submitted && (
          <span role="status" className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600">
            <CheckCircle2 className="h-4 w-4" /> Thanks — we&apos;ll be in touch.
          </span>
        )}
      </div>
    </form>
  );
}
