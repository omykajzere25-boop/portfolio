import React, { useState } from 'react';
import { Menu, Sparkles, X } from 'lucide-react';
import { FLOATING_PANELS, TEACHER_PROFILE, type FloatingPanelItem } from '../data/teacherProfile';

interface TopNavBarProps {
  selectedPanelId: FloatingPanelItem['id'] | null;
  isGreetingActive: boolean;
  onSelectHome: () => void;
  onSelectPanel: (id: FloatingPanelItem['id']) => void;
  onSelectAchievements: () => void;
  onTriggerGreeting: () => void;
}

export const TopNavBar: React.FC<TopNavBarProps> = ({
  selectedPanelId,
  isGreetingActive,
  onSelectHome,
  onSelectPanel,
  onSelectAchievements,
  onTriggerGreeting,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="relative z-30 w-full px-4 pt-2.5 sm:px-6 lg:px-10 lg:pt-3">
      <div className="prism-rim mx-auto max-w-[1380px] rounded-[20px] p-[1.5px]">
        <div className="holo-glass flex items-center justify-between gap-4 rounded-[18.5px] px-4 py-2 sm:px-6 lg:gap-8 lg:py-2.5">
          {/* Zone 1: Brand Title */}
          <button
            type="button"
            onClick={() => {
              onSelectHome();
              setMobileMenuOpen(false);
            }}
            className="font-display cursor-pointer bg-gradient-to-r from-[#16346E] via-[#0284C7] to-[#6D28D9] bg-clip-text text-base font-bold tracking-[0.07em] text-transparent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70 sm:text-lg"
          >
            {TEACHER_PROFILE.brandTitle}
          </button>

          {/* Zone 2: Compact Kazakh Navigation (Desktop / Tablet) */}
          <nav
            aria-label="Негізгі мәзір"
            className="hidden items-center gap-1 md:flex lg:gap-1.5"
          >
            <button
              type="button"
              onClick={onSelectHome}
              className={`cursor-pointer rounded-xl px-3 py-2 text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70 ${
                selectedPanelId === null && !isGreetingActive
                  ? 'bg-white/85 text-[#132B60] shadow-sm'
                  : 'text-[#2C487D] hover:bg-white/60 hover:text-[#132B60]'
              }`}
            >
              Басты бет
            </button>

            {FLOATING_PANELS.map((panel) => {
              const active = selectedPanelId === panel.id;
              return (
                <button
                  key={panel.id}
                  type="button"
                  onClick={() => onSelectPanel(panel.id)}
                  className={`cursor-pointer rounded-xl px-3 py-2 text-sm font-medium transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70 ${
                    active
                      ? 'bg-white/90 text-[#0284C7] shadow-sm'
                      : 'text-[#2C487D] hover:bg-white/60 hover:text-[#132B60]'
                  }`}
                >
                  {panel.navLabel}
                </button>
              );
            })}

            <button
              type="button"
              onClick={onSelectAchievements}
              className="cursor-pointer rounded-xl px-3 py-2 text-sm font-medium text-[#2C487D] transition-all hover:bg-white/75 hover:text-[#0284C7] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70"
            >
              Жетістіктер
            </button>
          </nav>

          {/* Zone 3: Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onTriggerGreeting();
                setMobileMenuOpen(false);
              }}
              className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80 sm:min-h-[40px] sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
                isGreetingActive
                  ? 'border-cyan-300 bg-gradient-to-r from-[#0891B2] via-[#2563EB] to-[#7C3AED] text-white shadow-[0_8px_24px_rgba(8,145,178,0.34)]'
                  : 'border-white/90 bg-gradient-to-r from-white/90 via-cyan-50/90 to-violet-50/90 text-[#173673] shadow-sm hover:border-cyan-300 hover:shadow-[0_6px_18px_rgba(56,189,248,0.22)]'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{TEACHER_PROFILE.greetingButtonLabel}</span>
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Мәзірді жабу' : 'Мәзірді ашу'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/80 bg-white/75 text-[#233E73] transition-colors hover:bg-white md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70 sm:h-10 sm:w-10"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Compact Glass Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="prism-rim mx-auto mt-2 max-w-[1380px] rounded-2xl p-[1.5px] md:hidden">
          <nav
            aria-label="Мобильді мәзір"
            className="holo-glass flex flex-wrap items-center gap-2 rounded-[14.5px] p-3"
          >
            <button
              type="button"
              onClick={() => {
                onSelectHome();
                setMobileMenuOpen(false);
              }}
              className={`min-h-[44px] cursor-pointer rounded-xl px-3.5 py-2 text-sm font-medium whitespace-nowrap ${
                selectedPanelId === null
                  ? 'bg-white/90 text-[#132B60] shadow-sm'
                  : 'text-[#2C487D] hover:bg-white/60'
              }`}
            >
              Басты бет
            </button>
            {FLOATING_PANELS.map((panel) => (
              <button
                key={panel.id}
                type="button"
                onClick={() => {
                  onSelectPanel(panel.id);
                  setMobileMenuOpen(false);
                }}
                className={`min-h-[44px] cursor-pointer rounded-xl px-3.5 py-2 text-sm font-medium whitespace-nowrap ${
                  selectedPanelId === panel.id
                    ? 'bg-white/90 text-[#0284C7] shadow-sm'
                    : 'text-[#2C487D] hover:bg-white/60'
                }`}
              >
                {panel.navLabel}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                onSelectAchievements();
                setMobileMenuOpen(false);
              }}
              className="min-h-[44px] cursor-pointer rounded-xl px-3.5 py-2 text-sm font-medium text-[#0284C7] hover:bg-white/75 whitespace-nowrap"
            >
              Жетістіктер
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
