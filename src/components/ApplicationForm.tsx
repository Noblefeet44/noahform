'use client';

import {
  useState,
  useEffect,
  useCallback,
  ChangeEvent,
  FormEvent,
} from 'react';

// ─── Types ───────────────────────────────────────────────────────────────────

type YesNo = 'yes' | 'no' | '';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  whatsapp: string;
  country: string;
  city: string;

  previousVA: YesNo;
  yearsExperience: string;

  services: string[];
  servicesOther: string;

  tools: string[];
  toolsOther: string;

  englishProficiency: string;

  hoursPerWeek: string;
  timezone: string;

  hasComputer: YesNo;
  hasInternet: YesNo;

  whyVA: string;
  portfolioUrl: string;
  linkedinUrl: string;
  additionalInfo: string;
}

type Errors = Partial<Record<keyof FormData, string>>;

// ─── Constants ────────────────────────────────────────────────────────────────

const SERVICES_LIST = [
  'Email Management',
  'Calendar Management',
  'Data Entry',
  'Customer Support',
  'Social Media Management',
  'Internet Research',
  'Appointment Scheduling',
  'Bookkeeping',
  'Graphic Design',
  'Content Writing',
  'Executive Assistance',
];

const TOOLS_LIST = [
  'Google Workspace',
  'Microsoft Office',
  'Slack',
  'Trello',
  'Asana',
  'ClickUp',
  'Notion',
  'Canva',
  'Zoom',
  'ChatGPT',
  'CRM Software',
];

const HOURS_OPTIONS = [
  '10–20 hours',
  '20–30 hours',
  '30–40 hours',
  'Full-time (40+ hours)',
];

const TIMEZONE_OPTIONS = [
  'Local Time',
  'GMT',
  'EST',
  'PST',
  'Flexible',
];

const YEARS_OPTIONS = [
  'Less than 1 year',
  '1–2 years',
  '3–5 years',
  'More than 5 years',
];

const ENGLISH_OPTIONS = ['Beginner', 'Intermediate', 'Advanced', 'Fluent'];

const REQUIRED_FIELDS: (keyof FormData)[] = [
  'fullName', 'email', 'phone', 'country', 'city',
  'previousVA', 'yearsExperience',
  'englishProficiency', 'hoursPerWeek', 'timezone',
  'hasComputer', 'hasInternet', 'whyVA',
];

const LOCAL_STORAGE_KEY = 'nf-va-form-draft';

const INITIAL_FORM: FormData = {
  fullName: '',
  email: '',
  phone: '',
  whatsapp: '',
  country: '',
  city: '',
  previousVA: '',
  yearsExperience: '',
  services: [],
  servicesOther: '',
  tools: [],
  toolsOther: '',
  englishProficiency: '',
  hoursPerWeek: '',
  timezone: '',
  hasComputer: '',
  hasInternet: '',
  whyVA: '',
  portfolioUrl: '',
  linkedinUrl: '',
  additionalInfo: '',
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="form-error" role="alert">
      <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
      </svg>
      {message}
    </p>
  );
}

function SectionHeader({ icon, title, subtitle }: { icon: string; title: string; subtitle?: string }) {
  return (
    <div className="flex items-start gap-3 mb-6">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 mt-0.5"
        style={{ background: 'linear-gradient(135deg, rgba(30,59,138,0.1), rgba(212,168,0,0.1))' }}
        aria-hidden="true"
      >
        {icon}
      </div>
      <div>
        <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>{title}</h2>
        {subtitle && <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>{subtitle}</p>}
      </div>
    </div>
  );
}

function YesNoGroup({
  name, value, onChange, error,
}: { name: string; value: YesNo; onChange: (v: YesNo) => void; error?: string }) {
  return (
    <div>
      <div className="flex gap-3" role="radiogroup">
        {(['yes', 'no'] as const).map((opt) => (
          <label
            key={opt}
            className={`custom-radio flex-1 justify-center capitalize cursor-pointer ${value === opt ? 'checked' : ''}`}
          >
            <input
              type="radio"
              name={name}
              value={opt}
              checked={value === opt}
              onChange={() => onChange(opt)}
              className="sr-only"
              aria-checked={value === opt}
            />
            {value === opt ? (
              <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <circle cx="10" cy="10" r="6" />
              </svg>
            ) : (
              <span className="w-4 h-4 rounded-full border-2 flex-shrink-0" style={{ borderColor: 'var(--input-border)' }} />
            )}
            {opt === 'yes' ? 'Yes' : 'No'}
          </label>
        ))}
      </div>
      <FieldError message={error} />
    </div>
  );
}

