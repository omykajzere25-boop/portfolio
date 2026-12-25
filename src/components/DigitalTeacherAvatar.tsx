import React, { useEffect, useRef, useState } from 'react';

interface DigitalTeacherAvatarProps {
  isHeadTurnActive: boolean;
  isHighlighted: boolean;
  onActivateGreeting: () => void;
}

const IDLE_VIDEO_SRC =
  '/assets/aistudio/Woman_portrait_digital_animation_6eba66a5_c49c583f.mp4';
const HEAD_TURN_VIDEO_SRC =
  '/assets/aistudio/Woman_turning_head_to_smile_42240657_fd09f7f8.mp4';

export const DigitalTeacherAvatar: React.FC<DigitalTeacherAvatarProps> = ({
  isHeadTurnActive,
  isHighlighted,
  onActivateGreeting,
}) => {
  const idleVideoRef = useRef<HTMLVideoElement | null>(null);
  const headTurnVideoRef = useRef<HTMLVideoElement | null>(null);
  const fadeOutTimerRef = useRef<number | null>(null);
  const isCrossfadingOutRef = useRef(false);

  const [headTurnVisible, setHeadTurnVisible] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  useEffect(() => {
    const idleEl = idleVideoRef.current;
    if (!idleEl) return;

    const tryPlayIdle = () => {
      idleEl.muted = true;
      const playPromise = idleEl.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setAutoplayBlocked(false);
          })
          .catch(() => {
            setAutoplayBlocked(true);
          });
      }
    };

    tryPlayIdle();

    const handleFirstGesture = () => {
      tryPlayIdle();
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, []);

  useEffect(() => {
    const headTurnEl = headTurnVideoRef.current;
    if (!headTurnEl) return;

    const clearCleanupTimer = () => {
      if (fadeOutTimerRef.current !== null) {
        window.clearTimeout(fadeOutTimerRef.current);
        fadeOutTimerRef.current = null;
      }
    };

    if (isHeadTurnActive) {
      clearCleanupTimer();
      isCrossfadingOutRef.current = false;
      headTurnEl.muted = true;
      headTurnEl.currentTime = 0;

      const handleFrameReady = () => {
        setHeadTurnVisible(true);
      };

      headTurnEl.addEventListener('playing', handleFrameReady, { once: true });

      const playPromise = headTurnEl.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          setHeadTurnVisible(false);
        });
      }

      return () => {
        headTurnEl.removeEventListener('playing', handleFrameReady);
      };
    }

    isCrossfadingOutRef.current = true;
    setHeadTurnVisible(false);
    clearCleanupTimer();
    fadeOutTimerRef.current = window.setTimeout(() => {
      if (!headTurnEl.paused) {
        headTurnEl.pause();
      }
      headTurnEl.currentTime = 0;
    }, 750);

    return () => {
      clearCleanupTimer();
    };
  }, [isHeadTurnActive]);

  useEffect(() => {
    return () => {
      if (fadeOutTimerRef.current !== null) {
        window.clearTimeout(fadeOutTimerRef.current);
      }
    };
  }, []);

  const handleHeadTurnTimeUpdate = () => {
    const headTurnEl = headTurnVideoRef.current;
    if (!headTurnEl || isCrossfadingOutRef.current) return;

    if (headTurnEl.currentTime >= 3.15) {
      isCrossfadingOutRef.current = true;
      setHeadTurnVisible(false);
      if (fadeOutTimerRef.current !== null) {
        window.clearTimeout(fadeOutTimerRef.current);
      }
      fadeOutTimerRef.current = window.setTimeout(() => {
        if (!headTurnEl.paused) {
          headTurnEl.pause();
        }
        headTurnEl.currentTime = 0;
      }, 750);
    }
  };

  const handleStageTap = () => {
    const idleEl = idleVideoRef.current;
    if (idleEl && idleEl.paused) {
      idleEl.muted = true;
      idleEl.play().catch(() => {});
      setAutoplayBlocked(false);
    }
    onActivateGreeting();
  };

  return (
    <div
      aria-label="Сандық мұғалім фоны"
      className="relative h-[50dvh] min-h-[310px] w-full overflow-hidden lg:absolute lg:inset-0 lg:h-full lg:min-h-0"
      style={{
        background:
          'linear-gradient(150deg, #E2EFFF 0%, #D4E6FF 44%, #DBD8FF 80%, #EAE4FF 100%)',
      }}
    >
      {/* Centered 16:9 video stage fitted to viewport height on desktop so head & shoulders stay perfectly framed */}
      <div className="video-stage-blend relative h-full w-full lg:mx-auto lg:mt-[42px] lg:h-[calc(100%-42px)] lg:w-auto lg:aspect-video">
        {/* Layer 1: Default standing & smiling video (always active continuous loop) */}
        <video
          ref={idleVideoRef}
          src={IDLE_VIDEO_SRC}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full object-cover object-[50%_8%] lg:object-contain"
        />

        {/* Layer 2: Head-turning video (only crossfades in smoothly when "14 жыл" is opened) */}
        <video
          ref={headTurnVideoRef}
          src={HEAD_TURN_VIDEO_SRC}
          muted
          playsInline
          preload="auto"
          onTimeUpdate={handleHeadTurnTimeUpdate}
          className={`absolute inset-0 h-full w-full object-cover object-[50%_8%] transition-opacity duration-700 ease-in-out lg:object-contain ${
            headTurnVisible ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>

      {/* Subtle luminous atmospheric highlight when panels/greeting are active */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          isHighlighted || headTurnVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(103, 232, 249, 0.14) 0%, rgba(167, 139, 250, 0.1) 48%, transparent 78%)',
        }}
      />

      {/* Soft bottom ice-white gradient scrim for clean legibility of lower text & mobile transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#EAF4FF] via-[#EAF4FF]/55 to-transparent lg:h-36 lg:from-[#E6F1FF]/85 lg:via-[#E6F1FF]/25"
      />

      {/* Central transparent hit area so tapping/clicking the teacher triggers greeting */}
      <button
        type="button"
        onClick={handleStageTap}
        aria-label="Сандық мұғалім бейнесі, сәлемдесуді ашу"
        className="absolute left-1/2 top-[12%] z-10 h-[56%] w-[240px] -translate-x-1/2 cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/80 sm:w-[290px] lg:w-[320px]"
      />

      {/* Subtle interactive prompt only if browser blocked muted autoplay */}
      {autoplayBlocked && (
        <button
          type="button"
          onClick={handleStageTap}
          className="holo-glass absolute bottom-8 left-1/2 z-20 -translate-x-1/2 cursor-pointer rounded-full border border-white/85 px-4 py-2 text-xs font-medium text-[#102552] whitespace-nowrap"
        >
          Бейнені қосу үшін басыңыз
        </button>
      )}
    </div>
  );
};
