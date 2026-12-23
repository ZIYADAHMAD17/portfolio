import { useState } from 'react';
import { motion } from 'framer-motion';
import { SKILL_CATEGORIES, SKILLS, type SkillCategory, type SkillItem } from '../data/skills';
import { Reveal, SectionHeader } from './Reveal';

export function Skills() {
  const [category, setCategory] = useState<SkillCategory>('All');
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[0]);

  const filtered = category === 'All' ? SKILLS : SKILLS.filter((s) => s.category === category);

  return (
    <section id="skills" className="relative border-b border-[#303030] bg-[#141414] py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          label="Capabilities"
          title="Interactive skill"
          serifWord="matrix."
          aside={
            <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.14em] text-[#A5A5A5]">
              No arbitrary percentage bars. Select any skill to inspect where it is verified across
              projects, internships, or credentials.
            </p>
          }
        />

        {/* Category Filter Tabs */}
        <div className="mt-10 flex flex-wrap gap-2">
          {SKILL_CATEGORIES.map((cat) => {
            const active = cat === category;
            const count = cat === 'All' ? SKILLS.length : SKILLS.filter((s) => s.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active
                    ? 'border-[#FF5A1F] bg-[#FF5A1F] font-semibold text-[#101010]'
                    : 'border-[#303030] bg-[#181818] text-[#A5A5A5] hover:border-[#F5F3EE] hover:text-[#F5F3EE]'
                }`}
              >
                {cat} <span className={active ? 'opacity-75' : 'text-[#6E6E6E]'}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Split: Typographic Skill Grid + Evidence Inspector */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap gap-2.5">
              {filtered.map((skill) => {
                const isSelected = selectedSkill.name === skill.name;
                return (
                  <motion.button
                    layout
                    key={skill.name}
                    type="button"
                    onMouseEnter={() => setSelectedSkill(skill)}
                    onClick={() => setSelectedSkill(skill)}
                    data-cursor="MAP"
                    className={`group flex items-center gap-2.5 border px-4 py-3 text-left transition-colors sm:px-5 sm:py-3.5 ${
                      isSelected
                        ? 'border-[#FF5A1F] bg-[#181818] text-[#F5F3EE]'
                        : 'border-[#303030] bg-[#101010] text-[#F5F3EE]/85 hover:border-[#F5F3EE]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 shrink-0 transition-colors ${
                        isSelected ? 'bg-[#FF5A1F]' : 'bg-[#303030] group-hover:bg-[#FF5A1F]'
                      }`}
                    />
                    <span className="text-sm font-semibold tracking-tight sm:text-base">
                      {skill.name}
                    </span>
                    <span className="hidden font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E6E6E] sm:inline">
                      {skill.source === 'Resume & GitHub' ? 'R+G' : skill.source === 'Resume' ? 'R' : 'G'}
                    </span>
                  </motion.button>
                );
              })}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6E]">
              <span>Legend:</span>
              <span>[R] Resume Verified</span>
              <span>[G] GitHub Repo Verified</span>
              <span>[R+G] Both</span>
            </div>
          </div>

          {/* Connected Evidence Inspector */}
          <Reveal className="lg:col-span-4">
            <div className="sticky top-24 border border-[#303030] bg-[#181818] p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-[#232323] pb-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#FF5A1F]">Evidence Map</span>
                <span className="text-[#6E6E6E]">{selectedSkill.source}</span>
              </div>

              <div className="mt-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]">
                  {selectedSkill.category}
                </div>
                <h3 className="mt-1.5 text-3xl font-black tracking-tight text-[#F5F3EE]">
                  {selectedSkill.name}
                  <span className="text-[#FF5A1F]">.</span>
                </h3>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#232323] pt-5">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E]">
                  Applied &amp; Verified In
                </div>
                <ul className="space-y-2">
                  {selectedSkill.connections.map((conn) => (
                    <li
                      key={conn}
                      className="flex items-center gap-3 border border-[#232323] bg-[#101010] px-3.5 py-2.5 font-mono text-xs text-[#F5F3EE]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 bg-[#FF5A1F]" />
                      <span>{conn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