function CheckboxGrid({
  items, selected, onToggle, columns = 2,
}: { items: string[]; selected: string[]; onToggle: (item: string) => void; columns?: number }) {
  return (
    <div
      className="grid gap-2"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {items.map((item) => {
        const checked = selected.includes(item);
        return (
          <label
            key={item}
            className={`custom-checkbox cursor-pointer ${checked ? 'checked' : ''}`}
          >
            <input
              type="checkbox"
              checked={checked}
              onChange={() => onToggle(item)}
              className="sr-only"
              aria-checked={checked}
            />
            <span
              className="w-4 h-4 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all"
              style={{
                borderColor: checked ? '#1e3b8a' : 'var(--input-border)',
                backgroundColor: checked ? '#1e3b8a' : 'transparent',
              }}
            >
              {checked && (
                <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path d="M1 5l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-sm leading-snug">{item}</span>
          </label>
        );
      })}
    </div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────

function ProgressIndicator({ form }: { form: FormData }) {
  const filled = REQUIRED_FIELDS.filter((key) => {
    const val = form[key];
    return typeof val === 'string' ? val.trim() !== '' : Array.isArray(val) ? val.length > 0 : false;
  }).length;

  const pct = Math.round((filled / REQUIRED_FIELDS.length) * 100);

  return (
    <div className="card p-5 mb-8 sticky top-20 z-40">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          Application Progress
        </span>
        <span
          className="text-sm font-bold"
          style={{ color: pct === 100 ? '#16a34a' : '#1e3b8a' }}
        >
          {pct}%
        </span>
      </div>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${pct}%` }} role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} />
      </div>
      <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
        {pct < 100 ? `${REQUIRED_FIELDS.length - filled} required field${REQUIRED_FIELDS.length - filled !== 1 ? 's' : ''} remaining` : '✓ All required fields completed!'}
      </p>
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────────────────

interface ApplicationFormProps {
  onSubmitSuccess: () => void;
}

export default function ApplicationForm({ onSubmitSuccess }: ApplicationFormProps) {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState(false);

  // ── Auto-save / restore ──────────────────────────────────────────────────
  useEffect(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        setForm(JSON.parse(saved));
      } catch {
        // ignore corrupt data
      }
    }
  }, []);

  useEffect(() => {
    if (touched) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(form));
    }
  }, [form, touched]);

  // ── Field helpers ────────────────────────────────────────────────────────
  const setField = useCallback(<K extends keyof FormData>(key: K, value: FormData[K]) => {
    setTouched(true);
    setForm((prev) => ({ ...prev, [key]: value }));
    // Clear error on change
    setErrors((prev) => {
      if (prev[key]) {
        const next = { ...prev };
        delete next[key];
        return next;
      }
      return prev;
    });
  }, []);

  const handleText = useCallback(
    (key: keyof FormData) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setField(key, e.target.value as FormData[typeof key]);
    },
    [setField]
  );

  const toggleArrayItem = useCallback((key: 'services' | 'tools', item: string) => {
    setTouched(true);
    setForm((prev) => {
      const arr = prev[key] as string[];
      return {
        ...prev,
        [key]: arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item],
      };
    });
  }, []);

  // ── Validation ───────────────────────────────────────────────────────────
  const validate = useCallback((): Errors => {
    const errs: Errors = {};

    if (!form.fullName.trim()) errs.fullName = 'Full name is required.';
    if (!form.email.trim()) {
      errs.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim()) errs.phone = 'Phone number is required.';
    if (!form.country.trim()) errs.country = 'Country of residence is required.';
    if (!form.city.trim()) errs.city = 'City/State is required.';
    if (!form.previousVA) errs.previousVA = 'Please select an option.';
    if (!form.yearsExperience) errs.yearsExperience = 'Please select years of experience.';
    if (!form.englishProficiency) errs.englishProficiency = 'Please select your English proficiency level.';
    if (!form.hoursPerWeek) errs.hoursPerWeek = 'Please select your availability.';
    if (!form.timezone) errs.timezone = 'Please select a preferred time zone.';
    if (!form.hasComputer) errs.hasComputer = 'Please select an option.';
    if (!form.hasInternet) errs.hasInternet = 'Please select an option.';
    if (!form.whyVA.trim()) errs.whyVA = 'Please tell us why you want to work as a Virtual Assistant.';

    if (form.portfolioUrl && !/^https?:\/\/.+/.test(form.portfolioUrl)) {
      errs.portfolioUrl = 'Please enter a valid URL (starting with http:// or https://).';
    }
    if (form.linkedinUrl && !/^https?:\/\/.+/.test(form.linkedinUrl)) {
      errs.linkedinUrl = 'Please enter a valid URL (starting with http:// or https://).';
    }

    return errs;
  }, [form]);

  // ── Submit ───────────────────────────────────────────────────────────────
  const handleSubmit = useCallback(async (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      // Scroll to first error
      const firstKey = Object.keys(errs)[0];
      document.getElementById(firstKey)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    setSubmitting(true);
    try {
      // Build structured payload
      const payload = {
        personalInfo: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          whatsapp: form.whatsapp,
          country: form.country,
          city: form.city,
        },
        experience: {
          previousVA: form.previousVA,
          yearsExperience: form.yearsExperience,
        },
        services: [...form.services, ...(form.servicesOther ? [`Other: ${form.servicesOther}`] : [])],
        tools: [...form.tools, ...(form.toolsOther ? [`Other: ${form.toolsOther}`] : [])],
        englishProficiency: form.englishProficiency,
        availability: { hoursPerWeek: form.hoursPerWeek, timezone: form.timezone },
        workSetup: { hasComputer: form.hasComputer, hasInternet: form.hasInternet },
        additionalInfo: {
          whyVA: form.whyVA,
          portfolioUrl: form.portfolioUrl,
          linkedinUrl: form.linkedinUrl,
          additionalInfo: form.additionalInfo,
        },
      };

      // POST to the API route — triggers Telegram notification server-side
      const res = await fetch('/api/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.error ?? 'Submission failed. Please try again.');
      }

      localStorage.removeItem(LOCAL_STORAGE_KEY);
      onSubmitSuccess();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Submission failed. Please try again.';
      setErrors({ whyVA: message });
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } finally {
      setSubmitting(false);
    }
  }, [form, validate, onSubmitSuccess]);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div id="apply" className="max-w-3xl mx-auto px-4 sm:px-6 pb-20">
      <ProgressIndicator form={form} />

      <form onSubmit={handleSubmit} noValidate aria-label="Virtual Assistant Application Form">

        {/* ── 1. Personal Information ────────────────────────────────────── */}
        <div className="card p-6 sm:p-8 mb-6 animate-fadeInUp delay-200">
          <SectionHeader icon="👤" title="Personal Information" subtitle="Tell us a bit about yourself." />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Full Name */}
            <div className="sm:col-span-2">
              <label htmlFor="fullName" className="form-label">
                Full Name <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                autoComplete="name"
                placeholder="Jane Doe"
                value={form.fullName}
                onChange={handleText('fullName')}
                className={`form-input ${errors.fullName ? 'error' : ''}`}
                aria-required="true"
                aria-describedby={errors.fullName ? 'fullName-error' : undefined}
              />
              <FieldError message={errors.fullName} />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="form-label">
                Email Address <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                placeholder="jane@example.com"
                value={form.email}
                onChange={handleText('email')}
                className={`form-input ${errors.email ? 'error' : ''}`}
                aria-required="true"
              />
              <FieldError message={errors.email} />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="form-label">
                Phone Number <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+1 555 000 0000"
                value={form.phone}
                onChange={handleText('phone')}
                className={`form-input ${errors.phone ? 'error' : ''}`}
                aria-required="true"
              />
              <FieldError message={errors.phone} />
            </div>

            {/* WhatsApp */}
            <div>
              <label htmlFor="whatsapp" className="form-label">
                WhatsApp Number
                <span className="ml-1 text-xs font-normal" style={{ color: 'var(--text-muted)' }}>(Optional)</span>
              </label>
              <input
                id="whatsapp"
                type="tel"
                placeholder="+1 555 000 0000"
                value={form.whatsapp}
                onChange={handleText('whatsapp')}
                className="form-input"
              />
            </div>

            {/* Country */}
            <div>
              <label htmlFor="country" className="form-label">
                Country of Residence <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                id="country"
                type="text"
                autoComplete="country-name"
                placeholder="United States"
                value={form.country}
                onChange={handleText('country')}
                className={`form-input ${errors.country ? 'error' : ''}`}
                aria-required="true"
              />
              <FieldError message={errors.country} />
            </div>

            {/* City */}
            <div>
              <label htmlFor="city" className="form-label">
                City / State <span className="required" aria-hidden="true">*</span>
              </label>
              <input
                id="city"
                type="text"
                autoComplete="address-level2"
                placeholder="New York, NY"
                value={form.city}
                onChange={handleText('city')}
                className={`form-input ${errors.city ? 'error' : ''}`}
                aria-required="true"
              />
              <FieldError message={errors.city} />
            </div>
          </div>
        </div>

        {/* ── 2. Experience ──────────────────────────────────────────────── */}
        <div className="card p-6 sm:p-8 mb-6 animate-fadeInUp delay-200">
          <SectionHeader icon="💼" title="Experience" subtitle="Let us know about your background." />

          <div className="space-y-5">
            <div>
              <label className="form-label mb-2">
                Have you worked as a Virtual Assistant before? <span className="required" aria-hidden="true">*</span>
              </label>
              <YesNoGroup
                name="previousVA"
                value={form.previousVA}
                onChange={(v) => setField('previousVA', v)}
                error={errors.previousVA}
              />
            </div>

            <div>
              <label htmlFor="yearsExperience" className="form-label">
                Years of Experience <span className="required" aria-hidden="true">*</span>
              </label>
              <select
                id="yearsExperience"
                value={form.yearsExperience}
                onChange={handleText('yearsExperience')}
                className={`form-input ${errors.yearsExperience ? 'error' : ''}`}
                aria-required="true"
              >
                <option value="">Select experience level</option>
                {YEARS_OPTIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
              <FieldError message={errors.yearsExperience} />
            </div>
          </div>
        </div>

        {/* ── 3. Services ────────────────────────────────────────────────── */}
        <div className="card p-6 sm:p-8 mb-6 animate-fadeInUp delay-200">
          <SectionHeader icon="🛠️" title="Services You Can Provide" subtitle="Select all areas where you can add value." />

          <CheckboxGrid
            items={SERVICES_LIST}
            selected={form.services}
            onToggle={(item) => toggleArrayItem('services', item)}
          />

          {/* Other */}
          <div className="mt-4">
            <label className="custom-checkbox mb-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.services.includes('Other')}
                onChange={() => toggleArrayItem('services', 'Other')}
                className="sr-only"
              />
              <span
                className="w-4 h-4 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all"
                style={{
                  borderColor: form.services.includes('Other') ? '#1e3b8a' : 'var(--input-border)',
                  backgroundColor: form.services.includes('Other') ? '#1e3b8a' : 'transparent',
                }}
              >
                {form.services.includes('Other') && (
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M1 5l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className="text-sm">Other</span>
            </label>
            {form.services.includes('Other') && (
              <input
                type="text"
                placeholder="Please specify..."
                value={form.servicesOther}
                onChange={handleText('servicesOther')}
                className="form-input mt-2"
                aria-label="Other services"
              />
            )}
          </div>
        </div>

        {/* ── 4. Software & Tools ────────────────────────────────────────── */}
        <div className="card p-6 sm:p-8 mb-6 animate-fadeInUp delay-200">
          <SectionHeader icon="💻" title="Software &amp; Tools" subtitle="Select all the tools you are proficient in." />

          <CheckboxGrid
            items={TOOLS_LIST}
            selected={form.tools}
            onToggle={(item) => toggleArrayItem('tools', item)}
          />

          {/* Other */}
          <div className="mt-4">
            <label className="custom-checkbox mb-2 cursor-pointer">
              <input
                type="checkbox"
                checked={form.tools.includes('Other')}
                onChange={() => toggleArrayItem('tools', 'Other')}
                className="sr-only"
              />
              <span
                className="w-4 h-4 rounded flex-shrink-0 border-2 flex items-center justify-center transition-all"
                style={{
                  borderColor: form.tools.includes('Other') ? '#1e3b8a' : 'var(--input-border)',
                  backgroundColor: form.tools.includes('Other') ? '#1e3b8a' : 'transparent',
                }}
              >
                {form.tools.includes('Other') && (
                  <svg className="w-2.5 h-2.5 text-white" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M1 5l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className="text-sm">Other</span>
            </label>
            {form.tools.includes('Other') && (
              <input
                type="text"
                placeholder="Please specify..."
                value={form.toolsOther}
                onChange={handleText('toolsOther')}
                className="form-input mt-2"
                aria-label="Other tools"
              />
            )}
          </div>
        </div>

        {/* ── 5. English Proficiency ─────────────────────────────────────── */}
        <div className="card p-6 sm:p-8 mb-6 animate-fadeInUp delay-200">
          <SectionHeader icon="🗣️" title="English Proficiency" subtitle="Rate your spoken and written English level." />

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3" role="radiogroup" aria-label="English proficiency level">
            {ENGLISH_OPTIONS.map((opt) => (
              <label
                key={opt}
                className={`custom-radio justify-center text-center cursor-pointer ${form.englishProficiency === opt ? 'checked' : ''}`}
              >
                <input
                  type="radio"
                  name="englishProficiency"
                  value={opt}
                  checked={form.englishProficiency === opt}
                  onChange={() => setField('englishProficiency', opt)}
                  className="sr-only"
                />
                {opt}
              </label>
            ))}
          </div>
          <FieldError message={errors.englishProficiency} />
        </div>

        {/* ── 6. Availability ────────────────────────────────────────────── */}
        <div className="card p-6 sm:p-8 mb-6 animate-fadeInUp delay-200">
          <SectionHeader icon="🕐" title="Availability" subtitle="Tell us about your working hours and preferred schedule." />

          <div className="space-y-5">
            <div>
              <label className="form-label">
                How many hours can you work per week? <span className="required" aria-hidden="true">*</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" role="radiogroup">
                {HOURS_OPTIONS.map((opt) => (
                  <label
                    key={opt}
                    className={`custom-radio cursor-pointer ${form.hoursPerWeek === opt ? 'checked' : ''}`}
                  >
                    <input
                      type="radio"
                      name="hoursPerWeek"
                      value={opt}
                      checked={form.hoursPerWeek === opt}
                      onChange={() => setField('hoursPerWeek', opt)}
                      className="sr-only"
                    />
                    <span
                      className="w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                      style={{
                        borderColor: form.hoursPerWeek === opt ? '#1e3b8a' : 'var(--input-border)',
                        backgroundColor: form.hoursPerWeek === opt ? '#1e3b8a' : 'transparent',
                      }}
                    >
                      {form.hoursPerWeek === opt && <span className="w-2 h-2 rounded-full bg-white" />}
                    </span>
                    {opt}
                  </label>
                ))}
              </div>
              <FieldError message={errors.hoursPerWeek} />
            </div>

            <div>
              <label htmlFor="timezone" className="form-label">
                Preferred Working Time Zone <span className="required" aria-hidden="true">*</span>
              </label>
              <select
                id="timezone"
                value={form.timezone}
                onChange={handleText('timezone')}
                className={`form-input ${errors.timezone ? 'error' : ''}`}
                aria-required="true"
              >
                <option value="">Select time zone</option>
                {TIMEZONE_OPTIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
              <FieldError message={errors.timezone} />
            </div>
          </div>
        </div>

        {/* ── 7. Work Setup ──────────────────────────────────────────────── */}
        <div className="card p-6 sm:p-8 mb-6 animate-fadeInUp delay-200">
          <SectionHeader icon="🖥️" title="Work Setup" subtitle="Confirm your remote work equipment." />

          <div className="space-y-5">
            <div>
              <label className="form-label mb-2">
                Do you have a laptop or desktop computer? <span className="required" aria-hidden="true">*</span>
              </label>
              <YesNoGroup
                name="hasComputer"
                value={form.hasComputer}
                onChange={(v) => setField('hasComputer', v)}
                error={errors.hasComputer}
              />
            </div>

            <div>
              <label className="form-label mb-2">
                Do you have reliable internet? <span className="required" aria-hidden="true">*</span>
              </label>
              <YesNoGroup
                name="hasInternet"
                value={form.hasInternet}
                onChange={(v) => setField('hasInternet', v)}
                error={errors.hasInternet}
              />
            </div>
          </div>
        </div>

        {/* ── 8. Additional Information ──────────────────────────────────── */}
        <div className="card p-6 sm:p-8 mb-8 animate-fadeInUp delay-200">
          <SectionHeader icon="📝" title="Additional Information" subtitle="Tell us more about yourself and your motivation." />

          <div className="space-y-5">
            {/* Why VA */}
            <div>
              <label htmlFor="whyVA" className="form-label">
                Why do you want to work as a Virtual Assistant? <span className="required" aria-hidden="true">*</span>
              </label>
              <textarea
                id="whyVA"
                rows={5}
                placeholder="Tell us about your motivation, goals, and what makes you an excellent Virtual Assistant..."
                value={form.whyVA}
                onChange={handleText('whyVA')}
                className={`form-input resize-none ${errors.whyVA ? 'error' : ''}`}
                aria-required="true"
              />
              <FieldError message={errors.whyVA} />
            </div>

            {/* Portfolio URL */}
            <div>
              <label htmlFor="portfolioUrl" className="form-label">
                Portfolio Website
                <span className="ml-1 text-xs font-normal" style={{ color: 'var(--text-muted)' }}>(Optional)</span>
              </label>
              <input
                id="portfolioUrl"
                type="url"
                placeholder="https://yourportfolio.com"
                value={form.portfolioUrl}
                onChange={handleText('portfolioUrl')}
                className={`form-input ${errors.portfolioUrl ? 'error' : ''}`}
              />
              <FieldError message={errors.portfolioUrl} />
            </div>

            {/* LinkedIn */}
            <div>
              <label htmlFor="linkedinUrl" className="form-label">
                LinkedIn Profile
                <span className="ml-1 text-xs font-normal" style={{ color: 'var(--text-muted)' }}>(Optional)</span>
              </label>
              <input
                id="linkedinUrl"
                type="url"
                placeholder="https://linkedin.com/in/yourprofile"
                value={form.linkedinUrl}
                onChange={handleText('linkedinUrl')}
                className={`form-input ${errors.linkedinUrl ? 'error' : ''}`}
              />
              <FieldError message={errors.linkedinUrl} />
            </div>

            {/* Anything else */}
            <div>
              <label htmlFor="additionalInfo" className="form-label">
                Anything else you&apos;d like us to know?
                <span className="ml-1 text-xs font-normal" style={{ color: 'var(--text-muted)' }}>(Optional)</span>
              </label>
              <textarea
                id="additionalInfo"
                rows={3}
                placeholder="Any additional information you'd like to share..."
                value={form.additionalInfo}
                onChange={handleText('additionalInfo')}
                className="form-input resize-none"
              />
            </div>
          </div>
        </div>

        {/* ── Submit Button ──────────────────────────────────────────────── */}
        <div className="text-center animate-fadeInUp delay-300">
          {Object.keys(errors).length > 0 && (
            <p className="text-sm mb-4" style={{ color: '#e53e3e' }} role="alert">
              ⚠️ Please fix the errors above before submitting.
            </p>
          )}
          <button
            id="submit-application-btn"
            type="submit"
            disabled={submitting}
            className="btn-primary w-full sm:w-auto px-14 py-4 text-lg"
          >
            {submitting ? (
              <>
                <svg
                  className="animate-spin w-5 h-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" strokeLinecap="round" />
                </svg>
                Submitting Application…
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
                Submit Application
              </>
            )}
          </button>
          <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
            Your progress is automatically saved. Fields marked <span style={{ color: '#e53e3e' }}>*</span> are required.
          </p>
        </div>
      </form>
    </div>
  );
}
