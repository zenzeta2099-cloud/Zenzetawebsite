import React, { useEffect, useState } from 'react';
import {
  Mail,
  Phone,
  Globe,
  MapPin,
  Clock,
  CheckCircle2,
  Send,
  Headphones,
  Building2,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  Zap,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import { ContactTab, PageId } from '../types';

interface ContactPageProps {
  initialTopic?: string;
  onNavigate: (page: PageId, topic?: string) => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  productOrService: string;
  teamSize: string;
  supportSeverity: string;
  preferredTime: string;
  preferredDate: string;
  message: string;
}

const TOPIC_OPTIONS = [
  'ZenZeta ERP',
  'ZenZeta CRM',
  'ZenZeta HRM',
  'ZenZeta Analytics',
  'ZenZeta AI Studio',
  'ZenZeta Cloud',
  'ZenZeta Enterprise Suite Demo',
  'ZenZeta Enterprise Proposal',
  'Custom Enterprise Bundle',
  'Industry Automation Services',
  'Manufacturing & Industrial',
  'Healthcare & Life Sciences',
  'Retail & Omnichannel Commerce',
  'Logistics & Fleet Distribution',
  'Financial Services & FinTech',
  'Education & Public Sector',
  'AI & Predictive Analytics',
  'Cloud Ready Modernization',
  'Business Process Automation',
  'Security First Architecture',
  'Custom Software Engineering',
  'Ecosystem & API Integration',
];

const DEFAULT_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  productOrService: 'ZenZeta ERP',
  teamSize: '51 – 250 Employees',
  supportSeverity: 'Standard (Within 4 Hours)',
  preferredTime: '11:00 AM – 12:00 PM (Weekdays)',
  preferredDate: '',
  message: '',
};

const CALL_TIME_OPTIONS = [
  '09:00 AM – 11:00 AM (Weekdays)',
  '11:00 AM – 12:00 PM (Weekdays)',
  '02:00 PM – 05:00 PM (Weekdays)',
  'Flexible / Email First',
  'Urgent / Immediate Callback',
];

const CONTACT_DASHBOARD_IMG =
  '/assets/aistudio/Modern_SaaS_Contact_Dashboard_Interface_42c4b7af.png';

