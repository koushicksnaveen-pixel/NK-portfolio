import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react';
import { Download, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'credentials', label: 'Education', href: '#credentials' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

/**
 * Sticky adaptive glassmorphism header with top scroll progress indicator,
 * active-section pill tracking, and an accessible responsive mobile drawer.
 */
export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 140) {
        setActiveSection('top');
        return;
      }

      const probeY = y + window.innerHeight * 0.32;
      let matchedId = 'top';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= probeY) {
          matchedId = item.id;
        }
      }
      setActiveSection(matchedId);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Top Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        style={{
          scaleX: smoothProgress,
          background: 'linear-gradient(90deg, var(--accent), var(--accent-light), var(--accent-soft))',
        }}
        className="fixed top-0 left-0 right-0 z-50 h-[2.5px] origin-left"
      />

      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? 'md:px-4 md:pt-3' : ''
        }`}
      >
        <div
          className={`mx-auto transition-all duration-300 ${
            scrolled
              ? 'max-w-6xl bg-[var(--bg-deep)]/90 backdrop-blur-xl border-b md:border border-[rgba(var(--accent-rgb),0.26)] md:rounded-2xl shadow-[0_18px_40px_-20px_rgba(0,0,0,0.85)]'
              : 'max-w-full bg-[var(--bg-main)]/75 backdrop-blur-md border-b border-[rgba(var(--accent-rgb),0.12)]'
          }`}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
            {/* Zone 1: Monogram Crest + Brand Wordmark */}
            <a
              href="#top"
              onClick={() => setMobileMenuOpen(false)}
              className="group inline-flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-lg"
            >
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.45)] bg-gradient-to-br from-[rgba(var(--accent-rgb),0.2)] to-[var(--bg-deep)] font-serif text-sm font-bold tracking-wider text-[var(--accent-light)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[var(--accent)]"
              >
                {PROFILE.initials}
              </span>
              <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-[#F8FAFC] group-hover:text-[var(--accent-light)] transition-colors whitespace-nowrap truncate">
                {PROFILE.name}
              </span>
            </a>

            {/* Zone 2: Animated Active-Pill Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-1 rounded-full border border-[rgba(var(--accent-rgb),0.16)] bg-[var(--bg-deep)]/55 p-1 text-xs lg:text-sm font-medium"
            >
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-full px-3 lg:px-3.5 py-1.5 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isActive
                        ? 'text-[var(--bg-deep)] font-semibold'
                        : 'text-[#CBD5E1] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navActivePill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-light)] shadow-[0_6px_18px_-6px_rgba(var(--accent-rgb),0.6)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Quick Social + Resume CTA + Mobile Menu Trigger */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="hidden lg:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/65 text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePdfPath}
                download="S_Naveen_Koushick_Resume.pdf"
                className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-3.5 lg:px-4 py-2 text-xs font-semibold text-[var(--bg-deep)] shadow-[0_8px_20px_-10px_rgba(var(--accent-rgb),0.7)] hover:bg-[var(--accent-light)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-deep)]/85 text-[#F8FAFC] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Hamburger Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden border-b border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/95 backdrop-blur-xl px-4 py-4 sm:px-6 shadow-[0_24px_48px_-18px_rgba(0,0,0,0.85)]"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.03 }}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-[46px] items-center justify-between rounded-xl px-3.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[rgba(var(--accent-rgb),0.16)] text-[var(--accent-light)] border border-[rgba(var(--accent-rgb),0.32)]'
                          : 'text-[#CBD5E1] hover:bg-white/5 hover:text-[#F8FAFC]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[var(--accent)]"
                        />
                      )}
                    </motion.a>
                  );
                })}

                <a
                  href={PROFILE.resumePdfPath}
                  download="S_Naveen_Koushick_Resume.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-3 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-light)] transition-colors"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>

                <div className="mt-3 pt-3 border-t border-[rgba(var(--accent-rgb),0.15)] flex items-center justify-between gap-3">
                  <span className="text-xs text-[#94A3B8] truncate">{PROFILE.location}</span>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={PROFILE.emailHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Email"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.28)] bg-[var(--bg-main)] text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.28)] bg-[var(--bg-main)] text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.28)] bg-[var(--bg-main)] text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)]"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
