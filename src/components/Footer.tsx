import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#303030] bg-[#101010] py-10">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div className="space-y-1">
          <div className="font-display text-sm font-bold tracking-tight text-[#F5F3EE]">
            {PROFILE.name}
            <span className="text-[#FF5A1F]">.</span>
          </div>
          <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E]">
            {PROFILE.location} · Built with React, TypeScript &amp; Tailwind CSS
          </div>
        </div>

        <div className="flex items-center gap-6">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E]">
            © 2026 {PROFILE.name}
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            data-cursor="TOP"
            className="inline-flex items-center gap-1.5 border border-[#303030] bg-[#181818] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

