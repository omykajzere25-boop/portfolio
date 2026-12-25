import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  LayoutGrid,
  Monitor,
  Presentation,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  PEDAGOGICAL_BG_IMAGE,
  PEDAGOGICAL_FILTERS,
  PEDAGOGICAL_PHOTOS,
  PEDAGOGICAL_TIMELINE,
  type PedagogicalFilterId,
  type PedagogicalPhotoItem,
} from '../data/pedagogicalData';
import {
  FLOATING_PANELS,
  TEACHER_PROFILE,
  type FloatingPanelItem,
} from '../data/teacherProfile';

interface PedagogicalSectionProps {
  onBackToTop: () => void;
  onScrollToAchievements: () => void;
  onSelectHeroPanel: (id: FloatingPanelItem['id']) => void;
  onTriggerGreeting: () => void;
}

const FILTER_ICONS: Record<PedagogicalFilterId, React.ElementType> = {
  all: LayoutGrid,
  process: Monitor,
  projects: Trophy,
  'open-lessons': Star,
  tech: Layers,
  teamwork: Users,
};

const PHOTO_PILL_ICONS: Record<string, React.ElementType> = {
  'individual-work': Monitor,
  'teaching-process': Users,
  'student-projects': Code2,
  'open-lessons': Presentation,
  'digital-tech': Layers,
};

