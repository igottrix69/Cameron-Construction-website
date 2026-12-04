import Link from 'next/link';
import { Home, ArrowLeft } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { LogoMark } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-navy-gradient">
      <div className="absolute inset-0 bp-grid-dark opacity-50" aria-hidden />
      <div className="pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 opacity-10" aria-hidden>
        <LogoMark frame="#FFFFFF" className="h-[26rem] w-[26rem]" />
      </div>
      <Container className="relative text-center">
        <p className="font-display text-7xl font-extrabold text-orange sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-white sm:text-4xl">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-navy-100">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back on solid ground.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/" variant="primary">
            <Home className="h-4 w-4" /> Back to home
          </Button>
          <Button href="/services" variant="white">
            <ArrowLeft className="h-4 w-4" /> View services
          </Button>
        </div>
      </Container>
    </section>
  );
}
