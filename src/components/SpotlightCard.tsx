import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { MouseEvent, ReactNode } from 'react';
import { useTheme } from '../context/ThemeContext';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  hoverLift?: boolean;
  id?: string;
}

/**
 * Glassmorphism card with cursor-tracking theme spotlight glow and architectural
 * corner ticks for a cohesive software-engineering aesthetic.
 */
export function SpotlightCard({
  children,
  className = '',
  delay = 0,
  hoverLift = true,
  id,
}: SpotlightCardProps) {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const spotlightBackground = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(${theme.accentRgb}, 0.14), transparent 72%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
  };

  return (
    <motion.div
      id={id}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={hoverLift && !shouldReduceMotion ? { y: -4 } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`glass-card group/card relative overflow-hidden rounded-2xl ${className}`}
    >
      {/* Pointer-Tracked Radial Theme Spotlight */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBackground }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        />
      )}

      {/* Subtle Architectural Corner Brackets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-[rgba(var(--accent-rgb),0.32)] transition-colors duration-300 group-hover/card:border-[var(--accent-light)]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-[rgba(var(--accent-rgb),0.32)] transition-colors duration-300 group-hover/card:border-[var(--accent-light)]"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
