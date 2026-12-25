import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Clock,
  Sparkles,
  Star,
  Trophy,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENT_CHRONOLOGY,
  ACHIEVEMENT_COUNTERS,
  AWARD_DOCUMENTS,
  type AwardDocument,
} from '../data/achievementsData';
import {
  FLOATING_PANELS,
  TEACHER_PROFILE,
  type FloatingPanelItem,
} from '../data/teacherProfile';
import { CertificateArtwork } from './CertificateArtwork';
import { CertificateModal } from './CertificateModal';
import { ForegroundCrystals, TrophyBackdrop } from './TrophyBackdrop';

interface AchievementsSectionProps {
  onBackToTop?: () => void;
  onSelectHeroPanel?: (id: FloatingPanelItem['id']) => void;
  onTriggerGreeting?: () => void;
  onScrollToPedagogical?: () => void;
}

const COUNTER_ICONS = [Trophy, Award, Star, BarChart3];

function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  onBackToTop,
  onSelectHeroPanel,
  onTriggerGreeting,
  onScrollToPedagogical,
}) => {
  const [heroIndex, setHeroIndex] = useState(0);
  const [modalDocId, setModalDocId] = useState<string | null>(null);
  const [showChronology, setShowChronology] = useState(false);

  const total = AWARD_DOCUMENTS.length;
  const activeHeroDoc = AWARD_DOCUMENTS[heroIndex];

  const modalIndex = useMemo(() => {
    if (!modalDocId) return -1;
    return AWARD_DOCUMENTS.findIndex((d) => d.id === modalDocId);
  }, [modalDocId]);

  const modalDoc: AwardDocument | null =
    modalIndex >= 0 ? AWARD_DOCUMENTS[modalIndex] : null;

  const handleStepPrev = () => {
    setHeroIndex((prev) => (prev - 1 + total) % total);
  };

  const handleStepNext = () => {
    setHeroIndex((prev) => (prev + 1) % total);
  };

  const handleCardClick = (offset: number, index: number, docId: string) => {
    if (offset === 0) {
      setModalDocId(docId);
    } else {
      setHeroIndex(index);
    }
  };

  const handleModalPrev = () => {
    if (modalIndex < 0) return;
    const nextIdx = (modalIndex - 1 + total) % total;
    setModalDocId(AWARD_DOCUMENTS[nextIdx].id);
    setHeroIndex(nextIdx);
  };

  const handleModalNext = () => {
    if (modalIndex < 0) return;
    const nextIdx = (modalIndex + 1) % total;
    setModalDocId(AWARD_DOCUMENTS[nextIdx].id);
    setHeroIndex(nextIdx);
  };

  const handleMilestoneClick = (awardId: string) => {
    const idx = AWARD_DOCUMENTS.findIndex((d) => d.id === awardId);
    if (idx >= 0) {
      setHeroIndex(idx);
      setShowChronology(false);
    }
  };

  return (
    <section
      id="achievements"
      aria-label="Кәсіби жетістіктер галереясы"
      style={{
        backgroundImage: "url('/assets/bg.webp')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-4 pb-3 pt-2.5 sm:px-6 lg:h-[100dvh] lg:px-10 lg:pb-3 lg:pt-3"
    >
      {/* Layer 1 (z-1): Distant blurred crystals + right-sized trophy.png behind carousel */}
      <TrophyBackdrop />

      {/* Layer 2 (z-2): Floating Navbar + Header + Animated 3D Carousel + Bottom Stats Bar */}
      <div className="relative z-[2] mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between gap-1.5 lg:min-h-0 lg:gap-2">
        {/* FLOATING GLASS TOP NAVBAR */}
        <header aria-label="Бөлім навигациясы" className="w-full shrink-0">
          <div className="glass-crystal flex items-center justify-between gap-3 rounded-[18px] px-4 py-1.5 sm:px-6">
            <button
              type="button"
              onClick={onBackToTop}
              className="font-display cursor-pointer bg-gradient-to-r from-[#16346E] via-[#0284C7] to-[#6D28D9] bg-clip-text text-sm font-bold tracking-[0.07em] text-transparent whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70 sm:text-base"
            >
              {TEACHER_PROFILE.brandTitle}
            </button>

            <nav className="hidden items-center gap-1 md:flex lg:gap-1.5">
              <button
                type="button"
                onClick={onBackToTop}
                className="cursor-pointer rounded-xl px-3 py-1.5 text-sm font-medium text-[#1E3A70] transition-colors hover:bg-white/45 hover:text-[#0F275C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70"
              >
                Басты бет
              </button>

              {FLOATING_PANELS.map((panel) => (
                <button
                  key={panel.id}
                  type="button"
                  onClick={() => onSelectHeroPanel?.(panel.id)}
                  className="cursor-pointer rounded-xl px-3 py-1.5 text-sm font-medium text-[#1E3A70] transition-colors hover:bg-white/45 hover:text-[#0F275C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70"
                >
                  {panel.navLabel}
                </button>
              ))}

              <span className="glass-crystal rounded-xl bg-white/55 px-3 py-1.5 text-sm font-semibold text-[#0F275C] whitespace-nowrap shrink-0">
                Жетістіктер
              </span>

              {onScrollToPedagogical && (
                <button
                  type="button"
                  onClick={onScrollToPedagogical}
                  className="cursor-pointer rounded-xl px-3 py-1.5 text-sm font-medium text-[#1E3A70] transition-colors hover:bg-white/45 hover:text-[#0F275C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/70"
                >
                  Қызмет
                </button>
              )}
            </nav>

            <div className="flex items-center gap-2 shrink-0">
              {onTriggerGreeting && (
                <button
                  type="button"
                  onClick={onTriggerGreeting}
                  className="glass-crystal inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-semibold text-[#173673] transition-transform hover:scale-[1.02] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80 sm:px-4 sm:text-sm"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#0284C7] sm:h-4 sm:w-4" aria-hidden="true" />
                  <span>{TEACHER_PROFILE.greetingButtonLabel}</span>
                </button>
              )}
            </div>
          </div>
        </header>

        {/* TOP-LEFT HEADER: Compact height so entire section fits laptop screens cleanly */}
        <div className="shrink-0">
          <div className="max-w-xl">
            <div className="glass-crystal inline-flex items-center gap-2 rounded-full px-3 py-1">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8] to-[#2563EB] text-white shadow-sm sm:h-5 sm:w-5">
                <Star className="h-2.5 w-2.5 fill-current sm:h-3 sm:w-3" aria-hidden="true" />
              </span>
              <span className="font-display text-[11px] font-semibold tracking-wide text-[#0F2F6B] sm:text-xs">
                Кәсіби жетістіктер
              </span>
            </div>

            <h2 className="font-display mt-1.5 bg-gradient-to-r from-[#0E2863] via-[#1D4ED8] to-[#6D28D9] bg-clip-text text-[clamp(1.6rem,2.75vw,2.75rem)] font-bold leading-[1.04] tracking-tight text-transparent">
              Жетістіктерім
              <br />
              мен марапаттарым
            </h2>

            <p className="mt-1.5 max-w-md border-l-2 border-[#38BDF8] pl-3 text-xs leading-snug text-[#1E3B72] sm:text-[13.5px] lg:text-sm">
              Педагогикалық қызметім барысында алынған марапаттарым мен жетістіктерім.
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setModalDocId(activeHeroDoc.id)}
                className="glass-crystal inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-[#0F275C] transition-all duration-200 hover:scale-[1.03] hover:bg-white/55 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80 sm:px-5 sm:py-2 sm:text-sm"
              >
                <span>Толығырақ қарау</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#0284C7] sm:h-4 sm:w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setShowChronology((prev) => !prev)}
                aria-expanded={showChronology}
                className="glass-crystal inline-flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#1F3A70] transition-all hover:bg-white/55 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80 sm:px-4 sm:py-2 sm:text-sm"
              >
                <Clock className="h-3.5 w-3.5 text-[#0284C7] sm:h-4 sm:w-4" aria-hidden="true" />
                <span>Хронология</span>
              </button>
            </div>
          </div>
        </div>

        {/* CENTER: Smooth Animated 3D Page-Flip Certificate Carousel */}
        <div className="relative my-auto flex flex-col items-center">
          <div className="relative flex w-full items-center justify-center">
            {/* Left Stepper */}
            <button
              type="button"
              onClick={handleStepPrev}
              aria-label="Алдыңғы марапат"
              className="glass-crystal absolute left-0 z-40 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#15346E] transition-all hover:scale-110 hover:bg-white/60 sm:left-2 sm:h-11 sm:w-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Persistent Mounted 3D Stage so Cards Smoothly Flip/Glide Between Slots */}
            <div
              className="relative h-[230px] w-full overflow-visible sm:h-[255px] lg:h-[clamp(225px,34vh,300px)]"
              style={{ perspective: '1400px', transformStyle: 'preserve-3d' }}
            >
              {AWARD_DOCUMENTS.map((doc, idx) => {
                const offset = getCircularOffset(idx, heroIndex, total);
                const isHero = offset === 0;

                // Continuous 3D positions matching [left(-1), hero(0), right(1), farRight(2)] with smooth fly-off outside
                let translateX = '0%';
                let scale = 1;
                let rotateY = 0;
                let opacity = 1;
                let brightness = 1.05;
                let zIndex = 30;
                let pointerEvents: 'auto' | 'none' = 'auto';

                if (offset === 0) {
                  translateX = '-12%'; // slightly left of true center to balance right trophy on desktop
                  scale = 1;
                  rotateY = 0;
                  opacity = 1;
                  brightness = 1.05;
                  zIndex = 35;
                } else if (offset === -1) {
                  translateX = '-108%';
                  scale = 0.88;
                  rotateY = 18;
                  opacity = 0.86;
                  brightness = 0.95;
                  zIndex = 24;
                } else if (offset === 1) {
                  translateX = '78%';
                  scale = 0.88;
                  rotateY = -16;
                  opacity = 0.88;
                  brightness = 0.95;
                  zIndex = 25;
                } else if (offset === 2) {
                  translateX = '158%';
                  scale = 0.74;
                  rotateY = -24;
                  opacity = 0.76;
                  brightness = 0.9;
                  zIndex = 18;
                } else if (offset < -1) {
                  translateX = '-175%';
                  scale = 0.65;
                  rotateY = 32;
                  opacity = 0;
                  brightness = 0.85;
                  zIndex = 10;
                  pointerEvents = 'none';
                } else {
                  translateX = '225%';
                  scale = 0.65;
                  rotateY = -32;
                  opacity = 0;
                  brightness = 0.85;
                  zIndex = 10;
                  pointerEvents = 'none';
                }

                return (
                  <button
                    key={doc.id}
                    type="button"
                    aria-hidden={opacity === 0}
                    tabIndex={opacity === 0 ? -1 : 0}
                    onClick={() => handleCardClick(offset, idx, doc.id)}
                    aria-label={
                      isHero ? `${doc.title} — толық ашу` : `${doc.title} — таңдау`
                    }
                    style={{
                      transform: `translate3d(calc(-50% + ${translateX}), -50%, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                      opacity,
                      filter: `brightness(${brightness})`,
                      zIndex,
                      pointerEvents,
                      transition:
                        'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 460ms ease, filter 460ms ease',
                    }}
                    className={`group absolute left-1/2 top-1/2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80 ${
                      offset === 0
                        ? 'w-[74%] max-w-[330px] sm:w-[44%] sm:max-w-[345px] lg:w-[min(24vw,39vh)] max-lg:![transform:translate3d(-50%,-50%,0)_scale(1)]'
                        : offset === -1 || offset === 1
                          ? 'hidden sm:block sm:w-[40%] sm:max-w-[315px] lg:w-[min(21.5vw,35vh)]'
                          : 'hidden xl:block xl:w-[min(19vw,32vh)]'
                    }`}
                  >
                    <div
                      className={`rounded-[22px] transition-all duration-300 group-hover:scale-[1.03] ${
                        isHero
                          ? 'glass-crystal-hero p-2 sm:p-2.5'
                          : 'glass-crystal p-2'
                      }`}
                    >
                      <CertificateArtwork doc={doc} variant="card" isHero={isHero} />
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Stepper */}
            <button
              type="button"
              onClick={handleStepNext}
              aria-label="Келесі марапат"
              className="glass-crystal absolute right-0 z-40 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#15346E] transition-all hover:scale-110 hover:bg-white/60 sm:right-2 sm:h-11 sm:w-11 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Carousel Pagination Dots */}
          <div className="mt-1.5 flex items-center justify-center gap-2">
            {AWARD_DOCUMENTS.map((doc, idx) => (
              <button
                key={doc.id}
                type="button"
                aria-label={`${doc.title} (${idx + 1})`}
                onClick={() => setHeroIndex(idx)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  heroIndex === idx
                    ? 'w-7 bg-gradient-to-r from-[#0284C7] to-[#2563EB] shadow-sm'
                    : 'w-2 bg-white/75 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>

        {/* BOTTOM: Unified Glassmorphism 4-Column Stats Bar (Always visible inside laptop viewport) */}
        <div className="relative flex shrink-0 flex-col items-center gap-1.5">
          {showChronology && (
            <div
              role="region"
              aria-label="Жетістіктер хронологиясы"
              className="glass-crystal-hero absolute bottom-20 z-40 w-full max-w-5xl rounded-[24px] p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="font-display text-sm font-bold tracking-wider text-[#0F275C]">
                  ЖЕТІСТІКТЕР ХРОНОЛОГИЯСЫ
                </p>
                <button
                  type="button"
                  onClick={() => setShowChronology(false)}
                  aria-label="Хронологияны жабу"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#274680] hover:bg-white/70"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {ACHIEVEMENT_CHRONOLOGY.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleMilestoneClick(item.featuredAwardId)}
                    className="glass-crystal cursor-pointer rounded-2xl p-3.5 text-left transition-all hover:-translate-y-0.5 hover:bg-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80"
                  >
                    <p className="font-display text-xs font-bold text-[#0284C7] tabular-nums">
                      {item.year}
                    </p>
                    <p className="font-display mt-0.5 text-sm font-bold text-[#0F275C]">
                      {item.title}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-[#274680]">
                      {item.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Unified Glass 4-Column Achievement Counters Bar */}
          <div className="glass-crystal grid w-full max-w-5xl grid-cols-2 divide-y divide-white/50 rounded-[20px] sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {ACHIEVEMENT_COUNTERS.map((counter, idx) => {
              const Icon = COUNTER_ICONS[idx % COUNTER_ICONS.length];
              return (
                <div
                  key={counter.label}
                  className="flex items-center justify-start gap-2.5 px-3 py-2 sm:justify-center sm:gap-3 sm:px-4 sm:py-2.5"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8]/30 to-[#6366F1]/25 text-[#0284C7] sm:h-9 sm:w-9">
                    <Icon className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-base font-bold leading-none text-[#0F275C] tabular-nums sm:text-xl">
                      {counter.value}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium leading-tight text-[#1E3B72] sm:text-xs">
                      {counter.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Subtle Bottom Scroll Cue to Section 03 */}
          <button
            type="button"
            onClick={onScrollToPedagogical ?? (() => setShowChronology((prev) => !prev))}
            aria-label="Педагогикалық қызмет бөліміне өту"
            className="glass-crystal hidden h-5 w-3.5 cursor-pointer items-start justify-center rounded-full p-0.5 transition-transform hover:scale-110 sm:flex"
          >
            <span className="animate-scroll-cue h-1.5 w-1 rounded-full bg-gradient-to-b from-[#0284C7] to-[#6D28D9]" />
          </button>
        </div>
      </div>

      {/* Layer 3 (z-3): Foreground corner crystals */}
      <ForegroundCrystals />

      {/* Fullscreen Certificate Lightbox Modal */}
      <CertificateModal
        doc={modalDoc}
        currentIndex={modalIndex}
        totalCount={total}
        onClose={() => setModalDocId(null)}
        onPrev={handleModalPrev}
        onNext={handleModalNext}
      />
    </section>
  );
};
