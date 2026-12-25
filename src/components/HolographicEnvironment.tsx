import React from 'react';

interface HolographicEnvironmentProps {
  isHighlighted?: boolean;
}

const PARTICLES = [
  { left: '9%', top: '20%', size: 6, delay: '0s', tone: 'bg-cyan-300/85' },
  { left: '18%', top: '72%', size: 5, delay: '1.1s', tone: 'bg-violet-300/80' },
  { left: '28%', top: '16%', size: 4, delay: '2.2s', tone: 'bg-white/90' },
  { left: '72%', top: '17%', size: 5, delay: '0.7s', tone: 'bg-cyan-200/90' },
  { left: '83%', top: '68%', size: 6, delay: '1.8s', tone: 'bg-violet-300/80' },
  { left: '90%', top: '34%', size: 4, delay: '2.9s', tone: 'bg-white/90' },
  { left: '14%', top: '46%', size: 4, delay: '3.4s', tone: 'bg-white/85' },
  { left: '86%', top: '50%', size: 5, delay: '1.5s', tone: 'bg-cyan-200/85' },
];

const CrystalPrism: React.FC<{ className?: string; delay?: string; idSuffix: string }> = ({
  className = '',
  delay = '0s',
  idSuffix,
}) => (
  <div
    className={`animate-crystal pointer-events-none absolute hidden lg:block ${className}`}
    style={{ animationDelay: delay }}
  >
    <svg
      viewBox="0 0 80 80"
      className="h-full w-full drop-shadow-[0_10px_22px_rgba(56,189,248,0.24)]"
      fill="none"
    >
      <defs>
        <linearGradient id={`prismTop-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#A5F3FC" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#DDD6FE" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id={`prismLeft-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#67E8F9" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`prismRight-${idSuffix}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EDE9FE" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <polygon
        points="40,8 68,24 40,40 12,24"
        fill={`url(#prismTop-${idSuffix})`}
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="1.2"
      />
      <polygon
        points="12,24 40,40 40,72 12,56"
        fill={`url(#prismLeft-${idSuffix})`}
        stroke="rgba(255,255,255,0.75)"
        strokeWidth="1.1"
      />
      <polygon
        points="68,24 40,40 40,72 68,56"
        fill={`url(#prismRight-${idSuffix})`}
        stroke="rgba(255,255,255,0.8)"
        strokeWidth="1.1"
      />
    </svg>
  </div>
);

export const HolographicEnvironment: React.FC<HolographicEnvironmentProps> = ({
  isHighlighted = false,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
    >
      {/* Subtle outer orbital ring framing the full-bleed holographic stage without obstructing the face */}
      <div
        className={`absolute left-1/2 top-[45%] hidden h-[860px] w-[860px] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-700 lg:block ${
          isHighlighted ? 'opacity-65' : 'opacity-40'
        }`}
      >
        <svg viewBox="0 0 800 800" className="h-full w-full" fill="none">
          <defs>
            <linearGradient id="overlayRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#67E8F9" stopOpacity="0.6" />
              <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#C4B5FD" stopOpacity="0.55" />
            </linearGradient>
          </defs>
          <g className="origin-center animate-orbit-slow">
            <circle
              cx="400"
              cy="400"
              r="365"
              stroke="url(#overlayRingGrad)"
              strokeWidth="1.1"
              strokeDasharray="150 55 20 55"
            />
          </g>
        </svg>
      </div>

      {/* 3D Isometric Translucent Crystal Prisms at outer corners */}
      <CrystalPrism className="left-[3%] top-[13%] h-12 w-12" delay="0.2s" idSuffix="tl" />
      <CrystalPrism className="right-[3%] top-[15%] h-14 w-14" delay="1.6s" idSuffix="tr" />
      <CrystalPrism className="left-[4%] bottom-[10%] h-10 w-10" delay="2.4s" idSuffix="bl" />
      <CrystalPrism className="right-[4%] bottom-[11%] h-11 w-11" delay="0.9s" idSuffix="br" />

      {/* Luminous floating particles */}
      {PARTICLES.map((particle, idx) => (
        <span
          key={idx}
          className={`animate-particle absolute rounded-full blur-[0.4px] ${particle.tone}`}
          style={{
            left: particle.left,
            top: particle.top,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: particle.delay,
            boxShadow: '0 0 12px rgba(103, 232, 249, 0.85)',
          }}
        />
      ))}
    </div>
  );
};
