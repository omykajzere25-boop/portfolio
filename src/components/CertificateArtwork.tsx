import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import type { AwardDocument, DocumentTheme } from '../data/achievementsData';

interface CertificateArtworkProps {
  doc: AwardDocument;
  variant?: 'card' | 'modal';
  isHero?: boolean;
}

interface ThemePalette {
  paperBg: string;
  cornerTopGradient: string;
  cornerBottomGradient: string;
  borderAccent: string;
  innerBorder: string;
  headingColor: string;
  ribbonBg: string;
  sealColor: string;
  sealBg: string;
}

const THEME_PALETTES: Record<DocumentTheme, ThemePalette> = {
  'gold-royal': {
    paperBg: 'from-[#FFFFFF] via-[#FBF8F0] to-[#EEF4FF]',
    cornerTopGradient: 'linear-gradient(135deg, rgba(200,155,60,0.34) 0%, rgba(29,78,137,0.18) 55%, transparent 56%)',
    cornerBottomGradient: 'linear-gradient(315deg, rgba(200,155,60,0.34) 0%, rgba(29,78,137,0.18) 55%, transparent 56%)',
    borderAccent: 'rgba(200, 155, 60, 0.45)',
    innerBorder: 'rgba(200, 155, 60, 0.32)',
    headingColor: 'text-[#12366B]',
    ribbonBg: 'from-[#D4A847] via-[#F1D27A] to-[#B68425]',
    sealColor: '#B68425',
    sealBg: 'rgba(212, 168, 71, 0.16)',
  },
  'azure-civic': {
    paperBg: 'from-[#FFFFFF] via-[#F3FAFF] to-[#EBF3FF]',
    cornerTopGradient: 'linear-gradient(135deg, rgba(2,132,199,0.32) 0%, rgba(79,70,229,0.18) 55%, transparent 56%)',
    cornerBottomGradient: 'linear-gradient(315deg, rgba(2,132,199,0.32) 0%, rgba(79,70,229,0.18) 55%, transparent 56%)',
    borderAccent: 'rgba(2, 132, 199, 0.38)',
    innerBorder: 'rgba(2, 132, 199, 0.28)',
    headingColor: 'text-[#0F356E]',
    ribbonBg: 'from-[#0284C7] via-[#38BDF8] to-[#4F46E5]',
    sealColor: '#0284C7',
    sealBg: 'rgba(56, 189, 248, 0.15)',
  },
  'violet-innovation': {
    paperBg: 'from-[#FFFFFF] via-[#F8F4FF] to-[#EDF5FF]',
    cornerTopGradient: 'linear-gradient(135deg, rgba(124,58,237,0.32) 0%, rgba(6,182,212,0.18) 55%, transparent 56%)',
    cornerBottomGradient: 'linear-gradient(315deg, rgba(124,58,237,0.32) 0%, rgba(6,182,212,0.18) 55%, transparent 56%)',
    borderAccent: 'rgba(124, 58, 237, 0.38)',
    innerBorder: 'rgba(124, 58, 237, 0.28)',
    headingColor: 'text-[#311873]',
    ribbonBg: 'from-[#6D28D9] via-[#8B5CF6] to-[#0891B2]',
    sealColor: '#7C3AED',
    sealBg: 'rgba(139, 92, 246, 0.16)',
  },
  'teal-tech': {
    paperBg: 'from-[#FFFFFF] via-[#F0FCFB] to-[#ECF5FF]',
    cornerTopGradient: 'linear-gradient(135deg, rgba(13,148,136,0.32) 0%, rgba(2,132,199,0.18) 55%, transparent 56%)',
    cornerBottomGradient: 'linear-gradient(315deg, rgba(13,148,136,0.32) 0%, rgba(2,132,199,0.18) 55%, transparent 56%)',
    borderAccent: 'rgba(13, 148, 136, 0.38)',
    innerBorder: 'rgba(13, 148, 136, 0.28)',
    headingColor: 'text-[#0D465A]',
    ribbonBg: 'from-[#0D9488] via-[#22D3EE] to-[#2563EB]',
    sealColor: '#0D9488',
    sealBg: 'rgba(20, 184, 166, 0.16)',
  },
  'indigo-stem': {
    paperBg: 'from-[#FFFFFF] via-[#F2F5FF] to-[#F3EEFF]',
    cornerTopGradient: 'linear-gradient(135deg, rgba(37,99,235,0.32) 0%, rgba(124,58,237,0.18) 55%, transparent 56%)',
    cornerBottomGradient: 'linear-gradient(315deg, rgba(37,99,235,0.32) 0%, rgba(124,58,237,0.18) 55%, transparent 56%)',
    borderAccent: 'rgba(37, 99, 235, 0.38)',
    innerBorder: 'rgba(37, 99, 235, 0.28)',
    headingColor: 'text-[#15316F]',
    ribbonBg: 'from-[#1D4ED8] via-[#3B82F6] to-[#7C3AED]',
    sealColor: '#2563EB',
    sealBg: 'rgba(59, 130, 246, 0.16)',
  },
  'sky-laurel': {
    paperBg: 'from-[#FFFFFF] via-[#F1F8FF] to-[#F6F3FF]',
    cornerTopGradient: 'linear-gradient(135deg, rgba(3,105,161,0.32) 0%, rgba(212,168,71,0.2) 55%, transparent 56%)',
    cornerBottomGradient: 'linear-gradient(315deg, rgba(3,105,161,0.32) 0%, rgba(212,168,71,0.2) 55%, transparent 56%)',
    borderAccent: 'rgba(3, 105, 161, 0.38)',
    innerBorder: 'rgba(3, 105, 161, 0.28)',
    headingColor: 'text-[#123A6B]',
    ribbonBg: 'from-[#0369A1] via-[#38BDF8] to-[#C89B3C]',
    sealColor: '#0369A1',
    sealBg: 'rgba(14, 165, 233, 0.16)',
  },
  'pearl-method': {
    paperBg: 'from-[#FFFFFF] via-[#F6F5FF] to-[#EFF9FF]',
    cornerTopGradient: 'linear-gradient(135deg, rgba(99,102,241,0.32) 0%, rgba(20,184,166,0.18) 55%, transparent 56%)',
    cornerBottomGradient: 'linear-gradient(315deg, rgba(99,102,241,0.32) 0%, rgba(20,184,166,0.18) 55%, transparent 56%)',
    borderAccent: 'rgba(99, 102, 241, 0.38)',
    innerBorder: 'rgba(99, 102, 241, 0.28)',
    headingColor: 'text-[#212D6A]',
    ribbonBg: 'from-[#4F46E5] via-[#818CF8] to-[#06B6D4]',
    sealColor: '#6366F1',
    sealBg: 'rgba(99, 102, 241, 0.15)',
  },
};

