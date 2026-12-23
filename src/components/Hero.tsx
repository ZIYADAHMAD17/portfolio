import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Github } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  repoCount: number;
  repoStatus: 'idle' | 'loading' | 'live' | 'fallback';
}

const MARQUEE_ITEMS = [
  'FULL STACK ENGINEERING',
  'REACT 19 & TYPESCRIPT',
  'PYTHON & FASTAPI',
  'MYSQL & POSTGRESQL',
  'NEXT.JS & SUPABASE',
  'REST API DESIGN',
  'UI ARCHITECTURE',
  'CONTINUOUS LEARNING',
];

export function Hero({ repoCount, repoStatus }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const gridOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.2]);

  // Subtle ambient background pointer drift
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const driftX = useSpring(mx, { stiffness: 60, damping: 24 });
  const driftY = useSpring(my, { stiffness: 60, damping: 24 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const xPct = (e.clientX / window.innerWidth - 0.5) * 28;
    const yPct = (e.clientY / window.innerHeight - 0.5) * 20;
    mx.set(xPct);
    my.set(yPct);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-svh flex-col justify-between overflow-hidden border-b border-[#303030] pt-16"
    >
      {/* Subtle architectural background motion */}
      <motion.div
        style={{ opacity: gridOpacity }}
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="swiss-grid-bg absolute inset-0" />
        <motion.div
          style={{ x: driftX, y: driftY }}
          className="absolute right-[-10%] top-[14%] h-[420px] w-[420px] rounded-full border border-[#303030]/60 md:h-[580px] md:w-[580px]"
        />
        <motion.div
          style={{ x: useTransform(driftX, (v) => -v * 0.7), y: useTransform(driftY, (v) => -v * 0.7) }}
          className="absolute right-[8%] top-[28%] h-[200px] w-[200px] border border-[#FF5A1F]/18 md:h-[280px] md:w-[280px]"
        />
        <div className="absolute inset-x-0 top-[56%] h-px bg-[#232323]" />
      </motion.div>

      {/* Main Hero Canvas */}
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-10 pt-8 sm:px-8 sm:pt-12 lg:px-12 lg:pb-12">
        {/* Top Meta Strip */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 border-b border-[#232323] pb-5"
        >
          <div className="inline-flex items-center gap-2.5 border border-[#303030] bg-[#181818] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F5F3EE] sm:text-[11px]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5A1F] opacity-65" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF5A1F]" />
            </span>
            {PROFILE.availability}
          </div>

          <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
            <span>{PROFILE.location}</span>
            <span className="hidden h-3 w-px bg-[#303030] sm:inline-block" />
            <span className="hidden sm:inline-block">VOL. 02 — 2026</span>
          </div>
        </motion.div>

        {/* Oversized Editorial Name */}
        <motion.div style={{ y: titleY }} className="my-8 sm:my-10 lg:my-12">
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#A5A5A5]">
            <span className="text-[#FF5A1F]">00 /</span>
            <span>{PROFILE.role}</span>
          </div>

          <h1 className="font-display font-black uppercase leading-[0.86] tracking-[-0.045em] text-[#F5F3EE]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="block text-[clamp(3.35rem,12.2vw,11.6rem)]"
              >
                {PROFILE.heroLine1}
              </motion.span>
            </span>
            <span className="flex items-baseline overflow-hidden pb-1 md:pl-[10%]">
              <motion.span
                initial={{ y: '108%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block text-[clamp(3.35rem,12.2vw,11.6rem)]"
              >
                {PROFILE.heroLine2}
                <span className="text-[#FF5A1F]">.</span>
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="ml-4 hidden font-serif text-3xl font-normal italic lowercase tracking-normal text-[#A5A5A5] lg:inline-block xl:text-4xl"
              >
                developer &amp; builder
              </motion.span>
            </span>
          </h1>
        </motion.div>

        {/* Asymmetrical Lower Grid */}
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Headline + Copy + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-7"
          >
            <p className="max-w-2xl text-2xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#F5F3EE] sm:text-3xl lg:text-[2.15rem]">
              Building ideas into{' '}
              <span className="font-serif text-[1.12em] font-normal italic text-[#FF5A1F]">
                digital experiences.
              </span>
            </p>

            <p className="max-w-xl text-sm leading-relaxed text-[#A5A5A5] sm:text-base">
              {PROFILE.supportingCopy}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4">
              <MagneticButton
                href="#projects"
                cursorLabel="WORK"
                className="group inline-flex items-center gap-2.5 bg-[#FF5A1F] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#101010] transition-colors hover:bg-[#F5F3EE]"
              >
                View Projects
                <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                href="#about"
                cursorLabel="READ"
                className="inline-flex items-center gap-2 border border-[#303030] bg-[#181818] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#F5F3EE]"
              >
                Explore About
              </MagneticButton>

              <MagneticButton
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                cursorLabel="GH"
                className="inline-flex items-center gap-2 border border-transparent px-3 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#A5A5A5] transition-colors hover:text-[#FF5A1F]"
              >
                <Github className="h-4 w-4" />
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Brutalist Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[#303030] pt-5 lg:col-span-4 lg:col-start-9 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0"
          >
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 font-mono text-[11px] sm:grid-cols-3 lg:grid-cols-1">
              <div className="flex flex-col justify-between gap-1 border-b border-[#232323] pb-3 lg:flex-row lg:items-center">
                <dt className="uppercase tracking-[0.16em] text-[#6E6E6E]">Public Repos</dt>
                <dd className="text-[#F5F3EE]">
                  {repoCount}{' '}
                  <span className="text-[9px] text-[#FF5A1F]">
                    {repoStatus === 'live' ? '· LIVE' : '· INDEX'}
                  </span>
                </dd>
              </div>
              <div className="flex flex-col justify-between gap-1 border-b border-[#232323] pb-3 lg:flex-row lg:items-center">
                <dt className="uppercase tracking-[0.16em] text-[#6E6E6E]">Education</dt>
                <dd className="text-[#F5F3EE]">BTech CSE · 2024–28</dd>
              </div>
              <div className="col-span-2 flex flex-col justify-between gap-1 sm:col-span-1 lg:flex-row lg:items-center">
                <dt className="uppercase tracking-[0.16em] text-[#6E6E6E]">Flagship Live</dt>
                <dd>
                  <a
                    href={PROFILE.primaryLiveProject}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="LIVE"
                    className="inline-flex items-center gap-1 text-[#F5F3EE] underline decoration-[#303030] underline-offset-4 transition-colors hover:text-[#FF5A1F] hover:decoration-[#FF5A1F]"
                  >
                    relata-crm.vercel.app
                    <ArrowUpRight className="h-3 w-3 text-[#FF5A1F]" />
                  </a>
                </dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>

      {/* Editorial Ticker Strip */}
      <div className="overflow-hidden border-t border-[#303030] bg-[#181818] py-3">
        <div className="animate-marquee flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#FF5A1F]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

