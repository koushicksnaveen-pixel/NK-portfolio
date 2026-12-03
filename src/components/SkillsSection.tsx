import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Braces, Check, Cloud, Copy, Cpu, Sparkles, Terminal } from 'lucide-react';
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

const CORE_DOMAIN_TAGS = [
  'Artificial Intelligence',
  'Machine Learning',
  'Object-Oriented Design',
  'Pointers & Memory',
  'IaaS · PaaS · SaaS',
  'Virtualization',
  'Data Structures',
  'Git & GitHub',
];

/**
 * Software-themed interactive skill cards for Python, C, C++, and Cloud Computing
 * featuring a segmented filter bar, copyable syntax previews, and animated bars.
 */
export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<SkillFilter>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleSkills =
    activeFilter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.group === activeFilter);

  const getCount = (id: SkillFilter) =>
    id === 'all' ? SKILLS.length : SKILLS.filter((s) => s.group === id).length;

  const handleCopySnippet = async (id: string, snippet: string) => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="skills"
      className="relative py-16 sm:py-24 border-t border-[rgba(var(--accent-rgb),0.1)] bg-[var(--bg-deep)]/45"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Technical Skills
            </p>
            <h2
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F8FAFC] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Core Languages &amp; Cloud Foundations
            </h2>
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 h-px w-24 origin-left bg-gradient-to-r from-[var(--accent)] to-transparent"
            />
            <p className="mt-3 text-base text-[#CBD5E1]">
              Foundational programming languages and cloud architecture principles applied across coursework and personal builds.
            </p>
          </motion.div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap self-start lg:self-auto items-center gap-1 rounded-xl border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/85 p-1 max-w-full"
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
                  className={`relative inline-flex items-center gap-1.5 min-h-[38px] rounded-lg px-3 sm:px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                    isActive ? 'text-[var(--bg-deep)]' : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skillsFilterActiveBg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[var(--accent)] to-[var(--accent-light)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                      isActive
                        ? 'bg-[var(--bg-deep)]/15 text-[var(--bg-deep)]'
                        : 'bg-white/[0.06] text-[#94A3B8]'
                    }`}
                  >
                    {getCount(tab.id)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill, idx) => {
              const Icon = SKILL_ICONS[skill.id] ?? Terminal;
              const isCopied = copiedId === skill.id;

              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full p-5 sm:p-6">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)] transition-all duration-200 group-hover/card:bg-[var(--accent)] group-hover/card:text-[var(--bg-deep)]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="rounded-full border border-[rgba(var(--accent-rgb),0.3)] bg-[rgba(var(--accent-rgb),0.1)] px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-[var(--accent-light)]">
                            {skill.proficiency}%
                          </span>
                        </div>

                        <p className="mt-5 text-xs font-medium text-[#94A3B8]">
                          {skill.category} · {skill.levelLabel}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F8FAFC] group-hover/card:text-[var(--accent-light)] transition-colors">
                          {skill.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                          {skill.summary}
                        </p>

                        {/* Idiomatic Syntax Preview Block with Filename & Copy */}
                        <div className="mt-4 overflow-hidden rounded-xl border border-[rgba(var(--accent-rgb),0.18)] bg-[var(--bg-deep)]/95 transition-colors duration-200 group-hover/card:border-[rgba(var(--accent-rgb),0.4)]">
                          <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-1.5">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="flex items-center gap-1" aria-hidden="true">
                                <span className="h-2 w-2 rounded-full bg-rose-400/70" />
                                <span className="h-2 w-2 rounded-full bg-amber-400/70" />
                                <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
                              </span>
                              <span className="truncate font-mono text-[10px] text-[#94A3B8]">
                                {skill.snippetFile}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleCopySnippet(skill.id, skill.codeSnippet)}
                              aria-label={`Copy ${skill.name} snippet`}
                              className="inline-flex h-6 items-center gap-1 rounded px-1.5 font-mono text-[10px] text-[#94A3B8] hover:bg-white/[0.06] hover:text-[var(--accent-light)] transition-colors"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                                  <span className="text-emerald-400">Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3 w-3" aria-hidden="true" />
                                  <span>Copy</span>
                                </>
                              )}
                            </button>
                          </div>
                          <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-[var(--accent-light)]/90">
                            <code>{skill.codeSnippet}</code>
                          </pre>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[rgba(var(--accent-rgb),0.15)]">
                        {/* Compositor-safe scaleX progress line */}
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#94A3B8] mb-1.5">
                          <span>Proficiency</span>
                          <span className="tabular-nums text-[var(--accent)]">{skill.proficiency}%</span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-deep)]">
                          <motion.div
                            initial={shouldReduceMotion ? { scaleX: skill.proficiency / 100 } : { scaleX: 0 }}
                            whileInView={{ scaleX: skill.proficiency / 100 }}
                            viewport={{ once: true, margin: '-40px' }}
                            transition={{
                              duration: 0.85,
                              delay: 0.08 + idx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent-light)] to-[var(--accent-soft)]"
                          />
                        </div>

                        <ul className="mt-4 space-y-1.5 text-xs text-[#CBD5E1]/85">
                          {skill.highlights.map((point) => (
                            <li key={point} className="flex items-center gap-2">
                              <span
                                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                                aria-hidden="true"
                              />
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

        {/* Core Domains & Engineering Foundations Strip */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 rounded-2xl border border-[rgba(var(--accent-rgb),0.18)] bg-[var(--bg-deep)]/65 p-4 sm:p-5 backdrop-blur-md"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)] shrink-0">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Focused Domains &amp; Concepts</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {CORE_DOMAIN_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[rgba(var(--accent-rgb),0.2)] bg-[var(--bg-main)]/70 px-2.5 py-1 text-xs font-medium text-[#E2E8F0]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
