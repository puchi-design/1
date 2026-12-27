import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Globe,
  Info,
  Link2,
  Loader2,
  Lock,
  Mail,
  Store,
} from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { CopyDictionary, Locale } from '../data/i18n';
import {
  generateOnboardingToken,
  maskToken,
  normalizeStoreUrl,
  validateLoginForm,
  validateOnboardingForm,
  type LoginErrors,
  type LoginValues,
  type OnboardingErrors,
  type OnboardingValues,
} from '../utils/onboarding';

interface OnboardingCardProps {
  copy: CopyDictionary['card'];
  locale: Locale;
  mode: 'onboard' | 'login';
  initialDemo?: boolean;
  onModeChange: (mode: 'onboard' | 'login') => void;
  onLocaleToggle: () => void;
}

const DEMO_VALUES: OnboardingValues = {
  storeName: 'Nova Studio',
  email: 'hello@novastudio.io',
  storeUrl: 'https://novastudio.io',
};

export function OnboardingCard({
  copy,
  locale,
  mode,
  initialDemo = false,
  onModeChange,
  onLocaleToggle,
}: OnboardingCardProps) {
  const [step, setStep] = useState<1 | 2 | 3>(initialDemo ? 3 : 1);
  const [values, setValues] = useState<OnboardingValues>(
    initialDemo ? DEMO_VALUES : { storeName: '', email: '', storeUrl: '' },
  );
  const [errors, setErrors] = useState<OnboardingErrors>({});
  const [completedChecks, setCompletedChecks] = useState<number>(initialDemo ? 3 : 0);
  const [token, setToken] = useState<string>(
    initialDemo ? generateOnboardingToken(DEMO_VALUES.storeName, DEMO_VALUES.email) : '',
  );
  const [tokenRevealed, setTokenRevealed] = useState(false);
  const [copiedTarget, setCopiedTarget] = useState<'token' | 'snippet' | null>(null);

  const [loginValues, setLoginValues] = useState<LoginValues>({ email: '', password: '' });
  const [loginErrors, setLoginErrors] = useState<LoginErrors>({});
  const [loginSubmitted, setLoginSubmitted] = useState(false);

  // Re-translate active validation messages when locale changes
  useEffect(() => {
    if (Object.keys(errors).length > 0) {
      setErrors(validateOnboardingForm(values, locale));
    }
    if (Object.keys(loginErrors).length > 0) {
      setLoginErrors(validateLoginForm(loginValues, locale));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);

  // Deterministic 3-stage verification checklist animation in Step 2
  useEffect(() => {
    if (step !== 2 || mode !== 'onboard') return;
    setCompletedChecks(0);
    const t1 = window.setTimeout(() => setCompletedChecks(1), 280);
    const t2 = window.setTimeout(() => setCompletedChecks(2), 620);
    const t3 = window.setTimeout(() => setCompletedChecks(3), 960);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [step, mode]);

  const handleFieldChange = (field: keyof OnboardingValues, next: string) => {
    setValues((prev) => ({ ...prev, [field]: next }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const handleUrlBlur = () => {
    if (!values.storeUrl.trim()) return;
    const normalized = normalizeStoreUrl(values.storeUrl);
    if (normalized !== values.storeUrl) {
      setValues((prev) => ({ ...prev, storeUrl: normalized }));
    }
  };

  const handleSubmitStep1 = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateOnboardingForm(values, locale);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    const normalizedUrl = normalizeStoreUrl(values.storeUrl);
    const cleaned: OnboardingValues = {
      storeName: values.storeName.trim(),
      email: values.email.trim(),
      storeUrl: normalizedUrl,
    };
    setValues(cleaned);
    setErrors({});
    setToken(generateOnboardingToken(cleaned.storeName, cleaned.email));
    setTokenRevealed(false);
    setStep(2);
  };

  const handleCopy = async (text: string, target: 'token' | 'snippet') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.className = 'sr-only';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedTarget(target);
    window.setTimeout(() => {
      setCopiedTarget((curr) => (curr === target ? null : curr));
    }, 1800);
  };

  const handleReset = () => {
    setValues({ storeName: '', email: '', storeUrl: '' });
    setErrors({});
    setToken('');
    setTokenRevealed(false);
    setCompletedChecks(0);
    setStep(1);
  };

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateLoginForm(loginValues, locale);
    if (Object.keys(nextErrors).length > 0) {
      setLoginErrors(nextErrors);
      return;
    }
    setLoginErrors({});
    setLoginSubmitted(true);
  };

  const progressScale = step === 1 ? 0.28 : step === 2 ? 0.64 : 1;
  const snippet = `import { Meridian } from '@meridian/sdk';\nconst client = new Meridian({\n  token: '${token ? maskToken(token) : 'mrd_live_otk_...'}',\n});\nawait client.checkout.create({\n  priceId: 'pri_pro_monthly',\n});`;

  return (
    <section
      aria-label={mode === 'onboard' ? copy.title : copy.loginTitle}
      data-testid="onboarding-card"
      data-mode={mode}
      data-step={mode === 'onboard' ? step : undefined}
      className="meridian-card-shadow relative w-full max-w-[508px] overflow-hidden rounded-2xl border border-[#C4A265]/45 bg-[#FFFEFC] p-6 sm:p-8 lg:p-9"
    >
      {/* Top champagne-gold specular sheen */}
      <div
        aria-hidden="true"
        className="meridian-gold-sheen pointer-events-none absolute inset-x-0 top-0 h-[1.5px]"
      />

      {/* Card Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-[28px] font-bold tracking-[-0.025em] text-[#0B162C] leading-tight">
            {mode === 'onboard' ? copy.title : copy.loginTitle}
          </h2>
          <p className="mt-1.5 text-sm text-[#5A6577]">
            {mode === 'onboard' ? copy.subtitle : copy.loginSubtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onLocaleToggle}
          aria-label={copy.langToggleLabel}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#0B162C]/12 bg-[#FAF7F1] px-3 text-xs font-medium text-[#1E2B42] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#C4A265] hover:bg-[#F4EFE4] cursor-pointer"
        >
          <Globe className="h-3.5 w-3.5 text-[#9C7A3C]" aria-hidden="true" />
          <span>{locale === 'zh' ? 'EN' : '中文'}</span>
        </button>
      </div>

      {mode === 'login' ? (
        <div key="login" className="animate-panel-enter mt-7">
          {loginSubmitted ? (
            <div className="rounded-xl border border-[#C4A265]/40 bg-[#FAF7F1] p-6">
              <CheckCircle2 className="h-6 w-6 text-[#8C6A2E]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-semibold text-[#0B162C]">
                {copy.loginSuccessTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">
                {copy.loginSuccessBody}
              </p>
              <p className="mt-3 font-mono-tabular text-xs font-medium text-[#0B162C]">
                {loginValues.email}
              </p>
              <button
                type="button"
                onClick={() => {
                  setLoginSubmitted(false);
                  setLoginValues({ email: '', password: '' });
                }}
                className="mt-5 inline-flex h-10 items-center gap-2 rounded-lg border border-[#0B162C]/15 bg-[#FFFEFC] px-4 text-sm font-medium text-[#0B162C] transition-colors hover:border-[#C4A265] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {copy.loginSubmit}
              </button>
            </div>
          ) : (
            <form onSubmit={handleLoginSubmit} noValidate className="space-y-4">
              <div>
                <label htmlFor="login-email" className="block text-[13px] font-semibold text-[#18243A]">
                  {copy.loginEmailLabel}
                </label>
                <div className="relative mt-2">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8699]"
                  />
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    value={loginValues.email}
                    onChange={(e) => {
                      setLoginValues((prev) => ({ ...prev, email: e.target.value }));
                      if (loginErrors.email) setLoginErrors((p) => ({ ...p, email: undefined }));
                    }}
                    placeholder={copy.loginEmailPlaceholder}
                    aria-invalid={Boolean(loginErrors.email)}
                    aria-describedby={loginErrors.email ? 'login-email-error' : undefined}
                    className={`h-11 w-full rounded-lg border bg-[#FFFEFC] pl-10 pr-3.5 text-sm text-[#0B162C] placeholder:text-[#8E98A8] transition-colors duration-150 focus:outline-none ${
                      loginErrors.email
                        ? 'border-[#C53048] focus:border-[#C53048]'
                        : 'border-[#D5DBE3] hover:border-[#9CA8B8] focus:border-[#0B162C]'
                    }`}
                  />
                </div>
                {loginErrors.email && (
                  <p id="login-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C3C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{loginErrors.email}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="login-password" className="block text-[13px] font-semibold text-[#18243A]">
                  {copy.loginPasswordLabel}
                </label>
                <div className="relative mt-2">
                  <Lock
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8699]"
                  />
                  <input
                    id="login-password"
                    type="password"
                    autoComplete="current-password"
                    value={loginValues.password}
                    onChange={(e) => {
                      setLoginValues((prev) => ({ ...prev, password: e.target.value }));
                      if (loginErrors.password) setLoginErrors((p) => ({ ...p, password: undefined }));
                    }}
                    placeholder={copy.loginPasswordPlaceholder}
                    aria-invalid={Boolean(loginErrors.password)}
                    aria-describedby={loginErrors.password ? 'login-password-error' : undefined}
                    className={`h-11 w-full rounded-lg border bg-[#FFFEFC] pl-10 pr-3.5 text-sm text-[#0B162C] placeholder:text-[#8E98A8] transition-colors duration-150 focus:outline-none ${
                      loginErrors.password
                        ? 'border-[#C53048] focus:border-[#C53048]'
                        : 'border-[#D5DBE3] hover:border-[#9CA8B8] focus:border-[#0B162C]'
                    }`}
                  />
                </div>
                {loginErrors.password && (
                  <p id="login-password-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C3C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{loginErrors.password}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0B162C] px-6 text-[15px] font-semibold text-[#FFFEFC] shadow-[0_10px_24px_-10px_rgba(11,22,44,0.55)] transition-all duration-150 hover:bg-[#15284A] cursor-pointer"
              >
                <span>{copy.loginSubmit}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          )}

          <div className="mt-6 border-t border-[#0B162C]/[0.08] pt-4 text-center">
            <button
              type="button"
              onClick={() => {
                setLoginSubmitted(false);
                onModeChange('onboard');
              }}
              className="text-xs font-medium text-[#5A6577] transition-colors hover:text-[#0B162C] cursor-pointer"
            >
              {copy.switchToOnboard}
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* 3-Step Horizontal Progress Stepper */}
          <ol aria-label="Onboarding progress" className="relative mt-7 grid grid-cols-3 gap-2">
            {/* Base track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-[15px] h-[1.5px] bg-[#E2E6EC]"
            />
            {/* Active navy track */}
            <div
              aria-hidden="true"
              style={{ transform: `scaleX(${progressScale})` }}
              className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-[15px] h-[2px] origin-left bg-[#0B162C] transition-transform duration-300 ease-out"
            />

            {copy.steps.map((label, idx) => {
              const num = (idx + 1) as 1 | 2 | 3;
              const isDone = step > num;
              const isCurrent = step === num;
              return (
                <li key={label} className="relative z-10 flex flex-col items-center text-center">
                  <span
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`flex h-8 w-8 items-center justify-center rounded-full font-mono-tabular text-xs font-semibold transition-colors duration-200 ${
                      isCurrent
                        ? 'bg-[#0B162C] text-[#FFFEFC] shadow-[0_6px_16px_-4px_rgba(11,22,44,0.45)]'
                        : isDone
                          ? 'border border-[#C4A265] bg-[#FAF4E8] text-[#8C6A2E]'
                          : 'border border-[#CBD2DC] bg-[#FFFEFC] text-[#6B7688]'
                    }`}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" /> : num}
                  </span>
                  <span
                    className={`mt-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                      isCurrent ? 'font-semibold text-[#0B162C]' : isDone ? 'text-[#8C6A2E]' : 'text-[#6B7688]'
                    }`}
                  >
                    {label}
                  </span>
                </li>
              );
            })}
          </ol>

          {/* Step 1: Store Details Form */}
          {step === 1 && (
            <form key="step1" onSubmit={handleSubmitStep1} noValidate className="animate-panel-enter mt-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="store-name" className="block text-[13px] font-semibold text-[#18243A]">
                    {copy.storeNameLabel}
                  </label>
                  <div className="relative mt-2">
                    <Store
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8699]"
                    />
                    <input
                      id="store-name"
                      type="text"
                      autoComplete="organization"
                      value={values.storeName}
                      onChange={(e) => handleFieldChange('storeName', e.target.value)}
                      placeholder={copy.storeNamePlaceholder}
                      aria-invalid={Boolean(errors.storeName)}
                      aria-describedby={errors.storeName ? 'store-name-error' : undefined}
                      className={`h-11 w-full rounded-lg border bg-[#FFFEFC] pl-10 pr-3.5 text-sm text-[#0B162C] placeholder:text-[#8E98A8] transition-colors duration-150 focus:outline-none ${
                        errors.storeName
                          ? 'border-[#C53048] focus:border-[#C53048]'
                          : 'border-[#D5DBE3] hover:border-[#9CA8B8] focus:border-[#0B162C]'
                      }`}
                    />
                  </div>
                  {errors.storeName && (
                    <p id="store-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C3C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.storeName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-[13px] font-semibold text-[#18243A]">
                    {copy.emailLabel}
                  </label>
                  <div className="relative mt-2">
                    <Mail
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8699]"
                    />
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => handleFieldChange('email', e.target.value)}
                      placeholder={copy.emailPlaceholder}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      className={`h-11 w-full rounded-lg border bg-[#FFFEFC] pl-10 pr-3.5 text-sm text-[#0B162C] placeholder:text-[#8E98A8] transition-colors duration-150 focus:outline-none ${
                        errors.email
                          ? 'border-[#C53048] focus:border-[#C53048]'
                          : 'border-[#D5DBE3] hover:border-[#9CA8B8] focus:border-[#0B162C]'
                      }`}
                    />
                  </div>
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C3C]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="store-url" className="block text-[13px] font-semibold text-[#18243A]">
                  {copy.urlLabel}
                </label>
                <div className="relative mt-2">
                  <Link2
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A8699]"
                  />
                  <input
                    id="store-url"
                    type="url"
                    inputMode="url"
                    autoComplete="url"
                    value={values.storeUrl}
                    onChange={(e) => handleFieldChange('storeUrl', e.target.value)}
                    onBlur={handleUrlBlur}
                    placeholder={copy.urlPlaceholder}
                    aria-invalid={Boolean(errors.storeUrl)}
                    aria-describedby={errors.storeUrl ? 'store-url-error' : undefined}
                    className={`h-11 w-full rounded-lg border bg-[#FFFEFC] pl-10 pr-3.5 text-sm text-[#0B162C] placeholder:text-[#8E98A8] transition-colors duration-150 focus:outline-none ${
                      errors.storeUrl
                        ? 'border-[#C53048] focus:border-[#C53048]'
                        : 'border-[#D5DBE3] hover:border-[#9CA8B8] focus:border-[#0B162C]'
                    }`}
                  />
                </div>
                {errors.storeUrl && (
                  <p id="store-url-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[#B91C3C]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.storeUrl}</span>
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#0B162C] px-6 text-[15px] font-semibold text-[#FFFEFC] shadow-[0_12px_26px_-12px_rgba(11,22,44,0.6)] transition-all duration-150 hover:bg-[#15284A] active:bg-[#081020] cursor-pointer"
              >
                <span>{copy.submit}</span>
                <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </button>

              <div className="mt-5 space-y-2 border-t border-[#0B162C]/[0.07] pt-4 text-xs leading-relaxed text-[#5F6B7E]">
                <p className="flex items-start gap-2">
                  <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7A8699]" aria-hidden="true" />
                  <span>{copy.noteToken}</span>
                </p>
                <p className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9C7A3C]" aria-hidden="true" />
                  <span>{copy.noteCompliance}</span>
                </p>
              </div>
            </form>
          )}

          {/* Step 2: Automated Verification */}
          {step === 2 && (
            <div key="step2" className="animate-panel-enter mt-7">
              <div className="border-b border-[#0B162C]/[0.08] pb-4">
                <h3 className="font-display text-base font-semibold text-[#0B162C]">
                  {copy.reviewTitle}
                </h3>
                <p className="mt-1 text-xs text-[#5A6577]">{copy.reviewSubtitle}</p>
                <dl className="mt-4 grid grid-cols-1 gap-y-2 text-xs sm:grid-cols-2 sm:gap-x-4">
                  <div>
                    <dt className="text-[#7A8699]">{copy.storeNameLabel}</dt>
                    <dd className="mt-0.5 font-semibold text-[#0B162C]">{values.storeName}</dd>
                  </div>
                  <div>
                    <dt className="text-[#7A8699]">{copy.emailLabel}</dt>
                    <dd className="mt-0.5 truncate font-medium text-[#0B162C]">{values.email}</dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="text-[#7A8699]">{copy.urlLabel}</dt>
                    <dd className="mt-0.5 truncate font-mono-tabular font-medium text-[#8C6A2E]">
                      {values.storeUrl}
                    </dd>
                  </div>
                </dl>
              </div>

              <ul className="mt-4 divide-y divide-[#0B162C]/[0.07]" aria-live="polite">
                {copy.reviewChecks.map((checkLabel, idx) => {
                  const passed = completedChecks > idx;
                  return (
                    <li key={checkLabel} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <span className={passed ? 'font-medium text-[#0B162C]' : 'text-[#5A6577]'}>
                        {checkLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0">
                        {passed ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-[#8C6A2E]" aria-hidden="true" />
                            <span className="text-[#8C6A2E]">{copy.reviewPassed}</span>
                          </>
                        ) : (
                          <>
                            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#6B7688]" aria-hidden="true" />
                            <span className="text-[#6B7688]">{copy.reviewRunning}</span>
                          </>
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-lg border border-[#0B162C]/15 bg-[#FFFEFC] px-4 text-sm font-medium text-[#1E2B42] whitespace-nowrap transition-colors hover:border-[#C4A265] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {copy.editDetails}
                </button>
                <button
                  type="button"
                  disabled={completedChecks < 3}
                  onClick={() => setStep(3)}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0B162C] px-5 text-sm font-semibold text-[#FFFEFC] whitespace-nowrap transition-all duration-150 hover:bg-[#15284A] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
                >
                  <span>{copy.proceedToToken}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Issued Token & Quickstart */}
          {step === 3 && (
            <div key="step3" className="animate-panel-enter mt-7">
              <div className="flex items-center gap-2 text-[#8C6A2E]">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="font-display text-base font-semibold text-[#0B162C]">
                  {copy.readyTitle}
                </h3>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#5A6577]">{copy.readySubtitle}</p>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-[#5A6577]">
                  <span>{copy.tokenLabel}</span>
                  <span className="truncate max-w-[200px] font-medium text-[#0B162C]">
                    {values.storeName}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-lg border border-[#C4A265]/60 bg-[#FAF7F1] px-3 py-2.5">
                  <code
                    data-testid="merchant-token"
                    className="min-w-0 flex-1 truncate font-mono-tabular text-xs font-medium text-[#0B162C]"
                  >
                    {tokenRevealed ? token : maskToken(token)}
                  </code>
                  <button
                    type="button"
                    onClick={() => setTokenRevealed((prev) => !prev)}
                    aria-label={tokenRevealed ? copy.hideToken : copy.revealToken}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#5A6577] transition-colors hover:bg-[#0B162C]/[0.06] hover:text-[#0B162C] cursor-pointer"
                  >
                    {tokenRevealed ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleCopy(token, 'token')}
                    className="inline-flex h-8 items-center gap-1 rounded-md border border-[#0B162C]/12 bg-[#FFFEFC] px-2.5 text-xs font-medium text-[#0B162C] whitespace-nowrap transition-colors hover:border-[#C4A265] cursor-pointer"
                  >
                    {copiedTarget === 'token' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8C6A2E]" aria-hidden="true" />
                        <span className="text-[#8C6A2E]">{copy.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{copy.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <div className="flex items-center justify-between text-xs text-[#5A6577]">
                  <span>{copy.snippetLabel}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(snippet, 'snippet')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#1E2B42] transition-colors hover:text-[#8C6A2E] cursor-pointer"
                  >
                    {copiedTarget === 'snippet' ? copy.copied : copy.copy}
                  </button>
                </div>
                <pre className="mt-2 overflow-x-auto rounded-lg border border-[#0B162C]/10 bg-[#0B162C] p-3 font-mono-tabular text-[11px] leading-relaxed text-[#E8E2D5]">
                  <code>{snippet}</code>
                </pre>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#0B162C]/[0.08] pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-medium text-[#5A6577] transition-colors hover:text-[#0B162C] cursor-pointer"
                >
                  {copy.resetFlow}
                </button>
                <button
                  type="button"
                  onClick={() => onModeChange('login')}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0B162C] px-4 text-xs font-semibold text-[#FFFEFC] whitespace-nowrap transition-colors hover:bg-[#15284A] cursor-pointer"
                >
                  <span>{copy.loginTitle}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
