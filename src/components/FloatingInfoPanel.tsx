import React from 'react';
import { ChevronDown } from 'lucide-react';
import type { FloatingPanelItem } from '../data/teacherProfile';

interface FloatingInfoPanelProps {
  item: FloatingPanelItem;
  isActive: boolean;
  onHoverStart: (id: FloatingPanelItem['id']) => void;
  onHoverEnd: () => void;
  onToggleSelect: (id: FloatingPanelItem['id']) => void;
  className?: string;
}

export const FloatingInfoPanel: React.FC<FloatingInfoPanelProps> = ({
  item,
  isActive,
  onHoverStart,
  onHoverEnd,
  onToggleSelect,
  className = '',
}) => {
  const isLeft = item.side === 'left';
  const cornerShape = isLeft
    ? 'rounded-[20px] rounded-tr-[6px] rounded-bl-[8px]'
    : 'rounded-[20px] rounded-tl-[6px] rounded-br-[8px]';
  const innerCornerShape = isLeft
    ? 'rounded-[18.5px] rounded-tr-[5px] rounded-bl-[7px]'
    : 'rounded-[18.5px] rounded-tl-[5px] rounded-br-[7px]';

  return (
    <div className={`${item.floatClass} ${item.sizeClass} ${className}`}>
      <div className="group relative">
        {/* Subtle offset translucent glass pane behind for layered hologram depth */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 border border-white/65 bg-white/20 backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${cornerShape} ${
            isLeft
              ? 'translate-x-1.5 translate-y-1.5 group-hover:translate-x-2 group-hover:translate-y-2'
              : '-translate-x-1.5 translate-y-1.5 group-hover:-translate-x-2 group-hover:translate-y-2'
          } ${isActive ? 'opacity-90' : 'opacity-65'}`}
        />

        {/* Delicate 1.5px prismatic glass rim */}
        <div
          className={`relative p-[1.5px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${cornerShape} ${
            isActive
              ? 'prism-rim-active -translate-y-1.5 scale-[1.02]'
              : 'prism-rim group-hover:-translate-y-1 group-hover:scale-[1.015]'
          }`}
        >
          <button
            type="button"
            aria-expanded={isActive}
            onMouseEnter={() => onHoverStart(item.id)}
            onMouseLeave={onHoverEnd}
            onFocus={() => onHoverStart(item.id)}
            onBlur={onHoverEnd}
            onClick={() => onToggleSelect(item.id)}
            className={`relative block w-full cursor-pointer overflow-hidden px-4 py-3.5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500/80 sm:px-5 sm:py-4 ${innerCornerShape} ${
              isActive ? 'holo-glass-active' : 'holo-glass'
            }`}
          >
            {/* Subtle diagonal specular crystal highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-white/45 blur-xl"
            />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <p className="font-display text-lg font-bold tracking-tight text-[#0F275C] tabular-nums sm:text-[19px]">
                  {item.primaryValue}
                </p>
                <p className="mt-0.5 text-[13px] font-medium leading-snug text-[#274680]">
                  {item.label}
                </p>
              </div>

              <span
                aria-hidden="true"
                className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center text-[#2B4E8C] transition-all duration-300 ${
                  isActive ? 'rotate-180 text-[#0284C7]' : 'group-hover:text-[#0369A1]'
                }`}
              >
                <ChevronDown className="h-4 w-4" />
              </span>
            </div>

            {/* Expandable additional Kazakh details revealed smoothly on hover or touch */}
            <div
              className={`relative z-10 grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="mt-2.5 border-t border-sky-200/70 pt-2.5">
                  <p className="font-display text-xs font-semibold tracking-wide text-[#0369A1]">
                    {item.extraTitle}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#1A356B]">
                    {item.extraDescription}
                  </p>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
