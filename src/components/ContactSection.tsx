import { useState, useEffect, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { SERVICES, type ServiceId } from '../data/agencyData';

interface ContactSectionProps {
  preselectedService: ServiceId | 'general';
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

interface SubmittedRecord {
  referenceId: string;
  name: string;
  email: string;
  serviceLabel: string;
  submittedAt: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ preselectedService }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(preselectedService || 'web-development');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedRecord | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      if (status === 'success') {
        setStatus('idle');
      }
    }
  }, [preselectedService, status]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      nextErrors.name = 'Please enter your full name.';
    } else if (trimmedName.length < 2) {
      nextErrors.name = 'Name must be at least 2 characters.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address (e.g. alex@company.com).';
    }

    if (!service) {
      nextErrors.service = 'Please select a service.';
    }

    if (!trimmedMessage) {
      nextErrors.message = 'Please share a brief overview of your project goals.';
    } else if (trimmedMessage.length < 15) {
      nextErrors.message = 'Message should be at least 15 characters so we can review your scope.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');

    try {
      await new Promise((resolve) => setTimeout(resolve, 650));

      const matchedService = SERVICES.find((s) => s.id === service);
      const serviceLabel = matchedService ? matchedService.title : 'General Inquiry';
      const refCode = `NX-${Math.floor(100000 + Math.random() * 900000)}`;

      setSubmittedRecord({
        referenceId: refCode,
        name: name.trim(),
        email: email.trim(),
        serviceLabel,
        submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });

      setStatus('success');
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    } catch {
      setStatus('error');
      setSubmitError(
        'We encountered a temporary issue submitting your request. Please retry or email us directly.'
      );
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hello@nexoradigital.studio');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-navy-900 text-white py-20 lg:py-24 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: Agency contact details & social links */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <p className="text-sm font-semibold text-electric-500 mb-3">Contact Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance mb-4">
                Start a conversation about your next digital build.
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                Tell us about your website, product roadmap, or technical SEO priorities. Every
                inquiry is reviewed by a senior engineering or design lead within one business day.
              </p>
            </div>

            <div className="space-y-4 pt-2 border-t border-white/10">
              <div className="flex items-start justify-between gap-4 py-2">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-electric-500 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-slate-400">Direct Email</div>
                    <a
                      href="mailto:hello@nexoradigital.studio"
                      className="text-sm font-medium text-white hover:text-electric-500 transition-colors"
                    >
                      hello@nexoradigital.studio
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy studio email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] text-xs font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3 py-2">
                <MapPin className="w-5 h-5 text-electric-500 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <div className="text-xs text-slate-400">Studio Hours &amp; Collaboration</div>
                  <p className="text-sm text-slate-200">
                    Remote-First Engineering Studio · Monday–Friday, 09:00–18:00
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10">
              <div className="text-xs font-medium text-slate-400 mb-3">Connect With Us</div>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-200 bg-navy-850 hover:bg-navy-800 border border-white/10 rounded-lg transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-200 bg-navy-850 hover:bg-navy-800 border border-white/10 rounded-lg transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-200 bg-navy-850 hover:bg-navy-800 border border-white/10 rounded-lg transition-colors"
                >
                  X (Twitter)
                </a>
                <a
                  href="https://dribbble.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-2 min-h-[40px] text-xs font-medium text-slate-200 bg-navy-850 hover:bg-navy-800 border border-white/10 rounded-lg transition-colors"
                >
                  Dribbble
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Validated interactive contact form */}
          <div className="lg:col-span-7">
            <div className="bg-white text-slate-900 rounded-2xl p-6 sm:p-8 border border-slate-200">
              {status === 'success' && submittedRecord ? (
                <div role="status" aria-live="polite" className="py-6 space-y-5">
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
                  </div>

                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      Inquiry Received
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-900">{submittedRecord.name}</span>.
                      Your request regarding{' '}
                      <span className="font-semibold text-slate-900">
                        {submittedRecord.serviceLabel}
                      </span>{' '}
                      has been recorded for review.
                    </p>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <div className="text-slate-500">Reference ID</div>
                      <div className="font-mono font-semibold text-slate-900 mt-0.5">
                        {submittedRecord.referenceId}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Reply Email</div>
                      <div className="font-medium text-slate-900 mt-0.5 truncate">
                        {submittedRecord.email}
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-500">Submitted At</div>
                      <div className="font-mono font-medium text-slate-900 mt-0.5">
                        {submittedRecord.submittedAt}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => {
                        setStatus('idle');
                        setSubmittedRecord(null);
                      }}
                      className="px-5 py-2.5 min-h-[44px] text-sm font-semibold text-white bg-electric-600 hover:bg-electric-500 rounded-lg transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-600"
                    >
                      Send Another Inquiry
                    </button>
                    <a
                      href="mailto:hello@nexoradigital.studio"
                      className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                      Email hello@nexoradigital.studio directly
                    </a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-slate-200">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      Project Inquiry Form
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-1">
                      All fields marked with an asterisk (*) are required.
                    </p>
                  </div>

                  {status === 'error' && submitError && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-2.5 p-4 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800"
                    >
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Jordan Taylor"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-electric-600 ${
                          errors.name ? 'border-red-500' : 'border-slate-300 hover:border-slate-400'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-xs text-red-600 mt-1.5">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-900 mb-1.5"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="jordan@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-electric-600 ${
                          errors.email ? 'border-red-500' : 'border-slate-300 hover:border-slate-400'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="text-xs text-red-600 mt-1.5">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-sm font-medium text-slate-900 mb-1.5"
                    >
                      Service Needed *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={service}
                      onChange={(e) => {
                        setService(e.target.value);
                        if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                      }}
                      aria-invalid={Boolean(errors.service)}
                      aria-describedby={errors.service ? 'contact-service-error' : undefined}
                      className={`w-full px-3.5 py-2.5 min-h-[44px] text-sm text-slate-900 bg-white border rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-electric-600 ${
                        errors.service ? 'border-red-500' : 'border-slate-300 hover:border-slate-400'
                      }`}
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item.title}
                        </option>
                      ))}
                      <option value="general">General Digital Consultation</option>
                    </select>
                    {errors.service && (
                      <p id="contact-service-error" className="text-xs text-red-600 mt-1.5">
                        {errors.service}
                      </p>
                    )}
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-slate-900"
                      >
                        Project Details *
                      </label>
                      <span className="font-mono text-xs text-slate-400 tabular-nums">
                        {message.trim().length} chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder="Outline your timeline, product goals, or key technical challenges..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      className={`w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border rounded-lg transition-colors resize-y focus:outline-none focus:ring-2 focus:ring-electric-600 ${
                        errors.message ? 'border-red-500' : 'border-slate-300 hover:border-slate-400'
                      }`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="text-xs text-red-600 mt-1.5">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-electric-600 hover:bg-electric-500 disabled:opacity-65 disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-600"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="w-4 h-4" aria-hidden="true" />
                        </>
                      )}
                    </button>

                    <p className="text-xs text-slate-500">
                      Typical response within 1 business day.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
