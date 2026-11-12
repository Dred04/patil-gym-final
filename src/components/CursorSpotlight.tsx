import React, { useEffect, useState } from 'react';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/**
 * High-performance, ambient cursor spotlight that follows the user's cursor.
 * Projects a warm golden halo and updates global mouse position CSS variables
 * for interactive card borders, dynamic lighting, and micro-interactions.
 */
export const CursorSpotlight: React.FC = () => {
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isPointerDevice, setIsPointerDevice] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    // Only enable on non-touch pointer devices
    const isMouse = window.matchMedia('(pointer: fine)').matches;
    setIsPointerDevice(isMouse);
    if (!isMouse || prefersReducedMotion) return;

    let rafId: number | null = null;
    let targetX = -1000;
    let targetY = -1000;
    let currentX = -1000;
    let currentY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      // Update global CSS variables for reactive card border shines
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);

      // Detect if cursor is hovering over interactive elements (buttons, links, inputs)
      const target = e.target as HTMLElement | null;
      if (target) {
        const isInteractive = Boolean(
          target.closest('button') ||
          target.closest('a') ||
          target.closest('input') ||
          target.closest('select') ||
          target.closest('.interactive-hover') ||
          target.closest('.aesthetic-card')
        );
        setIsHoveringInteractive(isInteractive);
      }
    };

    // Smooth spring/interpolation loop for cinematic fluid motion
    const animate = () => {
      const ease = 0.14;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      setPosition({
        x: Math.round(currentX * 10) / 10,
        y: Math.round(currentY * 10) / 10,
      });

      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  if (!isPointerDevice || prefersReducedMotion || !position) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden transition-opacity duration-500"
      aria-hidden="true"
    >
      {/* Primary Warm Ambient Halo Following Cursor */}
      <div
        className="absolute rounded-full w-[500px] h-[500px] will-change-transform blur-3xl pointer-events-none transition-all duration-300"
        style={{
          left: 0,
          top: 0,
          background: isHoveringInteractive
            ? 'radial-gradient(circle, rgba(245, 158, 11, 0.12) 0%, rgba(217, 119, 6, 0.05) 50%, transparent 70%)'
            : 'radial-gradient(circle, rgba(245, 158, 11, 0.07) 0%, rgba(217, 119, 6, 0.02) 45%, transparent 70%)',
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${isHoveringInteractive ? 1.15 : 1})`,
        }}
      />

      {/* Sleek Floating Micro Ring Following Pointer */}
      <div
        className="absolute w-8 h-8 rounded-full border border-amber-500/25 pointer-events-none transition-transform duration-150 ease-out will-change-transform"
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${isHoveringInteractive ? 1.6 : 1})`,
          left: 0,
          top: 0,
          backgroundColor: isHoveringInteractive ? 'rgba(245, 158, 11, 0.05)' : 'transparent',
          borderColor: isHoveringInteractive ? 'rgba(245, 158, 11, 0.5)' : 'rgba(245, 158, 11, 0.2)',
        }}
      />
    </div>
  );
};
