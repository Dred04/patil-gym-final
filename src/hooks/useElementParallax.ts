import { useEffect, useState, RefObject } from 'react';
import { usePrefersReducedMotion } from './usePrefersReducedMotion';

interface ParallaxOptions {
  /** Speed multiplier: e.g. 0.2 means moves at 20% of scroll speed. Negative values invert direction. */
  speed?: number;
  /** Maximum pixel clamp offset in either direction to prevent layout breaking */
  clamp?: number;
}

/**
 * High-performance, lightweight parallax hook using requestAnimationFrame and passive scroll listeners.
 * Seamless on mobile (iOS Safari / Android Chrome) with zero layout thrashing and automatic reduced-motion bypass.
 */
export function useElementParallax(
  ref: RefObject<HTMLElement | null>,
  options: ParallaxOptions = {}
): number {
  const { speed = 0.25, clamp = 140 } = options;
  const [offsetY, setOffsetY] = useState<number>(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setOffsetY(0);
      return;
    }

    let rafId: number | null = null;
    let isTicking = false;

    const updateParallax = () => {
      isTicking = false;
      const element = ref.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight || document.documentElement.clientHeight;

      // Only calculate when element is near the viewport
      if (rect.bottom >= -100 && rect.top <= windowHeight + 100) {
        // Center of the viewport reference
        const elementCenter = rect.top + rect.height / 2;
        const viewportCenter = windowHeight / 2;
        const distanceFromCenter = elementCenter - viewportCenter;

        const calculated = -distanceFromCenter * speed;
        // Clamp to prevent visual overflow
        const clamped = Math.max(-clamp, Math.min(clamp, calculated));
        setOffsetY(clamped);
      }
    };

    const onScrollOrResize = () => {
      if (!isTicking) {
        isTicking = true;
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    // Initial run
    updateParallax();

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [ref, speed, clamp, prefersReducedMotion]);

  return offsetY;
}
