import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_CONTENT, PERSONAL_INFO } from '../data/portfolioData';
import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmitStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; mode: 'api' | 'mailto'; message: string }
  | { state: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>({ state: 'idle' });
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const formEndpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!data.name.trim()) {
      nextErrors.name = 'Please enter your name.';
    } else if (data.name.trim().length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!data.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!data.subject.trim()) {
      nextErrors.subject = 'Please add a subject for your message.';
    }

    if (!data.message.trim()) {
      nextErrors.message = 'Please write a short message.';
    } else if (data.message.trim().length < 10) {
      nextErrors.message = 'Message should be at least 10 characters.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.state === 'error' || status.state === 'success') {
      setStatus({ state: 'idle' });
    }
  };

  const handleCopy = async (key: 'email' | 'phone', text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard API unavailable; links remain clickable directly
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus({
        state: 'error',
        message: 'Please check the highlighted fields and try again.',
      });
      return;
    }

    setErrors({});

    if (formEndpoint && formEndpoint.trim().length > 0) {
      setStatus({ state: 'submitting' });
      try {
        const response = await fetch(formEndpoint.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim(),
            message: values.message.trim(),
          }),
        });

        if (!response.ok) {
          throw new Error('Submission failed');
        }

        setValues(INITIAL_VALUES);
        setStatus({
          state: 'success',
          mode: 'api',
          message: 'Thank you! Your message has been sent successfully.',
        });
      } catch {
        setStatus({
          state: 'error',
          message:
            'Could not send via the form service right now. You can email me directly at ' +
            PERSONAL_INFO.email +
            '.',
        });
      }
      return;
    }

    // Mailto fallback when no backend form endpoint is configured
    const mailtoSubject = encodeURIComponent(values.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Hi Mahibalan,\n\n${values.message.trim()}\n\nBest regards,\n${values.name.trim()}\n${values.email.trim()}`
    );
    const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    window.location.href = mailtoHref;
    setStatus({
      state: 'success',
      mode: 'mailto',
      message:
        'Your default email client has been opened with your message pre-filled. (Direct backend submission is not configured yet—you can also reach me directly at ' +
        PERSONAL_INFO.email +
        '.)',
    });
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-24 sm:py-28">
      <div className="section-divider mx-auto mb-24 h-px max-w-6xl" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeader
          id="contact-heading"
          index="05"
          eyebrow="Contact"
          title={CONTACT_CONTENT.heading}
          description={CONTACT_CONTENT.description}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Direct Contact Details */}
          <Reveal delay={0.06} className="space-y-4 lg:col-span-5">
            {/* Email Card */}
            <div className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111114]/85 p-5 transition-colors hover:border-indigo-500/35">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="flex min-w-0 items-center gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-indigo-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Email
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('email', PERSONAL_INFO.email)}
                aria-label="Copy email address"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
              >
                {copiedKey === 'email' ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111114]/85 p-5 transition-colors hover:border-indigo-500/35">
              <a
                href={PERSONAL_INFO.phoneHref}
                className="flex min-w-0 items-center gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-cyan-400">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    Phone
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-100 group-hover:text-white">
                    {PERSONAL_INFO.phone}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => handleCopy('phone', PERSONAL_INFO.phone)}
                aria-label="Copy phone number"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-zinc-400 transition-colors hover:border-white/20 hover:text-white"
              >
                {copiedKey === 'phone' ? (
                  <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {/* GitHub Card */}
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111114]/85 p-5 transition-colors hover:border-indigo-500/35"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-zinc-200">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    GitHub
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                    github.com/{PERSONAL_INFO.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200"
                aria-hidden="true"
              />
            </a>

            {/* LinkedIn Card */}
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#111114]/85 p-5 transition-colors hover:border-indigo-500/35"
            >
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-sky-400">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 truncate text-sm font-medium text-zinc-100 group-hover:text-white">
                    linkedin.com/in/{PERSONAL_INFO.linkedinLabel}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200"
                aria-hidden="true"
              />
            </a>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Send a message"
              className="rounded-2xl border border-white/[0.09] bg-[#111115] p-6 shadow-[0_20px_60px_-24px_rgba(0,0,0,0.85)] sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`w-full rounded-xl border bg-[#09090B]/90 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-white/[0.09] focus:border-indigo-500/70'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-[#09090B]/90 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:outline-none ${
                      errors.email
                        ? 'border-rose-500/60 focus:border-rose-400'
                        : 'border-white/[0.09] focus:border-indigo-500/70'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs text-rose-400"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Project collaboration, internship opportunity, or hello"
                  className={`w-full rounded-xl border bg-[#09090B]/90 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:outline-none ${
                    errors.subject
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/[0.09] focus:border-indigo-500/70'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-zinc-400"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me about what you're building or how we can work together..."
                  className={`w-full resize-y rounded-xl border bg-[#09090B]/90 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:outline-none ${
                    errors.message
                      ? 'border-rose-500/60 focus:border-rose-400'
                      : 'border-white/[0.09] focus:border-indigo-500/70'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs text-rose-400"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status feedback region */}
              <div aria-live="polite" className="mt-5">
                {status.state === 'success' && (
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs leading-relaxed text-emerald-200">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{status.message}</span>
                  </div>
                )}
                {status.state === 'error' && (
                  <div className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs leading-relaxed text-rose-200">
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-rose-400"
                      aria-hidden="true"
                    />
                    <span>{status.message}</span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="font-mono text-[11px] text-zinc-500">
                  {formEndpoint
                    ? 'Direct form submission enabled.'
                    : 'Opens your email client via mailto fallback.'}
                </p>
                <button
                  type="submit"
                  disabled={status.state === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.75)] transition-all hover:bg-indigo-400 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {status.state === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                  <Send className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
