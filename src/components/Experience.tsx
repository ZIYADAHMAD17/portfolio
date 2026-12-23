import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolio';
import { Reveal, SectionHeader } from './Reveal';

export function Experience() {
  const [expandedId, setExpandedId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section id="experience" className="relative border-b border-[#303030] bg-[#141414] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          label="Experience"
          title="Work"
          serifWord="history."
          aside={
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[#A5A5A5]">
              Hands-on internship work shipping full-stack web apps, databases, and client tools.
            </p>
          }
        />

        <div className="mt-12 divide-y divide-[#303030] border-b border-[#303030]">
          {EXPERIENCES.map((exp, idx) => {
            const isOpen = expandedId === exp.id;
            return (
              <Reveal key={exp.id} delay={idx * 0.08}>
                <article
                  className={`group relative transition-colors duration-300 ${
                    isOpen ? 'bg-[#181818]' : 'hover:bg-[#181818]/50'
                  }`}
                >
                  {/* Active orange left rail */}
                  <span
                    className={`absolute bottom-0 left-0 top-0 w-0.5 bg-[#FF5A1F] transition-transform duration-300 origin-top ${
                      isOpen ? 'scale-y-100' : 'scale-y-0 group-hover:scale-y-40'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? '' : exp.id)}
                    aria-expanded={isOpen}
                    data-cursor={isOpen ? 'CLOSE' : 'OPEN'}
                    className="grid w-full grid-cols-1 gap-4 px-5 py-8 text-left sm:px-8 md:grid-cols-12 md:items-center lg:py-10"
                  >
                    <div className="flex items-center gap-4 md:col-span-3">
                      <span className="font-mono text-xs text-[#FF5A1F]">0{idx + 1}</span>
                      <div>
                        <div className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE]">
                          {exp.period}
                        </div>
                        {exp.periodNote && (
                          <div className="mt-0.5 font-mono text-[10px] text-[#6E6E6E]">
                            {exp.periodNote}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="md:col-span-5">
                      <h3 className="text-2xl font-extrabold tracking-[-0.02em] text-[#F5F3EE] transition-colors group-hover:text-[#FF5A1F] sm:text-3xl lg:text-4xl">
                        {exp.company}
                      </h3>
                      <p className="mt-1 font-serif text-lg italic text-[#A5A5A5] sm:text-xl">
                        {exp.role}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-4 md:col-span-4 md:justify-end">
                      <div className="hidden flex-wrap justify-end gap-1.5 sm:flex">
                        {exp.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="border border-[#303030] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A5A5A5]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-[#303030] text-[#F5F3EE] transition-colors group-hover:border-[#FF5A1F] group-hover:text-[#FF5A1F]">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-1 gap-8 border-t border-[#232323] px-5 pb-9 pt-7 sm:px-8 md:grid-cols-12">
                          <div className="md:col-span-3">
                            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6E6E]">
                              Key Responsibilities
                            </span>
                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {exp.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="border border-[#303030] bg-[#101010] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#A5A5A5]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <ul className="grid grid-cols-1 gap-3.5 md:col-span-9 sm:grid-cols-2">
                            {exp.highlights.map((item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3 border-l border-[#303030] pl-4 text-sm leading-relaxed text-[#F5F3EE]/90"
                              >
                                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5A1F]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

