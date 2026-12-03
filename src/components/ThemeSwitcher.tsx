import { AnimatePresence, motion } from 'motion/react';
import { Bot, Check, Crosshair, Eye, Navigation, Palette } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_THEMES, RobotStyle, useTheme } from '../context/ThemeContext';

const ROBOT_STYLE_OPTIONS: { id: RobotStyle; label: string }[] = [
  { id: 'apex-wing', label: 'Mk. 85 Wing' },
  { id: 'aegis-orbital', label: 'Orbital Halo' },
  { id: 'stealth-core', label: 'Stealth' },
];

/**
 * Compact floating theme and sentinel customization control allowing visitors
 * to switch curated dark software themes, robot chassis looks, visibility,
 * pointer beam, and cursor flight-follow mode (also toggled via keyboard 'F').
 */
export function ThemeSwitcher() {
  const {
    theme,
    setThemeId,
    robotStyle,
    setRobotStyle,
    beamEnabled,
    setBeamEnabled,
    robotVisible,
    setRobotVisible,
    flightFollow,
    setFlightFollow,
  } = useTheme();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Global keyboard shortcut 'F' toggles robot flight-follow vs. docked eyes-only mode
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (event.key === 'f' || event.key === 'F') {
        setFlightFollow(!flightFollow);
      }
    };

    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [flightFollow, setFlightFollow]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            role="menu"
            aria-label="Customize theme and flying robot"
            className="mb-2.5 w-[332px] max-w-[calc(100vw-2rem)] max-h-[70vh] overflow-y-auto rounded-xl border border-[rgba(var(--accent-rgb),0.35)] bg-[var(--bg-deep)]/95 p-3 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.85)] backdrop-blur-xl"
          >
            <p className="px-1.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#94A3B8]">
              Interface Theme
            </p>
            <div className="mt-1 grid grid-cols-2 gap-1.5">
              {PORTFOLIO_THEMES.map((item) => {
                const isSelected = item.id === theme.id;
                return (
                  <button
                    key={item.id}
                    role="menuitemradio"
                    aria-checked={isSelected}
                    type="button"
                    onClick={() => setThemeId(item.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-2 text-left transition-colors ${
                      isSelected
                        ? 'bg-[rgba(var(--accent-rgb),0.18)] text-[#F4F6FA] ring-1 ring-[rgba(var(--accent-rgb),0.45)]'
                        : 'text-[#CBD5E1] hover:bg-white/5 hover:text-[#F4F6FA]'
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/25 shadow-sm"
                        style={{
                          background: `linear-gradient(135deg, ${item.bgMain} 45%, ${item.accent} 45%)`,
                        }}
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-semibold leading-tight">
                          {item.name}
                        </p>
                        <p className="truncate text-[9.5px] text-[#94A3B8] leading-tight mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    {isSelected && (
                      <Check
                        className="h-3 w-3 shrink-0 text-[var(--accent)]"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Sentinel Robot Visibility, Flight Mode, Chassis Look & Beam Controls */}
            <div className="mt-2.5 hidden md:block border-t border-[rgba(var(--accent-rgb),0.18)] pt-2.5">
              <div className="flex items-center gap-1.5 px-2 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-[#94A3B8]">
                <Bot className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Robot Design</span>
              </div>

              <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg bg-white/[0.04] p-1">
                {ROBOT_STYLE_OPTIONS.map((opt) => {
                  const active = robotStyle === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRobotStyle(opt.id)}
                      className={`rounded-md px-1.5 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[var(--accent)] text-[var(--bg-deep)] font-semibold'
                          : 'text-[#CBD5E1] hover:text-[#F4F6FA]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setFlightFollow(!flightFollow)}
                aria-pressed={flightFollow}
                className="mt-2 flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-white/5 hover:text-[#F4F6FA] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Navigation className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Flight Follow (F)</span>
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    flightFollow ? 'text-[var(--accent-light)]' : 'text-[#94A3B8]'
                  }`}
                >
                  {flightFollow ? 'On' : 'Off'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setBeamEnabled(!beamEnabled)}
                aria-pressed={beamEnabled}
                className="mt-1 flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-white/5 hover:text-[#F4F6FA] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Crosshair className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Eye Arrow Line</span>
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    beamEnabled ? 'text-[var(--accent-light)]' : 'text-[#94A3B8]'
                  }`}
                >
                  {beamEnabled ? 'On' : 'Off'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRobotVisible(!robotVisible)}
                aria-pressed={robotVisible}
                className="mt-1 flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-xs font-medium text-[#CBD5E1] hover:bg-white/5 hover:text-[#F4F6FA] transition-colors"
              >
                <span className="inline-flex items-center gap-2">
                  <Eye className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
                  <span>Show Robot</span>
                </span>
                <span
                  className={`font-mono text-[11px] font-semibold ${
                    robotVisible ? 'text-[var(--accent-light)]' : 'text-[#94A3B8]'
                  }`}
                >
                  {robotVisible ? 'On' : 'Off'}
                </span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label="Toggle theme and robot selector"
          className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[rgba(var(--accent-rgb),0.45)] bg-[var(--bg-deep)]/90 px-4 py-2 text-xs font-semibold text-[#F4F6FA] shadow-[0_14px_32px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Palette className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
          <span className="hidden sm:inline">{theme.name}</span>
          <span className="sm:hidden">Theme</span>
        </button>

        {robotVisible && (
          <button
            type="button"
            onClick={() => setFlightFollow(!flightFollow)}
            aria-pressed={flightFollow}
            aria-label="Toggle robot flight follow mode (Shortcut F)"
            title="Press F to toggle flight follow or eyes-only mode"
            className={`hidden md:inline-flex min-h-[44px] items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold shadow-[0_14px_32px_-10px_rgba(0,0,0,0.75)] backdrop-blur-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
              flightFollow
                ? 'border-[rgba(var(--accent-rgb),0.55)] bg-[var(--bg-deep)]/90 text-[#F4F6FA] hover:border-[var(--accent)] hover:text-[var(--accent-light)]'
                : 'border-white/20 bg-[var(--bg-deep)]/85 text-[#CBD5E1] hover:border-[rgba(var(--accent-rgb),0.5)] hover:text-[#F4F6FA]'
            }`}
          >
            <Navigation
              className={`h-3.5 w-3.5 ${flightFollow ? 'text-[var(--accent)]' : 'text-[#94A3B8]'}`}
              aria-hidden="true"
            />
            <span>{flightFollow ? 'Flight: On (F)' : 'Eyes Only (F)'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
