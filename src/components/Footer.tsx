import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Clean portfolio footer with copyright and direct social links.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgba(var(--accent-rgb),0.15)] bg-[var(--bg-deep)]/90 py-10 transition-colors duration-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-serif text-base font-semibold text-[#F4F6FA]">
            {PROFILE.name}
          </p>
          <p className="mt-1 text-xs text-[#94A3B8]">
            &copy; {currentYear} {PROFILE.name}. All rights reserved. · {PROFILE.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.emailHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Email"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.28)] text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.28)] text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.28)] text-[#CBD5E1] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
