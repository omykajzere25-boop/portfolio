import React from 'react';

/**
 * Layer 1 (z-index: 1): Crystal trophy positioned on the right behind the carousel
 * plus distant blurred (blur(2px)) floating crystal/sphere elements.
 * Zero inline SVGs — powered by transparent PNG assets over bg.webp.
 */
export const TrophyBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden select-none"
    >
      {/* Distant soft-glowing spheres & blurred background crystals (filter: blur(2px)) */}
      <img
        src="/assets/sphere.png"
        alt=""
        className="animate-float-b absolute left-[38%] top-[17%] hidden h-12 w-12 object-contain opacity-85 blur-[2px] lg:block"
      />
      <img
        src="/assets/crystal-1.png"
        alt=""
        className="animate-crystal absolute left-[2%] top-[24%] hidden h-14 w-14 object-contain opacity-75 blur-[2px] lg:block"
      />
      <img
        src="/assets/sphere.png"
        alt=""
        className="animate-float-a absolute right-[20%] top-[44%] hidden h-10 w-10 object-contain opacity-80 blur-[2px] lg:block"
      />
      <img
        src="/assets/crystal-2.png"
        alt=""
        className="animate-float-c absolute right-[4%] top-[18%] hidden h-16 w-16 object-contain opacity-70 blur-[2px] lg:block"
      />

      {/* Main 3D Crystal Trophy placed on right behind right-hand carousel cards */}
      <img
        src="/assets/trophy.png"
        alt=""
        className="pointer-events-none absolute right-[-12%] top-[12%] z-[1] w-[240px] max-w-none object-contain opacity-40 drop-shadow-[0_24px_44px_rgba(37,99,235,0.22)] sm:right-[6%] sm:top-[8%] sm:w-[320px] sm:opacity-85 lg:right-[13%] lg:top-[11%] lg:w-[min(26vw,44vh)] lg:opacity-100 xl:right-[15%]"
      />
    </div>
  );
};

/**
 * Layer 3 (z-index: 3): Crisp foreground crystals framing the outer corners
 * with pointer-events: none for 3D depth separation.
 */
export const ForegroundCrystals: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[3] overflow-hidden select-none"
    >
      {/* Mid-left foreground crystal */}
      <img
        src="/assets/crystal-1.png"
        alt=""
        className="animate-crystal hidden lg:block absolute left-[1.2%] top-[41%] h-14 w-14 object-contain drop-shadow-[0_14px_24px_rgba(37,99,235,0.25)]"
      />

      {/* Bottom-left foreground crystal */}
      <img
        src="/assets/crystal-1.png"
        alt=""
        style={{ animationDelay: '1.4s' }}
        className="animate-crystal hidden lg:block absolute bottom-[2.5%] left-[1.8%] h-20 w-20 -rotate-12 object-contain drop-shadow-[0_18px_30px_rgba(56,189,248,0.28)]"
      />

      {/* Mid-right foreground faceted crystal */}
      <img
        src="/assets/crystal-2.png"
        alt=""
        style={{ animationDelay: '0.8s' }}
        className="animate-float-b hidden lg:block absolute right-[1.5%] top-[38%] h-20 w-20 object-contain drop-shadow-[0_18px_32px_rgba(79,70,229,0.28)]"
      />

      {/* Bottom-right large corner crystal */}
      <img
        src="/assets/crystal-2.png"
        alt=""
        style={{ animationDelay: '2.1s' }}
        className="animate-crystal hidden sm:block absolute bottom-[-18px] right-[-10px] h-24 w-24 rotate-12 object-contain drop-shadow-[0_20px_36px_rgba(37,99,235,0.3)] lg:h-32 lg:w-32"
      />

      {/* Top-right accent sphere */}
      <img
        src="/assets/sphere.png"
        alt=""
        className="animate-float-a hidden lg:block absolute right-[7%] top-[14%] h-9 w-9 object-contain drop-shadow-[0_10px_20px_rgba(56,189,248,0.28)]"
      />
    </div>
  );
};
