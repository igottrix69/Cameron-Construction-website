import { cn } from '@/lib/utils';

export const fieldBase =
  'w-full rounded-xl border border-navy-100 bg-white px-4 py-3 text-sm text-navy placeholder:text-gray-mid/70 transition-colors focus:border-sky focus:outline-none focus:ring-2 focus:ring-sky/30';

export function Label({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-navy">
      {children}
      {required && <span className="ml-0.5 text-orange" aria-hidden="true">*</span>}
      {required && <span className="sr-only"> (required)</span>}
    </label>
  );
}

export function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className={cn('mt-1.5 text-xs font-medium text-orange-600')}>
      {message}
    </p>
  );
}
