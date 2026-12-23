import { GraduationCap } from 'lucide-react';
import { EDUCATION_TIMELINE, PROFILE } from '../data/portfolio';
import { Reveal, SectionHeader } from './Reveal';

export function Education() {
  return (
    <section id="education" className="relative border-b border-[#303030] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          label="Education"
          title="Academic"
          serifWord="foundation."
        />

        {/* Primary Degree Masthead */}
        <Reveal className="mt-14 grid grid-cols-1 gap-8 border border-[#303030] bg-[#181818] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 border border-[#303030] bg-[#101010] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#FF5A1F]">
              <GraduationCap className="h-3.5 w-3.5" />
              Currently in {PROFILE.currentYear}
            </div>
            <h3 className="mt-4 text-2xl font-extrabold leading-tight tracking-[-0.025em] text-[#F5F3EE] sm:text-3xl lg:text-4xl">
              {PROFILE.college}
            </h3>
            <p className="mt-2 font-serif text-xl italic text-[#A5A5A5] sm:text-2xl">
              {PROFILE.degree}
            </p>
          </div>

          <div className="border-t border-[#232323] pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0 lg:text-right">
            <div className="font-mono text-3xl font-bold tracking-tight text-[#F5F3EE] sm:text-4xl">
              2024<span className="text-[#FF5A1F]">—</span>2028
            </div>
            <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5]">
              Expected Graduation
            </div>
          </div>
        </Reveal>

        {/* Horizontal Academic Timeline */}
        <div className="relative mt-12">
          <div className="absolute left-0 right-0 top-[19px] hidden h-px bg-[#303030] lg:block" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {EDUCATION_TIMELINE.map((node, i) => (
              <Reveal key={node.year} delay={i * 0.08} className="relative">
                <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                  <span
                    className={`relative z-10 flex h-10 w-10 items-center justify-center border font-mono text-xs font-bold ${
                      node.status === 'current'
                        ? 'border-[#FF5A1F] bg-[#FF5A1F] text-[#101010]'
                        : node.status === 'completed'
                        ? 'border-[#F5F3EE] bg-[#101010] text-[#F5F3EE]'
                        : 'border-[#303030] bg-[#101010] text-[#6E6E6E]'
                    }`}
                  >
                    {node.year.slice(-2)}
                  </span>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A5A5A5] lg:mt-4">
                    {node.year}
                    {node.status === 'current' && (
                      <span className="ml-2 text-[#FF5A1F]">● NOW</span>
                    )}
                  </div>
                </div>

                <h4 className="mt-3 text-lg font-bold tracking-tight text-[#F5F3EE]">
                  {node.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A5A5]">{node.detail}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