export const ContactPage: React.FC<ContactPageProps> = ({
  initialTopic,
  onNavigate,
}) => {
  const [dashboardImgError, setDashboardImgError] = useState(false);
  const [activeTab, setActiveTab] = useState<ContactTab>(initialTopic ? 'demo' : 'sales');
  const [form, setForm] = useState<FormState>({
    ...DEFAULT_FORM,
    productOrService: initialTopic || 'ZenZeta ERP',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (initialTopic) {
      setActiveTab('demo');
      setForm((prev) => ({ ...prev, productOrService: initialTopic }));
      setSubmittedRef(null);
      setSubmitError(null);
    }
  }, [initialTopic]);

  const updateField = <K extends keyof FormState>(field: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submitError) setSubmitError(null);
  };

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid contact number (at least 7 digits).';
    }
    if (!form.company.trim()) {
      nextErrors.company = 'Please enter your organization name.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please share a brief description (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitError(null);
    const contextLabel =
      activeTab === 'support'
        ? `[Support · ${form.supportSeverity}]`
        : activeTab === 'demo'
          ? `[Demo · ${form.teamSize}${form.preferredDate ? ` · Target: ${form.preferredDate}` : ''}]`
          : `[Sales · ${form.teamSize}]`;

    try {
      const res = await fetch('/api/service-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${form.fullName.trim()} (${form.company.trim()})`,
          email: form.email.trim(),
          serviceType: `${form.productOrService} ${contextLabel}`,
          details: `${form.message.trim()}${form.phone.trim() ? ` | Phone: ${form.phone.trim()}` : ''}${form.preferredTime ? ` | Call Window: ${form.preferredTime}` : ''}`,
        }),
      });
      const data = (await res.json()) as { ticketId?: string; error?: string };
      if (!res.ok || !data.ticketId) {
        setSubmitError(data.error || 'Unable to submit your request. Please try again.');
        return;
      }
      setSubmittedRef(data.ticketId);
      setCopiedRef(false);
    } catch {
      setSubmitError('Network error submitting your enquiry. Please email contact@zenzeta.in or try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyRef = async () => {
    if (!submittedRef) return;
    try {
      await navigator.clipboard.writeText(submittedRef);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  const handleReset = () => {
    setForm(DEFAULT_FORM);
    setErrors({});
    setSubmitError(null);
    setSubmittedRef(null);
    setCopiedRef(false);
  };

  const availableTopics = TOPIC_OPTIONS.includes(form.productOrService)
    ? TOPIC_OPTIONS
    : [form.productOrService, ...TOPIC_OPTIONS];

  return (
    <div>
      {/* 1. Contact Header */}
      <section className="bg-gradient-to-br from-[#03091E] via-[#071D49] to-[#0A2E6E] text-white py-14 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-sky-300">
              04. Contact Us · Sales, Support & Global Offices
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-balance">
              Get in Touch
            </h1>
            <p className="mt-3 text-base sm:text-lg text-slate-200 leading-relaxed">
              Let&apos;s build something great together. Reach our enterprise sales team, 24/7
              technical support desk, or book a tailored product walkthrough.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Enquiry Form & Business Details Split */}
      <section className="py-12 lg:py-16 bg-[#F4F7FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tablet & Desktop Interactive Contact Dashboard Graphic */}
          {!dashboardImgError && (
            <div className="hidden md:block relative w-full rounded-2xl overflow-hidden bg-white border border-slate-200/80 shadow-sm">
              <h2 className="sr-only">Send Us a Message &amp; Contact Information</h2>
              <img
                src={CONTACT_DASHBOARD_IMG}
                alt="ZenZeta Contact Us — Message form, Enterprise Sales Contact, 24/7 Support Desk, and Global Offices"
                referrerPolicy="no-referrer"
                onError={() => setDashboardImgError(true)}
                className="w-full h-auto block select-none"
              />

              {/* Left Card: Live Interactive Form or Confirmation Card */}
              {submittedRef ? (
                <div className="absolute left-[2.8%] top-[18.4%] w-[54.8%] h-[73.8%] rounded-3xl bg-white/98 backdrop-blur-xs p-8 flex flex-col items-center justify-center text-center space-y-4 shadow-inner">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">
                    Enquiry Received
                  </h3>
                  <p className="text-sm text-slate-600 max-w-md leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-900">{form.fullName}</span>.
                    Your {activeTab === 'support' ? 'support ticket' : 'request'} regarding{' '}
                    <span className="font-semibold text-slate-900">{form.productOrService}</span> has
                    been routed to our {activeTab === 'support' ? '24/7 engineering desk' : 'solutions team'}.
                  </p>
                  <div className="inline-flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs text-slate-600">
                    <span>
                      Reference Number:{' '}
                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        {submittedRef}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopyRef()}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-sky-400 text-slate-700 font-semibold transition-colors"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-5 py-2.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => void handleSubmit(e)} noValidate>
                  {/* Enquiry Type Tabs */}
                  <div role="tablist" aria-label="Enquiry type">
                    {[
                      {
                        id: 'sales' as ContactTab,
                        label: 'Sales Inquiry',
                        left: '3.9%',
                        width: '16.2%',
                        Icon: Zap,
                      },
                      {
                        id: 'support' as ContactTab,
                        label: 'Technical Support',
                        left: '21.0%',
                        width: '17.2%',
                        Icon: Headphones,
                      },
                      {
                        id: 'demo' as ContactTab,
                        label: 'Schedule a Demo',
                        left: '38.9%',
                        width: '17.3%',
                        Icon: Calendar,
                      },
                    ].map(({ id, label, left, width, Icon }) => {
                      const active = activeTab === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => {
                            setActiveTab(id);
                            setSubmittedRef(null);
                            setSubmitError(null);
                          }}
                          style={{ left, width }}
                          className={`absolute top-[21.0%] h-[6.3%] rounded-full flex items-center justify-center gap-1.5 text-[11px] lg:text-[13px] font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                            active
                              ? 'bg-gradient-to-r from-[#0A66FF] to-[#004FD9] text-white shadow-sm'
                              : 'bg-[#F0F6FF] text-[#0B1B3D] hover:bg-[#E2EEFF]'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{label}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Full Name Input */}
                  <input
                    type="text"
                    aria-label="Full Name"
                    value={form.fullName}
                    aria-invalid={Boolean(errors.fullName)}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Enter Your Name"
                    className={`absolute left-[4.2%] top-[35.3%] w-[26.0%] h-[4.8%] rounded-full bg-white px-4 text-[11px] lg:text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.fullName
                        ? 'ring-2 ring-red-400 focus:ring-red-500'
                        : 'focus:ring-sky-500'
                    }`}
                  />

                  {/* Work Email Input */}
                  <input
                    type="email"
                    aria-label="Work Email"
                    value={form.email}
                    aria-invalid={Boolean(errors.email)}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="you@company.com"
                    className={`absolute left-[32.0%] top-[35.3%] w-[24.3%] h-[4.8%] rounded-full bg-white px-4 text-[11px] lg:text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? 'ring-2 ring-red-400 focus:ring-red-500'
                        : 'focus:ring-sky-500'
                    }`}
                  />

                  {/* Company / Organization Input */}
                  <input
                    type="text"
                    aria-label="Company or Organization"
                    value={form.company}
                    aria-invalid={Boolean(errors.company)}
                    onChange={(e) => updateField('company', e.target.value)}
                    placeholder="Enter Your Company Name"
                    className={`absolute left-[4.2%] top-[46.8%] w-[26.0%] h-[4.8%] rounded-full bg-white px-4 text-[11px] lg:text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.company
                        ? 'ring-2 ring-red-400 focus:ring-red-500'
                        : 'focus:ring-sky-500'
                    }`}
                  />

                  {/* Phone Number Input */}
                  <input
                    type="tel"
                    aria-label="Phone Number"
                    value={form.phone}
                    aria-invalid={Boolean(errors.phone)}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+91 92818 66991"
                    className={`absolute left-[32.0%] top-[46.8%] w-[24.3%] h-[4.8%] rounded-full bg-white px-4 text-[11px] lg:text-[13px] text-slate-900 tabular-nums placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                      errors.phone
                        ? 'ring-2 ring-red-400 focus:ring-red-500'
                        : 'focus:ring-sky-500'
                    }`}
                  />

                  {/* Preferred Service Area Select */}
                  <select
                    aria-label="Preferred Service Area"
                    value={form.productOrService}
                    onChange={(e) => updateField('productOrService', e.target.value)}
                    className="absolute left-[4.2%] top-[58.3%] w-[26.0%] h-[4.8%] rounded-full bg-white px-4 text-[11px] lg:text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                  >
                    {availableTopics.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  {/* Preferred Time to Call Select */}
                  <select
                    aria-label="Preferred Time to Call"
                    value={form.preferredTime}
                    onChange={(e) => updateField('preferredTime', e.target.value)}
                    className="absolute left-[32.0%] top-[58.3%] w-[24.3%] h-[4.8%] rounded-full bg-white px-4 text-[11px] lg:text-[13px] font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
                  >
                    {CALL_TIME_OPTIONS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>

                  {/* Project Details & Requirements Textarea */}
                  <textarea
                    aria-label="Project Details and Requirements"
                    value={form.message}
                    aria-invalid={Boolean(errors.message)}
                    onChange={(e) => updateField('message', e.target.value)}
                    placeholder="Tell us about your project, requirements, or any specific needs..."
                    className={`absolute left-[4.3%] top-[70.1%] w-[52.0%] h-[10.1%] rounded-xl bg-white px-4 py-2 text-[11px] lg:text-[13px] text-slate-900 placeholder:text-slate-400 resize-none focus:outline-none focus:ring-2 ${
                      errors.message
                        ? 'ring-2 ring-red-400 focus:ring-red-500'
                        : 'focus:ring-sky-500'
                    }`}
                  />

                  {/* Inline Validation or Submission Error Bar */}
                  {(Object.keys(errors).length > 0 || submitError) && (
                    <p
                      role="alert"
                      className="absolute left-[4.3%] top-[80.4%] text-[11px] font-medium text-red-600 truncate max-w-[52%]"
                    >
                      {submitError ||
                        errors.fullName ||
                        errors.email ||
                        errors.company ||
                        errors.phone ||
                        errors.message}
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="absolute left-[4.0%] top-[83.1%] w-[20.2%] h-[6.8%] rounded-full bg-gradient-to-r from-[#0A66FF] to-[#004FD9] hover:brightness-110 disabled:opacity-60 text-white text-[11px] lg:text-[13px] font-semibold flex items-center justify-center gap-1.5 shadow-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">
                          {activeTab === 'support'
                            ? 'Submit Support Ticket'
                            : activeTab === 'demo'
                              ? 'Schedule Demo'
                              : 'Send Sales Enquiry'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </>
                    )}
                  </button>

                  {/* Privacy Policy Link */}
                  <button
                    type="button"
                    onClick={() => onNavigate('privacy')}
                    title="View Privacy Policy"
                    aria-label="Your information is safe with us — View Privacy Policy"
                    className="absolute left-[40.0%] top-[84.3%] w-[16.8%] h-[4.5%] rounded-lg hover:bg-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors cursor-pointer"
                  />
                </form>
              )}

              {/* Right Cards: Interactive Contact Links */}
              <a
                href="mailto:sales@zenzeta.in"
                title="Email sales@zenzeta.in"
                aria-label="Email Enterprise Sales at sales@zenzeta.in"
                className="absolute left-[63.5%] top-[21.8%] w-[18.0%] h-[4.2%] rounded-md hover:bg-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors"
              />
              <a
                href="tel:+919281866991"
                title="Call Enterprise Sales at +91 92818 66991"
                aria-label="Call Enterprise Sales at +91 92818 66991"
                className="absolute left-[63.5%] top-[26.6%] w-[18.0%] h-[4.2%] rounded-md hover:bg-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors"
              />
              <a
                href="mailto:contact@zenzeta.in"
                title="Email Support Desk"
                aria-label="Email 24/7 Support Desk"
                className="absolute left-[63.5%] top-[54.8%] w-[18.0%] h-[4.0%] rounded-md hover:bg-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors"
              />
              <a
                href="tel:+919281866991"
                title="Call 24/7 Support Priority Hotline"
                aria-label="Call 24/7 Support Priority Hotline +91 92818 66991"
                className="absolute left-[63.5%] top-[58.9%] w-[24.5%] h-[4.0%] rounded-md hover:bg-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors"
              />
              <a
                href="https://www.zenzeta.in"
                target="_blank"
                rel="noopener noreferrer"
                title="Visit www.zenzeta.in"
                aria-label="Visit www.zenzeta.in"
                className="absolute left-[63.5%] top-[62.9%] w-[16.0%] h-[4.0%] rounded-md hover:bg-sky-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 transition-colors"
              />
            </div>
          )}

          {/* Mobile View & Automatic Fallback Split */}
          <div
            className={`${
              dashboardImgError ? 'grid' : 'grid md:hidden'
            } grid-cols-1 lg:grid-cols-12 gap-8 items-start`}
          >
            {/* Left: Multi-mode Enquiry Form */}
            <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-sm">
              {/* Enquiry Type Tabs */}
              <div
                className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-xl mb-6"
                role="tablist"
                aria-label="Enquiry type"
              >
                {[
                  { id: 'sales' as ContactTab, label: 'Sales Enquiry' },
                  { id: 'support' as ContactTab, label: 'Technical Support' },
                  { id: 'demo' as ContactTab, label: 'Schedule Demo' },
                ].map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setSubmittedRef(null);
                        setSubmitError(null);
                      }}
                      className={`flex-1 min-w-[120px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {submittedRef ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    Enquiry Received
                  </h2>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="font-semibold text-slate-900">{form.fullName}</span>.
                    Your {activeTab === 'support' ? 'support ticket' : 'request'} regarding{' '}
                    <span className="font-semibold text-slate-900">{form.productOrService}</span> has
                    been routed to our {activeTab === 'support' ? '24/7 engineering desk' : 'solutions team'}.
                  </p>
                  <div className="inline-flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-xs text-slate-600">
                    <span>
                      Reference Number:{' '}
                      <span className="font-mono font-bold text-slate-900 tabular-nums">
                        {submittedRef}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopyRef()}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:border-sky-400 text-slate-700 font-semibold transition-colors"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition-colors"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={(e) => void handleSubmit(e)} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        value={form.fullName}
                        aria-invalid={Boolean(errors.fullName)}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Aarav Mehta"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                          errors.fullName
                            ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
                            : 'border-slate-300 focus:ring-sky-500 focus:border-sky-500'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        aria-invalid={Boolean(errors.email)}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="name@company.com"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
                            : 'border-slate-300 focus:ring-sky-500 focus:border-sky-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="company" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Company / Organization *
                      </label>
                      <input
                        id="company"
                        type="text"
                        value={form.company}
                        aria-invalid={Boolean(errors.company)}
                        onChange={(e) => updateField('company', e.target.value)}
                        placeholder="Apex Manufacturing Ltd."
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                          errors.company
                            ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
                            : 'border-slate-300 focus:ring-sky-500 focus:border-sky-500'
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-1 text-xs text-red-600">{errors.company}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={form.phone}
                        aria-invalid={Boolean(errors.phone)}
                        onChange={(e) => updateField('phone', e.target.value)}
                        placeholder="+91 9281866991"
                        className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
                            : 'border-slate-300 focus:ring-sky-500 focus:border-sky-500'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="productOrService" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Product or Service Area
                      </label>
                      <select
                        id="productOrService"
                        value={form.productOrService}
                        onChange={(e) => updateField('productOrService', e.target.value)}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                      >
                        {availableTopics.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    {activeTab === 'support' ? (
                      <div>
                        <label htmlFor="supportSeverity" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Support Severity
                        </label>
                        <select
                          id="supportSeverity"
                          value={form.supportSeverity}
                          onChange={(e) => updateField('supportSeverity', e.target.value)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                        >
                          <option value="Standard (Within 4 Hours)">Standard (Within 4 Hours)</option>
                          <option value="High (Within 1 Hour)">High (Within 1 Hour)</option>
                          <option value="Critical Production Outage (15 Mins)">Critical Production Outage (15 Mins)</option>
                        </select>
                      </div>
                    ) : (
                      <div>
                        <label htmlFor="teamSize" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Estimated Team Size
                        </label>
                        <select
                          id="teamSize"
                          value={form.teamSize}
                          onChange={(e) => updateField('teamSize', e.target.value)}
                          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                        >
                          <option value="1 – 50 Employees">1 – 50 Employees</option>
                          <option value="51 – 250 Employees">51 – 250 Employees</option>
                          <option value="251 – 1,000 Employees">251 – 1,000 Employees</option>
                          <option value="1,000+ Enterprise">1,000+ Enterprise</option>
                        </select>
                      </div>
                    )}
                  </div>

                  {activeTab === 'demo' && (
                    <div>
                      <label htmlFor="preferredDate" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Preferred Walkthrough Date (Optional)
                      </label>
                      <input
                        id="preferredDate"
                        type="date"
                        min={todayIso}
                        value={form.preferredDate}
                        onChange={(e) => updateField('preferredDate', e.target.value)}
                        className="w-full sm:w-1/2 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                  )}

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {activeTab === 'support'
                        ? 'Issue Description & Tenant Details *'
                        : 'Project Goals & Requirements *'}
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={form.message}
                      aria-invalid={Boolean(errors.message)}
                      onChange={(e) => updateField('message', e.target.value)}
                      placeholder={
                        activeTab === 'support'
                          ? 'Describe the module, error behavior, and impact on your workflow...'
                          : 'Tell us about your current systems, automation priorities, and target timeline...'
                      }
                      className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-400 focus:ring-red-500 focus:border-red-500'
                          : 'border-slate-300 focus:ring-sky-500 focus:border-sky-500'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700 flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-sky-600 hover:bg-sky-500 disabled:bg-slate-300 text-white text-sm font-semibold transition-colors whitespace-nowrap"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>
                            {activeTab === 'support'
                              ? 'Submit Support Ticket'
                              : activeTab === 'demo'
                                ? 'Request Tailored Demo'
                                : 'Send Sales Enquiry'}
                          </span>
                        </>
                      )}
                    </button>
                    <p className="text-xs text-slate-500">
                      Protected under our{' '}
                      <button
                        type="button"
                        onClick={() => onNavigate('privacy')}
                        className="text-sky-600 hover:underline font-medium"
                      >
                        Privacy Policy
                      </button>
                      .
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Sales Contact, Support Contact & Business Details */}
            <div className="lg:col-span-5 space-y-5">
              {/* Sales Contact Card */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      Enterprise Sales Contact
                    </h2>
                    <p className="text-xs text-slate-500">Licensing, custom architecture & proposals</p>
                  </div>
                </div>
                <div className="space-y-2.5 text-sm text-slate-700 pt-2">
                  <a
                    href="mailto:sales@zenzeta.in"
                    className="flex items-center gap-3 hover:text-sky-600 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>sales@zenzeta.in</span>
                  </a>
                  <a
                    href="tel:+919281866991"
                    className="flex items-center gap-3 hover:text-sky-600 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>+91 9281866991</span>
                  </a>
                  <div className="flex items-center gap-3 text-slate-600">
                    <Clock className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>Mon – Fri · 9:00 AM – 7:00 PM IST / Global Desk</span>
                  </div>
                </div>
              </div>

              {/* Technical Support Card */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display text-lg font-bold text-slate-900">
                      24/7 Support Desk
                    </h2>
                    <p className="text-xs text-slate-500">Production incident response & SRE assistance</p>
                  </div>
                </div>
                <div className="space-y-2.5 text-sm text-slate-700 pt-2">
                  <a
                    href="mailto:contact@zenzeta.in"
                    className="flex items-center gap-3 hover:text-sky-600 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>contact@zenzeta.in</span>
                  </a>
                  <a
                    href="tel:+919281866991"
                    className="flex items-center gap-3 hover:text-sky-600 transition-colors tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>+91 9281866991 (Priority Hotline)</span>
                  </a>
                  <a
                    href="https://www.zenzeta.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-slate-700 hover:text-sky-600 transition-colors"
                  >
                    <Globe className="w-4 h-4 text-sky-600 shrink-0" />
                    <span>www.zenzeta.in</span>
                  </a>
                </div>
              </div>

              {/* Business Details & Global Offices */}
              <div className="bg-[#040C22] text-white rounded-2xl border border-slate-800 p-6">
                <h2 className="font-display text-lg font-bold">
                  Business Details & Offices
                </h2>
                <p className="text-xs text-slate-300 mt-1">
                  Zen Zeta Technology Limited · ISO 27001 & SOC 2 Type II Certified
                </p>

                <div className="mt-5 space-y-4 text-xs text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Registered Office — Hyderabad</p>
                      <p className="mt-0.5 text-slate-300">
                        ZenZeta Technology Hub, Hyderabad, Telangana, India
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-white">Regional Hubs</p>
                      <p className="mt-0.5 text-slate-300">
                        Singapore (Marina Bay) · London (Canary Wharf) · San Francisco (SoMa)
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
