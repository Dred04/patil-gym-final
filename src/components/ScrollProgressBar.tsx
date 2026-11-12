import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * Subtle horizontal scroll progress bar at the very top of the screen.
 * Uses hardware-accelerated transform (scaleX) to prevent layout reflows,
 * accompanied by an amber-gold athletic glow.
 */
export const ScrollProgressBar: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    let rafId: number | null = null;
    let isTicking = false;

    const calculateProgress = () => {
      isTicking = false;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      if (scrollHeight > 0) {
        const progress = Math.min(1, Math.max(0, scrollTop / scrollHeight));
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    };

    const handleScroll = () => {
      if (!isTicking) {
        isTicking = true;
        rafId = window.requestAnimationFrame(calculateProgress);
      }
    };

    calculateProgress();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  if (prefersReducedMotion) {
    return null;
  }

  const percent = Math.round(scrollProgress * 100);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] sm:h-[3.5px] bg-neutral-950/40 pointer-events-none"
      role="progressbar"
      aria-label="Page reading and scroll progress"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      {/* Background Track Glow */}
      <div
        className="h-full w-full bg-gradient-to-r from-amber-600 via-amber-400 to-yellow-300 origin-left transition-transform duration-75 ease-out shadow-[0_0_10px_rgba(245,158,11,0.7)]"
        style={{
          transform: `scaleX(${scrollProgress})`,
        }}
      />
      {/* Sparkle leading-edge light */}
      {scrollProgress > 0.01 && (
        <div
          className="absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_8px_#ffffff] transition-all duration-75"
          style={{
            left: `calc(${scrollProgress * 100}% - 4px)`,
          }}
        />
      )}
    </div>
  );
};
