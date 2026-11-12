import React, { useRef } from 'react';
import { useElementParallax } from '../hooks/useElementParallax';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface ParallaxHeroBackgroundProps {
  imageUrl: string;
  altText: string;
}

export const ParallaxHeroBackground: React.FC<ParallaxHeroBackgroundProps> = ({ imageUrl, altText }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();
  
  // Parallax speed 0.28: background translates slower than scroll, creating natural atmospheric depth
  const offsetY = useElementParallax(containerRef, { speed: 0.28, clamp: 180 });

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {/* Background Image layer with subtle scale for smooth parallax boundary bleed */}
      <div
        className="absolute -top-16 -bottom-16 -left-4 -right-4 will-change-transform transition-transform duration-75 ease-out"
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `translate3d(0, ${offsetY}px, 0) scale(1.06)`,
        }}
      >
        <img
          src={imageUrl}
          alt={altText}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-[48%_48%] sm:object-[52%_48%] filter brightness-[0.44] contrast-[1.06]"
        />
      </div>

      {/* Atmospheric Athletic Gradient Layers & Lighting Scrim */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/70 to-neutral-950/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/65 to-neutral-950/85" />
      
      {/* Dynamic Parallax Lighting Orbs that also float with subtle inverted parallax */}
      <div
        className="absolute top-1/4 right-1/4 w-[480px] h-[480px] bg-amber-500/12 rounded-full blur-[100px] will-change-transform pointer-events-none"
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `translate3d(0, ${offsetY * -0.5}px, 0)`,
        }}
      />
      <div
        className="absolute bottom-1/3 left-10 w-96 h-96 bg-amber-600/8 rounded-full blur-[90px] will-change-transform pointer-events-none"
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `translate3d(0, ${offsetY * 0.4}px, 0)`,
        }}
      />

      {/* Athletic Dot Grid Texture */}
      <div 
        className="absolute inset-0 athletic-grid opacity-25 will-change-transform"
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `translate3d(0, ${offsetY * 0.15}px, 0)`,
        }}
      />
    </div>
  );
};
