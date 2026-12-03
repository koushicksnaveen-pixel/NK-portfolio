import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowRight,
  Award,
  Code2,
  Download,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { MouseEvent, useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { CERTIFICATION, PROFILE, TYPING_ROLES } from '../data/portfolioData';

const ROLE_TITLE = 'Software Developer';
const HUD_TICKS = Array.from({ length: 72 }, (_, idx) => idx);

const OVERVIEW_ITEMS = [
  {
    label: 'Core Stack',
    value: 'Python · C · C++',
    href: '#skills',
    icon: Code2,
  },
  {
    label: 'Cloud Credential',
    value: 'NPTEL IIT Kharagpur · Elite',
    href: '#certification',
    icon: Award,
  },
  {
    label: 'Academic Track',
    value: 'B.E. CSE · 4th Semester',
    href: '#education',
    icon: GraduationCap,
  },
  {
    label: 'Current Focus',
    value: 'AI / ML & Internships',
    href: '#interests',
    icon: Sparkles,
  },
];

/**
 * Hero section displaying S. Naveen Koushick, availability status, cycling role
 * highlights, primary CTAs, interactive HUD portrait, and clickable overview strip.
 */
export function HeroSection() {
  const { theme } = useTheme();
  const [imageFailed, setImageFailed] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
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

    const t1 = window.setTimeout(() => setShutterPhase('unlocking'), 1050);
    const t2 = window.setTimeout(() => setShutterPhase('open'), 1420);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      replayTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
    }, 3000);
    return () => window.clearInterval(interval);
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
      className="relative overflow-hidden pt-8 pb-14 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Subtle architectural ambient gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-[-10%] h-[360px] w-[360px] sm:h-[440px] sm:w-[440px] rounded-full bg-[rgba(var(--accent-rgb),0.13)] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-10%] h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] rounded-full bg-[rgba(var(--secondary-rgb),0.16)] blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Column: Editorial Typography & CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 text-center lg:text-left"
        >
          {/* Availability Status Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-deep)]/80 px-3.5 py-1.5 text-xs font-medium text-[#E2E8F0] backdrop-blur-md">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to Internships &amp; Hands-On Engineering Roles</span>
          </div>

          <p className="mt-4 text-xs sm:text-sm font-medium tracking-wide text-[var(--accent)]">
            {PROFILE.title}
          </p>

          <h1
            className="mt-2.5 font-serif font-bold tracking-tight text-[#F8FAFC] leading-[1.06]"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4.15rem)',
              textWrap: 'balance',
            }}
          >
            {PROFILE.name}
          </h1>

          {/* Exclusive "Software Developer" Showcase + Animated Role Pill */}
          <div className="mt-4 flex flex-col items-center lg:items-start">
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div className="group inline-flex items-center gap-3">
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.55, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="hidden sm:block h-[1.5px] w-7 origin-left bg-gradient-to-r from-[var(--accent)] to-[var(--accent-light)]"
                />

                <p
                  aria-label={ROLE_TITLE}
                  className="inline-flex flex-wrap justify-center lg:justify-start font-serif text-xl sm:text-2xl font-semibold tracking-[0.03em]"
                >
                  {ROLE_TITLE.split('').map((char, index) => (
                    <motion.span
                      key={`${char}-${index}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.82 + index * 0.022,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="animate-gold-sheen bg-gradient-to-r from-[var(--accent-light)] via-[var(--accent-soft)] to-[var(--accent)] bg-clip-text text-transparent"
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </motion.span>
                  ))}
                </p>
              </div>

              <span className="hidden sm:inline text-[rgba(var(--accent-rgb),0.45)]" aria-hidden="true">
                /
              </span>

              {/* Cycling Focus Role Badge */}
              <div className="relative inline-flex h-7 items-center overflow-hidden rounded-full border border-[rgba(var(--secondary-rgb),0.3)] bg-[rgba(var(--secondary-rgb),0.1)] px-3 font-mono text-xs font-medium text-[var(--secondary)]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={TYPING_ROLES[roleIndex]}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="whitespace-nowrap"
                  >
                    {TYPING_ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Animated Accent Hairline Underline */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
              className="mt-3 h-[1px] w-44 sm:w-64 origin-center lg:origin-left bg-gradient-to-r from-[var(--accent)] via-[rgba(var(--accent-rgb),0.7)] to-transparent"
            />
          </div>

          <p className="mt-5 mx-auto lg:mx-0 max-w-xl text-base sm:text-[17px] leading-relaxed text-[#CBD5E1]">
            {PROFILE.tagline}
          </p>

          {/* Location + Quick Social Row */}
          <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2.5 text-sm text-[#94A3B8]">
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
              <span>{PROFILE.location}</span>
            </span>

            <span className="hidden sm:inline h-3.5 w-px bg-[rgba(var(--accent-rgb),0.25)]" aria-hidden="true" />

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/70 text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/70 text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={PROFILE.emailHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/70 text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-3.5">
            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16 }}
              href={PROFILE.resumePdfPath}
              download="S_Naveen_Koushick_Resume.pdf"
              style={{ boxShadow: `0 12px 28px -12px rgba(${theme.accentRgb}, 0.65)` }}
              className="inline-flex min-h-[44px] items-center gap-2.5 rounded-xl bg-[var(--accent)] px-5 sm:px-6 py-3 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-light)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16 }}
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[rgba(var(--accent-rgb),0.4)] bg-[var(--bg-deep)]/70 px-5 py-3 text-sm font-semibold text-[#F8FAFC] hover:border-[var(--accent)] hover:bg-[var(--bg-deep)] hover:text-[var(--accent-light)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <FolderGit2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              <span>View Projects</span>
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.16 }}
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-[#E2E8F0] hover:border-[rgba(var(--accent-rgb),0.5)] hover:text-[var(--accent-light)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
          transition={{ duration: 0.65, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col items-center lg:items-end"
        >
          <motion.div
            animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="relative max-w-full"
          >
            {/* Floating Credential Chip (Desktop/Tablet) */}
            <motion.a
              href="#certification"
              initial={shouldReduceMotion ? false : { opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[rgba(var(--accent-rgb),0.38)] bg-[var(--bg-deep)]/90 px-3 py-2 text-xs shadow-[0_14px_30px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md hover:border-[var(--accent)] transition-colors absolute -top-1 -right-2 z-20"
            >
              <Award className="h-3.5 w-3.5 text-[var(--accent)] shrink-0" aria-hidden="true" />
              <span className="font-semibold text-[#F8FAFC] whitespace-nowrap">
                NPTEL {CERTIFICATION.badge} · {CERTIFICATION.consolidatedScore}
              </span>
            </motion.a>

            {/* Floating Tech Stack Chip (Desktop/Tablet) */}
            <motion.a
              href="#skills"
              initial={shouldReduceMotion ? false : { opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="hidden sm:flex items-center gap-2 rounded-xl border border-[rgba(var(--secondary-rgb),0.35)] bg-[var(--bg-deep)]/90 px-3 py-2 text-xs shadow-[0_14px_30px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md hover:border-[var(--accent)] transition-colors absolute bottom-2 -left-2 z-20"
            >
              <Code2 className="h-3.5 w-3.5 text-[var(--secondary)] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium text-[#E2E8F0] whitespace-nowrap">
                Python · C · C++
              </span>
            </motion.a>

            <motion.div
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
              style={
                shouldReduceMotion
                  ? undefined
                  : { rotateX, rotateY, transformPerspective: 950 }
              }
              className="group relative flex items-center justify-center p-7 sm:p-10"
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
                className="relative rounded-full p-2 sm:p-2.5 border border-[rgba(var(--accent-rgb),0.55)] bg-[var(--bg-deep)]/85 shadow-[0_28px_64px_-20px_rgba(0,0,0,0.9)] transition-colors duration-300 group-hover:border-[var(--accent-soft)]/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                {/* Primary Ring + Clipped Portrait Aperture */}
                <div className="relative h-52 w-52 sm:h-68 sm:w-68 overflow-hidden rounded-full border-[3px] border-[var(--accent)] bg-[var(--bg-main)] shadow-[inset_0_0_24px_rgba(12,18,30,0.65)] transition-colors duration-300 group-hover:border-[var(--accent-light)]">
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

      {/* Interactive Software Engineering Overview Strip */}
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-10 sm:mt-14 max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        <div className="glass-card grid grid-cols-1 divide-y divide-[rgba(var(--accent-rgb),0.15)] rounded-2xl sm:grid-cols-2 sm:divide-y-0 sm:gap-px lg:grid-cols-4 lg:divide-x">
          {OVERVIEW_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className="group flex items-start gap-3.5 p-4 sm:p-5 lg:p-6 transition-colors hover:bg-white/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.28)] bg-[var(--bg-deep)]/80 text-[var(--accent)] transition-colors group-hover:border-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--bg-deep)]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-serif text-base sm:text-[17px] font-semibold text-[#F8FAFC] group-hover:text-[var(--accent-light)] transition-colors">
                    {item.value}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
