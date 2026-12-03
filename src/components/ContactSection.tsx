import { motion } from 'motion/react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { SpotlightCard } from './SpotlightCard';

/**
 * Contact section combining an interactive form UI with direct new-tab icon links
 * for Email, LinkedIn, and GitHub inside SpotlightCards.
 */
export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    setErrorMsg('');
    setSubmitted(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const mailtoComposeHref = `mailto:koushicksnaveen@gmail.com?subject=${encodeURIComponent(
    subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`,
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
  )}`;

  return (
    <section id="contact" className="relative py-16 sm:py-24 border-t border-[rgba(var(--accent-rgb),0.1)]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
            Contact
          </p>
          <h2
            className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#F4F6FA] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Get in Touch
          </h2>
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-3 h-px w-24 origin-left bg-gradient-to-r from-[var(--accent)] to-transparent"
          />
          <p className="mt-3 text-base text-[#CBD5E1]">
            Open to internship opportunities, hands-on training, and collaborative Computer Science or AI/ML projects.
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Direct Details & Social Links */}
          <SpotlightCard hoverLift={false} className="lg:col-span-5 p-5 sm:p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-[#F4F6FA]">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                  Reach out directly via email or connect through LinkedIn and GitHub.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#94A3B8]">Email</p>
                    <div className="mt-0.5 flex flex-wrap items-center gap-2">
                      <a
                        href={PROFILE.emailHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#F4F6FA] hover:text-[var(--accent-light)] transition-colors break-all"
                      >
                        koushicksnaveen@gmail.com
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs text-[var(--accent)] hover:bg-[var(--bg-main)] transition-colors"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[rgba(var(--accent-rgb),0.3)] bg-[var(--bg-main)] text-[var(--accent)]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs text-[#94A3B8]">Location</p>
                    <p className="mt-0.5 font-medium text-[#F4F6FA]">{PROFILE.location}</p>
                  </div>
                </div>
              </div>

              {/* Social Icon Links (open in new tab) */}
              <div className="pt-5 border-t border-[rgba(var(--accent-rgb),0.15)]">
                <p className="text-xs font-medium text-[#94A3B8] mb-3">
                  Connect Online
                </p>
                <div className="flex items-center gap-3">
                  <a
                    href={PROFILE.emailHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Send email to S. Naveen Koushick"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.35)] bg-[var(--bg-main)] text-[#F4F6FA] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg-deep)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="S. Naveen Koushick on LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.35)] bg-[var(--bg-main)] text-[#F4F6FA] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg-deep)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <Linkedin className="h-5 w-5" aria-hidden="true" />
                  </a>

                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="S. Naveen Koushick on GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.35)] bg-[var(--bg-main)] text-[#F4F6FA] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--bg-deep)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    <Github className="h-5 w-5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Right Column: Contact Form UI */}
          <SpotlightCard delay={0.08} hoverLift={false} className="lg:col-span-7 p-5 sm:p-8">
            {submitted ? (
              <div className="py-6 space-y-5">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[rgba(var(--accent-rgb),0.5)] bg-[rgba(var(--accent-rgb),0.15)] text-[var(--accent)]">
                  <Check className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#F4F6FA]">
                    Message Prepared
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                    Thank you, {name}. Your message has been formatted. Open your mail client below to send it directly to <span className="text-[#F4F6FA] font-medium">koushicksnaveen@gmail.com</span>.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={mailtoComposeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-light)] transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setSubject('');
                      setMessage('');
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-[rgba(var(--accent-rgb),0.4)] px-5 py-2.5 text-sm font-medium text-[#F4F6FA] hover:border-[var(--accent)] hover:text-[var(--accent-light)] transition-colors"
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-[#CBD5E1]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Recruiter or Mentor Name"
                      className="mt-2 w-full rounded-xl border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-[#CBD5E1]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/80 px-4 py-3 text-sm text-[#F8FAFC] placeholder:text-[#64748B] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Internship Opportunity / Project Inquiry"
                    className="mt-2 w-full rounded-lg border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/80 px-4 py-3 text-sm text-[#F4F6FA] placeholder:text-[#64748B] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-[#CBD5E1]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about the internship, training role, or collaboration..."
                    className="mt-2 w-full resize-none rounded-lg border border-[rgba(var(--accent-rgb),0.25)] bg-[var(--bg-deep)]/80 px-4 py-3 text-sm text-[#F4F6FA] placeholder:text-[#64748B] focus:border-[var(--accent)] focus:outline-none focus:ring-1 focus:ring-[var(--accent)]"
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="text-xs font-medium text-[#F87171]">
                    {errorMsg}
                  </p>
                )}

                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.99 }}
                  type="submit"
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--bg-deep)] hover:bg-[var(--accent-light)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-light)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </motion.button>
              </form>
            )}
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}
