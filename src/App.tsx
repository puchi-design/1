import { FileCheck2, Globe, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { InfoDrawer } from './components/InfoDrawer';
import { LowerTerraceBand } from './components/LowerTerraceBand';
import { MeridianArtwork } from './components/MeridianArtwork';
import { OnboardingCard } from './components/OnboardingCard';
import { PaymentMarks } from './components/PaymentMarks';
import { TopBar } from './components/TopBar';
import { COPY, type DrawerSection, type Locale } from './data/i18n';

function readInitialDemoFlag(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

export function App() {
  const [locale, setLocale] = useState<Locale>('zh');
  const [activeDrawer, setActiveDrawer] = useState<DrawerSection | null>(null);
  const [cardMode, setCardMode] = useState<'onboard' | 'login'>('onboard');
  const [initialDemo] = useState<boolean>(readInitialDemoFlag);

  const copy = COPY[locale];

  useEffect(() => {
    document.title = copy.metaTitle;
    document.documentElement.lang = locale === 'zh' ? 'zh-CN' : 'en';
  }, [copy.metaTitle, locale]);

  const handleToggleLocale = () => {
    setLocale((prev) => (prev === 'zh' ? 'en' : 'zh'));
  };

  const handleResetHome = () => {
    setActiveDrawer(null);
    setCardMode('onboard');
  };

  const pillarIcons = [Globe, FileCheck2, ShieldCheck];

  return (
    <div id="top" className="relative flex min-h-screen flex-col justify-between bg-[#FAF7F1] text-[#0B162C]">
      {/* Ivory backdrop, sweeping metallic arch, and brushed-gold world globe */}
      <MeridianArtwork />

      {/* Top navigation bar */}
      <TopBar
        copy={copy.nav}
        activeDrawer={activeDrawer}
        cardMode={cardMode}
        onSelectDrawer={setActiveDrawer}
        onToggleCardMode={() => setCardMode((prev) => (prev === 'onboard' ? 'login' : 'onboard'))}
        onResetHome={handleResetHome}
      />

      {/* Primary single-screen hero & onboarding stage (always sits on clean porcelain ivory) */}
      <main className="relative z-10 flex flex-1 items-center py-8 sm:py-10 lg:py-8">
        <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-10 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
          {/* Left column: Value proposition */}
          <div className="lg:col-span-6 xl:col-span-6 lg:pr-4">
            {/* Clean unboxed editorial kicker in brushed bronze-gold */}
            <p className="inline-flex items-center gap-3 text-[13px] font-semibold tracking-[0.02em] text-[#8C6A2E]">
              <span aria-hidden="true" className="h-[1.5px] w-6 bg-[#C4A265]" />
              <span>{copy.hero.kicker}</span>
            </p>

            {/* Primary midnight navy headline */}
            <h1 className="mt-5 font-display text-[clamp(2.2rem,3.85vw,3.45rem)] font-extrabold leading-[1.16] tracking-[-0.03em] text-[#0B162C] text-balance">
              {locale === 'zh' ? (
                <span className="xl:whitespace-nowrap">{copy.hero.headline}</span>
              ) : (
                <>
                  <span className="block">{copy.hero.headlineBreak1}</span>
                  <span className="block">{copy.hero.headlineBreak2}</span>
                </>
              )}
            </h1>

            {/* Subtitle */}
            <p className="mt-5 max-w-[44ch] text-[16px] leading-relaxed text-[#3D495C] sm:text-[18px]">
              {copy.hero.subtitle}
            </p>

            {/* Supported payment networks */}
            <div className="mt-8">
              <PaymentMarks label={copy.hero.paymentsLabel} />
            </div>

            {/* 3 Core value pillars separated by crisp hairline dividers */}
            <ul className="mt-8 flex w-fit max-w-full flex-wrap items-center gap-y-3 border-t border-[#0B162C]/[0.14] pt-6 text-sm font-semibold text-[#18243A]">
              {copy.hero.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx];
                return (
                  <li
                    key={pillar}
                    className={`inline-flex items-center gap-2 whitespace-nowrap ${
                      idx > 0 ? 'sm:border-l sm:border-[#0B162C]/[0.16] sm:pl-5' : ''
                    } ${idx < 2 ? 'pr-5' : ''}`}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0 text-[#0B162C]" aria-hidden="true" />
                    <span>{pillar}</span>
                  </li>
                );
              })}
            </ul>

            {/* Quiet unboxed coverage metadata */}
            <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tabular text-xs font-medium text-[#526075]">
              <span>{copy.hero.coverage[0]}</span>
              <span aria-hidden="true" className="text-[#B89352]">·</span>
              <span>{copy.hero.coverage[1]}</span>
              <span aria-hidden="true" className="text-[#B89352]">·</span>
              <span>{copy.hero.coverage[2]}</span>
            </p>
          </div>

          {/* Right column: Elevated alabaster & champagne-gold onboarding card */}
          <div className="flex justify-center lg:col-span-6 lg:justify-end xl:col-span-6">
            <OnboardingCard
              copy={copy.card}
              locale={locale}
              mode={cardMode}
              initialDemo={initialDemo}
              onModeChange={setCardMode}
              onLocaleToggle={handleToggleLocale}
            />
          </div>
        </div>
      </main>

      {/* Flow-anchored stepped slate & champagne-gold ridge footer band */}
      <LowerTerraceBand
        copyright={copy.footer.copyright}
        securityNote={copy.footer.securityNote}
      />

      {/* Slide-over detail drawer for top-bar navigation */}
      <InfoDrawer
        section={activeDrawer}
        copy={copy.drawer}
        onClose={() => setActiveDrawer(null)}
        onStartOnboarding={() => setCardMode('onboard')}
      />
    </div>
  );
}

export default App;
