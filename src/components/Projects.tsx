import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import { PROFILE } from '../data/portfolio';
import type { LiveRepoMeta } from '../hooks/useGitHubRepos';
import { FeaturedCaseStudy, ProjectCard, ProjectIndexRow } from './ProjectCard';
import { Reveal, SectionHeader } from './Reveal';

interface ProjectsProps {
  reposByName: Record<string, LiveRepoMeta>;
  totalPublicRepos: number;
  repoStatus: 'idle' | 'loading' | 'live' | 'fallback';
}

export function Projects({ reposByName, totalPublicRepos, repoStatus }: ProjectsProps) {
  const featured = PROJECTS.find((p) => p.layout === 'featured');
  const eventSphere = PROJECTS.find((p) => p.id === 'eventsphere');
  const airGuard = PROJECTS.find((p) => p.id === 'airguard');
  const nexus = PROJECTS.find((p) => p.id === 'nexus-support');
  const billing = PROJECTS.find((p) => p.id === 'billing-system');
  const dexaz = PROJECTS.find((p) => p.id === 'dexaz-task-emp');
  const indexRows = PROJECTS.filter((p) => p.layout === 'index-row');

  return (
    <section id="projects" className="relative border-b border-[#303030] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          label="Selected Work"
          title="Verified"
          serifWord="projects."
          aside={
            <div className="space-y-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#A5A5A5]">
              <div>
                Curated from{' '}
                <span className="text-[#F5F3EE]">{totalPublicRepos} public repos</span>{' '}
                {repoStatus === 'live' && <span className="text-[#FF5A1F]">● LIVE API</span>}
              </div>
              <p className="text-[10px] text-[#6E6E6E]">
                Every stack &amp; feature verified directly from source. Empty repos excluded.
              </p>
            </div>
          }
        />

        {/* Dominant Featured Case Study: Relata-CRM */}
        {featured && (
          <Reveal className="mt-14">
            <FeaturedCaseStudy project={featured} liveMeta={reposByName[featured.repoName]} />
          </Reveal>
        )}

        {/* Asymmetrical Editorial Pair 1: 7 / 5 */}
        {(eventSphere || airGuard) && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {eventSphere && (
              <Reveal className="lg:col-span-7">
                <ProjectCard project={eventSphere} liveMeta={reposByName[eventSphere.repoName]} />
              </Reveal>
            )}
            {airGuard && (
              <Reveal delay={0.1} className="lg:col-span-5">
                <ProjectCard project={airGuard} liveMeta={reposByName[airGuard.repoName]} />
              </Reveal>
            )}
          </div>
        )}

        {/* Full-Width Horizontal Feature: Nexus Support */}
        {nexus && (
          <Reveal className="mt-8">
            <div className="grid grid-cols-1 gap-8 border border-[#303030] bg-[#141414] p-6 transition-colors hover:border-[#FF5A1F]/70 sm:p-8 lg:grid-cols-12 lg:items-center lg:p-10">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.16em]">
                  <span className="text-[#FF5A1F]">{nexus.index}</span>
                  <span className="text-[#6E6E6E]">/</span>
                  <span className="text-[#A5A5A5]">{nexus.category}</span>
                  <span className="ml-auto border border-[#303030] px-2 py-0.5 text-[9px] text-[#A5A5A5]">
                    {nexus.context}
                  </span>
                </div>
                <h3 className="mt-4 text-3xl font-extrabold tracking-[-0.025em] text-[#F5F3EE] sm:text-4xl">
                  {nexus.title}
                </h3>
                <p className="mt-1 font-serif text-xl italic text-[#A5A5A5]">{nexus.subtitle}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {nexus.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#303030] bg-[#181818] px-2.5 py-1 font-mono text-[10px] uppercase text-[#A5A5A5]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4 lg:col-span-5 lg:border-l lg:border-[#303030] lg:pl-8">
                <p className="text-sm leading-relaxed text-[#A5A5A5]">{nexus.overview}</p>
                <ul className="space-y-1.5">
                  {nexus.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-[#F5F3EE]/85">
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#FF5A1F]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex lg:col-span-2 lg:justify-end">
                <a
                  href={nexus.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor="CODE"
                  className="inline-flex items-center gap-2 border border-[#303030] bg-[#181818] px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </Reveal>
        )}

        {/* Asymmetrical Staggered Offset Pair 2 */}
        {(billing || dexaz) && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {billing && (
              <Reveal className="lg:col-span-5">
                <ProjectCard project={billing} liveMeta={reposByName[billing.repoName]} />
              </Reveal>
            )}
            {dexaz && (
              <Reveal delay={0.12} className="lg:col-span-6 lg:col-start-7 lg:mt-14">
                <ProjectCard project={dexaz} liveMeta={reposByName[dexaz.repoName]} />
              </Reveal>
            )}
          </div>
        )}

        {/* Brutalist Index Archive Rows */}
        {indexRows.length > 0 && (
          <Reveal className="mt-16">
            <div className="flex items-center justify-between border-b border-[#303030] pb-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
              <span>Additional Verified Builds</span>
              <span>Database &amp; Academic Archive</span>
            </div>
            <div>
              {indexRows.map((proj) => (
                <ProjectIndexRow
                  key={proj.id}
                  project={proj}
                  liveMeta={reposByName[proj.repoName]}
                />
              ))}
            </div>
          </Reveal>
        )}

        {/* GitHub Archive CTA */}
        <Reveal className="mt-12 flex flex-col items-start justify-between gap-4 border border-[#303030] bg-[#181818] px-6 py-5 sm:flex-row sm:items-center sm:px-8">
          <div className="font-mono text-xs text-[#A5A5A5]">
            <span className="text-[#F5F3EE]">Transparency note:</span> Empty assignments and
            duplicate forks are excluded. All source code is publicly auditable on GitHub.
          </div>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="GH"
            className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#FF5A1F] hover:text-[#F5F3EE]"
          >
            View All Repositories
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