export const PedagogicalSection: React.FC<PedagogicalSectionProps> = ({
  onBackToTop,
  onScrollToAchievements,
  onSelectHeroPanel,
  onTriggerGreeting,
}) => {
  const [activeFilter, setActiveFilter] = useState<PedagogicalFilterId>('all');
  const [activeIndex, setActiveIndex] = useState(1); // Defaults to large center photo ('Сабақ беру үдерісі')
  const [modalPhoto, setModalPhoto] = useState<PedagogicalPhotoItem | null>(null);

  const visiblePhotos = useMemo(() => {
    if (activeFilter === 'all') return PEDAGOGICAL_PHOTOS;
    return PEDAGOGICAL_PHOTOS.filter((item) => item.categories.includes(activeFilter));
  }, [activeFilter]);

  const focusedPhoto = PEDAGOGICAL_PHOTOS[activeIndex];

  useEffect(() => {
    if (!modalPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setModalPhoto(null);
      } else if (e.key === 'ArrowLeft') {
        const idx = PEDAGOGICAL_PHOTOS.findIndex((p) => p.id === modalPhoto.id);
        const prev = PEDAGOGICAL_PHOTOS[(idx - 1 + PEDAGOGICAL_PHOTOS.length) % PEDAGOGICAL_PHOTOS.length];
        setModalPhoto(prev);
      } else if (e.key === 'ArrowRight') {
        const idx = PEDAGOGICAL_PHOTOS.findIndex((p) => p.id === modalPhoto.id);
        const next = PEDAGOGICAL_PHOTOS[(idx + 1) % PEDAGOGICAL_PHOTOS.length];
        setModalPhoto(next);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalPhoto]);

  const handleStepPrev = () => {
    setActiveIndex((prev) => (prev - 1 + PEDAGOGICAL_PHOTOS.length) % PEDAGOGICAL_PHOTOS.length);
  };

  const handleStepNext = () => {
    setActiveIndex((prev) => (prev + 1) % PEDAGOGICAL_PHOTOS.length);
  };

  const handleSelectPhoto = (item: PedagogicalPhotoItem) => {
    const idx = PEDAGOGICAL_PHOTOS.findIndex((p) => p.id === item.id);
    if (idx >= 0) setActiveIndex(idx);
    setModalPhoto(item);
  };

  const handleSelectTimelineNode = (linkedPhotoId: string) => {
    setActiveFilter('all');
    const idx = PEDAGOGICAL_PHOTOS.findIndex((p) => p.id === linkedPhotoId);
    if (idx >= 0) {
      setActiveIndex(idx);
    }
  };

  const renderCard = (
    item: PedagogicalPhotoItem,
    extraClass: string,
    isFocal: boolean,
    tiltClass = ''
  ) => {
    const PillIcon = PHOTO_PILL_ICONS[item.id] ?? Monitor;
    const matchesFilter =
      activeFilter === 'all' || item.categories.includes(activeFilter);

    return (
      <button
        key={item.id}
        type="button"
        onClick={() => handleSelectPhoto(item)}
        aria-label={`${item.label} — толық ашу`}
        className={`gallery-card-frame group relative overflow-hidden rounded-[22px] p-1.5 text-left transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80 ${extraClass} ${tiltClass} ${
          matchesFilter
            ? isFocal
              ? 'opacity-100 brightness-105 ring-2 ring-cyan-300/80'
              : 'opacity-95 hover:opacity-100 hover:-translate-y-1'
            : 'opacity-45 grayscale-[30%] hover:opacity-80'
        }`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-[16px] bg-white/40">
          <img
            src={item.imageSrc}
            alt={item.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />

          {/* Subtle bottom scrim to anchor white pill cleanly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-900/25 via-transparent to-transparent"
          />

          {/* Optional Top-Right Highlight Badge */}
          {item.badgeText && (
            <span className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-amber-200/90 bg-white/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#92400E] shadow-sm backdrop-blur-md">
              <Star className="h-3 w-3 fill-amber-400 text-amber-500" aria-hidden="true" />
              <span>{item.badgeText}</span>
            </span>
          )}

          {/* Crisp White Pill Caption at Bottom */}
          <span className="absolute bottom-2 left-2 inline-flex max-w-[calc(100%-1rem)] items-center gap-1 rounded-full border border-white/95 bg-white/90 px-2 py-1 text-[10px] font-semibold text-[#122D66] shadow-[0_6px_18px_rgba(15,39,92,0.16)] backdrop-blur-md xl:bottom-2.5 xl:left-2.5 xl:gap-2 xl:px-3 xl:py-1.5 xl:text-[12.5px]">
            <PillIcon className="h-3.5 w-3.5 shrink-0 text-[#0284C7]" aria-hidden="true" />
            <span className="truncate">{item.label}</span>
          </span>
        </div>
      </button>
    );
  };

  return (
    <section
      id="pedagogical-activity"
      aria-label="Менің педагогикалық қызметім"
      style={{
        backgroundImage: `url('${PEDAGOGICAL_BG_IMAGE}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden px-4 pb-3 pt-3 sm:px-6 lg:h-[100dvh] lg:px-10 lg:pb-3.5 lg:pt-3.5"
    >
      {/* Pure UI Overlay Layer (No SVG cubes/waves/spheres — everything rendered by bg.png) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-between gap-2.5 lg:min-h-0">
        {/* 1. FLOATING FROSTED GLASS TOP NAVBAR */}
        <header aria-label="Қызмет бөлімінің навигациясы" className="w-full">
          <div className="gallery-glass-panel flex items-center justify-between gap-3 rounded-[20px] px-4 py-2 sm:px-6">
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
                className="cursor-pointer rounded-xl px-3 py-1.5 text-sm font-medium text-[#1E3A70] transition-colors hover:bg-white/55 hover:text-[#0F275C] whitespace-nowrap shrink-0"
              >
                Басты бет
              </button>

              {FLOATING_PANELS.map((panel) => (
                <button
                  key={panel.id}
                  type="button"
                  onClick={() => onSelectHeroPanel(panel.id)}
                  className="cursor-pointer rounded-xl px-3 py-1.5 text-sm font-medium text-[#1E3A70] transition-colors hover:bg-white/55 hover:text-[#0F275C] whitespace-nowrap shrink-0"
                >
                  {panel.navLabel}
                </button>
              ))}

              <button
                type="button"
                onClick={onScrollToAchievements}
                className="cursor-pointer rounded-xl px-3 py-1.5 text-sm font-medium text-[#1E3A70] transition-colors hover:bg-white/55 hover:text-[#0F275C] whitespace-nowrap shrink-0"
              >
                Жетістіктер
              </button>

              <span className="rounded-xl border border-white/85 bg-white/75 px-3 py-1.5 text-sm font-semibold text-[#0F275C] shadow-sm whitespace-nowrap shrink-0">
                Қызмет
              </span>
            </nav>

            <button
              type="button"
              onClick={onTriggerGreeting}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl border border-white/85 bg-white/70 px-3 py-1.5 text-xs font-semibold text-[#173673] shadow-sm transition-transform hover:scale-[1.02] hover:bg-white/90 whitespace-nowrap shrink-0 sm:px-4 sm:text-sm"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#0284C7] sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{TEACHER_PROFILE.greetingButtonLabel}</span>
            </button>
          </div>
        </header>

        {/* 2. TOP HEADER ROW: Badge + Title + Subtitle (Left) & Tilted Glass Plaque (Right) */}
        <div className="flex items-start justify-between gap-4">
          <div className="max-w-xl">
            <div className="gallery-glass-panel inline-flex items-center gap-2 rounded-full px-3.5 py-1.5">
              <span className="flex h-5 w-5 items-center justify-center rounded-md bg-gradient-to-br from-[#38BDF8] to-[#2563EB] text-white shadow-sm">
                <ImageIcon className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="font-display text-xs font-semibold tracking-wide text-[#0F2F6B]">
                Педагогикалық қызмет нәтижелері
              </span>
            </div>

            <h2 className="font-display mt-2 bg-gradient-to-r from-[#0E2863] via-[#1D4ED8] to-[#6D28D9] bg-clip-text text-[clamp(1.75rem,3.1vw,2.75rem)] font-bold leading-[1.06] tracking-tight text-transparent">
              Менің педагогикалық
              <br />
              қызметім
            </h2>

            <p className="mt-2 max-w-md border-l-2 border-[#38BDF8] pl-3 text-sm leading-snug text-[#1E3B72] sm:text-[15px]">
              Оқушылармен жұмыс істеу, білім беру процесін жаңашыл әдістермен ұйымдастыру тәжірибем.
            </p>
          </div>

          {/* Tilted HTML Glass Plaque on Top Right */}
          <div className="hidden pr-4 pt-2 sm:block lg:pr-8">
            <div
              style={{ transform: 'rotate(8deg)' }}
              className="gallery-glass-panel flex w-[210px] flex-col items-center rounded-[22px] px-5 py-4 text-center lg:w-[232px]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#38BDF8]/25 to-[#6366F1]/25 text-[#1D4ED8] shadow-inner">
                <GraduationCap className="h-7 w-7" aria-hidden="true" />
              </span>
              <p className="font-display mt-2 text-sm font-bold leading-snug text-[#163675] lg:text-[15px]">
                Білім —
                <br />
                болашақтың кілті
              </p>
            </div>
          </div>
        </div>

        {/* 3. FILTER BUTTONS ROW */}
        <div
          role="tablist"
          aria-label="Қызмет бағыттары бойынша сүзгі"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {PEDAGOGICAL_FILTERS.map((tab) => {
            const Icon = FILTER_ICONS[tab.id];
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80 sm:px-4 sm:py-2 sm:text-[13px] ${
                  isActive
                    ? 'border border-cyan-300/90 bg-gradient-to-r from-[#0EA5E9] via-[#2563EB] to-[#6366F1] text-white shadow-[0_10px_24px_rgba(37,99,235,0.34)]'
                    : 'gallery-glass-panel text-[#173673] hover:bg-white/75'
                }`}
              >
                <Icon
                  className={`h-3.5 w-3.5 ${isActive ? 'text-white' : 'text-[#0284C7]'}`}
                  aria-hidden="true"
                />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* 4. 5-CARD ASYMMETRIC FROSTED GLASS PHOTO GALLERY */}
        <div className="relative my-auto flex flex-col items-center">
          <div className="flex w-full items-center justify-center gap-2 sm:gap-3">
            {/* Left Arrow */}
            <button
              type="button"
              onClick={handleStepPrev}
              aria-label="Алдыңғы фото"
              className="gallery-glass-panel z-20 hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#15346E] transition-transform hover:scale-110 hover:bg-white/75 sm:inline-flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Desktop 5-Card Composition Matching Reference Mockup */}
            {activeFilter === 'all' ? (
              <div
                className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:flex lg:h-[clamp(220px,35vh,325px)] lg:items-center lg:gap-3"
                style={{ perspective: '1400px' }}
              >
                {/* Slot 1: Left Photo Card */}
                {renderCard(
                  PEDAGOGICAL_PHOTOS[0],
                  'aspect-[4/3] w-full lg:aspect-auto lg:h-[78%] lg:w-[20%]',
                  focusedPhoto.id === PEDAGOGICAL_PHOTOS[0].id,
                  'lg:[transform:rotateY(10deg)]'
                )}

                {/* Slot 2: Large Center-Left Hero Photo Card */}
                {renderCard(
                  PEDAGOGICAL_PHOTOS[1],
                  'aspect-[4/3] w-full sm:col-span-2 lg:col-span-1 lg:aspect-auto lg:h-[96%] lg:w-[34%]',
                  focusedPhoto.id === PEDAGOGICAL_PHOTOS[1].id,
                  'lg:scale-[1.01]'
                )}

                {/* Slot 3 & 4: Stacked Pair */}
                <div className="grid grid-cols-2 gap-3 sm:col-span-2 lg:flex lg:h-[92%] lg:w-[23%] lg:flex-col lg:gap-3">
                  {renderCard(
                    PEDAGOGICAL_PHOTOS[2],
                    'aspect-[4/3] w-full lg:aspect-auto lg:flex-1',
                    focusedPhoto.id === PEDAGOGICAL_PHOTOS[2].id
                  )}
                  {renderCard(
                    PEDAGOGICAL_PHOTOS[3],
                    'aspect-[4/3] w-full lg:aspect-auto lg:flex-1',
                    focusedPhoto.id === PEDAGOGICAL_PHOTOS[3].id
                  )}
                </div>

                {/* Slot 5: Right Photo Card */}
                {renderCard(
                  PEDAGOGICAL_PHOTOS[4],
                  'aspect-[4/3] w-full sm:col-span-2 lg:col-span-1 lg:aspect-auto lg:h-[78%] lg:w-[20%]',
                  focusedPhoto.id === PEDAGOGICAL_PHOTOS[4].id,
                  'lg:[transform:rotateY(-10deg)]'
                )}
              </div>
            ) : (
              /* Filtered Responsive Grid View */
              <div className="grid w-full max-w-4xl grid-cols-1 gap-3 sm:grid-cols-2 lg:h-[305px] lg:items-center xl:h-[330px]">
                {visiblePhotos.map((item) =>
                  renderCard(
                    item,
                    'aspect-[4/3] w-full lg:aspect-auto lg:h-[90%]',
                    true
                  )
                )}
              </div>
            )}

            {/* Right Arrow */}
            <button
              type="button"
              onClick={handleStepNext}
              aria-label="Келесі фото"
              className="gallery-glass-panel z-20 hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#15346E] transition-transform hover:scale-110 hover:bg-white/75 sm:inline-flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Centered Carousel Pagination Dots */}
          <div className="mt-2.5 flex items-center justify-center gap-2">
            {PEDAGOGICAL_PHOTOS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-label={`${item.label} (${idx + 1})`}
                onClick={() => {
                  setActiveFilter('all');
                  setActiveIndex(idx);
                }}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  activeIndex === idx
                    ? 'w-7 bg-gradient-to-r from-[#0284C7] to-[#2563EB] shadow-sm'
                    : 'w-2 bg-white/75 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 5. BOTTOM FROSTED GLASS TIMELINE BAR (2021–2025) */}
        <div className="flex flex-col items-center gap-2">
          <div className="gallery-glass-panel flex w-full max-w-6xl flex-col items-start gap-4 rounded-[22px] px-4 py-3 sm:px-6 lg:flex-row lg:items-center lg:gap-6">
            {/* Timeline Left Title */}
            <div className="flex shrink-0 items-center gap-3 lg:border-r lg:border-white/70 lg:pr-6">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#38BDF8]/25 to-[#6366F1]/25 text-[#0284C7]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="font-display text-sm font-bold leading-tight text-[#0F275C]">
                Педагогикалық
                <br />
                тәжірибе жылнамасы
              </p>
            </div>

            {/* Horizontal Track with 2021–2025 Nodes */}
            <div className="relative grid w-full flex-1 grid-cols-2 gap-3 sm:grid-cols-5 sm:gap-2">
              {/* Connecting Horizontal Glowing Line (Desktop/Tablet) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[10%] right-[10%] top-[10px] hidden h-[2px] rounded-full bg-gradient-to-r from-cyan-300/75 via-white to-indigo-300/75 sm:block"
              />

              {PEDAGOGICAL_TIMELINE.map((node) => {
                const isSelected = focusedPhoto.id === node.linkedPhotoId;
                return (
                  <button
                    key={node.year}
                    type="button"
                    onClick={() => handleSelectTimelineNode(node.linkedPhotoId)}
                    className="group relative z-10 flex cursor-pointer flex-col items-start text-left transition-transform hover:-translate-y-0.5 sm:items-center sm:text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80"
                  >
                    <span
                      className={`mb-1 flex h-5 w-5 items-center justify-center rounded-full border-2 transition-all ${
                        isSelected
                          ? 'border-white bg-[#0284C7] shadow-[0_0_12px_rgba(2,132,199,0.65)] scale-110'
                          : 'border-white/90 bg-cyan-400/85 group-hover:bg-[#0284C7]'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>
                    <span className="font-display text-xs font-bold text-[#0F275C] tabular-nums sm:text-[13px]">
                      {node.year}
                    </span>
                    <span className="text-[11px] font-medium leading-tight text-[#274680]">
                      {node.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Subtle Return-to-Top Cue */}
          <button
            type="button"
            onClick={onBackToTop}
            aria-label="Басты бетке қайту"
            className="gallery-glass-panel inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-[#15346E] transition-transform hover:scale-110"
          >
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* FULLSCREEN LIGHTBOX MODAL FOR SELECTED PHOTO */}
      {modalPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalPhoto.label}
          onClick={() => setModalPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F275C]/30 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="gallery-glass-panel relative w-full max-w-4xl overflow-hidden rounded-[26px] bg-white/80 p-4 sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#0284C7]/15 px-3 py-1 font-display text-xs font-bold text-[#0369A1] tabular-nums">
                  {modalPhoto.year} ж.
                </span>
                <h3 className="font-display text-lg font-bold text-[#0F275C] sm:text-xl">
                  {modalPhoto.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalPhoto(null)}
                aria-label="Жабу"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/90 bg-white/80 text-[#15346E] hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="overflow-hidden rounded-[18px] border-2 border-white/90 shadow-lg">
              <img
                src={modalPhoto.imageSrc}
                alt={modalPhoto.imageAlt}
                className="max-h-[58vh] w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-sm leading-relaxed text-[#1E3B72]">
                  {modalPhoto.description}
                </p>
                <p className="mt-1.5 text-xs font-semibold text-[#0369A1]">
                  Нәтиже: {modalPhoto.impact}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = PEDAGOGICAL_PHOTOS.findIndex((p) => p.id === modalPhoto.id);
                    const prev =
                      PEDAGOGICAL_PHOTOS[
                        (idx - 1 + PEDAGOGICAL_PHOTOS.length) % PEDAGOGICAL_PHOTOS.length
                      ];
                    setModalPhoto(prev);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/90 bg-white/85 px-3.5 py-2 text-xs font-semibold text-[#15346E] hover:bg-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Алдыңғы</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = PEDAGOGICAL_PHOTOS.findIndex((p) => p.id === modalPhoto.id);
                    const next = PEDAGOGICAL_PHOTOS[(idx + 1) % PEDAGOGICAL_PHOTOS.length];
                    setModalPhoto(next);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-white/90 bg-white/85 px-3.5 py-2 text-xs font-semibold text-[#15346E] hover:bg-white"
                >
                  <span>Келесі</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
