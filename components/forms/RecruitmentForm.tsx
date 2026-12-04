'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Upload, CheckCircle2, Loader2, Send } from 'lucide-react';
import { fieldBase, Label, FieldError } from './Field';
import { cn } from '@/lib/utils';

const schema = z.object({
  fullName: z.string().min(2, 'Please enter your full name'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(5, 'Please enter a phone number'),
  position: z.string().min(2, 'Please enter a position of interest'),
  linkedin: z.enum(['yes', 'no']),
  employment: z.enum(['full-time', 'part-time', 'contract']),
});

type FormValues = z.infer<typeof schema>;

const employmentOptions = [
  { value: 'full-time', label: 'Full time' },
  { value: 'part-time', label: 'Part time' },
  { value: 'contract', label: 'Contract-Based' },
] as const;

export function RecruitmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { linkedin: 'no', employment: 'full-time' },
  });

  async function onSubmit(_data: FormValues) {
    await new Promise((r) => setTimeout(r, 900));
    setSubmitted(true);
    reset();
    setFileName(null);
    setTimeout(() => setSubmitted(false), 6000);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName" required>
            Full Name
          </Label>
          <input id="fullName" className={fieldBase} placeholder="Your full name" {...register('fullName')} />
          <FieldError message={errors.fullName?.message} />
        </div>
        <div>
          <Label htmlFor="remail" required>
            Email
          </Label>
          <input id="remail" type="email" className={fieldBase} placeholder="you@example.com" {...register('email')} />
          <FieldError message={errors.email?.message} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="rphone" required>
            Phone
          </Label>
          <input id="rphone" className={fieldBase} placeholder="+675 ..." {...register('phone')} />
          <FieldError message={errors.phone?.message} />
        </div>
        <div>
          <Label htmlFor="position" required>
            Position of interest
          </Label>
          <input id="position" className={fieldBase} placeholder="e.g. Plant Operator" {...register('position')} />
          <FieldError message={errors.position?.message} />
        </div>
      </div>

      <div>
        <Label htmlFor="cv">CV Upload</Label>
        <label
          htmlFor="cv"
          className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-navy-200 bg-gray-fog px-4 py-4 text-sm text-gray-mid transition-colors hover:border-sky hover:bg-sky-50/50"
        >
          <Upload className="h-5 w-5 text-sky" aria-hidden />
          <span>{fileName ?? 'Click to upload your CV (PDF, DOC)'}</span>
          <input
            id="cv"
            type="file"
            accept=".pdf,.doc,.docx"
            className="sr-only"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="linkedin">Do you have a LinkedIn account?</Label>
          <select id="linkedin" className={cn(fieldBase, 'appearance-none')} {...register('linkedin')}>
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
        </div>
        <div>
          <Label htmlFor="employment">Employment type</Label>
          <select id="employment" className={cn(fieldBase, 'appearance-none')} {...register('employment')}>
            {employmentOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4 pt-1">
        <button
          type="submit"
          disabled={isSubmitting}
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-orange px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(232,88,42,0.7)] transition-all hover:-translate-y-0.5 hover:bg-orange-600 disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Submitting...
            </>
          ) : (
            <>
              Submit Application <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </button>
        {submitted && (
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-600">
            <CheckCircle2 className="h-4 w-4" /> Application received — thank you!
          </span>
        )}
      </div>
    </form>
  );
}
