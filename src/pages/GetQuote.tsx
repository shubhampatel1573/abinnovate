import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Copy, Mail } from 'lucide-react';
import { AnimatedHeadline } from '../components/AnimatedHeadline';
import { BlueAsterisk } from '../components/BrandMark';
import { SectionIndicator } from '../components/SectionIndicator';
import { agencyInfo } from '../data/agency';

interface QuoteState {
  projectTypes: string[];
  requirements: string;
  companyName: string;
  businessStage: string;
  budget: string;
  timeline: string;
  name: string;
  email: string;
  phone: string;
}

const initialQuote: QuoteState = {
  projectTypes: [],
  requirements: '',
  companyName: '',
  businessStage: 'Early-Stage Startup / Idea',
  budget: '$3k – $8k',
  timeline: '1 – 2 Months',
  name: '',
  email: '',
  phone: '',
};

const availableTypes = [
  'Website Development',
  'Mobile App Development',
  'Custom Software & SaaS',
  'UI/UX Design',
  'AI & Automation',
  'E-commerce Development',
];

const businessStages = [
  'Early-Stage Startup / Idea',
  'Creator / Personal Brand',
  'Growing SMB',
  'Established Company',
];

const budgetOptions = [
  'Under $1,500',
  '$1,500 – $3,000',
  '$3k – $8k',
  '$8k – $15k+',
  'Flexible / Need Guidance',
];

const timelineOptions = [
  '2 – 4 Weeks (Rapid MVP)',
  '1 – 2 Months',
  '2 – 3 Months',
  'Flexible Schedule',
];

const stepLabels = ['Project Type', 'Requirements', 'Budget & Timeline', 'Contact Details'];

