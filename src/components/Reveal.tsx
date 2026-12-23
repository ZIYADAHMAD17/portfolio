import React from 'react';
import { motion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({ children, className = '', delay = 0, y = 26 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  serifWord?: string;
  aside?: React.ReactNode;
}

export function SectionHeader({ index, label, title, serifWord, aside }: SectionHeaderProps) {
  return (
    <Reveal className="flex flex-col gap-6 border-b border-[#303030] pb-8 md:flex-row md:items-end md:justify-between">
      <div>
        <div className="mb-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5]">
          <span className="text-[#FF5A1F]">{index}</span>
          <span className="h-px w-8 bg-[#303030]" />
          <span>{label}</span>
        </div>
        <h2 className="text-4xl font-extrabold leading-[0.98] tracking-[-0.03em] text-[#F5F3EE] sm:text-5xl lg:text-6xl">
          {title}{' '}
          {serifWord && (
            <span className="font-serif text-[1.08em] font-normal italic text-[#FF5A1F]">
              {serifWord}
            </span>
          )}
        </h2>
      </div>
      {aside && <div className="md:max-w-xs md:text-right">{aside}</div>}
    </Reveal>
  );
}

