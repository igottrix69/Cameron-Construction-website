'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Leaf, Award } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { photos } from '@/lib/data/images';

const fadeLeft = {
  hidden: { opacity: 0, x: -28 },
  show: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const chips = [
  { icon: Award, label: '35+ years of combined experience' },
  { icon: ShieldCheck, label: 'Quality & safety first' },
  { icon: Leaf, label: 'Environmentally responsible' },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section ref={ref} className="relative flex min-h-[92vh] items-center overflow-hidden bg-navy-950">
      {/* Parallax photo layer (degrades to navy) */}
      <motion.div
        style={{ y, backgroundImage: `url('${photos.heroHome}')` }}
        className="photo-bg absolute inset-0 scale-110"
        aria-hidden
      />
      {/* Gradient + grid overlays */}
      <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-hero-fade" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-navy-950/70" aria-hidden />
      <div className="absolute inset-0 bp-grid-dark opacity-30" aria-hidden />

      <Container className="relative z-10 pt-28">
        <div className="max-w-3xl">
          <motion.span
            custom={0}
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            className="eyebrow mb-6"
          >
            <span className="h-px w-8 bg-orange" aria-hidden />
            Civil Construction · Lae, Papua New Guinea
          </motion.span>

          <h1 className="font-display text-4xl font-extrabold leading-[1.03] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <motion.span custom={1} variants={fadeLeft} initial="hidden" animate="show" className="block">
              Committed to exceed
            </motion.span>
            <motion.span custom={2} variants={fadeLeft} initial="hidden" animate="show" className="block">
              your <span className="text-orange">expectations</span>
            </motion.span>
          </h1>

          <motion.p
            custom={3}
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-lg leading-relaxed text-navy-100 sm:text-xl"
          >
            A civil construction partner specialising in construction and aggregate services across PNG —
            delivering high-quality work safely, on time and on budget.
          </motion.p>

          <motion.div
            custom={4}
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <Button href="/about" size="lg" variant="primary">
              Learn More
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button href="/services" size="lg" variant="white">
              Explore Services
            </Button>
          </motion.div>

          <motion.ul
            custom={5}
            variants={fadeLeft}
            initial="hidden"
            animate="show"
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3"
          >
            {chips.map((c) => (
              <li key={c.label} className="inline-flex items-center gap-2 text-sm font-medium text-navy-100">
                <c.icon className="h-4 w-4 text-sky" aria-hidden />
                {c.label}
              </li>
            ))}
          </motion.ul>
        </div>
      </Container>

      {/* Scroll indicator */}
      <div className="absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex" aria-hidden>
        <div className="flex h-10 w-6 items-start justify-center rounded-full border-2 border-white/40 p-1.5">
          <span className="h-1.5 w-1 rounded-full bg-white/80 animate-scroll-dot" />
        </div>
      </div>
    </section>
  );
}
