import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  accent: boolean;
}

interface SignalPulse {
  fromIdx: number;
  toIdx: number;
  progress: number;
  speed: number;
}

interface BitCell {
  x: number;
  y: number;
  value: '0' | '1';
  phase: number;
  speed: number;
}

const PIN_INDEXES = Array.from({ length: 10 }, (_, idx) => idx);
const DIAL_TICKS = Array.from({ length: 48 }, (_, idx) => idx);
const CORE_CELLS = Array.from({ length: 16 }, (_, idx) => idx);
const RAM_PINS = Array.from({ length: 8 }, (_, idx) => idx);
const FAN_BLADES = Array.from({ length: 7 }, (_, idx) => idx);

/**
 * Iron Man JARVIS-inspired software graphics backdrop tailored to dark navy (#1B2538),
 * champagne gold (#C9A24D), and cool platinum-slate (#7AA2D4):
 * - Concentric counter-rotating holographic gyroscope HUD rings & conic sweep
 * - Microprocessor die & parallel motherboard PCB data-bus streams
 * - Hexagonal silicon lattice & blueprint coordinate grid
 * - Interactive node-graph canvas with subtle pointer-tracking vector tether arcs
 */
export function SoftwareBackdrop() {
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  const { scrollYProgress } = useScroll();
  const upperOrbY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const lowerOrbY = useTransform(scrollYProgress, [0, 1], [0, 130]);
  const hudParallaxY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let nodes: GraphNode[] = [];
    let pulses: SignalPulse[] = [];
    let bitCells: BitCell[] = [];
    let rafId = 0;
    let reticleAngle = 0;

    const buildNetwork = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const nodeCount = width < 640 ? 22 : width < 1024 ? 36 : 48;
      nodes = Array.from({ length: nodeCount }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.24,
        vy: (Math.random() - 0.5) * 0.24,
        radius: idx % 4 === 0 ? 2.2 : 1.5,
        accent: idx % 3 === 0,
      }));

      const cols = Math.max(4, Math.floor(width / 64));
      const rows = Math.max(4, Math.floor(height / 64));
      const cellCount = width < 640 ? 14 : 28;
      bitCells = Array.from({ length: cellCount }, (_, idx) => {
        const col = Math.floor(Math.random() * cols);
        const row = Math.floor(Math.random() * rows);
        return {
          x: col * 64 + 32,
          y: row * 64 + 32,
          value: idx % 2 === 0 ? '1' : '0',
          phase: Math.random() * Math.PI * 2,
          speed: 0.015 + Math.random() * 0.015,
        };
      });

      pulses = [];
    };

    buildNetwork();
    window.addEventListener('resize', buildNetwork);

    const handlePointerMove = (event: PointerEvent) => {
      pointerRef.current = {
        x: event.clientX,
        y: event.clientY,
        active: event.pointerType === 'mouse',
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    const maxDist = width < 640 ? 140 : 180;
    const pointerRadius = 225;

    const drawFrame = () => {
      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        const ptr = pointerRef.current;
        const activeTheme = themeRef.current;

        // Subtle memory-register binary bit ticks aligned to blueprint grid
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        for (const cell of bitCells) {
          if (!shouldReduceMotion) {
            cell.phase += cell.speed;
            if (Math.random() < 0.004) {
              cell.value = cell.value === '0' ? '1' : '0';
            }
          }
          const pulseAlpha = 0.04 + (Math.sin(cell.phase) * 0.5 + 0.5) * 0.06;
          const ptrDist = ptr.active ? Math.hypot(cell.x - ptr.x, cell.y - ptr.y) : 9999;
          const ptrBoost = ptrDist < pointerRadius ? (1 - ptrDist / pointerRadius) * 0.16 : 0;

          ctx.fillStyle = `rgba(${activeTheme.accentRgb}, ${(pulseAlpha + ptrBoost).toFixed(3)})`;
          ctx.fillText(cell.value, cell.x, cell.y);
        }

        if (!shouldReduceMotion) {
          reticleAngle += 0.012;
          for (const node of nodes) {
            node.x += node.vx;
            node.y += node.vy;

            if (node.x < 0 || node.x > width) node.vx *= -1;
            if (node.y < 0 || node.y > height) node.vy *= -1;
          }
        }

        // Draw graph dependency edges with dual gold & subtle JARVIS ice-slate tint
        for (let i = 0; i < nodes.length; i++) {
          const a = nodes[i];
          for (let j = i + 1; j < nodes.length; j++) {
            const b = nodes[j];
            const dx = b.x - a.x;
            const dy = b.y - a.y;
            const dist = Math.hypot(dx, dy);

            if (dist < maxDist) {
              const strength = 1 - dist / maxDist;
              const midX = (a.x + b.x) * 0.5;
              const midY = (a.y + b.y) * 0.5;
              const ptrDist = ptr.active ? Math.hypot(midX - ptr.x, midY - ptr.y) : 9999;
              const ptrBoost = ptrDist < pointerRadius ? (1 - ptrDist / pointerRadius) * 0.24 : 0;

              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              if (ptrBoost > 0.04 || (a.accent && b.accent)) {
                ctx.strokeStyle = `rgba(${activeTheme.accentRgb}, ${(strength * 0.14 + ptrBoost).toFixed(3)})`;
              } else {
                ctx.strokeStyle = `rgba(${activeTheme.secondaryRgb}, ${(strength * 0.1).toFixed(3)})`;
              }
              ctx.lineWidth = ptrBoost > 0.08 ? 1.1 : 0.75;
              ctx.stroke();

              if (!shouldReduceMotion && pulses.length < 11 && Math.random() < 0.0024) {
                pulses.push({
                  fromIdx: i,
                  toIdx: j,
                  progress: 0,
                  speed: 0.0085 + Math.random() * 0.007,
                });
              }
            }
          }
        }

        // Draw nodes & subtle pointer tether lines
        for (const node of nodes) {
          const ptrDist = ptr.active ? Math.hypot(node.x - ptr.x, node.y - ptr.y) : 9999;
          const nearPtr = ptrDist < pointerRadius;
          const boost = nearPtr ? (1 - ptrDist / pointerRadius) * 0.55 : 0;

          if (!shouldReduceMotion && ptr.active && ptrDist < 145) {
            const tetherAlpha = (1 - ptrDist / 145) * 0.16;
            ctx.beginPath();
            ctx.moveTo(ptr.x, ptr.y);
            ctx.lineTo(node.x, node.y);
            ctx.strokeStyle = `rgba(${activeTheme.secondaryRgb}, ${tetherAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }

          ctx.beginPath();
          ctx.arc(node.x, node.y, node.radius + (nearPtr ? 0.75 : 0), 0, Math.PI * 2);
          ctx.fillStyle =
            node.accent || nearPtr
              ? `rgba(${activeTheme.accentRgb}, ${(0.28 + boost).toFixed(3)})`
              : `rgba(${activeTheme.secondaryRgb}, 0.24)`;
          ctx.fill();
        }

        // Whisper-subtle JARVIS holographic HUD arc ring tracking the pointer
        if (!shouldReduceMotion && ptr.active && ptr.x > 0 && ptr.y > 0) {
          ctx.save();
          ctx.translate(ptr.x, ptr.y);
          ctx.rotate(reticleAngle);
          ctx.strokeStyle = `rgba(${activeTheme.accentRgb}, 0.18)`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.arc(0, 0, 26, 0.2, Math.PI * 0.68);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(0, 0, 26, Math.PI + 0.2, Math.PI * 1.68);
          ctx.stroke();

          ctx.strokeStyle = `rgba(${activeTheme.secondaryRgb}, 0.16)`;
          ctx.beginPath();
          ctx.arc(0, 0, 34, -0.4, 0.35);
          ctx.stroke();
          ctx.restore();
        }

        // Render traveling holographic signal packets
        if (!shouldReduceMotion) {
          const nextPulses: SignalPulse[] = [];
          for (const pulse of pulses) {
            pulse.progress += pulse.speed;
            if (pulse.progress < 1) {
              const from = nodes[pulse.fromIdx];
              const to = nodes[pulse.toIdx];
              if (from && to && Math.hypot(to.x - from.x, to.y - from.y) < maxDist * 1.15) {
                const px = from.x + (to.x - from.x) * pulse.progress;
                const py = from.y + (to.y - from.y) * pulse.progress;
                const fade = Math.sin(pulse.progress * Math.PI);

                ctx.beginPath();
                ctx.arc(px, py, 2.2, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${activeTheme.accentRgb}, ${(0.88 * fade).toFixed(3)})`;
                ctx.fill();
                nextPulses.push(pulse);
              }
            }
          }
          pulses = nextPulses;
        }
      }

      if (!shouldReduceMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', buildNetwork);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle Hexagonal Silicon Lattice + Coordinate Grid */}
      <svg className="absolute inset-0 h-full w-full opacity-40">
        <defs>
          <pattern
            id="jarvisHexLattice"
            width="56"
            height="97"
            patternUnits="userSpaceOnUse"
            patternTransform="scale(0.85)"
          >
            <path
              d="M28 0 L56 16.2 V48.5 L28 64.7 L0 48.5 V16.2 Z M28 64.7 V97 M0 48.5 L-28 64.7 M56 48.5 L84 64.7"
              fill="none"
              stroke={theme.secondary}
              strokeOpacity="0.065"
              strokeWidth="0.9"
            />
          </pattern>
          <radialGradient id="latticeMaskGrad" cx="50%" cy="40%" r="65%">
            <stop offset="25%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="latticeRadialMask">
            <rect width="100%" height="100%" fill="url(#latticeMaskGrad)" />
          </mask>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill="url(#jarvisHexLattice)"
          mask="url(#latticeRadialMask)"
        />
      </svg>

      {/* Blueprint Coordinate Lines */}
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(${theme.accentRgb}, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(${theme.accentRgb}, 0.04) 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
          maskImage:
            'radial-gradient(ellipse 90% 80% at 50% 35%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 80% at 50% 35%, black 35%, transparent 100%)',
        }}
      />

      {/* Scroll-Parallax Ambient Accent & Secondary Lighting */}
      <motion.div
        style={
          shouldReduceMotion
            ? { backgroundColor: `rgba(${theme.secondaryRgb}, 0.16)` }
            : { y: upperOrbY, backgroundColor: `rgba(${theme.secondaryRgb}, 0.16)` }
        }
        className="absolute -top-40 left-[12%] h-[540px] w-[540px] rounded-full blur-[130px]"
      />
      <motion.div
        style={
          shouldReduceMotion
            ? { backgroundColor: `rgba(${theme.accentRgb}, 0.08)` }
            : { y: lowerOrbY, backgroundColor: `rgba(${theme.accentRgb}, 0.08)` }
        }
        className="absolute top-[42%] right-[-8%] h-[480px] w-[480px] rounded-full blur-[140px]"
      />

      {/* Large Peripheral JARVIS Holographic Gyroscope & Motherboard Layer */}
      <motion.svg
        style={shouldReduceMotion ? undefined : { y: hudParallaxY }}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-60"
      >
        <defs>
          <linearGradient id="circuitTraceGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={theme.accent} stopOpacity="0" />
            <stop offset="50%" stopColor={theme.accentSoft} stopOpacity="0.6" />
            <stop offset="100%" stopColor={theme.accent} stopOpacity="0" />
          </linearGradient>
          <linearGradient id="jarvisIceTrace" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={theme.secondary} stopOpacity="0" />
            <stop offset="50%" stopColor={theme.accentLight} stopOpacity="0.42" />
            <stop offset="100%" stopColor={theme.secondary} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Peripheral JARVIS Holographic Gyroscope Complex (Upper Right Depth) */}
        <g transform="translate(1110, 260)" opacity="0.28">
          {/* Outer Calibration Scale */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 75, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '0px', originY: '0px' }}
          >
            <circle r="285" fill="none" stroke={theme.secondary} strokeOpacity="0.24" strokeWidth="1" />
            {DIAL_TICKS.map((tick) => {
              const angle = (tick * 7.5 * Math.PI) / 180;
              const isMajor = tick % 4 === 0;
              const r1 = isMajor ? 270 : 277;
              const r2 = 285;
              return (
                <line
                  key={tick}
                  x1={r1 * Math.cos(angle)}
                  y1={r1 * Math.sin(angle)}
                  x2={r2 * Math.cos(angle)}
                  y2={r2 * Math.sin(angle)}
                  stroke={isMajor ? theme.accentLight : theme.secondary}
                  strokeOpacity={isMajor ? 0.65 : 0.3}
                  strokeWidth={isMajor ? 1.4 : 0.8}
                />
              );
            })}
          </motion.g>

          {/* Counter-Rotating Segmented Stark Vector Arcs */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '0px', originY: '0px' }}
          >
            <circle
              r="242"
              fill="none"
              stroke={theme.accent}
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="130 55 70 55 180 65"
              strokeLinecap="round"
            />
            <circle
              r="212"
              fill="none"
              stroke={theme.secondary}
              strokeOpacity="0.32"
              strokeWidth="1.2"
              strokeDasharray="48 32 110 38"
            />
          </motion.g>

          {/* Inner Core Ring & Crosshairs */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '0px', originY: '0px' }}
          >
            <circle
              r="164"
              fill="none"
              stroke={theme.accentLight}
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="28 18"
            />
          </motion.g>
          <line x1="-305" y1="0" x2="-220" y2="0" stroke={theme.secondary} strokeOpacity="0.28" strokeWidth="1" />
          <line x1="220" y1="0" x2="305" y2="0" stroke={theme.secondary} strokeOpacity="0.28" strokeWidth="1" />
          <line x1="0" y1="-305" x2="0" y2="-220" stroke={theme.secondary} strokeOpacity="0.28" strokeWidth="1" />
          <line x1="0" y1="220" x2="0" y2="305" stroke={theme.secondary} strokeOpacity="0.28" strokeWidth="1" />
        </g>

        {/* Secondary Lower-Left Cooling Turbine + JARVIS Telemetry Ring */}
        <g transform="translate(170, 740)" opacity="0.24">
          <motion.circle
            r="175"
            fill="none"
            stroke={theme.secondary}
            strokeOpacity="0.32"
            strokeWidth="1.2"
            strokeDasharray="80 35 28 35"
            animate={shouldReduceMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '0px', originY: '0px' }}
          />
          <motion.circle
            r="142"
            fill="none"
            stroke={theme.accent}
            strokeOpacity="0.4"
            strokeWidth="1.6"
            strokeDasharray="55 45"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '0px', originY: '0px' }}
          />
          <circle r="92" fill="none" stroke={theme.secondary} strokeOpacity="0.25" strokeWidth="1" />

          {/* Internal 7-Blade Precision Cooling Fan */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '0px', originY: '0px' }}
          >
            {FAN_BLADES.map((blade) => (
              <path
                key={blade}
                d="M0 -24 C22 -36, 56 -56, 78 -36 C64 -14, 34 -10, 0 -16 Z"
                transform={`rotate(${(blade * 360) / 7})`}
                fill={theme.secondary}
                fillOpacity="0.08"
                stroke={theme.accent}
                strokeOpacity="0.35"
                strokeWidth="0.9"
              />
            ))}
            <circle r="24" fill={theme.bgDeep} stroke={theme.accent} strokeOpacity="0.55" strokeWidth="1.2" />
            <circle r="9" fill="none" stroke={theme.accentLight} strokeOpacity="0.5" strokeWidth="1" />
          </motion.g>
        </g>

        {/* Engraved Multi-Core Processor Die Socket (Upper Left Motherboard) */}
        <g transform="translate(88, 128)" opacity="0.26">
          <rect
            x="0"
            y="0"
            width="124"
            height="124"
            rx="10"
            fill="none"
            stroke={theme.accent}
            strokeWidth="1.2"
          />
          <rect
            x="16"
            y="16"
            width="92"
            height="92"
            rx="6"
            fill="none"
            stroke={theme.secondary}
            strokeWidth="0.9"
            strokeDasharray="4 4"
          />
          <rect
            x="30"
            y="30"
            width="64"
            height="64"
            rx="4"
            fill="none"
            stroke={theme.accentLight}
            strokeWidth="1.1"
          />
          {/* 4x4 Active CPU Core Tiles */}
          {CORE_CELLS.map((cell) => {
            const col = cell % 4;
            const row = Math.floor(cell / 4);
            const cx = 35 + col * 14;
            const cy = 35 + row * 14;
            const isGoldCore = (row + col) % 2 === 0;
            return (
              <motion.rect
                key={cell}
                x={cx}
                y={cy}
                width="10"
                height="10"
                rx="1.5"
                fill={isGoldCore ? theme.accent : theme.secondary}
                stroke={isGoldCore ? theme.accentLight : theme.secondary}
                strokeWidth="0.6"
                strokeOpacity="0.55"
                animate={
                  shouldReduceMotion
                    ? { fillOpacity: 0.25 }
                    : { fillOpacity: [0.1, 0.55, 0.1] }
                }
                transition={{
                  duration: 2.8,
                  delay: ((row * 3 + col) % 7) * 0.35,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            );
          })}
          {PIN_INDEXES.map((pin) => {
            const offset = 14 + pin * 10.6;
            return (
              <g key={pin}>
                <line x1={offset} y1="-12" x2={offset} y2="0" stroke={theme.accent} strokeWidth="1" />
                <line x1={offset} y1="124" x2={offset} y2="136" stroke={theme.accent} strokeWidth="1" />
                <line x1="-12" y1={offset} x2="0" y2={offset} stroke={theme.accent} strokeWidth="1" />
                <line x1="124" y1={offset} x2="136" y2={offset} stroke={theme.accent} strokeWidth="1" />
              </g>
            );
          })}
        </g>

        {/* Dual RAM DIMM Memory Slot Modules */}
        <g transform="translate(262, 106)" opacity="0.24">
          {[0, 28].map((xOffset, bankIdx) => (
            <g key={xOffset} transform={`translate(${xOffset}, 0)`}>
              <rect
                x="0"
                y="0"
                width="18"
                height="164"
                rx="3"
                fill="none"
                stroke={theme.accent}
                strokeWidth="1.1"
              />
              {RAM_PINS.map((pinIdx) => (
                <rect
                  key={pinIdx}
                  x="4"
                  y={12 + pinIdx * 18}
                  width="10"
                  height="11"
                  rx="1"
                  fill={theme.secondary}
                  fillOpacity="0.22"
                  stroke={theme.secondary}
                  strokeOpacity="0.45"
                  strokeWidth="0.6"
                />
              ))}
              {!shouldReduceMotion && (
                <motion.rect
                  x="2"
                  y="6"
                  width="14"
                  height="26"
                  rx="2"
                  fill={theme.accentLight}
                  fillOpacity="0.35"
                  animate={{ y: [6, 130, 6] }}
                  transition={{
                    duration: 4.6 + bankIdx * 0.9,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                />
              )}
            </g>
          ))}
        </g>

        {/* Lower-Right Chipset & SMD Capacitor Array */}
        <g transform="translate(1230, 710)" opacity="0.2">
          <rect x="0" y="0" width="88" height="88" rx="8" fill="none" stroke={theme.accent} strokeWidth="1.1" />
          <rect x="18" y="18" width="52" height="52" rx="4" fill="none" stroke={theme.secondary} strokeWidth="0.9" />
          <circle cx="44" cy="44" r="10" fill="none" stroke={theme.accentLight} strokeWidth="1" />
          {/* SMD Footprints */}
          <rect x="-28" y="16" width="14" height="6" rx="1" fill="none" stroke={theme.accent} strokeWidth="0.9" />
          <rect x="-28" y="34" width="14" height="6" rx="1" fill="none" stroke={theme.secondary} strokeWidth="0.9" />
          <rect x="-28" y="52" width="14" height="6" rx="1" fill="none" stroke={theme.accent} strokeWidth="0.9" />
        </g>

        {/* Left Margin: Articulated 4-Axis Precision Robotic Manipulator Arm (CAD Wireframe) */}
        <g transform="translate(76, 520)" opacity="0.26">
          {/* Pedestal Mount */}
          <path
            d="M-34 36 H34 L26 16 H-26 Z"
            fill={theme.bgDeep}
            fillOpacity="0.45"
            stroke={theme.accent}
            strokeWidth="1.2"
          />
          <rect x="-42" y="36" width="84" height="8" rx="2" fill="none" stroke={theme.secondary} strokeWidth="1" />

          {/* Shoulder Servo Assembly */}
          <circle cx="0" cy="0" r="16" fill={theme.bgDeep} stroke={theme.accent} strokeWidth="1.3" />
          <motion.circle
            cx="0"
            cy="0"
            r="22"
            fill="none"
            stroke={theme.secondary}
            strokeOpacity="0.55"
            strokeWidth="1"
            strokeDasharray="6 5"
            animate={shouldReduceMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            style={{ originX: '0px', originY: '0px' }}
          />

          {/* Lower Boom Link (Pivots at Shoulder 0,0) */}
          <motion.g
            animate={shouldReduceMotion ? undefined : { rotate: [-6, 5, -6] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ originX: '0px', originY: '0px' }}
          >
            <path
              d="M-8 -4 L22 -106 L34 -102 L6 2 Z"
              fill="none"
              stroke={theme.accent}
              strokeWidth="1.2"
            />
            <line x1="2" y1="-16" x2="24" y2="-92" stroke={theme.secondary} strokeOpacity="0.5" strokeWidth="0.9" strokeDasharray="3 3" />

            {/* Elbow Joint & Forearm Assembly (Pivots at Elbow 28,-104) */}
            <g transform="translate(28, -104)">
              <circle cx="0" cy="0" r="12" fill={theme.bgDeep} stroke={theme.accentLight} strokeWidth="1.2" />
              <circle cx="0" cy="0" r="4.5" fill={theme.accent} fillOpacity="0.6" />

              <motion.g
                animate={shouldReduceMotion ? undefined : { rotate: [8, -9, 8] }}
                transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ originX: '0px', originY: '0px' }}
              >
                <path
                  d="M0 -6 L88 22 L85 32 L-2 5 Z"
                  fill="none"
                  stroke={theme.secondary}
                  strokeWidth="1.2"
                />
                <line x1="12" y1="0" x2="76" y2="21" stroke={theme.accent} strokeOpacity="0.55" strokeWidth="0.9" />

                {/* Wrist Servo & Dual Articulated Gripper Claws */}
                <g transform="translate(88, 27)">
                  <circle cx="0" cy="0" r="8" fill={theme.bgDeep} stroke={theme.accent} strokeWidth="1.1" />

                  {/* Upper Gripper Jaw */}
                  <motion.path
                    d="M6 -4 L22 -14 L34 -6"
                    fill="none"
                    stroke={theme.accentLight}
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    animate={shouldReduceMotion ? undefined : { rotate: [0, -8, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ originX: '6px', originY: '-4px' }}
                  />

                  {/* Lower Gripper Jaw */}
                  <motion.path
                    d="M6 4 L22 14 L34 6"
                    fill="none"
                    stroke={theme.accentLight}
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    animate={shouldReduceMotion ? undefined : { rotate: [0, 8, 0] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ originX: '6px', originY: '4px' }}
                  />

                  {/* Levitating Wireframe Holographic Cube Target */}
                  <motion.g
                    transform="translate(46, 0)"
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : { y: [-3, 3, -3], rotate: [0, 180, 360] }
                    }
                    transition={{
                      y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut' },
                      rotate: { duration: 14, repeat: Infinity, ease: 'linear' },
                    }}
                    style={{ originX: '0px', originY: '0px' }}
                  >
                    <polygon
                      points="0,-10 10,0 0,10 -10,0"
                      fill={theme.accent}
                      fillOpacity="0.14"
                      stroke={theme.accentSoft}
                      strokeWidth="1"
                    />
                    <circle cx="0" cy="0" r="2.2" fill={theme.accentLight} />
                  </motion.g>
                </g>
              </motion.g>
            </g>
          </motion.g>
        </g>

        {/* Parallel Left Motherboard Data-Bus Routes */}
        <path
          d="M-20 220 H140 L185 265 V480 L230 525 H360"
          fill="none"
          stroke={theme.accent}
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <path
          d="M-20 232 H132 L173 273 V488 L222 537 H345"
          fill="none"
          stroke={theme.secondary}
          strokeOpacity="0.12"
          strokeWidth="0.9"
        />
        <circle cx="360" cy="525" r="3" fill="none" stroke={theme.accent} strokeOpacity="0.38" strokeWidth="1" />
        <circle cx="345" cy="537" r="2.5" fill="none" stroke={theme.secondary} strokeOpacity="0.35" strokeWidth="1" />

        {!shouldReduceMotion && (
          <>
            <motion.path
              d="M-20 220 H140 L185 265 V480 L230 525 H360"
              fill="none"
              stroke="url(#circuitTraceGold)"
              strokeWidth="1.6"
              strokeDasharray="95 540"
              animate={{ strokeDashoffset: [635, 0] }}
              transition={{ duration: 8.5, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M-20 232 H132 L173 273 V488 L222 537 H345"
              fill="none"
              stroke="url(#jarvisIceTrace)"
              strokeWidth="1.2"
              strokeDasharray="70 550"
              animate={{ strokeDashoffset: [620, 0] }}
              transition={{ duration: 10.5, delay: 1.5, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}

        {/* Parallel Right Motherboard Data-Bus Routes */}
        <path
          d="M1460 660 H1260 L1210 610 V360 L1160 310 H1000"
          fill="none"
          stroke={theme.accent}
          strokeOpacity="0.12"
          strokeWidth="1"
        />
        <path
          d="M1460 672 H1252 L1198 618 V368 L1152 322 H1015"
          fill="none"
          stroke={theme.secondary}
          strokeOpacity="0.12"
          strokeWidth="0.9"
        />
        <circle cx="1000" cy="310" r="3" fill="none" stroke={theme.accent} strokeOpacity="0.38" strokeWidth="1" />
        <circle cx="1015" cy="322" r="2.5" fill="none" stroke={theme.secondary} strokeOpacity="0.35" strokeWidth="1" />

        {!shouldReduceMotion && (
          <>
            <motion.path
              d="M1460 660 H1260 L1210 610 V360 L1160 310 H1000"
              fill="none"
              stroke="url(#circuitTraceGold)"
              strokeWidth="1.6"
              strokeDasharray="110 580"
              animate={{ strokeDashoffset: [0, -690] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            />
            <motion.path
              d="M1460 672 H1252 L1198 618 V368 L1152 322 H1015"
              fill="none"
              stroke="url(#jarvisIceTrace)"
              strokeWidth="1.2"
              strokeDasharray="75 590"
              animate={{ strokeDashoffset: [0, -665] }}
              transition={{ duration: 12, delay: 2, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}

        {/* Upper-Right High-Speed Clock Bus */}
        <path
          d="M960 -10 V70 L1010 120 H1240 L1290 170 H1460"
          fill="none"
          stroke={theme.accent}
          strokeOpacity="0.1"
          strokeWidth="1"
        />
        {!shouldReduceMotion && (
          <motion.path
            d="M960 -10 V70 L1010 120 H1240 L1290 170 H1460"
            fill="none"
            stroke="url(#circuitTraceGold)"
            strokeWidth="1.4"
            strokeDasharray="85 520"
            animate={{ strokeDashoffset: [605, 0] }}
            transition={{ duration: 9.5, delay: 0.8, repeat: Infinity, ease: 'linear' }}
          />
        )}

        {/* Multi-Layer Neural Compute Matrix Schematic (Upper Center-Right Depth) */}
        <g transform="translate(650, 92)" opacity="0.2">
          {[0, 36, 72].map((y1, i) =>
            [12, 48].map((y2, j) => (
              <line
                key={`n1-${i}-${j}`}
                x1="0"
                y1={y1}
                x2="76"
                y2={y2}
                stroke={theme.secondary}
                strokeOpacity="0.48"
                strokeWidth="0.9"
              />
            )),
          )}
          {[12, 48].map((y2, j) =>
            [0, 36, 72].map((y3, k) => (
              <line
                key={`n2-${j}-${k}`}
                x1="76"
                y1={y2}
                x2="152"
                y2={y3}
                stroke={theme.accent}
                strokeOpacity="0.48"
                strokeWidth="0.9"
              />
            )),
          )}
          {[0, 36, 72].map((y, idx) => (
            <g key={`nl1-${idx}`}>
              <circle cx="0" cy={y} r="4.5" fill={theme.bgDeep} stroke={theme.secondary} strokeWidth="1.2" />
              <circle cx="152" cy={y} r="4.5" fill={theme.bgDeep} stroke={theme.accentLight} strokeWidth="1.2" />
            </g>
          ))}
          {[12, 48].map((y, idx) => (
            <motion.circle
              key={`nl2-${idx}`}
              cx="76"
              cy={y}
              r="5.5"
              fill={theme.accent}
              stroke={theme.accentSoft}
              strokeWidth="1.2"
              animate={shouldReduceMotion ? { fillOpacity: 0.45 } : { fillOpacity: [0.2, 0.85, 0.2] }}
              transition={{ duration: 3.2, delay: idx * 0.9, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </g>

        {/* Dual Harmonic Carrier Waveforms (Lower Architectural Horizon) */}
        <g transform="translate(460, 778)" opacity="0.22">
          <path
            d="M0 0 C55 -28, 110 28, 165 0 C220 -28, 275 28, 330 0 C385 -28, 440 28, 495 0"
            fill="none"
            stroke={theme.accent}
            strokeWidth="1.2"
          />
          <path
            d="M0 10 C55 34, 110 -22, 165 10 C220 34, 275 -22, 330 10 C385 34, 440 -22, 495 10"
            fill="none"
            stroke={theme.secondary}
            strokeOpacity="0.65"
            strokeWidth="1"
            strokeDasharray="6 4"
          />
          {!shouldReduceMotion && (
            <motion.path
              d="M0 0 C55 -28, 110 28, 165 0 C220 -28, 275 28, 330 0 C385 -28, 440 28, 495 0"
              fill="none"
              stroke="url(#circuitTraceGold)"
              strokeWidth="2"
              strokeDasharray="90 420"
              animate={{ strokeDashoffset: [510, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </g>

        {/* Precision Architectural Registration Crosshairs */}
        <g opacity="0.24" stroke={theme.accentLight} strokeWidth="1">
          <path d="M26 36 H46 M36 26 V46" />
          <path d="M1394 36 H1414 M1404 26 V46" />
          <path d="M26 864 H46 M36 854 V874" />
          <path d="M1394 864 H1414 M1404 854 V874" />
        </g>
      </motion.svg>

      {/* Live Computational Node-Graph, Memory Register & Pointer Reticle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
