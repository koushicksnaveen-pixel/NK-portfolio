import { AnimatePresence, motion } from 'motion/react';
import { Braces, Cloud, Cpu, Terminal } from 'lucide-react';
import { useState } from 'react';
import { SKILLS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const SKILL_ICONS: Record<string, typeof Terminal> = {
  python: Terminal,
  c: Cpu,
  cpp: Braces,
  cloud: Cloud,
};

type SkillFilter = 'all' | 'languages' | 'systems';

const FILTER_TABS: { id: SkillFilter; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'languages', label: 'Languages' },
  { id: 'systems', label: 'Cloud & Systems' },
];

/**
 * Software-themed interactive skill cards for Python, C, C++, and Cloud Computing
 * featuring a segmented filter bar, idiomatic syntax previews, and animated bars.
 */
export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');

  const visibleSkills =
    activeFilter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.group === activeFilter);

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 border-t border-[rgba(var(--accent-rgb),0.1)] bg-[var(--bg-deep)]/45"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Technical Skills
            </p>
            <h2
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F4F6FA] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Core Languages &amp; Cloud Foundations
            </h2>
            <p className="mt-3 text-base text-[#CBD5E1]">
              Foundational programming languages and cloud architecture principles applied across coursework and personal builds.
            </p>
          </motion.div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex self-start lg:self-auto items-center gap-1 rounded-xl border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/80 p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isActive ? 'text-[var(--bg-deep)]' : 'text-[#CBD5E1] hover:text-[#F4F6FA]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillsFilterActiveBg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, idx) => {
              const Icon = SKILL_ICONS[skill.id] ?? Terminal;
              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, delay: idx * 0.04 }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full p-6">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)] transition-all duration-200 group-hover/card:bg-[var(--accent)] group-hover/card:text-[var(--bg-deep)]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="font-mono text-xs tabular-nums text-[var(--accent)]">
                            {skill.proficiency}%
                          </span>
                        </div>

                        <p className="mt-5 text-xs font-medium text-[#94A3B8]">
                          {skill.category} · {skill.levelLabel}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F4F6FA]">
                          {skill.name}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                          {skill.summary}
                        </p>

                        {/* Idiomatic Syntax Preview Block */}
                        <pre className="mt-4 overflow-x-auto rounded-lg border border-[rgba(var(--accent-rgb),0.15)] bg-[var(--bg-deep)]/90 p-3 font-mono text-[11px] leading-relaxed text-[var(--accent-light)]/90 transition-colors duration-200 group-hover/card:border-[rgba(var(--accent-rgb),0.4)]">
                          <code>{skill.codeSnippet}</code>
                        </pre>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[rgba(var(--accent-rgb),0.15)]">
                        {/* Compositor-safe scaleX progress line */}
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-deep)]">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: skill.proficiency / 100 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{
                              duration: 0.8,
                              delay: 0.1 + idx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent)] via-[var(--accent-light)] to-[var(--accent)]"
                          />
                        </div>

                        <ul className="mt-4 space-y-1.5 text-xs text-[#94A3B8]">
                          {skill.highlights.map((point) => (
                            <li key={point} className="flex items-center gap-2">
                              <span className="h-1 w-1 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
