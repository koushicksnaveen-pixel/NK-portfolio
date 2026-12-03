import { motion } from 'motion/react';
import { Award, Expand, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import { CERTIFICATION, EDUCATION, PROFILE } from '../data/portfolioData';
import { CertificateLightbox } from './CertificateLightbox';
import { SpotlightCard } from './SpotlightCard';

/**
 * Education timeline card (B.E. CSE, P.S.R. Engineering College)
 * paired with the IIT Kharagpur NPTEL Cloud Computing certification card and lightbox trigger.
 */
export function CredentialsSection() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [certImgError, setCertImgError] = useState(false);

  return (
    <section id="credentials" className="relative py-16 sm:py-24 border-t border-[rgba(var(--accent-rgb),0.1)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Education &amp; Certification
          </p>
          <h2
            className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F4F6FA] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Academic Track &amp; Verified Credentials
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

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Education Timeline Card */}
          <SpotlightCard
            id="education"
            hoverLift={false}
            className="lg:col-span-5 p-5 sm:p-8"
          >
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.35)] bg-[var(--bg-main)] text-[var(--accent)]">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                      Education
                    </p>
                    <p className="font-mono text-xs tabular-nums text-[#94A3B8]">
                      {EDUCATION.period}
                    </p>
                  </div>
                </div>

                {/* Animated Timeline Rail */}
                <div className="relative mt-8 pl-6">
                  <motion.div
                    aria-hidden="true"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-[7px] top-1.5 bottom-1.5 w-px origin-top bg-gradient-to-b from-[var(--accent)] via-[rgba(var(--accent-rgb),0.45)] to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[var(--accent)] bg-[var(--bg-main)]"
                  />

                  <p className="text-xs font-medium text-[var(--accent)]">
                    {EDUCATION.semester} · Ongoing
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F4F6FA]">
                    {EDUCATION.degree}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#E2E8F0]">
                    {EDUCATION.institution}
                  </p>

                  <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#CBD5E1]">
                    {EDUCATION.highlights.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-[rgba(var(--accent-rgb),0.15)] text-xs text-[#94A3B8]">
                Based in {PROFILE.location}
              </div>
            </div>
          </SpotlightCard>

          {/* NPTEL Certification Card + Clickable Lightbox Preview */}
          <SpotlightCard
            id="certification"
            delay={0.08}
            hoverLift={false}
            className="lg:col-span-7 p-5 sm:p-8"
          >
            <div className="flex h-full flex-col justify-between">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
                <div className="md:col-span-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.35)] bg-[var(--bg-main)] text-[var(--accent)]">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
                        {CERTIFICATION.badge} Certification
                      </p>
                      <p className="text-xs text-[#94A3B8]">{CERTIFICATION.provider}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F4F6FA]">
                      NPTEL {CERTIFICATION.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#CBD5E1]">
                      {CERTIFICATION.period} · {CERTIFICATION.duration} · {CERTIFICATION.creditsRecommended}
                    </p>
                  </div>

                  {/* Tabular Score Grid */}
                  <dl className="grid grid-cols-2 gap-4 pt-4 border-t border-[rgba(var(--accent-rgb),0.15)]">
                    <div>
                      <dt className="text-xs text-[#94A3B8]">Consolidated Score</dt>
                      <dd className="mt-0.5 font-serif text-2xl font-semibold tabular-nums text-[var(--accent)]">
                        {CERTIFICATION.consolidatedScore}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#94A3B8]">Designation</dt>
                      <dd className="mt-0.5 font-serif text-2xl font-semibold text-[#F4F6FA]">
                        {CERTIFICATION.badge}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#94A3B8]">Online Assignments</dt>
                      <dd className="mt-0.5 font-mono text-sm tabular-nums text-[#E2E8F0]">
                        {CERTIFICATION.assignmentsScore}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#94A3B8]">Proctored Exam</dt>
                      <dd className="mt-0.5 font-mono text-sm tabular-nums text-[#E2E8F0]">
                        {CERTIFICATION.examScore}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Framed Certificate Thumbnail */}
                <div className="md:col-span-6">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open NPTEL Cloud Computing certificate in lightbox"
                    className="group relative block w-full overflow-hidden rounded-xl border border-[rgba(var(--accent-rgb),0.35)] bg-[var(--bg-deep)] p-2 text-left transition-all hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[var(--bg-deep)]">
                      {!certImgError ? (
                        <img
                          src={PROFILE.certificateImagePath}
                          alt="NPTEL Cloud Computing Elite Certificate from IIT Kharagpur"
                          referrerPolicy="no-referrer"
                          onError={() => setCertImgError(true)}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                          <Award className="h-8 w-8 text-[var(--accent)]" />
                          <span className="mt-2 font-serif text-sm text-[#F4F6FA]">
                            NPTEL Cloud Computing Certificate
                          </span>
                        </div>
                      )}

                      <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[var(--bg-deep)]/90 via-transparent to-transparent p-3 opacity-90 group-hover:opacity-100 transition-opacity">
                        <span className="text-xs font-medium text-[#F4F6FA]">
                          Click to enlarge certificate
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--bg-deep)]">
                          <Expand className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[rgba(var(--accent-rgb),0.15)] flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8]">
                <span className="font-mono tabular-nums">Roll No: {CERTIFICATION.rollNumber}</span>
                <span>Funded by MoE, Govt. of India</span>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>

      <CertificateLightbox
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
