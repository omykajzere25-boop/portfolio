import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AchievementsSection } from './components/AchievementsSection';
import { DigitalTeacherAvatar } from './components/DigitalTeacherAvatar';
import { FloatingInfoPanel } from './components/FloatingInfoPanel';
import { HolographicEnvironment } from './components/HolographicEnvironment';
import { PedagogicalSection } from './components/PedagogicalSection';
import { ScienceMethodSection } from './components/ScienceMethodSection';
import { TopNavBar } from './components/TopNavBar';
import {
  FLOATING_PANELS,
  TEACHER_PROFILE,
  type FloatingPanelItem,
} from './data/teacherProfile';

export default function App() {
  const [hoveredPanelId, setHoveredPanelId] = useState<FloatingPanelItem['id'] | null>(null);
  const [selectedPanelId, setSelectedPanelId] = useState<FloatingPanelItem['id'] | null>(null);
  const [isGreetingActive, setIsGreetingActive] = useState(false);
  const greetingTimerRef = useRef<number | null>(null);

  const activePanelId = hoveredPanelId ?? selectedPanelId;
  const isHighlighted = activePanelId !== null || isGreetingActive;
  const isHeadTurnActive = selectedPanelId === 'experience' || hoveredPanelId === 'experience';

  const leftPanels = FLOATING_PANELS.filter((panel) => panel.side === 'left');
  const rightPanels = FLOATING_PANELS.filter((panel) => panel.side === 'right');

  const clearGreetingTimer = () => {
    if (greetingTimerRef.current !== null) {
      window.clearTimeout(greetingTimerRef.current);
      greetingTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearGreetingTimer();
  }, []);

  const handleSelectHome = useCallback(() => {
    clearGreetingTimer();
    setSelectedPanelId(null);
    setHoveredPanelId(null);
    setIsGreetingActive(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectPanel = useCallback((id: FloatingPanelItem['id']) => {
    clearGreetingTimer();
    setIsGreetingActive(false);
    setSelectedPanelId((prev) => (prev === id ? null : id));
  }, []);

  const handleTriggerGreeting = useCallback(() => {
    clearGreetingTimer();
    setSelectedPanelId(null);
    setIsGreetingActive(true);
    greetingTimerRef.current = window.setTimeout(() => {
      setIsGreetingActive(false);
    }, 5200);
  }, []);

  const handleScrollToAchievements = useCallback(() => {
    const el = document.getElementById('achievements');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleScrollToPedagogical = useCallback(() => {
    const el = document.getElementById('pedagogical-activity');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="w-full overflow-x-hidden bg-[#EAF4FF] text-[#102552]">
      {/* SECTION 01: Locked Main Hero Page (Unchanged) */}
      <div
        id="hero"
        className="relative flex min-h-[100dvh] w-full flex-col overflow-x-hidden bg-[#EAF4FF] text-[#102552] lg:h-[100dvh] lg:overflow-hidden"
      >
        {/* Top Glass Header */}
        <TopNavBar
          selectedPanelId={selectedPanelId}
          isGreetingActive={isGreetingActive}
          onSelectHome={handleSelectHome}
          onSelectPanel={handleSelectPanel}
          onSelectAchievements={handleScrollToAchievements}
          onTriggerGreeting={handleTriggerGreeting}
        />

        {/* Full-Bleed Digital Teacher Video Stage */}
        <DigitalTeacherAvatar
          isHeadTurnActive={isHeadTurnActive}
          isHighlighted={isHighlighted}
          onActivateGreeting={handleTriggerGreeting}
        />

        {/* Ambient Holographic Overlays */}
        <HolographicEnvironment isHighlighted={isHighlighted} />

        {/* Foreground Interactive UI Overlay */}
        <main className="pointer-events-none relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-end px-4 pb-4 pt-2 sm:px-6 lg:min-h-0 lg:px-10 lg:pb-4">
          {/* Desktop Floating Translucent Info Panels */}
          <div className="hidden lg:block">
            <div className="pointer-events-auto absolute left-5 top-[44%] z-20 flex -translate-y-1/2 flex-col gap-5 xl:left-10 xl:gap-7">
              {leftPanels.map((panel) => (
                <FloatingInfoPanel
                  key={panel.id}
                  item={panel}
                  isActive={activePanelId === panel.id}
                  onHoverStart={setHoveredPanelId}
                  onHoverEnd={() => setHoveredPanelId(null)}
                  onToggleSelect={handleSelectPanel}
                  className={panel.desktopPositionClass}
                />
              ))}
            </div>

            <div className="pointer-events-auto absolute right-5 top-[46%] z-20 flex -translate-y-1/2 flex-col items-end gap-5 xl:right-10 xl:gap-7">
              {rightPanels.map((panel) => (
                <FloatingInfoPanel
                  key={panel.id}
                  item={panel}
                  isActive={activePanelId === panel.id}
                  onHoverStart={setHoveredPanelId}
                  onHoverEnd={() => setHoveredPanelId(null)}
                  onToggleSelect={handleSelectPanel}
                  className={panel.desktopPositionClass}
                />
              ))}
            </div>
          </div>

          {/* Bottom-Center Identity Glass Plinth */}
          <div className="pointer-events-auto relative z-20 mx-auto mt-2 w-full max-w-xl text-center lg:mt-0 lg:max-w-[590px]">
            <div className="prism-rim mx-auto rounded-[20px] p-[1.5px]">
              <div className="holo-glass relative overflow-hidden rounded-[18.5px] px-5 py-2.5 sm:px-6 sm:py-3">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                />

                <div className="relative z-10">
                  <p className="font-display text-[10.5px] font-semibold tracking-[0.22em] text-[#0369A1] sm:text-[11px]">
                    {TEACHER_PROFILE.subtitle}
                  </p>

                  <h1 className="font-display mt-0.5 bg-gradient-to-r from-[#0F275C] via-[#0B5FA5] to-[#5B21B6] bg-clip-text text-[clamp(1.25rem,2vw,1.9rem)] font-bold leading-tight tracking-tight text-transparent sm:whitespace-nowrap">
                    {TEACHER_PROFILE.fullName}
                  </h1>

                  <p className="mx-auto mt-1 max-w-lg text-xs leading-snug text-[#233F75] sm:text-[13px]">
                    {isGreetingActive
                      ? TEACHER_PROFILE.greetingNote
                      : TEACHER_PROFILE.welcomeMessage}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Staggered Panels Below Identity */}
          <div className="pointer-events-auto relative z-20 mt-4 grid w-full max-w-3xl self-center grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:hidden">
            {FLOATING_PANELS.map((panel, index) => (
              <FloatingInfoPanel
                key={panel.id}
                item={panel}
                isActive={activePanelId === panel.id}
                onHoverStart={setHoveredPanelId}
                onHoverEnd={() => setHoveredPanelId(null)}
                onToggleSelect={handleSelectPanel}
                className={index % 2 === 1 ? 'sm:translate-y-2' : ''}
              />
            ))}
          </div>

          {/* Bottom Subtle Scroll Indicator leading smoothly to Section 02 */}
          <footer className="pointer-events-auto relative z-30 mt-4 flex flex-col items-center justify-center lg:mt-2">
            <button
              type="button"
              onClick={handleScrollToAchievements}
              className="group inline-flex min-h-[40px] cursor-pointer flex-col items-center gap-1 rounded-2xl px-4 py-1 text-center transition-colors hover:bg-white/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70"
            >
              <span className="flex h-6 w-4 items-start justify-center rounded-full border border-cyan-500/60 bg-white/75 p-0.5 shadow-[0_4px_12px_rgba(56,189,248,0.2)]">
                <span className="animate-scroll-cue h-1.5 w-1 rounded-full bg-gradient-to-b from-[#0284C7] to-[#6D28D9]" />
              </span>
              <span className="flex items-center gap-1.5 text-xs font-medium text-[#274680] transition-colors group-hover:text-[#0F275C]">
                <span>{TEACHER_PROFILE.scrollHint}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </span>
            </button>
          </footer>
        </main>
      </div>

      {/* SECTION 02: Кәсіби жетістіктер (Interactive Awards Gallery) */}
      <AchievementsSection
        onBackToTop={handleSelectHome}
        onSelectHeroPanel={(id) => {
          handleSelectPanel(id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onTriggerGreeting={() => {
          handleTriggerGreeting();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onScrollToPedagogical={handleScrollToPedagogical}
      />

      {/* SECTION 03: Менің педагогикалық қызметім (Frosted Glass Photo Gallery) */}
      <PedagogicalSection
        onBackToTop={handleSelectHome}
        onScrollToAchievements={handleScrollToAchievements}
        onSelectHeroPanel={(id) => {
          handleSelectPanel(id);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onTriggerGreeting={() => {
          handleTriggerGreeting();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* SECTION 04: Ғылыми-әдістемелік жұмыс */}
      <ScienceMethodSection />
    </div>
  );
}
