import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { agencyInfo } from '../data/agency';
import { BlueAsterisk } from './BrandMark';

interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  projectType: string;
  budgetRange: string;
  details: string;
}

const initialValues: ContactFormValues = {
  name: '',
  email: '',
  company: '',
  projectType: 'Website Development',
  budgetRange: 'Flexible / Let’s Discuss',
  details: '',
};

const projectTypes = [
  'Website Development',
  'Mobile App Development',
  'Custom Software & SaaS',
  'UI/UX Design',
  'AI & Automation',
  'E-commerce Development',
];

const budgetRanges = [
  'Flexible / Let’s Discuss',
  'Starter MVP ($1k – $3k)',
  'Growth Product ($3k – $8k)',
  'Full Studio Build ($8k+)',
];

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submissionState, setSubmissionState] = useState<{
    mode: 'idle' | 'api-sent' | 'mailto-prepared' | 'error';
    message: string;
  }>({ mode: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof ContactFormValues, string>> = {};
    if (!values.name.trim() || values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!values.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.details.trim() || values.details.trim().length < 10) {
      nextErrors.details = 'Please share a few details about your project (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formatSummary = () =>
    [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      `Company: ${values.company.trim() || 'Not specified'}`,
      `Project Type: ${values.projectType}`,
      `Budget Range: ${values.budgetRange}`,
      '',
      'Project Details:',
      values.details.trim(),
    ].join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    if (endpoint) {
      setSubmitting(true);
      setSubmissionState({ mode: 'idle', message: '' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) {
          throw new Error(`Server responded with ${res.status}`);
        }
        setSubmissionState({
          mode: 'api-sent',
          message: 'Your project inquiry has been transmitted to our endpoint.',
        });
        setValues(initialValues);
      } catch {
        setSubmissionState({
          mode: 'error',
          message: `We could not reach the form endpoint. You can send your inquiry directly to ${agencyInfo.email} below.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // No backend endpoint configured in static build: open real mailto draft honestly
    const subject = encodeURIComponent(
      `Project Inquiry (${values.projectType}) — ${values.name.trim()}`
    );
    const body = encodeURIComponent(formatSummary());
    window.location.href = `mailto:${agencyInfo.email}?subject=${subject}&body=${body}`;

    setSubmissionState({
      mode: 'mailto-prepared',
      message: `Your email client has been opened with a pre-filled inquiry to ${agencyInfo.email}. No server backend is connected on this static build—if your mail app didn't open, copy the formatted message below and email us directly.`,
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const inputBase =
    'w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-[13px] text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#215BFF] focus:ring-2 focus:ring-[#215BFF]/15 transition-all';

  return (
    <div className="relative">
      {/* Blue asterisk top-right accent matching reference */}
      <div className="hidden sm:block absolute -top-9 -right-9 pointer-events-none z-10">
        <BlueAsterisk size={84} />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative z-0 rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:p-9 shadow-[0_14px_40px_rgba(17,17,17,0.04)] space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-[12px] font-medium text-[#111111] mb-1.5">
              Your Name *
            </label>
            <input
              id="contact-name"
              type="text"
              value={values.name}
              onChange={(e) => {
                setValues({ ...values, name: e.target.value });
                if (errors.name) setErrors({ ...errors, name: undefined });
              }}
              placeholder="Your Name"
              className={inputBase}
            />
            {errors.name && <p className="mt-1 text-[11px] text-red-600">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="contact-email" className="block text-[12px] font-medium text-[#111111] mb-1.5">
              Your Email *
            </label>
            <input
              id="contact-email"
              type="email"
              value={values.email}
              onChange={(e) => {
                setValues({ ...values, email: e.target.value });
                if (errors.email) setErrors({ ...errors, email: undefined });
              }}
              placeholder="you@company.com"
              className={inputBase}
            />
            {errors.email && <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-company" className="block text-[12px] font-medium text-[#111111] mb-1.5">
              Company / Brand
            </label>
            <input
              id="contact-company"
              type="text"
              value={values.company}
              onChange={(e) => setValues({ ...values, company: e.target.value })}
              placeholder="Startup or Company Name"
              className={inputBase}
            />
          </div>

          <div>
            <label htmlFor="contact-type" className="block text-[12px] font-medium text-[#111111] mb-1.5">
              Project Type
            </label>
            <select
              id="contact-type"
              value={values.projectType}
              onChange={(e) => setValues({ ...values, projectType: e.target.value })}
              className={inputBase}
            >
              {projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="contact-budget" className="block text-[12px] font-medium text-[#111111] mb-1.5">
            Budget Range
          </label>
          <select
            id="contact-budget"
            value={values.budgetRange}
            onChange={(e) => setValues({ ...values, budgetRange: e.target.value })}
            className={inputBase}
          >
            {budgetRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="contact-details" className="block text-[12px] font-medium text-[#111111] mb-1.5">
            Project Details *
          </label>
          <textarea
            id="contact-details"
            rows={4}
            value={values.details}
            onChange={(e) => {
              setValues({ ...values, details: e.target.value });
              if (errors.details) setErrors({ ...errors, details: undefined });
            }}
            placeholder="Tell us about your idea, timeline, and goals..."
            className={`${inputBase} resize-y`}
          />
          {errors.details && <p className="mt-1 text-[11px] text-red-600">{errors.details}</p>}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#215BFF] text-white px-6 py-3.5 text-[13px] font-medium hover:bg-[#1A4AD9] transition-all shadow-[0_8px_22px_rgba(33,91,255,0.24)] disabled:opacity-60 cursor-pointer"
        >
          <span>{submitting ? 'Sending...' : 'Send Message'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        {submissionState.mode !== 'idle' && (
          <div
            role="status"
            className={`rounded-2xl border p-4 text-[12px] leading-relaxed space-y-3 ${
              submissionState.mode === 'error'
                ? 'border-red-200 bg-red-50 text-red-800'
                : 'border-[#215BFF]/25 bg-[#F8F9FC] text-[#111111]'
            }`}
          >
            <p>{submissionState.message}</p>
            {(submissionState.mode === 'mailto-prepared' || submissionState.mode === 'error') && (
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`mailto:${agencyInfo.email}?subject=${encodeURIComponent(
                    `Project Inquiry (${values.projectType}) — ${values.name.trim()}`
                  )}&body=${encodeURIComponent(formatSummary())}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] text-white px-3.5 py-1.5 text-[11px] font-medium hover:bg-[#215BFF] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Open Email App</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-white text-[#111111] px-3.5 py-1.5 text-[11px] font-medium hover:border-[#215BFF] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#215BFF]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied Inquiry' : 'Copy Inquiry Details'}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </form>
    </div>
  );
}
