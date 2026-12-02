import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface TrailPoint {
  x: number;
  y: number;
  time: number;
  width: number;
}

interface ClickRipple {
  x: number;
  y: number;
  startTime: number;
}

type CursorMode = 'default' | 'interactive' | 'text';

const TRAIL_LIFETIME_MS = 650;
const RIPPLE_LIFETIME_MS = 480;

/**
 * Custom luxury gold-and-navy fountain pen cursor with pinpoint nib alignment,
 * subtle gold ink trail, and tactile hover/click feedback.
 * Automatically disabled on touch devices and reduced-motion preferences.
 */
export function PenCursor() {
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  const penRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const targetPos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const lastTrailPos = useRef({ x: -100, y: -100, time: 0 });
  const trailRef = useRef<TrailPoint[]>([]);
  const ripplesRef = useRef<ClickRipple[]>([]);
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');
  const pressedRef = useRef(false);

  // Detect fine pointer + reduced motion preference
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const pointerQuery = window.matchMedia('(pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const updateAvailability = () => {
      const canUseCustomCursor = pointerQuery.matches && !motionQuery.matches;
      setEnabled(canUseCustomCursor);
    };

    updateAvailability();
    pointerQuery.addEventListener('change', updateAvailability);
    motionQuery.addEventListener('change', updateAvailability);

    return () => {
      pointerQuery.removeEventListener('change', updateAvailability);
      motionQuery.removeEventListener('change', updateAvailability);
    };
  }, []);

  // Toggle global cursor:none class cleanly
  useEffect(() => {
    const root = document.documentElement;
    if (enabled) {
      root.classList.add('has-pen-cursor');
    } else {
      root.classList.remove('has-pen-cursor');
    }

    return () => {
      root.classList.remove('has-pen-cursor');
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const resolveCursorMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return 'default';
      if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, label[for]',
        )
      ) {
        return 'interactive';
      }
      if (target.closest('p, h1, h2, h3, h4, li, dt, dd')) {
        return 'text';
      }
      return 'default';
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;

      const x = event.clientX;
      const y = event.clientY;

      if (!visibleRef.current) {
        visibleRef.current = true;
        currentPos.current = { x, y };
        lastTrailPos.current = { x, y, time: performance.now() };
        setVisible(true);
      }

      targetPos.current = { x, y };

      const nextMode = resolveCursorMode(event.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }

      const now = performance.now();
      const dx = x - lastTrailPos.current.x;
      const dy = y - lastTrailPos.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist >= 2.5) {
        const dt = Math.max(now - lastTrailPos.current.time, 8);
        const speed = dist / dt;
        // Faster stroke = thinner hairline; slower stroke = slightly fuller ink width
        const strokeWidth = Math.max(0.75, Math.min(2.1, 2.2 - speed * 0.55));
        trailRef.current.push({ x, y, time: now, width: strokeWidth });
        lastTrailPos.current = { x, y, time: now };
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      pressedRef.current = true;
      setPressed(true);
      ripplesRef.current.push({
        x: event.clientX,
        y: event.clientY,
        startTime: performance.now(),
      });
    };

    const handlePointerUp = () => {
      pressedRef.current = false;
      setPressed(false);
    };

    const handlePointerLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    let rafId = 0;

    const renderFrame = (now: number) => {
      if (!document.hidden) {
        // High-responsiveness lerp for crisp, weighted pen tracking
        const lerp = 0.42;
        currentPos.current.x += (targetPos.current.x - currentPos.current.x) * lerp;
        currentPos.current.y += (targetPos.current.y - currentPos.current.y) * lerp;

        if (penRef.current) {
          const activeMode = modeRef.current;
          const isPressed = pressedRef.current;
          const baseRotate =
            activeMode === 'interactive' ? -6 : activeMode === 'text' ? 2 : 0;
          const scale = isPressed
            ? 0.9
            : activeMode === 'interactive'
              ? 1.08
              : activeMode === 'text'
                ? 0.92
                : 1;

          penRef.current.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) rotate(${baseRotate}deg) scale(${scale})`;
        }

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        // Prune and render subtle accent ink trail
        trailRef.current = trailRef.current.filter(
          (pt) => now - pt.time < TRAIL_LIFETIME_MS,
        );

        const activeTheme = themeRef.current;
        const points = trailRef.current;
        if (points.length > 1) {
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';
          for (let i = 1; i < points.length; i++) {
            const p0 = points[i - 1];
            const p1 = points[i];
            if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 90) continue;

            const age = now - p1.time;
            const alpha = Math.max(0, 1 - age / TRAIL_LIFETIME_MS) * 0.42;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y);
            ctx.lineTo(p1.x, p1.y);
            ctx.strokeStyle = `rgba(${activeTheme.accentRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = p1.width;
            ctx.stroke();
          }
        }

        // Prune and render subtle click nib-drop rings
        ripplesRef.current = ripplesRef.current.filter(
          (r) => now - r.startTime < RIPPLE_LIFETIME_MS,
        );
        for (const ripple of ripplesRef.current) {
          const progress = (now - ripple.startTime) / RIPPLE_LIFETIME_MS;
          const radius = 2 + progress * 16;
          const alpha = (1 - progress) * 0.5;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${activeTheme.accentRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();
        }
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Subtle Gold Ink Trail Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9998]"
      />

      {/* Bespoke Fountain Pen Nib & Barrel Cursor (tip pinned exactly at 0,0) */}
      <div
        ref={penRef}
        aria-hidden="true"
        style={{
          opacity: visible ? 1 : 0,
          transformOrigin: '0px 0px',
          transition: 'opacity 150ms ease',
        }}
        className="pointer-events-none fixed top-0 left-0 z-[9999] will-change-transform"
      >
        {/* Subtle nib highlight ring when hovering interactive controls */}
        <span
          className={`pointer-events-none absolute -top-2 -left-2 h-4 w-4 rounded-full border border-[var(--accent-light)]/70 transition-all duration-200 ${
            mode === 'interactive' && !pressed
              ? 'scale-100 opacity-100'
              : 'scale-50 opacity-0'
          }`}
        />

        {/* 34px Luxury Fountain Pen Vector (nib point at 0,0) */}
        <svg
          width="34"
          height="34"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_6px_10px_rgba(6,10,18,0.65)]"
        >
          <defs>
            <linearGradient id="goldNib" x1="0" y1="0" x2="18" y2="18" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={theme.accentSoft} />
              <stop offset="50%" stopColor={theme.accentLight} />
              <stop offset="100%" stopColor={theme.accent} />
            </linearGradient>
            <linearGradient id="navyBarrel" x1="15" y1="15" x2="34" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor={theme.bgMain} />
              <stop offset="55%" stopColor={theme.bgDeep} />
              <stop offset="100%" stopColor={theme.bgDeep} />
            </linearGradient>
          </defs>

          {/* Sculpted Metallic Nib (sharp apex at 0.5, 0.5) */}
          <path
            d="M0.5 0.5L13.5 5.2L17.5 12.2L12.2 17.5L5.2 13.5L0.5 0.5Z"
            fill="url(#goldNib)"
            stroke={theme.accentSoft}
            strokeOpacity="0.65"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />

          {/* Engraved Nib Slit & Breather Hole */}
          <line
            x1="0.8"
            y1="0.8"
            x2="8.8"
            y2="8.8"
            stroke={theme.bgMain}
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <circle cx="9.6" cy="9.6" r="1.35" fill={theme.bgMain} />

          {/* Brushed Metallic Collar Ring */}
          <path
            d="M12.2 17.5L17.5 12.2L19.9 14.6L14.6 19.9L12.2 17.5Z"
            fill="url(#goldNib)"
          />

          {/* Deep Lacquer Barrel */}
          <path
            d="M14.6 19.9L19.9 14.6L34.4 29.1C35.2 29.9 35.2 31.2 34.4 32L32 34.4C31.2 35.2 29.9 35.2 29.1 34.4L14.6 19.9Z"
            fill="url(#navyBarrel)"
            stroke={theme.accent}
            strokeOpacity="0.45"
            strokeWidth="0.85"
          />

          {/* Subtle Specular Barrel Trim */}
          <line
            x1="18.2"
            y1="17.2"
            x2="31.5"
            y2="30.5"
            stroke="#F4F6FA"
            strokeOpacity="0.22"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </>
  );
}
