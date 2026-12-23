import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Github, Layers, Check, Terminal, Lock } from 'lucide-react';
import type { ProjectItem } from '../data/projects';
import type { LiveRepoMeta } from '../hooks/useGitHubRepos';

interface ProjectCardProps {
  project: ProjectItem;
  liveMeta?: LiveRepoMeta;
  onSelect?: (project: ProjectItem) => void;
}

function formatPushedDate(iso?: string) {
  if (!iso) return null;
  try {
    return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(new Date(iso));
  } catch {
    return null;
  }
}

export function FeaturedCaseStudy({ project, liveMeta }: ProjectCardProps) {
  const modules = project.previewModules ?? [];
  const [activeModId, setActiveModId] = useState(modules[0]?.id ?? 'dashboard');
  const activeMod = modules.find((m) => m.id === activeModId) ?? modules[0];
  const updated = formatPushedDate(liveMeta?.pushed_at);

  return (
    <article className="relative border border-[#303030] bg-[#181818]">
      {/* Top Flagship Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#303030] bg-[#101010] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] sm:px-8">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 bg-[#FF5A1F] px-2.5 py-0.5 font-semibold text-[#101010]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#101010]" />
            {project.accentLabel}
          </span>
          <span className="hidden text-[#A5A5A5] sm:inline">{project.context}</span>
        </div>
        <div className="flex items-center gap-4 text-[#A5A5A5]">
          <span>INDEX {project.index}</span>
          {updated && <span>PUSHED {updated}</span>}
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1 text-[#FF5A1F] hover:underline sm:inline-flex"
          >
            LIVE 200 OK
            <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </div>

      {/* Main Split Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left: Case Study Editorial Narrative */}
        <div className="flex flex-col justify-between gap-8 border-b border-[#303030] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r lg:p-10">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A5A5A5]">
              {project.category} · {project.year}
            </div>
            <h3 className="mt-3 text-4xl font-black leading-[0.95] tracking-[-0.035em] text-[#F5F3EE] sm:text-5xl lg:text-6xl">
              {project.title}
              <span className="text-[#FF5A1F]">.</span>
            </h3>
            <p className="mt-3 font-serif text-xl italic text-[#A5A5A5] sm:text-2xl">
              {project.subtitle}
            </p>

            <div className="mt-7 space-y-5">
              <div>
                <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#FF5A1F]">
                  Overview
                </h4>
                <p className="text-sm leading-relaxed text-[#F5F3EE]/90">{project.overview}</p>
              </div>

              {project.problemStatement && (
                <div className="border-l-2 border-[#FF5A1F] pl-4">
                  <h4 className="mb-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
                    Problem Statement
                  </h4>
                  <p className="text-sm leading-relaxed text-[#A5A5A5]">
                    {project.problemStatement}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="LIVE"
                className="group inline-flex items-center gap-2 bg-[#FF5A1F] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#101010] transition-colors hover:bg-[#F5F3EE]"
              >
                Live Demo
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="CODE"
              className="inline-flex items-center gap-2 border border-[#303030] bg-[#101010] px-5 py-3 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
            >
              <Github className="h-4 w-4" />
              Repository
            </a>
          </div>
        </div>

        {/* Right: Interactive UI Preview + Verified Architecture Breakdown */}
        <div className="flex flex-col justify-between bg-[#121212] p-6 sm:p-8 lg:col-span-7 lg:p-10">
          {/* Interactive Browser Frame */}
          <div className="overflow-hidden border border-[#303030] bg-[#101010]">
            {/* Browser Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303030] bg-[#181818] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#303030]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#303030]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF5A1F]" />
              </div>
              <div className="flex items-center gap-1.5 border border-[#303030] bg-[#101010] px-3 py-1 font-mono text-[10px] text-[#A5A5A5]">
                <Lock className="h-2.5 w-2.5 text-[#FF5A1F]" />
                relata-crm.vercel.app{activeMod?.route.startsWith('/') ? activeMod.route : ''}
              </div>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                Interactive Preview
              </span>
            </div>

            {/* Module Tabs */}
            <div className="flex flex-wrap border-b border-[#303030] bg-[#141414]">
              {modules.map((mod) => {
                const isActive = mod.id === activeModId;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => setActiveModId(mod.id)}
                    className={`relative px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${
                      isActive ? 'text-[#F5F3EE]' : 'text-[#6E6E6E] hover:text-[#A5A5A5]'
                    }`}
                  >
                    {mod.label}
                    {isActive && (
                      <motion.span
                        layoutId="relata-tab-line"
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-[#FF5A1F]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Simulated Workspace Panel (Strictly Derived from Verified Routes) */}
            <AnimatePresence mode="wait">
              {activeMod && (
                <motion.div
                  key={activeMod.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="p-5 sm:p-6"
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    {/* Sidebar Mock */}
                    <div className="hidden space-y-1.5 border-r border-[#232323] pr-4 sm:col-span-4 sm:block">
                      <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F5F3EE]">
                        <Layers className="h-3.5 w-3.5 text-[#FF5A1F]" />
                        Relata
                      </div>
                      {modules.map((m) => (
                        <div
                          key={m.id}
                          className={`flex items-center justify-between px-2.5 py-1.5 font-mono text-[10px] ${
                            m.id === activeMod.id
                              ? 'border-l-2 border-[#FF5A1F] bg-[#181818] text-[#F5F3EE]'
                              : 'text-[#6E6E6E]'
                          }`}
                        >
                          <span>{m.label}</span>
                          <span>{m.route}</span>
                        </div>
                      ))}
                    </div>

                    {/* Content Mock */}
                    <div className="space-y-4 sm:col-span-8">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF5A1F]">
                          <Terminal className="h-3 w-3" />
                          Verified Module: {activeMod.route}
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A5A5A5]">
                          {activeMod.description}
                        </p>
                      </div>

                      {activeMod.metrics && (
                        <div className="grid grid-cols-3 gap-2">
                          {activeMod.metrics.map((metric) => (
                            <div key={metric.label} className="border border-[#232323] bg-[#181818] p-2.5">
                              <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E6E6E]">
                                {metric.label}
                              </div>
                              <div className="mt-1 font-mono text-xs font-semibold text-[#F5F3EE]">
                                {metric.value}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeMod.items && (
                        <div className="divide-y divide-[#232323] border border-[#232323]">
                          {activeMod.items.map((item) => (
                            <div
                              key={item.title}
                              className="flex items-center justify-between gap-3 bg-[#141414] px-3 py-2"
                            >
                              <div className="min-w-0">
                                <div className="truncate font-mono text-[11px] text-[#F5F3EE]">
                                  {item.title}
                                </div>
                                <div className="truncate font-mono text-[9px] text-[#6E6E6E]">
                                  {item.meta}
                                </div>
                              </div>
                              <span className="shrink-0 border border-[#303030] px-2 py-0.5 font-mono text-[9px] uppercase text-[#FF5A1F]">
                                {item.tag}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="border-t border-[#232323] bg-[#141414] px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E6E6E]">
              Architectural preview derived from src/App.tsx &amp; CommandPalette.tsx · Open Live Demo for full app UI
            </div>
          </div>

          {/* Verified Features List */}
          <div className="mt-8">
            <h4 className="mb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A5A5A5]">
              Verified Features Implemented
            </h4>
            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {project.features.map((feat, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-[#A5A5A5]">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A1F]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Tech Stack Footer Strip */}
      <div className="flex flex-wrap items-center gap-2 border-t border-[#303030] bg-[#101010] px-5 py-4 sm:px-8">
        <span className="mr-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#6E6E6E]">
          Verified Stack:
        </span>
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border border-[#303030] bg-[#181818] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#F5F3EE]"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export function ProjectCard({ project, liveMeta }: ProjectCardProps) {
  const updated = formatPushedDate(liveMeta?.pushed_at);

  return (
    <article className="group flex h-full flex-col justify-between border border-[#303030] bg-[#181818] p-6 transition-colors duration-300 hover:border-[#FF5A1F]/70 sm:p-8">
      <div>
        <div className="flex items-center justify-between gap-4 border-b border-[#232323] pb-4 font-mono text-[10px] uppercase tracking-[0.16em]">
          <div className="flex items-center gap-2.5">
            <span className="text-[#FF5A1F]">{project.index}</span>
            <span className="text-[#6E6E6E]">/</span>
            <span className="text-[#A5A5A5]">{project.category}</span>
          </div>
          <span className="text-[#6E6E6E]">{updated ?? project.year}</span>
        </div>

        <h3 className="mt-6 text-2xl font-extrabold leading-[1.08] tracking-[-0.025em] text-[#F5F3EE] transition-colors group-hover:text-[#FF5A1F] sm:text-3xl">
          {project.title}
        </h3>
        <p className="mt-1.5 font-serif text-lg italic text-[#A5A5A5]">{project.subtitle}</p>

        <p className="mt-5 text-sm leading-relaxed text-[#A5A5A5]">{project.overview}</p>

        <ul className="mt-5 space-y-2 border-t border-[#232323] pt-5">
          {project.features.slice(0, 3).map((feat, i) => (
            <li key={i} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#F5F3EE]/85">
              <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#FF5A1F]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 space-y-5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="border border-[#303030] bg-[#101010] px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#A5A5A5]"
            >
              {tech}
            </span>
          ))}
          {project.stack.length > 6 && (
            <span className="border border-[#232323] px-2 py-1 font-mono text-[9px] uppercase text-[#6E6E6E]">
              +{project.stack.length - 6}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-[#232323] pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              data-cursor="LIVE"
              className="inline-flex items-center gap-1.5 bg-[#F5F3EE] px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#101010] transition-colors hover:bg-[#FF5A1F]"
            >
              Live Demo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            data-cursor="CODE"
            className="inline-flex items-center gap-1.5 border border-[#303030] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
          >
            <Github className="h-3.5 w-3.5" />
            GitHub
          </a>
          {project.secondaryRepoUrl && project.secondaryRepoName && (
            <a
              href={project.secondaryRepoUrl}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6E6E] underline decoration-[#303030] underline-offset-4 hover:text-[#FF5A1F]"
            >
              +{project.secondaryRepoName}
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function ProjectIndexRow({ project, liveMeta }: ProjectCardProps) {
  const updated = formatPushedDate(liveMeta?.pushed_at);

  return (
    <article className="group grid grid-cols-1 gap-5 border-b border-[#303030] px-4 py-7 transition-colors hover:bg-[#181818] sm:px-6 md:grid-cols-12 md:items-center">
      <div className="flex items-center gap-4 md:col-span-4">
        <span className="font-mono text-xs text-[#FF5A1F]">{project.index}</span>
        <div>
          <h3 className="text-xl font-bold tracking-tight text-[#F5F3EE] transition-colors group-hover:text-[#FF5A1F]">
            {project.title}
          </h3>
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6E6E]">
            {project.category} · {updated ?? project.year}
          </p>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-[#A5A5A5] md:col-span-4">{project.overview}</p>

      <div className="flex flex-wrap gap-1.5 md:col-span-2">
        {project.languages.slice(0, 3).map((lang) => (
          <span
            key={lang}
            className="border border-[#303030] px-2 py-0.5 font-mono text-[9px] uppercase text-[#A5A5A5]"
          >
            {lang}
          </span>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3 md:col-span-2 md:justify-end">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          data-cursor="CODE"
          className="inline-flex items-center gap-1.5 border border-[#303030] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F5F3EE] transition-colors hover:border-[#FF5A1F] hover:text-[#FF5A1F]"
        >
          <Github className="h-3 w-3" />
          Repo
        </a>
        {project.secondaryRepoUrl && (
          <a
            href={project.secondaryRepoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[10px] uppercase text-[#6E6E6E] hover:text-[#FF5A1F]"
          >
            Core <ArrowUpRight className="h-3 w-3" />
          </a>
        )}
      </div>
    </article>
  );
}

