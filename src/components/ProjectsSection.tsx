import { motion } from 'motion/react';
import { ArrowUpRight, FolderGit2, GitBranch, Github } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

/**
 * Software-themed Projects section featuring 3 interactive GitHub repository cards.
 */
export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 border-t border-[rgba(var(--accent-rgb),0.1)] bg-[var(--bg-deep)]/45"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Projects
          </p>
          <h2
            className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F4F6FA] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Selected GitHub Repositories
          </h2>
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 h-px w-24 origin-left bg-gradient-to-r from-[var(--accent)] to-transparent"
          />
          <p className="mt-3 text-base text-[#CBD5E1]">
            Practical programming exercises and structured applications hosted on GitHub.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <SpotlightCard
              key={project.id}
              delay={idx * 0.08}
              className="p-6 sm:p-7"
            >
              <article className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)] transition-all duration-200 group-hover/card:bg-[var(--accent)] group-hover/card:text-[var(--bg-deep)]">
                      <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-xs text-[#94A3B8] truncate max-w-[190px]">
                      <GitBranch className="h-3.5 w-3.5 shrink-0 text-[rgba(var(--accent-rgb),0.8)]" aria-hidden="true" />
                      <span className="truncate">{project.repoName}</span>
                    </div>
                  </div>

                  {/* Quiet unboxed tech metadata */}
                  <p className="mt-5 text-xs font-medium text-[var(--accent)]">
                    {project.techTag}
                  </p>

                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#F4F6FA] group-hover/card:text-[var(--accent-light)] transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[rgba(var(--accent-rgb),0.15)]">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-[rgba(var(--accent-rgb),0.4)] bg-[var(--bg-main)]/80 px-4 py-2.5 text-sm font-semibold text-[#F4F6FA] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg-deep)] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
          ))}
        </div>
      </div>
    </section>
  );
}
