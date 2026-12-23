import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Reveal, SectionHeader } from './Reveal';

interface AboutProps {
  repoCount: number;
}

export function About({ repoCount }: AboutProps) {
  const facts = [
    { label: 'Name', value: PROFILE.name },
    { label: 'Location', value: PROFILE.location },
    { label: 'Institution', value: PROFILE.college },
    { label: 'Degree', value: `${PROFILE.degree} (${PROFILE.educationPeriod})` },
    { label: 'Standing', value: PROFILE.currentYear },
    { label: 'GitHub', value: `github.com/${PROFILE.githubUsername}`, href: PROFILE.githubUrl },
  ];

  return (
    <section id="about" className="relative border-b border-[#303030] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          label="About"
          title="Engineering with"
          serifWord="purpose."
          aside={
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[#A5A5A5]">
              BTech CSE student &amp; practicing full-stack developer building practical systems.
            </p>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column */}
          <Reveal className="lg:col-span-7">
            <p className="text-xl leading-[1.6] tracking-[-0.01em] text-[#F5F3EE] sm:text-2xl lg:text-[1.68rem] lg:leading-[1.52]">
              {PROFILE.aboutParagraph}
            </p>

            {/* Verified Editorial Snapshot Counters */}
            <div className="mt-12 grid grid-cols-2 gap-px border border-[#303030] bg-[#303030] sm:grid-cols-4">
              {[
                { value: `${repoCount}`, label: 'Public GitHub Repos' },
                { value: '02', label: 'Developer Internships' },
                { value: '08', label: 'Verified Certificates' },
                { value: '05', label: 'Live Vercel Apps' },
              ].map((stat) => (
                <div key={stat.label} className="bg-[#181818] p-5 transition-colors hover:bg-[#1f1f1f]">
                  <div className="font-display text-3xl font-black tracking-tight text-[#F5F3EE] sm:text-4xl">
                    {stat.value}
                    <span className="text-[#FF5A1F]">.</span>
                  </div>
                  <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5A5]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Verified Fact Ledger */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <div className="border border-[#303030] bg-[#181818]">
              <div className="flex items-center justify-between border-b border-[#303030] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                <span>Dossier / Verified Info</span>
                <span className="text-[#FF5A1F]">IND</span>
              </div>
              <dl className="divide-y divide-[#232323]">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-1 gap-1 px-5 py-4 sm:grid-cols-12 sm:items-start sm:gap-4"
                  >
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E] sm:col-span-4 sm:pt-0.5">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-[#F5F3EE] sm:col-span-8">
                      {fact.href ? (
                        <a
                          href={fact.href}
                          target="_blank"
                          rel="noreferrer"
                          data-cursor="OPEN"
                          className="inline-flex items-center gap-1 underline decoration-[#303030] underline-offset-4 transition-colors hover:text-[#FF5A1F] hover:decoration-[#FF5A1F]"
                        >
                          {fact.value}
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#FF5A1F]" />
                        </a>
                      ) : (
                        fact.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

