import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_ITEMS = [
  { id: 'about', index: '01', label: 'About' },
  { id: 'experience', index: '02', label: 'Experience' },
  { id: 'projects', index: '03', label: 'Work' },
  { id: 'skills', index: '04', label: 'Skills' },
  { id: 'education', index: '05', label: 'Education' },
  { id: 'certifications', index: '06', label: 'Certs' },
  { id: 'contact', index: '07', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [timeIST, setTimeIST] = useState('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeIST(`${formatted} IST`);
      } catch {
        setTimeIST('IST');
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      const scrollPos = window.scrollY + 220;
      let current = '';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-[#303030] bg-[#101010]/92 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Brand Monogram */}
          <a
            href="#top"
            className="group flex items-center gap-2.5 focus:outline-none"
            data-cursor="HOME"
          >
            <span className="flex h-7 w-7 items-center justify-center border border-[#303030] bg-[#181818] font-mono text-[10px] font-semibold text-[#F5F3EE] transition-colors group-hover:border-[#FF5A1F] group-hover:text-[#FF5A1F]">
              ZA
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F3EE]">
              M. Ziyad Ahmad<span className="text-[#FF5A1F]">.</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`group relative flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    active ? 'text-[#F5F3EE]' : 'text-[#A5A5A5] hover:text-[#F5F3EE]'
                  }`}
                >
                  <span className={`text-[9px] ${active ? 'text-[#FF5A1F]' : 'text-[#6E6E6E] group-hover:text-[#FF5A1F]'}`}>
                    {item.index}
                  </span>
                  <span>{item.label}</span>
                  {active && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-2 left-0 right-0 h-px bg-[#FF5A1F]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Status + Mobile Toggle */}
          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5] xl:inline-flex xl:items-center xl:gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF5A1F]" />
              {timeIST}
            </span>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="GH"
              className="hidden items-center gap-1 border border-[#303030] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F] sm:inline-flex"
            >
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex h-9 w-9 items-center justify-center border border-[#303030] bg-[#181818] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Animated Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#101010] px-6 pb-10 pt-24 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-[#232323] border-y border-[#303030]">
              {NAV_ITEMS.map((item, i) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.08 + i * 0.045, duration: 0.35 }}
                  className="flex items-center justify-between py-4 text-2xl font-bold tracking-tight text-[#F5F3EE] active:text-[#FF5A1F]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-[#FF5A1F]">{item.index}</span>
                    <span>{item.label}</span>
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-[#6E6E6E]" />
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
                <span className="h-2 w-2 rounded-full bg-[#FF5A1F]" />
                {PROFILE.location} · {timeIST}
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="border border-[#303030] px-4 py-2 font-mono text-xs text-[#F5F3EE]"
                >
                  {PROFILE.email}
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#FF5A1F] px-4 py-2 font-mono text-xs font-semibold text-[#101010]"
                >
                  GitHub <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

