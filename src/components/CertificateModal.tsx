import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { AwardDocument } from '../data/achievementsData';
import { CertificateArtwork } from './CertificateArtwork';

interface CertificateModalProps {
  doc: AwardDocument | null;
  currentIndex: number;
  totalCount: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  doc,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
}) => {
  useEffect(() => {
    if (!doc) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        onPrev();
      } else if (e.key === 'ArrowRight') {
        onNext();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [doc, onClose, onPrev, onNext]);

  if (!doc) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${doc.title} — толық қарау`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10"
    >
      {/* Frosted light holographic backdrop */}
      <button
        type="button"
        aria-label="Қарау терезесін жабу"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-[#DCEBFF]/75 backdrop-blur-xl"
      />

      {/* Modal Glass Shell */}
      <div className="prism-rim-active relative z-10 w-full max-w-5xl rounded-[28px] p-[1.5px]">
        <div className="holo-glass-active relative max-h-[90dvh] overflow-y-auto rounded-[26.5px] p-5 sm:p-7 lg:p-9">
          {/* Top Bar inside Modal */}
          <div className="mb-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#274680] tabular-nums">
              <span>{doc.typeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>
                {currentIndex + 1} / {totalCount}
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Жабу"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/90 bg-white/80 text-[#102552] shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content Grid: Enlarged Certificate Left + Kazakh Details Right */}
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <div className="prism-rim rounded-2xl p-[1.5px] shadow-[0_24px_48px_-14px_rgba(37,99,235,0.22)]">
                <div className="rounded-[14.5px] bg-white/75 p-2 sm:p-3">
                  <CertificateArtwork doc={doc} variant="modal" />
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-5 lg:col-span-5">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.18em] text-[#0369A1]">
                  {doc.direction}
                </p>

                <h2 className="font-display mt-1.5 bg-gradient-to-r from-[#0F275C] via-[#0B5FA5] to-[#5B21B6] bg-clip-text text-2xl font-bold tracking-tight text-transparent sm:text-3xl">
                  {doc.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#1F376A] sm:text-[15px]">
                  {doc.citation}
                </p>
              </div>

              {/* Clean unboxed metadata specs */}
              <dl className="divide-y divide-sky-200/70 border-y border-sky-200/70 text-sm">
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#456296]">Иегері</dt>
                  <dd className="font-semibold text-[#0F275C] text-right">{doc.recipient}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#456296]">Марапаттау жылы</dt>
                  <dd className="font-semibold text-[#0F275C] tabular-nums">{doc.year}</dd>
                </div>
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#456296]">Бағыты</dt>
                  <dd className="font-semibold text-[#0F275C] text-right">{doc.direction}</dd>
                </div>
                {doc.result && (
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="text-[#456296]">Нәтижесі</dt>
                    <dd className="font-semibold text-[#0284C7] text-right">{doc.result}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4 py-2.5">
                  <dt className="text-[#456296]">Табыстаған ұйым</dt>
                  <dd className="font-medium text-[#173673] text-right">{doc.issuer}</dd>
                </div>
              </dl>

              {/* Modal Prev / Next Navigation Controls */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-white/90 bg-white/80 px-4 py-2 text-sm font-medium text-[#173673] shadow-sm transition-all hover:border-cyan-300 hover:bg-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Алдыңғы</span>
                </button>

                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-white/90 bg-white/80 px-4 py-2 text-sm font-medium text-[#173673] shadow-sm transition-all hover:border-cyan-300 hover:bg-white whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80"
                >
                  <span>Келесі</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
