import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';
import { ArrowRight, Download, MapPin } from 'lucide-react';
import { MouseEvent, useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { PROFILE } from '../data/portfolioData';

const ROLE_TITLE = 'Software Developer';
const HUD_TICKS = Array.from({ length: 72 }, (_, idx) => idx);

/**
 * Hero section displaying S. Naveen Koushick, a refined "Software Developer"
 * showcase directly beneath the name, primary CTAs, and an interactive HUD portrait.
 */
export function HeroSection() {
  const { theme } = useTheme();
  const [imageFailed, setImageFailed] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const [shutterPhase, setShutterPhase] = useState<'closed' | 'unlocking' | 'open'>(() =>
    shouldReduceMotion ? 'open' : 'closed',
  );
  const replayTimersRef = useRef<number[]>([]);

  useEffect(() => {
    if (shouldReduceMotion) {
      setShutterPhase('open');
      return;
    }

    const t1 = window.setTimeout(() => setShutterPhase('unlocking'), 1120);
    const t2 = window.setTimeout(() => setShutterPhase('open'), 1520);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      replayTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, [shouldReduceMotion]);

  const replayPortraitDoors = () => {
    if (shouldReduceMotion) return;
    replayTimersRef.current.forEach((id) => window.clearTimeout(id));
    replayTimersRef.current = [];
    setShutterPhase('closed');
    const t1 = window.setTimeout(() => setShutterPhase('unlocking'), 160);
    const t2 = window.setTimeout(() => setShutterPhase('open'), 540);
    replayTimersRef.current = [t1, t2];
  };

  // Subtle interactive 3D tilt + specular glare tracking on the portrait medallion
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 180,
    damping: 22,
  });
  const sheenX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-24, 24]), {
    stiffness: 160,
    damping: 24,
  });
  const sheenY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-24, 24]), {
    stiffness: 160,
    damping: 24,
  });

  const handlePortraitMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePortraitLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      {/* Subtle architectural ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[420px] w-[420px] rounded-full bg-[rgba(var(--accent-rgb),0.12)] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-10%] h-[360px] w-[360px] rounded-full bg-[rgba(var(--secondary-rgb),0.16)] blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Editorial Typography & CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[var(--accent)]">
            {PROFILE.title}
          </p>

          <h1
            className="mt-4 font-serif font-bold tracking-tight text-[#F4F6FA] leading-[1.08]"
            style={{
              fontSize: 'clamp(2.5rem, 4.8vw, 4.1rem)',
              textWrap: 'balance',
            }}
          >
            {PROFILE.name}
          </h1>

          {/* Exclusive "Software Developer" Showcase with Metallic Sheen & Hairline Accent */}
          <div className="mt-4 flex flex-col items-center lg:items-start">
            <div className="group inline-flex items-center gap-3.5">
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.55, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="hidden sm:block h-[1.5px] w-8 origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-light)]"
              />

              <p
                aria-label={ROLE_TITLE}
                className="inline-flex flex-wrap justify-center lg:justify-start font-serif text-xl sm:text-2xl font-semibold tracking-[0.04em]"
              >
                {ROLE_TITLE.split('').map((char, index) => (
                  <motion.span
                    key={`${char}-${index}`}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: 0.88 + index * 0.025,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="animate-gold-sheen bg-gradient-to-r from-[var(--accent-light)] via-[var(--accent-soft)] to-[var(--accent)] bg-clip-text text-transparent"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </motion.span>
                ))}
              </p>
            </div>

            {/* Animated Accent Hairline Underline */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 h-[1px] w-44 sm:w-56 origin-center lg:origin-left bg-gradient-to-r from-[var(--accent)] via-[rgba(var(--accent-rgb),0.7)] to-transparent"
            />
          </div>

          <p className="mt-5 mx-auto lg:mx-0 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#CBD5E1]">
            {PROFILE.tagline}
          </p>

          <div className="mt-5 flex items-center justify-center lg:justify-start gap-2 text-sm text-[#94A3B8]">
            <MapPin className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
            <span>{PROFILE.location}</span>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-4">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16 }}
              href={PROFILE.resumePdfPath}
              download="S_Naveen_Koushick_Resume.pdf"
              style={{ boxShadow: `0 12px 28px -12px rgba(${theme.accentRgb}, 0.65)` }}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-light)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16 }}
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(var(--accent-rgb),0.45)] bg-[var(--bg-deep)]/65 px-6 py-3 text-sm font-semibold text-[#F4F6FA] hover:border-[var(--accent)] hover:bg-[var(--bg-deep)] hover:text-[var(--accent-light)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <span>Contact Me</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>

        {/* Right Column: JARVIS-Inspired Executive Gold HUD Portrait */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.78, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformPerspective: 950 }
              }
              className="group relative flex items-center justify-center p-9 sm:p-10"
            >
              {/* Ambient Core Glow */}
              <motion.div
                aria-hidden="true"
                animate={
                  shouldReduceMotion
                    ? undefined
                    : { opacity: [0.35, 0.6, 0.35], scale: [0.98, 1.03, 0.98] }
                }
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[rgba(var(--accent-rgb),0.3)] via-[rgba(var(--accent-rgb),0.1)] to-transparent blur-2xl"
              />

              {/* Subtle Conic Radar Sweep Ring */}
              <motion.div
                aria-hidden="true"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-4 rounded-full opacity-55"
                style={{
                  background: `conic-gradient(from 0deg, rgba(${theme.accentRgb}, 0.22) 0deg, rgba(${theme.accentRgb}, 0.04) 48deg, transparent 85deg, transparent 360deg)`,
                  maskImage: 'radial-gradient(circle, transparent 58%, black 59%, black 100%)',
                  WebkitMaskImage:
                    'radial-gradient(circle, transparent 58%, black 59%, black 100%)',
                }}
              />

              {/* Layer 1: Outer 72-Tick Precision Degree Dial (Clockwise) */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 380 380"
                animate={shouldReduceMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 56, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                <circle
                  cx="190"
                  cy="190"
                  r="182"
                  fill="none"
                  stroke={theme.accent}
                  strokeOpacity="0.18"
                  strokeWidth="1"
                />
                {HUD_TICKS.map((tick) => {
                  const angle = (tick * 5 * Math.PI) / 180;
                  const isMajor = tick % 6 === 0;
                  const rOuter = 182;
                  const rInner = isMajor ? 171 : 176.5;
                  const x1 = 190 + rInner * Math.cos(angle);
                  const y1 = 190 + rInner * Math.sin(angle);
                  const x2 = 190 + rOuter * Math.cos(angle);
                  const y2 = 190 + rOuter * Math.sin(angle);
                  return (
                    <line
                      key={tick}
                      x1={x1}
                      y1={y1}
                      x2={x2}
                      y2={y2}
                      stroke={isMajor ? theme.accentLight : theme.accent}
                      strokeOpacity={isMajor ? 0.65 : 0.28}
                      strokeWidth={isMajor ? 1.4 : 0.85}
                      strokeLinecap="round"
                    />
                  );
                })}
              </motion.svg>

              {/* Layer 2: Segmented Arc-Reactor HUD Ring (Counter-Clockwise) */}
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 380 380"
                animate={shouldReduceMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-3 h-[calc(100%-24px)] w-[calc(100%-24px)]"
              >
                <defs>
                  <linearGradient id="jarvisGoldArc" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={theme.accentSoft} stopOpacity="0.95" />
                    <stop offset="50%" stopColor={theme.accent} stopOpacity="0.35" />
                    <stop offset="100%" stopColor={theme.accentLight} stopOpacity="0.9" />
                  </linearGradient>
                </defs>
                <circle
                  cx="190"
                  cy="190"
                  r="164"
                  fill="none"
                  stroke="url(#jarvisGoldArc)"
                  strokeWidth="2.2"
                  strokeDasharray="96 42 52 42 128 48"
                  strokeLinecap="round"
                />
                <circle
                  cx="190"
                  cy="190"
                  r="155"
                  fill="none"
                  stroke={theme.secondary}
                  strokeOpacity="0.35"
                  strokeWidth="1"
                  strokeDasharray="18 28"
                />
                {/* Orbital Anchor Nodes */}
                <circle cx="190" cy="26" r="2.6" fill={theme.accentSoft} />
                <circle cx="354" cy="190" r="2.2" fill={theme.accent} />
                <circle cx="190" cy="354" r="2.6" fill={theme.accentSoft} />
                <circle cx="26" cy="190" r="2.2" fill={theme.accent} />
              </motion.svg>

              {/* Layer 3: Precision Cardinal Target Brackets + Diagonal Bus Nodes */}
              <svg
                aria-hidden="true"
                viewBox="0 0 380 380"
                className="pointer-events-none absolute inset-1 h-[calc(100%-8px)] w-[calc(100%-8px)] transition-transform duration-300 ease-out group-hover:scale-[0.96]"
              >
                <path
                  d="M174 28 L190 18 L206 28"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M352 174 L362 190 L352 206"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M174 352 L190 362 L206 352"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M28 174 L18 190 L28 206"
                  fill="none"
                  stroke={theme.accentLight}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Diagonal Architectural Micro-Connectors */}
                <path d="M58 58 L76 76" stroke={theme.accent} strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="55" cy="55" r="2.2" fill={theme.accentLight} fillOpacity="0.7" />
                <path d="M322 58 L304 76" stroke={theme.accent} strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="325" cy="55" r="2.2" fill={theme.accentLight} fillOpacity="0.7" />
                <path d="M58 322 L76 304" stroke={theme.accent} strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="55" cy="325" r="2.2" fill={theme.accentLight} fillOpacity="0.7" />
                <path d="M322 322 L304 304" stroke={theme.accent} strokeOpacity="0.45" strokeWidth="1" />
                <circle cx="325" cy="325" r="2.2" fill={theme.accentLight} fillOpacity="0.7" />
              </svg>

              {/* Deep Bezel Housing (click to replay software shutter door reveal) */}
              <button
                type="button"
                onClick={replayPortraitDoors}
                aria-label="Replay portrait software door animation"
                className="relative rounded-full p-2.5 border border-[rgba(var(--accent-rgb),0.55)] bg-[var(--bg-deep)]/85 shadow-[0_28px_64px_-20px_rgba(0,0,0,0.9)] transition-colors duration-300 group-hover:border-[var(--accent-soft)]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                {/* Primary Ring + Clipped Portrait Aperture */}
                <div className="relative h-56 w-56 sm:h-68 sm:w-68 overflow-hidden rounded-full border-[3px] border-[var(--accent)] bg-[var(--bg-main)] shadow-[inset_0_0_24px_rgba(12,18,30,0.65)] transition-colors duration-300 group-hover:border-[var(--accent-light)]">
                  {!imageFailed ? (
                    <motion.img
                      src={PROFILE.photoPath}
                      alt={`${PROFILE.name} portrait`}
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      animate={
                        shouldReduceMotion
                          ? undefined
                          : {
                              scale: shutterPhase === 'open' ? 1 : 1.09,
                              opacity: shutterPhase === 'open' ? 1 : 0.25,
                            }
                      }
                      transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[var(--bg-main)] font-serif text-4xl font-semibold text-[var(--accent)]">
                      {PROFILE.initials}
                    </div>
                  )}

                  {/* Optical Laser Scan Sweep Inside Portrait Lens */}
                  {!shouldReduceMotion && shutterPhase === 'open' && (
                    <motion.div
                      aria-hidden="true"
                      animate={{ y: ['-20%', '420%'] }}
                      transition={{
                        duration: 5.2,
                        repeat: Infinity,
                        repeatDelay: 1.6,
                        ease: 'easeInOut',
                      }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-[rgba(var(--accent-rgb),0.15)] to-[var(--accent-soft)]/65 border-b border-[var(--accent-soft)]/70"
                    />
                  )}

                  {/* Left Circular Software Vault Door */}
                  {!shouldReduceMotion && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ x: '0%' }}
                      animate={{ x: shutterPhase === 'open' ? '-104%' : '0%' }}
                      transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-gradient-to-br from-[var(--bg-deep)] via-[var(--bg-deep)] to-[var(--bg-main)] border-r border-[var(--accent-light)]/65 shadow-[6px_0_20px_rgba(0,0,0,0.75)]"
                    >
                      <svg viewBox="0 0 140 280" className="h-full w-full opacity-60">
                        <path
                          d="M140 96 H90 L68 118 V162 L90 184 H140"
                          fill="none"
                          stroke={theme.accent}
                          strokeOpacity="0.45"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M140 140 H44"
                          fill="none"
                          stroke={theme.secondary}
                          strokeOpacity="0.3"
                          strokeWidth="1"
                        />
                        <circle cx="44" cy="140" r="3" fill={theme.accent} fillOpacity="0.65" />
                      </svg>
                    </motion.div>
                  )}

                  {/* Right Circular Software Vault Door */}
                  {!shouldReduceMotion && (
                    <motion.div
                      aria-hidden="true"
                      initial={{ x: '0%' }}
                      animate={{ x: shutterPhase === 'open' ? '104%' : '0%' }}
                      transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
                      className="pointer-events-none absolute inset-y-0 right-0 w-1/2 overflow-hidden bg-gradient-to-bl from-[var(--bg-deep)] via-[var(--bg-deep)] to-[var(--bg-main)] border-l border-[var(--accent-light)]/65 shadow-[-6px_0_20px_rgba(0,0,0,0.75)]"
                    >
                      <svg viewBox="0 0 140 280" className="h-full w-full opacity-60">
                        <path
                          d="M0 96 H50 L72 118 V162 L50 184 H0"
                          fill="none"
                          stroke={theme.accent}
                          strokeOpacity="0.45"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M0 140 H96"
                          fill="none"
                          stroke={theme.secondary}
                          strokeOpacity="0.3"
                          strokeWidth="1"
                        />
                        <circle cx="96" cy="140" r="3" fill={theme.accent} fillOpacity="0.65" />
                      </svg>
                    </motion.div>
                  )}

                  {/* Portrait Center Laser Unlock Seam & Micro Emblem */}
                  {!shouldReduceMotion && (
                    <>
                      <motion.div
                        aria-hidden="true"
                        animate={{
                          scaleY: shutterPhase === 'closed' ? 0.25 : 1,
                          opacity: shutterPhase === 'open' ? 0 : 1,
                        }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        style={{ boxShadow: `0 0 16px rgba(${theme.accentRgb}, 0.95)` }}
                        className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2 origin-center bg-gradient-to-b from-transparent via-[var(--accent-soft)] to-transparent"
                      />
                      <motion.div
                        aria-hidden="true"
                        animate={{
                          rotate: shutterPhase === 'unlocking' ? 90 : shutterPhase === 'open' ? 135 : 0,
                          scale: shutterPhase === 'open' ? 1.25 : 1,
                          opacity: shutterPhase === 'open' ? 0 : 1,
                        }}
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                      >
                        <div
                          style={{ boxShadow: `0 0 24px rgba(${theme.accentRgb}, 0.4)` }}
                          className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent-light)] bg-[var(--bg-deep)]/95"
                        >
                          <span className="font-serif text-base font-bold tracking-wider text-[var(--accent-light)]">
                            {PROFILE.initials}
                          </span>
                        </div>
                      </motion.div>
                    </>
                  )}

                  {/* Subtle Pointer-Tracked Optical Light Sheen */}
                  <motion.div
                    aria-hidden="true"
                    style={
                      shouldReduceMotion
                        ? {
                            background: `radial-gradient(circle at 35% 30%, rgba(255,244,212,0.2) 0%, rgba(${theme.accentRgb}, 0.08) 35%, transparent 68%)`,
                          }
                        : {
                            x: sheenX,
                            y: sheenY,
                            background: `radial-gradient(circle at 35% 30%, rgba(255,244,212,0.2) 0%, rgba(${theme.accentRgb}, 0.08) 35%, transparent 68%)`,
                          }
                    }
                    className="pointer-events-none absolute -inset-10 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  {/* Subtle Vignette Rim for Studio Depth */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/10 shadow-[inset_0_-18px_28px_rgba(15,22,36,0.45)]"
                  />
                </div>
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Software Engineering Overview Strip */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 1.02, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="glass-card grid grid-cols-1 divide-y divide-[rgba(var(--accent-rgb),0.15)] rounded-2xl sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <div className="p-5 sm:p-6">
            <p className="font-mono text-xs text-[var(--accent)]">Core Stack</p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-[#F4F6FA]">
              Python · C · C++
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-xs text-[var(--accent)]">Cloud Credential</p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-[#F4F6FA]">
              NPTEL IIT Kharagpur · Elite
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-xs text-[var(--accent)]">Academic Track</p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-[#F4F6FA]">
              B.E. CSE · 4th Semester
            </p>
          </div>
          <div className="p-5 sm:p-6">
            <p className="font-mono text-xs text-[var(--accent)]">Current Focus</p>
            <p className="mt-1.5 font-serif text-lg font-semibold text-[#F4F6FA]">
              AI / ML &amp; Internships
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
