import { AnimatePresence, motion } from 'motion/react';
import { Award, Download, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CERTIFICATION, PROFILE } from '../data/portfolioData';

interface CertificateLightboxProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Full-resolution lightbox modal displaying the NPTEL Cloud Computing certificate.
 */
export function CertificateLightbox({ isOpen, onClose }: CertificateLightboxProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="NPTEL Cloud Computing Certificate Lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-deep)]/85 backdrop-blur-md p-4 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-[rgba(var(--accent-rgb),0.4)] bg-[var(--bg-main)] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[rgba(var(--accent-rgb),0.2)] bg-[var(--bg-deep)] px-5 py-3.5 sm:px-6">
              <div>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#F4F6FA]">
                  NPTEL {CERTIFICATION.title} · {CERTIFICATION.badge}
                </h3>
                <p className="text-xs text-[#94A3B8]">
                  {CERTIFICATION.provider} · {CERTIFICATION.period} · {CERTIFICATION.consolidatedScore} Score
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PROFILE.certificatePdfPath}
                  download="NPTEL_Cloud_Computing_Certificate.pdf"
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(var(--accent-rgb),0.4)] bg-[var(--bg-main)] px-3.5 py-2 text-xs font-semibold text-[#F4F6FA] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[#F4F6FA] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Certificate Display */}
            <div className="max-h-[78vh] overflow-auto bg-[var(--bg-deep)] p-3 sm:p-6">
              {!imgError ? (
                <img
                  src={PROFILE.certificateImagePath}
                  alt="Full NPTEL Cloud Computing Certificate for S. Naveen Koushick"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="mx-auto w-full rounded-lg border border-[rgba(var(--accent-rgb),0.2)] shadow-2xl"
                />
              ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center text-[#CBD5E1]">
                  <Award className="h-12 w-12 text-[var(--accent)]" />
                  <p className="mt-4 font-serif text-xl text-[#F4F6FA]">
                    NPTEL {CERTIFICATION.title} ({CERTIFICATION.badge})
                  </p>
                  <p className="mt-1 text-sm text-[#94A3B8]">
                    Roll Number: {CERTIFICATION.rollNumber}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