export function GetQuote() {
  const [step, setStep] = useState(1);
  const [quote, setQuote] = useState<QuoteState>(initialQuote);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusInfo, setStatusInfo] = useState<{
    mode: 'idle' | 'api-sent' | 'mailto-prepared' | 'error';
    message: string;
  }>({ mode: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const toggleProjectType = (type: string) => {
    setError('');
    setQuote((prev) => ({
      ...prev,
      projectTypes: prev.projectTypes.includes(type)
        ? prev.projectTypes.filter((t) => t !== type)
        : [...prev.projectTypes, type],
    }));
  };

  const validateStep = (): boolean => {
    if (step === 1 && quote.projectTypes.length === 0) {
      setError('Please select at least one project type.');
      return false;
    }
    if (step === 2 && quote.requirements.trim().length < 12) {
      setError('Please briefly describe your website or application requirements (min 12 characters).');
      return false;
    }
    if (step === 4) {
      if (!quote.name.trim() || quote.name.trim().length < 2) {
        setError('Please enter your full name.');
        return false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.email.trim())) {
        setError('Please enter a valid email address.');
        return false;
      }
    }
    setError('');
    return true;
  };

  const nextStep = () => {
    if (!validateStep()) return;
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const prevStep = () => {
    setError('');
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const formatQuoteSummary = () =>
    [
      `Project Types: ${quote.projectTypes.join(', ')}`,
      `Company / Brand: ${quote.companyName.trim() || 'Not specified'}`,
      `Business Stage: ${quote.businessStage}`,
      `Estimated Budget: ${quote.budget}`,
      `Preferred Timeline: ${quote.timeline}`,
      '',
      `Name: ${quote.name.trim()}`,
      `Email: ${quote.email.trim()}`,
      `Phone: ${quote.phone.trim() || 'Not specified'}`,
      '',
      'Requirements:',
      quote.requirements.trim(),
    ].join('\n');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep()) return;

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

    if (endpoint) {
      setSubmitting(true);
      setStatusInfo({ mode: 'idle', message: '' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ formType: 'quote', ...quote }),
        });
        if (!res.ok) throw new Error('Submission error');
        setStatusInfo({
          mode: 'api-sent',
          message: 'Your quote request was successfully delivered to our endpoint.',
        });
      } catch {
        setStatusInfo({
          mode: 'error',
          message: `We could not reach the quote endpoint. Please email your summary directly to ${agencyInfo.email}.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const subject = encodeURIComponent(
      `Project Quote Request (${quote.projectTypes.join(', ')}) — ${quote.name.trim()}`
    );
    const body = encodeURIComponent(formatQuoteSummary());
    window.location.href = `mailto:${agencyInfo.email}?subject=${subject}&body=${body}`;

    setStatusInfo({
      mode: 'mailto-prepared',
      message: `Your email client has been opened with your complete project quote brief addressed to ${agencyInfo.email}. No server backend is connected on this static build—you can also copy your formatted brief below.`,
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatQuoteSummary());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const inputClass =
    'w-full rounded-xl border border-[#E5E7EB] bg-white px-4 py-3 text-[13px] text-[#111111] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#215BFF] focus:ring-2 focus:ring-[#215BFF]/15 transition-all';

  return (
    <section className="pt-10 sm:pt-14 lg:pt-16 pb-20 lg:pb-28 overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-start gap-6 lg:gap-10">
          <SectionIndicator
            active={`0${step}`}
            items={['01', '02', '03', '04']}
            className="pt-10 shrink-0"
          />

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Intro + Progress Summary */}
            <div className="lg:col-span-5 space-y-6">
              <AnimatedHeadline
                lines={['Get a', 'free quote.']}
                className="text-[48px] sm:text-[58px] lg:text-[66px]"
              />
              <p className="text-[13px] sm:text-[14px] text-[#333333] leading-relaxed max-w-sm">
                Tell us what you&apos;re building. Complete these four quick steps to receive a clear scope, timeline, and estimate.
              </p>

              {/* Vertical Step Progress List */}
              <div className="pt-3 space-y-3 border-t border-[#E5E7EB] max-w-xs">
                {stepLabels.map((label, idx) => {
                  const num = idx + 1;
                  const active = step === num;
                  const completed = step > num;
                  return (
                    <div key={label} className="flex items-center gap-3 text-[13px]">
                      <span
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold transition-colors ${
                          active
                            ? 'bg-[#215BFF] text-white'
                            : completed
                              ? 'bg-[#111111] text-white'
                              : 'border border-[#E5E7EB] text-[#666666]'
                        }`}
                      >
                        {completed ? <Check className="w-3.5 h-3.5" /> : `0${num}`}
                      </span>
                      <span
                        className={
                          active
                            ? 'font-semibold text-[#111111]'
                            : completed
                              ? 'text-[#111111]'
                              : 'text-[#9CA3AF]'
                        }
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Multi-Step Card */}
            <div className="lg:col-span-7 relative">
              <div className="hidden sm:block absolute -top-9 -right-9 pointer-events-none z-10">
                <BlueAsterisk size={82} />
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative z-0 rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-9 shadow-[0_14px_40px_rgba(17,17,17,0.04)] space-y-6"
              >
                {/* Progress Bar Header */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="font-semibold text-[#215BFF]">
                      Step 0{step} of 04
                    </span>
                    <span className="text-[#666666]">{stepLabels[step - 1]}</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-[#F3F4F6] overflow-hidden">
                    <div
                      className="h-full bg-[#215BFF] transition-all duration-300 rounded-full"
                      style={{ width: `${(step / 4) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Step 1: Project Type */}
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-lg font-semibold text-[#111111]">
                        What would you like to build?
                      </h2>
                      <p className="text-[13px] text-[#666666] mt-0.5">
                        Select one or more services that fit your project.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {availableTypes.map((type) => {
                        const selected = quote.projectTypes.includes(type);
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => toggleProjectType(type)}
                            className={`text-left rounded-2xl border p-4 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                              selected
                                ? 'border-[#215BFF] bg-[#215BFF]/[0.04] text-[#111111]'
                                : 'border-[#E5E7EB] bg-white text-[#333333] hover:border-[#111111]/30'
                            }`}
                          >
                            <span className="text-[13px] font-medium">{type}</span>
                            <span
                              className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                                selected
                                  ? 'bg-[#215BFF] text-white'
                                  : 'border border-[#D1D5DB]'
                              }`}
                            >
                              {selected && <Check className="w-3 h-3" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Step 2: Requirements & Business Details */}
                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-lg font-semibold text-[#111111]">
                        Requirements &amp; Business Context
                      </h2>
                      <p className="text-[13px] text-[#666666] mt-0.5">
                        Share a quick overview of your product, audience, and core features.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quote-company" className="block text-[12px] font-medium text-[#111111] mb-1.5">
                          Company or Project Name
                        </label>
                        <input
                          id="quote-company"
                          type="text"
                          value={quote.companyName}
                          onChange={(e) => setQuote({ ...quote, companyName: e.target.value })}
                          placeholder="e.g. Nova Labs"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="quote-stage" className="block text-[12px] font-medium text-[#111111] mb-1.5">
                          Business Stage
                        </label>
                        <select
                          id="quote-stage"
                          value={quote.businessStage}
                          onChange={(e) => setQuote({ ...quote, businessStage: e.target.value })}
                          className={inputClass}
                        >
                          {businessStages.map((stage) => (
                            <option key={stage} value={stage}>
                              {stage}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="quote-reqs" className="block text-[12px] font-medium text-[#111111] mb-1.5">
                        Website or Application Requirements *
                      </label>
                      <textarea
                        id="quote-reqs"
                        rows={4}
                        value={quote.requirements}
                        onChange={(e) => {
                          setQuote({ ...quote, requirements: e.target.value });
                          if (error) setError('');
                        }}
                        placeholder="Describe key pages, user flows, integrations (e.g. payments, AI, dashboard), or links for inspiration..."
                        className={`${inputClass} resize-y`}
                      />
                    </div>
                  </div>
                )}

                {/* Step 3: Budget & Timeline */}
                {step === 3 && (
                  <div className="space-y-5">
                    <div>
                      <h2 className="text-lg font-semibold text-[#111111]">
                        Estimated Budget &amp; Timeline
                      </h2>
                      <p className="text-[13px] text-[#666666] mt-0.5">
                        Helps us recommend the right architecture and phased release plan.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-[12px] font-medium text-[#111111]">Estimated Budget</p>
                      <div className="flex flex-wrap gap-2.5">
                        {budgetOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setQuote({ ...quote, budget: opt })}
                            className={`px-4 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer ${
                              quote.budget === opt
                                ? 'bg-[#111111] text-white border-[#111111]'
                                : 'bg-white text-[#333333] border-[#E5E7EB] hover:border-[#215BFF]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-[12px] font-medium text-[#111111]">Preferred Timeline</p>
                      <div className="flex flex-wrap gap-2.5">
                        {timelineOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setQuote({ ...quote, timeline: opt })}
                            className={`px-4 py-2 rounded-full text-[12px] font-medium border transition-colors cursor-pointer ${
                              quote.timeline === opt
                                ? 'bg-[#215BFF] text-white border-[#215BFF]'
                                : 'bg-white text-[#333333] border-[#E5E7EB] hover:border-[#215BFF]'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Contact Details & Review */}
                {step === 4 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="text-lg font-semibold text-[#111111]">
                        Your Contact Details
                      </h2>
                      <p className="text-[13px] text-[#666666] mt-0.5">
                        Where should we send your tailored project quote?
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="quote-name" className="block text-[12px] font-medium text-[#111111] mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="quote-name"
                          type="text"
                          value={quote.name}
                          onChange={(e) => {
                            setQuote({ ...quote, name: e.target.value });
                            if (error) setError('');
                          }}
                          placeholder="Your Name"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="quote-email" className="block text-[12px] font-medium text-[#111111] mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="quote-email"
                          type="email"
                          value={quote.email}
                          onChange={(e) => {
                            setQuote({ ...quote, email: e.target.value });
                            if (error) setError('');
                          }}
                          placeholder="you@company.com"
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="quote-phone" className="block text-[12px] font-medium text-[#111111] mb-1.5">
                        Phone / WhatsApp (Optional)
                      </label>
                      <input
                        id="quote-phone"
                        type="tel"
                        value={quote.phone}
                        onChange={(e) => setQuote({ ...quote, phone: e.target.value })}
                        placeholder="+91 ..."
                        className={inputClass}
                      />
                    </div>

                    {/* Summary Preview */}
                    <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8F9FC] p-4 text-[12px] space-y-1.5 text-[#333333]">
                      <p className="font-semibold text-[#111111]">Quote Brief Summary</p>
                      <p>
                        <span className="text-[#666666]">Scope:</span>{' '}
                        {quote.projectTypes.join(', ')}
                      </p>
                      <p>
                        <span className="text-[#666666]">Budget &amp; Timeline:</span>{' '}
                        {quote.budget} • {quote.timeline}
                      </p>
                    </div>
                  </div>
                )}

                {error && (
                  <p role="alert" className="text-[12px] text-red-600 font-medium">
                    {error}
                  </p>
                )}

                {/* Navigation Controls */}
                <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#F3F4F6]">
                  {step > 1 ? (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] px-4 py-2.5 text-[12px] font-medium text-[#111111] hover:border-[#215BFF] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Previous</span>
                    </button>
                  ) : (
                    <span className="text-[12px] text-[#9CA3AF]">Takes ~1 minute</span>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="inline-flex items-center gap-2 rounded-full bg-[#111111] text-white px-5 py-2.5 text-[13px] font-medium hover:bg-[#215BFF] transition-colors cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-full bg-[#215BFF] text-white px-6 py-2.5 text-[13px] font-medium hover:bg-[#1A4AD9] transition-colors shadow-[0_6px_18px_rgba(33,91,255,0.22)] disabled:opacity-60 cursor-pointer"
                    >
                      <span>{submitting ? 'Submitting...' : 'Submit Quote Request'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {statusInfo.mode !== 'idle' && (
                  <div
                    role="status"
                    className={`rounded-2xl border p-4 text-[12px] leading-relaxed space-y-3 ${
                      statusInfo.mode === 'error'
                        ? 'border-red-200 bg-red-50 text-red-800'
                        : 'border-[#215BFF]/25 bg-[#F8F9FC] text-[#111111]'
                    }`}
                  >
                    <p>{statusInfo.message}</p>
                    {(statusInfo.mode === 'mailto-prepared' || statusInfo.mode === 'error') && (
                      <div className="flex flex-wrap gap-2.5">
                        <a
                          href={`mailto:${agencyInfo.email}?subject=${encodeURIComponent(
                            `Project Quote Request (${quote.projectTypes.join(', ')}) — ${quote.name.trim()}`
                          )}&body=${encodeURIComponent(formatQuoteSummary())}`}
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
                          <span>{copied ? 'Copied Brief' : 'Copy Quote Brief'}</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
