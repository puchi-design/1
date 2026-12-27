import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { CopyDictionary, DrawerSection } from '../data/i18n';
import { MeridianLogo } from './MeridianLogo';

interface TopBarProps {
  copy: CopyDictionary['nav'];
  activeDrawer: DrawerSection | null;
  cardMode: 'onboard' | 'login';
  onSelectDrawer: (section: DrawerSection) => void;
  onToggleCardMode: () => void;
  onResetHome: () => void;
}

const NAV_ITEMS: Array<{
  id: DrawerSection;
  key: keyof Pick<CopyDictionary['nav'], 'products' | 'solutions' | 'docs' | 'pricing'>;
}> = [
  { id: 'products', key: 'products' },
  { id: 'solutions', key: 'solutions' },
  { id: 'docs', key: 'docs' },
  { id: 'pricing', key: 'pricing' },
];

export function TopBar({
  copy,
  activeDrawer,
  cardMode,
  onSelectDrawer,
  onToggleCardMode,
  onResetHome,
}: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (section: DrawerSection) => {
    setMobileOpen(false);
    onSelectDrawer(section);
  };

  return (
    <header className="relative z-30 w-full border-b border-[#0B162C]/[0.07] bg-[#FAF7F1]/92">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileOpen(false);
            onResetHome();
          }}
          className="whitespace-nowrap shrink-0 rounded-md py-1"
          aria-label="Meridian home"
        >
          <MeridianLogo />
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeDrawer === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-expanded={isActive}
                className={`relative py-2 text-[14px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  isActive ? 'text-[#0B162C]' : 'text-[#4A5568] hover:text-[#0B162C]'
                }`}
              >
                {copy[item.key]}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-[#C4A265] origin-left transition-transform duration-150 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (plus mobile menu trigger on small screens) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onToggleCardMode();
            }}
            className="inline-flex h-10 items-center justify-center rounded-lg border border-[#0B162C]/15 bg-[#FFFEFC] px-4 text-sm font-medium text-[#0B162C] whitespace-nowrap shrink-0 shadow-[0_1px_2px_rgba(11,22,44,0.04)] transition-colors duration-150 hover:border-[#C4A265] hover:bg-[#FAF7F1] cursor-pointer"
          >
            {cardMode === 'onboard' ? copy.login : copy.onboard}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? copy.closeMenu : copy.menuLabel}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-[#0B162C] transition-colors duration-150 hover:bg-[#0B162C]/[0.05] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="animate-panel-enter border-t border-[#0B162C]/[0.08] bg-[#FAF7F1] px-6 py-4 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className="flex h-11 items-center rounded-lg px-3 text-left text-sm font-medium text-[#1E2B42] transition-colors hover:bg-[#0B162C]/[0.05] cursor-pointer"
              >
                {copy[item.key]}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
