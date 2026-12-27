import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { PERSONAL_INFO } from '../data/portfolio';
import { SectionHeading } from './SectionHeading';

interface FormValues {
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

const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '/api/contact';
const FORMSUBMIT_FALLBACK_URL = `https://formsubmit.co/ajax/${PERSONAL_INFO.email}`;

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'fallback' | 'error';
    message: string;
    mailtoUrl?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (values.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      next.subject = 'Please add a short subject line.';
    }
    if (values.message.trim().length < 10) {
      next.message = 'Please share a bit more detail (at least 10 characters).';
    }
    return next;
  };

  const buildMailtoUrl = () => {
    const subject = encodeURIComponent(values.subject.trim());
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Silently ignore basic spam-bot submissions
    if (honeypot.trim().length > 0) {
      setFeedback({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
      setValues({ name: '', email: '', subject: '', message: '' });
      return;
    }

    setSubmitting(true);
    try {
      const cleanName = values.name.trim();
      const cleanEmail = values.email.trim();
      const cleanSubject = values.subject.trim();
      const cleanMessage = values.message.trim();

      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
          _honey: honeypot.trim(),
        }),
      });

      const data = await response.json().catch(() => null);

      // If /api/contact (Resend) is unavailable or missing RESEND_API_KEY,
      // automatically fall back to FormSubmit so inquiries still deliver immediately.
      if (response.status === 404 || response.status === 503) {
        const fsRes = await fetch(FORMSUBMIT_FALLBACK_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            subject: cleanSubject,
            message: cleanMessage,
            _subject: `Portfolio Inquiry: ${cleanSubject}`,
            _replyto: cleanEmail,
            _template: 'table',
            _captcha: 'false',
          }),
        });
        const fsData = await fsRes.json().catch(() => null);
        const fsMessage = typeof fsData?.message === 'string' ? fsData.message : '';
        const needsActivation = fsMessage.toLowerCase().includes('activat');
        const fsFailed =
          !fsRes.ok ||
          (fsData && (fsData.success === 'false' || fsData.success === false));

        if (needsActivation) {
          setFeedback({
            type: 'success',
            message: `One-time step: open ${PERSONAL_INFO.email} (check Spam/Promotions too) and click "Activate Form" in the email from FormSubmit. After that, all messages arrive automatically!`,
          });
          setValues({ name: '', email: '', subject: '', message: '' });
          return;
        }

        if (fsFailed) {
          throw new Error(fsMessage || 'Unable to deliver message right now.');
        }

        setFeedback({
          type: 'success',
          message:
            'Thank you! Your message has been sent directly to Arya’s inbox. I will reply soon.',
        });
        setValues({ name: '', email: '', subject: '', message: '' });
        return;
      }

      if (!response.ok || (data && data.ok === false)) {
        const detail = data?.error || `Server returned status ${response.status}.`;
        throw new Error(detail);
      }

      setFeedback({
        type: 'success',
        message:
          'Thank you! Your message has been sent directly to Arya’s inbox. I will reply soon.',
      });
      setValues({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      const mailtoUrl = buildMailtoUrl();
      const reason = err instanceof Error ? err.message : '';
      setFeedback({
        type: 'error',
        message: reason
          ? `Unable to send right now (${reason}). You can also use the email draft link below.`
          : 'Unable to submit via the form endpoint right now. Please send your message directly using the email draft link below.',
        mailtoUrl,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative border-t border-[#1A1A1A]/10 bg-[#F5F2EB] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          description="Have a software idea, collaboration, or opportunity in mind? Reach out and I will respond promptly."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-[#1A1A1A]/12 bg-[#EDE8DE] p-7 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-display text-xl font-bold text-[#1A1A1A]">
                Let&apos;s build something meaningful.
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#1A1A1A]/65">
                {PERSONAL_INFO.availabilityNote}
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start justify-between gap-3 rounded-xl border border-[#1A1A1A]/12 bg-[#F5F2EB] p-4">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1A1A1A] text-[#F5F2EB]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]/50">
                        Email
                      </p>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="mt-0.5 block truncate text-sm font-medium text-[#1A1A1A] transition-opacity hover:opacity-70"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#1A1A1A]/15 text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  </button>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-[#1A1A1A]/12 bg-[#F5F2EB] p-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#1A1A1A] text-[#F5F2EB]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]/50">
                      Location
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#1A1A1A]">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#1A1A1A]/12 pt-6">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1A1A]/50">
                Connect
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1A1A1A]/15 bg-[#F5F2EB] px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                >
                  <FaGithub className="h-4 w-4" />
                  GitHub
                </a>
                <a
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#1A1A1A]/15 bg-[#F5F2EB] px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                >
                  <FaLinkedinIn className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
                <a
                  href={PERSONAL_INFO.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-[#1A1A1A]/15 bg-[#F5F2EB] px-3.5 py-2 text-xs font-semibold text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
                >
                  Recursa
                  <FiArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-[#1A1A1A]/12 bg-[#EDE8DE] p-7 sm:p-8 lg:col-span-7"
          >
            {/* Hidden honeypot field for spam protection */}
            <input
              type="text"
              name="_honey"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]/70"
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, name: e.target.value }));
                    if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`w-full rounded-lg border bg-[#F5F2EB] px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/35 transition-colors focus:border-[#1A1A1A] focus:outline-none ${
                    errors.name ? 'border-[#1A1A1A]' : 'border-[#1A1A1A]/15'
                  }`}
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#1A1A1A]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]/70"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, email: e.target.value }));
                    if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`w-full rounded-lg border bg-[#F5F2EB] px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/35 transition-colors focus:border-[#1A1A1A] focus:outline-none ${
                    errors.email ? 'border-[#1A1A1A]' : 'border-[#1A1A1A]/15'
                  }`}
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#1A1A1A]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]/70"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="What would you like to discuss?"
                value={values.subject}
                onChange={(e) => {
                  setValues((v) => ({ ...v, subject: e.target.value }));
                  if (errors.subject) setErrors((err) => ({ ...err, subject: undefined }));
                }}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`w-full rounded-lg border bg-[#F5F2EB] px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/35 transition-colors focus:border-[#1A1A1A] focus:outline-none ${
                  errors.subject ? 'border-[#1A1A1A]' : 'border-[#1A1A1A]/15'
                }`}
              />
              {errors.subject && (
                <p
                  id="contact-subject-error"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#1A1A1A]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1A1A1A]/70"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Tell me about your project, timeline, or question..."
                value={values.message}
                onChange={(e) => {
                  setValues((v) => ({ ...v, message: e.target.value }));
                  if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`w-full resize-y rounded-lg border bg-[#F5F2EB] px-4 py-3 text-sm text-[#1A1A1A] placeholder-[#1A1A1A]/35 transition-colors focus:border-[#1A1A1A] focus:outline-none ${
                  errors.message ? 'border-[#1A1A1A]' : 'border-[#1A1A1A]/15'
                }`}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1.5 flex items-center gap-1 text-xs font-medium text-[#1A1A1A]"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {errors.message}
                </p>
              )}
            </div>

            {feedback && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-[#1A1A1A]/25 bg-[#F5F2EB] p-4 text-xs leading-relaxed text-[#1A1A1A] sm:text-sm"
              >
                <div className="flex items-start gap-2.5">
                  {feedback.type === 'error' ? (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div>
                    <p>{feedback.message}</p>
                    {feedback.mailtoUrl && (
                      <a
                        href={feedback.mailtoUrl}
                        className="mt-2 inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:opacity-70"
                      >
                        Open email draft
                        <FiArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] text-[#1A1A1A]/55">
                Messages are sent automatically to {PERSONAL_INFO.email}.
              </p>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1A1A1A] px-7 py-3 text-sm font-semibold text-[#F5F2EB] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A1A1A]/85 hover:shadow-editorial disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
