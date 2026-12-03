import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FolderGit2,
  GitBranch,
  Github,
  Layers,
} from 'lucide-react';
import { useState } from 'react';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

type ProjectFilter = 'all' | 'python-ai' | 'systems';

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'python-ai', label: 'Python & AI/ML' },
  { id: 'systems', label: 'C / C++ Systems' },
];

/**
 * Software-themed Projects section featuring interactive category filtering,
 * repository metadata headers, highlight tags, copyable repo links, and GitHub CTAs.
 */
export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [copiedRepoId, setCopiedRepoId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const getCount = (id: ProjectFilter) =>
    id === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.category === id).length;

  const handleCopyUrl = async (id: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedRepoId(id);
      window.setTimeout(() => setCopiedRepoId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      setCopiedRepoId(null);
    }
  };

  return (
    <section
      id="projects"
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
              Projects
            </p>
            <h2
              className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F8FAFC] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Selected GitHub Repositories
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
              Practical programming exercises and structured applications hosted on GitHub.
            </p>
          </motion.div>

          {/* Project Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by stack"
            className="inline-flex flex-wrap self-start lg:self-auto items-center gap-1 rounded-xl border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/85 p-1 max-w-full"
          >
            {PROJECT_FILTERS.map((tab) => {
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
                      layoutId="projectsFilterActiveBg"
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
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => {
              const isCopied = copiedRepoId === project.id;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.28, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full"
                >
                  <SpotlightCard className="h-full p-5 sm:p-7">
                    <article className="flex h-full flex-col justify-between">
                      <div>
                        {/* IDE-Style Repository Header */}
                        <div className="flex items-center justify-between gap-2 rounded-xl border border-[rgba(var(--accent-rgb),0.16)] bg-[var(--bg-deep)]/85 px-3 py-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <GitBranch
                              className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                              aria-hidden="true"
                            />
                            <span className="truncate font-mono text-xs text-[#CBD5E1]">
                              {project.repoName}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopyUrl(project.id, project.githubUrl)}
                            aria-label={`Copy ${project.title} GitHub URL`}
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-[#94A3B8] hover:bg-white/[0.06] hover:text-[var(--accent-light)] transition-colors"
                          >
                            {isCopied ? (
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        <div className="mt-5 flex items-center justify-between gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)] transition-all duration-200 group-hover/card:bg-[var(--accent)] group-hover/card:text-[var(--bg-deep)]">
                            <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                          </div>
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[rgba(var(--secondary-rgb),0.3)] bg-[rgba(var(--secondary-rgb),0.1)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--secondary)]">
                            <span
                              aria-hidden="true"
                              className="h-1.5 w-1.5 rounded-full bg-[var(--secondary)]"
                            />
                            {project.language}
                          </span>
                        </div>

                        <p className="mt-4 text-xs font-medium text-[var(--accent)]">
                          {project.techTag}
                        </p>

                        <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#F8FAFC] group-hover/card:text-[var(--accent-light)] transition-colors">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                          {project.description}
                        </p>

                        {/* Architecture & Feature Highlights */}
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.highlights.map((highlight) => (
                            <span
                              key={highlight}
                              className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-[#E2E8F0]"
                            >
                              <Layers
                                className="h-3 w-3 text-[var(--accent)] shrink-0"
                                aria-hidden="true"
                              />
                              <span>{highlight}</span>
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[rgba(var(--accent-rgb),0.15)]">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/btn inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[rgba(var(--accent-rgb),0.4)] bg-[var(--bg-main)]/85 px-4 py-2.5 text-sm font-semibold text-[#F8FAFC] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg-deep)] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                        >
                          <Github className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>View on GitHub</span>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </article>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Archive Callout Banner */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[rgba(var(--accent-rgb),0.2)] bg-[var(--bg-deep)]/70 p-5 sm:flex-row sm:items-center sm:px-6 backdrop-blur-md"
        >
          <div className="flex items-center gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)]">
              <Github className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="font-serif text-base sm:text-lg font-semibold text-[#F8FAFC]">
                Explore More Code &amp; Practice Exercises
              </p>
              <p className="text-xs sm:text-sm text-[#94A3B8]">
                Follow ongoing C, C++, Python, and AI/ML repositories on GitHub.
              </p>
            </div>
          </div>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[rgba(var(--accent-rgb),0.4)] bg-[var(--bg-main)] px-4 py-2 text-xs sm:text-sm font-semibold text-[var(--accent-light)] hover:bg-[var(--accent)] hover:text-[var(--bg-deep)] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Visit GitHub Profile</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
