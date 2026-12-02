import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';

/**
 * Executive split-door software intro: two interlocking dark
 * architectural panels unlock via a rotating central dial and glide smoothly
 * apart to reveal the portfolio.
 */
export function SoftwareDoorIntro() {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const [phase, setPhase] = useState<'locked' | 'unlocking' | 'opening' | 'done'>(() =>
    shouldReduceMotion ? 'done' : 'locked',
  );

  useEffect(() => {
    if (shouldReduceMotion) {
      setPhase('done');
      return;
    }

    const unlockTimer = window.setTimeout(() => setPhase('unlocking'), 280);
    const openTimer = window.setTimeout(() => setPhase('opening'), 720);
    const doneTimer = window.setTimeout(() => setPhase('done'), 1620);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        setPhase('done');
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(unlockTimer);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [shouldReduceMotion]);

  const isOpeningOrDone = phase === 'opening' || phase === 'done';

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          aria-hidden="true"
          onClick={() => setPhase('done')}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className={`fixed inset-0 z-[100] flex overflow-hidden ${
            phase === 'opening' ? 'pointer-events-none' : 'cursor-pointer'
          }`}
        >
          {/* Left Software Door Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: isOpeningOrDone ? '-100%' : '0%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="relative h-full w-1/2 overflow-hidden bg-gradient-to-br from-[var(--bg-deep)] via-[var(--bg-deep)] to-[var(--bg-main)] border-r border-[rgba(var(--accent-rgb),0.45)] shadow-[12px_0_45px_rgba(0,0,0,0.85)]"
          >
            {/* Subtle Blueprint Grid */}
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(${theme.accentRgb}, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(${theme.accentRgb}, 0.06) 1px, transparent 1px)`,
                backgroundSize: '56px 56px',
              }}
            />

            {/* Engraved Left Circuit Bus Topology */}
            <svg
              viewBox="0 0 600 900"
              preserveAspectRatio="xMaxYMid slice"
              className="absolute inset-0 h-full w-full opacity-55"
            >
              <path
                d="M600 320 H440 L390 370 V530 L340 580 H80"
                fill="none"
                stroke={theme.accent}
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <path
                d="M600 450 H360 L320 490 H140"
                fill="none"
                stroke={theme.accent}
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <motion.path
                d="M600 320 H440 L390 370 V530 L340 580 H80"
                fill="none"
                stroke={theme.accentSoft}
                strokeWidth="1.8"
                strokeDasharray="110 620"
                initial={{ strokeDashoffset: 0 }}
                animate={{ strokeDashoffset: 730 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
            </svg>

            {/* Inner Accent Seam Highlight */}
            <div className="absolute top-0 right-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[var(--accent-light)]/70 to-transparent" />
          </motion.div>

          {/* Right Software Door Panel */}
          <motion.div
            initial={{ x: '0%' }}
            animate={{ x: isOpeningOrDone ? '100%' : '0%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            className="relative h-full w-1/2 overflow-hidden bg-gradient-to-bl from-[var(--bg-deep)] via-[var(--bg-deep)] to-[var(--bg-main)] border-l border-[rgba(var(--accent-rgb),0.45)] shadow-[-12px_0_45px_rgba(0,0,0,0.85)]"
          >
            {/* Subtle Blueprint Grid */}
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage: `linear-gradient(to right, rgba(${theme.accentRgb}, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(${theme.accentRgb}, 0.06) 1px, transparent 1px)`,
                backgroundSize: '56px 56px',
              }}
            />

            {/* Engraved Right Circuit Bus Topology */}
            <svg
              viewBox="0 0 600 900"
              preserveAspectRatio="xMinYMid slice"
              className="absolute inset-0 h-full w-full opacity-55"
            >
              <path
                d="M0 580 H160 L210 530 V370 L260 320 H520"
                fill="none"
                stroke={theme.accent}
                strokeOpacity="0.22"
                strokeWidth="1.2"
              />
              <path
                d="M0 450 H240 L280 410 H460"
                fill="none"
                stroke={theme.accent}
                strokeOpacity="0.18"
                strokeWidth="1"
              />
              <motion.path
                d="M0 580 H160 L210 530 V370 L260 320 H520"
                fill="none"
                stroke={theme.accentSoft}
                strokeWidth="1.8"
                strokeDasharray="110 620"
                initial={{ strokeDashoffset: 730 }}
                animate={{ strokeDashoffset: 0 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
            </svg>

            {/* Inner Accent Seam Highlight */}
            <div className="absolute top-0 left-0 bottom-0 w-[2px] bg-gradient-to-b from-transparent via-[var(--accent-light)]/70 to-transparent" />
          </motion.div>

          {/* Center Laser Seam Illumination */}
          <motion.div
            initial={{ scaleY: 0, opacity: 0.2 }}
            animate={{
              scaleY: phase === 'locked' ? 0.3 : 1,
              opacity: isOpeningOrDone ? 0 : 1,
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            style={{ boxShadow: `0 0 24px rgba(${theme.accentRgb}, 0.9)` }}
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2 origin-center bg-gradient-to-b from-transparent via-[var(--accent-soft)] to-transparent"
          />

          {/* Central Rotating Hardware Lock Dial */}
          <motion.div
            initial={{ scale: 0.88, opacity: 0 }}
            animate={{
              scale: isOpeningOrDone ? 1.18 : 1,
              opacity: isOpeningOrDone ? 0 : 1,
            }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
          >
            <div className="relative flex h-36 w-36 sm:h-44 sm:w-44 items-center justify-center">
              {/* Soft Central Flash */}
              <div className="absolute inset-3 rounded-full bg-[rgba(var(--accent-rgb),0.2)] blur-xl" />

              {/* Outer Rotating Dial */}
              <motion.svg
                viewBox="0 0 180 180"
                animate={{ rotate: phase === 'unlocking' || isOpeningOrDone ? 90 : 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="84"
                  fill="none"
                  stroke={theme.accent}
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="72"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeWidth="2"
                  strokeDasharray="68 24 36 24"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Inner Counter-Rotating Ring */}
              <motion.svg
                viewBox="0 0 180 180"
                animate={{ rotate: phase === 'unlocking' || isOpeningOrDone ? -120 : 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)]"
              >
                <circle
                  cx="90"
                  cy="90"
                  r="76"
                  fill="none"
                  stroke={theme.secondary}
                  strokeOpacity="0.4"
                  strokeWidth="1"
                  strokeDasharray="24 18"
                />
              </motion.svg>

              {/* Brushed Medallion Core */}
              <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-deep)] shadow-[0_0_32px_rgba(0,0,0,0.9)]">
                <span className="font-serif text-2xl sm:text-3xl font-bold tracking-wider text-[var(--accent-light)]">
                  {PROFILE.initials}
                </span>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.12 }}
              className="mt-5 text-center"
            >
              <p className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#F4F6FA]">
                {PROFILE.name}
              </p>
              <p className="mt-1 font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent)]">
                Software Developer
              </p>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
