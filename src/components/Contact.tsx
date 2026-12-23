import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone, Github, Linkedin, Send, Info } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() || '';

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 12) {
      next.message = 'Please write at least 12 characters.';
    }
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked in restricted context
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // If a real backend/form endpoint is configured via VITE_CONTACT_ENDPOINT, submit to it.
    if (CONTACT_ENDPOINT) {
      setStatus('submitting');
      setStatusMessage('');
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        setStatus('sent');
        setStatusMessage('Your message was delivered successfully. Thank you for reaching out.');
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
        setStatusMessage(
          `Direct submission failed. Please email me directly at ${PROFILE.email}.`
        );
      }
      return;
    }

    // Honest fallback when no form service is configured: open pre-filled email draft
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `[Portfolio] ${form.subject.trim()}`
    )}&body=${encodeURIComponent(
      `Hi M. Ziyad Ahmad,\n\n${form.message.trim()}\n\n—\n${form.name.trim()}\n${form.email.trim()}`
    )}`;
    window.location.href = mailtoUrl;
    setStatus('mailto');
    setStatusMessage(
      `No form backend is configured yet (see VITE_CONTACT_ENDPOINT in .env.example). Your email client has been opened with a pre-filled draft to ${PROFILE.email}.`
    );
  };

  return (
    <section id="contact" className="relative py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A5A5A5]">
            <span className="text-[#FF5A1F]">07</span>
            <span className="h-px w-8 bg-[#303030]" />
            <span>Contact</span>
          </div>
          <h2 className="max-w-4xl text-5xl font-black leading-[0.94] tracking-[-0.04em] text-[#F5F3EE] sm:text-6xl lg:text-8xl">
            Let&apos;s build something{' '}
            <span className="font-serif text-[1.08em] font-normal italic text-[#FF5A1F]">
              meaningful.
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Contact Ledger */}
          <Reveal className="flex flex-col justify-between gap-10 lg:col-span-5">
            <p className="max-w-md text-base leading-relaxed text-[#A5A5A5]">
              Interested in collaborating on a project, discussing a software engineering
              internship, or connecting about full-stack development? Reach out directly or send a
              message using the form.
            </p>

            <div className="divide-y divide-[#303030] border-y border-[#303030]">
              {/* Email */}
              <div className="flex items-center justify-between gap-4 py-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex min-w-0 items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#303030] bg-[#181818] text-[#FF5A1F]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E]">
                      Email
                    </div>
                    <div className="truncate text-sm font-medium text-[#F5F3EE] transition-colors group-hover:text-[#FF5A1F] sm:text-base">
                      {PROFILE.email}
                    </div>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  data-cursor="COPY"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-[#303030] bg-[#181818] px-3 font-mono text-[10px] uppercase tracking-[0.12em] text-[#A5A5A5] transition-colors hover:border-[#FF5A1F] hover:text-[#F5F3EE]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#FF5A1F]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              {/* Phone */}
              <a
                href={PROFILE.phoneHref}
                className="group flex items-center gap-3.5 py-5 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#303030] bg-[#181818] text-[#FF5A1F]">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E]">
                    Phone
                  </div>
                  <div className="font-mono text-sm text-[#F5F3EE] transition-colors group-hover:text-[#FF5A1F] sm:text-base">
                    {PROFILE.phone}
                  </div>
                </div>
              </a>

              {/* GitHub */}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                data-cursor="GH"
                className="group flex items-center justify-between gap-4 py-5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#303030] bg-[#181818] text-[#F5F3EE] group-hover:text-[#FF5A1F]">
                    <Github className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E]">
                      GitHub
                    </div>
                    <div className="font-mono text-sm text-[#F5F3EE] transition-colors group-hover:text-[#FF5A1F]">
                      @{PROFILE.githubUsername}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#6E6E6E] transition-colors group-hover:text-[#FF5A1F]" />
              </a>

              {/* LinkedIn Placeholder */}
              <div className="flex items-center justify-between gap-4 py-5 opacity-75">
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-dashed border-[#303030] bg-[#141414] text-[#6E6E6E]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E6E]">
                      LinkedIn
                    </div>
                    <div className="font-mono text-xs text-[#A5A5A5]">
                      {PROFILE.linkedInPlaceholder}
                    </div>
                  </div>
                </div>
                <span className="border border-[#303030] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#6E6E6E]">
                  TBD
                </span>
              </div>
            </div>
          </Reveal>

          {/* Right: Validated Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#303030] bg-[#181818] p-6 sm:p-9"
            >
              <div className="mb-7 flex flex-wrap items-center justify-between gap-3 border-b border-[#232323] pb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#F5F3EE]">
                  Send a Message
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#6E6E6E]">
                  {CONTACT_ENDPOINT ? 'Endpoint Connected' : 'Opens Email Draft (No API Key)'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className="w-full border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#6E6E6E] focus:border-[#FF5A1F] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 font-mono text-[10px] text-[#FF5A1F]">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@example.com"
                    className="w-full border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#6E6E6E] focus:border-[#FF5A1F] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 font-mono text-[10px] text-[#FF5A1F]">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]"
                >
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm({ ...form, subject: e.target.value });
                    if (errors.subject) setErrors({ ...errors, subject: undefined });
                  }}
                  placeholder="Internship inquiry / Project collaboration"
                  className="w-full border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#6E6E6E] focus:border-[#FF5A1F] focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 font-mono text-[10px] text-[#FF5A1F]">{errors.subject}</p>
                )}
              </div>

              <div className="mt-6">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5A5]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm({ ...form, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  placeholder="Tell me about the opportunity or idea..."
                  className="w-full resize-y border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#6E6E6E] focus:border-[#FF5A1F] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1.5 font-mono text-[10px] text-[#FF5A1F]">{errors.message}</p>
                )}
              </div>

              {!CONTACT_ENDPOINT && status === 'idle' && (
                <div className="mt-5 flex items-start gap-2.5 border border-[#232323] bg-[#101010] px-3.5 py-2.5 font-mono text-[10px] leading-relaxed text-[#A5A5A5]">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF5A1F]" />
                  <span>
                    Direct form backend is not configured yet. Submitting validates your fields and
                    opens a pre-filled email draft to {PROFILE.email}. Add{' '}
                    <code className="text-[#F5F3EE]">VITE_CONTACT_ENDPOINT</code> (e.g. Formspree
                    or Web3Forms) to enable silent API delivery.
                  </span>
                </div>
              )}

              {statusMessage && (
                <div
                  role="status"
                  className={`mt-5 border px-4 py-3 font-mono text-xs leading-relaxed ${
                    status === 'sent'
                      ? 'border-[#FF5A1F] bg-[#FF5A1F]/10 text-[#F5F3EE]'
                      : status === 'error'
                      ? 'border-red-500/60 bg-red-500/10 text-red-200'
                      : 'border-[#303030] bg-[#101010] text-[#F5F3EE]'
                  }`}
                >
                  {statusMessage}
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  cursorLabel="SEND"
                  className="inline-flex items-center gap-2.5 bg-[#FF5A1F] px-7 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#101010] transition-colors hover:bg-[#F5F3EE] disabled:opacity-60"
                >
                  {status === 'submitting' ? 'Sending...' : CONTACT_ENDPOINT ? 'Send Message' : 'Compose Email'}
                  <Send className="h-3.5 w-3.5" />
                </MagneticButton>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E6E]">
                  * Required fields
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

