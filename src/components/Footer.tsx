import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#credentials' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Clean portfolio footer with quick navigation links, copyright, and direct social links.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgba(var(--accent-rgb),0.15)] bg-[var(--bg-deep)]/95 py-10 transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 md:flex-row sm:px-6 lg:px-8">
        <div className="text-center md:text-left">
          <p className="font-serif text-base font-semibold text-[#F8FAFC]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            &copy; {currentYear} {PROFILE.name}. All rights reserved. · {PROFILE.location}
          </p>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-[#CBD5E1]"
        >
          {FOOTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--accent-light)] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.emailHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.28)] bg-[var(--bg-main)]/60 text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.28)] bg-[var(--bg-main)]/60 text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.28)] bg-[var(--bg-main)]/60 text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
