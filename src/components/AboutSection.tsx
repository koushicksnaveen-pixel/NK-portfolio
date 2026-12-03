import { motion } from 'motion/react';
import { BrainCircuit, Code2, Compass, Cpu, FileCode2, Lightbulb, Wrench } from 'lucide-react';
import { AREAS_OF_INTEREST, CORE_STRENGTHS, PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

const INTEREST_ICONS: Record<string, typeof BrainCircuit> = {
  ai: BrainCircuit,
  ml: Cpu,
  'python-prog': Code2,
};

const STRENGTH_ICONS: Record<string, typeof Lightbulb> = {
  learner: Lightbulb,
  'problem-solving': Compass,
  'hands-on': Wrench,
};

/**
 * About Me (styled with an executive IDE profile window), Areas of Interest,
 * and Core Strengths in pointer-reactive SpotlightCards.
 */
export function AboutSection() {
  return (
    <section id="about" className="relative py-16 sm:py-24 border-t border-[rgba(var(--accent-rgb),0.1)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* About & Areas of Interest Split */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* About Narrative in Clean IDE Window Card */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                About Me
              </p>
              <h2
                className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F4F6FA] tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Driven by Fundamentals &amp; Practical Curiosity
              </h2>
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 h-px w-24 origin-left bg-gradient-to-r from-[var(--accent)] to-transparent"
              />
            </motion.div>

            <SpotlightCard className="mt-6" hoverLift={false}>
              {/* Minimalist Editor File Header */}
              <div className="flex items-center justify-between border-b border-[rgba(var(--accent-rgb),0.15)] bg-[var(--bg-deep)]/65 px-5 py-3">
                <div className="flex items-center gap-2.5 text-xs font-mono text-[#CBD5E1]">
                  <FileCode2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <span>developer_profile.ts</span>
                </div>
                <span className="font-mono text-[11px] text-[#94A3B8]">UTF-8</span>
              </div>

              <div className="p-5 sm:p-8">
                <div className="flex gap-3.5 sm:gap-4">
                  {/* Subtle Line Gutter */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:flex flex-col select-none font-mono text-xs leading-[1.9] text-[#64748B]/70 tabular-nums"
                  >
                    <span>01</span>
                    <span>02</span>
                    <span>03</span>
                    <span>04</span>
                  </div>

                  <p className="text-[15px] sm:text-[16px] leading-[1.75] text-[#CBD5E1]">
                    {PROFILE.aboutSummary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[rgba(var(--accent-rgb),0.15)] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#94A3B8]">
                  <span className="text-[#F4F6FA] font-medium">
                    P.S.R. Engineering College, Sivakasi
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>4th Semester B.E. CSE</span>
                  <span aria-hidden="true">·</span>
                  <span>Seeking Internship / Hands-On Training</span>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* Areas of Interest */}
          <div id="interests" className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Areas of Interest
              </p>
              <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#F4F6FA] tracking-tight">
                Focused Technical Directions
              </h3>
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 h-px w-24 origin-left bg-gradient-to-r from-[var(--accent)] to-transparent"
              />
            </motion.div>

            <div className="mt-6 space-y-4">
              {AREAS_OF_INTEREST.map((interest, idx) => {
                const Icon = INTEREST_ICONS[interest.id] ?? BrainCircuit;
                return (
                  <SpotlightCard
                    key={interest.id}
                    delay={idx * 0.08}
                    className="rounded-xl p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)] transition-transform duration-200 group-hover/card:scale-105 group-hover/card:border-[var(--accent)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <h4 className="font-serif text-lg font-semibold text-[#F4F6FA] group-hover/card:text-[var(--accent-light)] transition-colors">
                          {interest.title}
                        </h4>
                        <p className="mt-1 text-sm leading-relaxed text-[#CBD5E1]">
                          {interest.description}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                );
              })}
            </div>
          </div>
        </div>

        {/* Core Strengths */}
        <div id="strengths" className="pt-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
              Core Strengths
            </p>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#F4F6FA] tracking-tight">
              Work Ethic &amp; Learning Approach
            </h3>
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 h-px w-24 origin-left bg-gradient-to-r from-[var(--accent)] to-transparent"
            />
          </motion.div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CORE_STRENGTHS.map((strength, idx) => {
              const Icon = STRENGTH_ICONS[strength.id] ?? Lightbulb;
              return (
                <SpotlightCard
                  key={strength.id}
                  delay={idx * 0.08}
                  className="p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)] transition-all duration-200 group-hover/card:bg-[var(--accent)] group-hover/card:text-[var(--bg-deep)]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h4 className="mt-4 font-serif text-xl font-semibold text-[#F4F6FA]">
                    {strength.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    {strength.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