export const CertificateArtwork: React.FC<CertificateArtworkProps> = ({
  doc,
  variant = 'card',
  isHero = false,
}) => {
  const palette = THEME_PALETTES[doc.theme];
  const isModal = variant === 'modal';

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden rounded-[14px] bg-gradient-to-br ${palette.paperBg} select-none shadow-[inset_0_1px_2px_rgba(255,255,255,1)]`}
      style={{ border: `1px solid ${palette.borderAccent}` }}
    >
      {/* Geometric CSS Corner Ribbons (no inline SVG) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-[28%] w-[28%]"
        style={{ background: palette.cornerTopGradient }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[22%] w-[22%]"
        style={{
          background: palette.cornerTopGradient,
          transform: 'scaleX(-1)',
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-[28%] w-[28%]"
        style={{ background: palette.cornerBottomGradient }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[20%] w-[20%]"
        style={{
          background: palette.cornerBottomGradient,
          transform: 'scaleX(-1)',
        }}
      />

      {/* Double-line certificate inner border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[10px] rounded-[8px]"
        style={{ border: `1px solid ${palette.innerBorder}` }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[14px] rounded-[5px] border border-dashed"
        style={{ borderColor: palette.innerBorder }}
      />

      {/* Top foil bar */}
      <div
        aria-hidden="true"
        className={`absolute inset-x-10 top-0 h-1 rounded-b-full bg-gradient-to-r ${palette.ribbonBg}`}
      />

      {/* Crisp HTML Document Layout */}
      <div
        className={`relative z-10 flex h-full flex-col items-center justify-between text-center ${
          isModal
            ? 'px-6 py-5 sm:px-11 sm:py-8'
            : isHero
              ? 'px-4 py-3 sm:px-7 sm:py-5'
              : 'px-3 py-2.5 sm:px-5 sm:py-3.5'
        }`}
      >
        {/* Top Emblem Crest */}
        <div className="flex flex-col items-center">
          <div
            className={`flex items-center justify-center rounded-full border ${
              isModal
                ? 'h-10 w-10 sm:h-12 sm:w-12'
                : isHero
                  ? 'h-7 w-7 sm:h-10 sm:w-10'
                  : 'h-6 w-6 sm:h-8 sm:w-8'
            }`}
            style={{
              borderColor: palette.sealColor,
              backgroundColor: palette.sealBg,
              color: palette.sealColor,
            }}
          >
            <Award
              aria-hidden="true"
              className={
                isModal
                  ? 'h-5 w-5 sm:h-6 sm:w-6'
                  : isHero
                    ? 'h-4 w-4 sm:h-5 sm:w-5'
                    : 'h-3.5 w-3.5 sm:h-4 sm:w-4'
              }
            />
          </div>
          {isModal && (
            <p className="mt-1.5 text-[11px] font-medium tracking-wider text-slate-600 sm:text-xs">
              {doc.issuer}
            </p>
          )}
        </div>

        {/* Center Main Document Title & Citation */}
        <div className="my-auto w-full max-w-[92%]">
          <h3
            className={`font-display font-bold tracking-[0.03em] leading-tight ${palette.headingColor} ${
              isModal
                ? 'text-lg sm:text-2xl'
                : isHero
                  ? 'whitespace-nowrap text-[13px] sm:text-base lg:text-[clamp(14px,1.42vw,21px)]'
                  : 'whitespace-nowrap text-[11px] sm:text-[12.5px]'
            }`}
          >
            {doc.typeLabel}
          </h3>

          <div
            className={`mx-auto h-[1.5px] w-12 rounded-full bg-gradient-to-r sm:w-14 ${
              isHero ? 'my-0.5 sm:my-1' : 'my-0.5'
            } ${palette.ribbonBg}`}
          />

          <p
            className={`font-display font-semibold text-slate-900 ${
              isModal
                ? 'mt-1.5 text-sm sm:mt-2 sm:text-lg'
                : isHero
                  ? 'mt-0.5 text-[11px] sm:mt-1 sm:text-[13px]'
                  : 'mt-0.5 text-[10px] sm:text-[11px]'
            }`}
          >
            {doc.recipient}
          </p>

          <p
            className={`mx-auto text-slate-700 ${
              isModal
                ? 'mt-2 max-w-md text-xs leading-relaxed sm:mt-2.5 sm:text-sm'
                : isHero
                  ? 'mt-0.5 line-clamp-2 max-w-[92%] text-[9.5px] leading-tight sm:mt-1 sm:text-xs sm:leading-snug'
                  : 'mt-0.5 line-clamp-2 text-[9px] leading-tight sm:text-[9.5px]'
            }`}
          >
            {doc.citation}
          </p>

          {isModal && doc.result && (
            <p className={`font-display mt-2 text-xs font-semibold sm:mt-2.5 sm:text-sm ${palette.headingColor}`}>
              {doc.result}
            </p>
          )}
        </div>

        {/* Bottom Seal, Year & Signature */}
        <div className="flex w-full items-center justify-between px-2 pb-0.5 sm:px-2.5">
          <div className="text-left">
            {isModal && (
              <p className="font-mono text-[10px] text-slate-500 tabular-nums sm:text-[11px]">
                {doc.serial}
              </p>
            )}
            <p
              className={`font-semibold text-slate-700 tabular-nums ${
                isModal
                  ? 'text-[11px] sm:text-xs'
                  : isHero
                    ? 'text-[9.5px] sm:text-[10.5px]'
                    : 'text-[8.5px] sm:text-[9px]'
              }`}
            >
              {doc.year} ж.
            </p>
          </div>

          <span
            aria-hidden="true"
            className={`flex items-center justify-center rounded-full border border-dashed ${
              isModal
                ? 'h-9 w-9 sm:h-11 sm:w-11'
                : isHero
                  ? 'h-6 w-6 sm:h-7 sm:w-7'
                  : 'h-5 w-5 sm:h-6 sm:w-6'
            }`}
            style={{
              borderColor: palette.sealColor,
              color: palette.sealColor,
            }}
          >
            <ShieldCheck
              className={
                isModal
                  ? 'h-4 w-4 sm:h-5 sm:w-5'
                  : isHero
                    ? 'h-3 w-3 sm:h-4 sm:w-4'
                    : 'h-2.5 w-2.5 sm:h-3 sm:w-3'
              }
            />
          </span>

          <div className="flex flex-col items-end">
            <span
              className={`font-display italic tracking-tight text-[#1E3A8A]/75 ${
                isModal ? 'text-xs sm:text-sm' : isHero ? 'text-[9px] sm:text-[10.5px]' : 'text-[8px]'
              }`}
            >
              А. Серікқызы
            </span>
            <span className="mt-0.5 h-px w-10 bg-slate-300 sm:w-12" />
          </div>
        </div>
      </div>
    </div>
  );
};
