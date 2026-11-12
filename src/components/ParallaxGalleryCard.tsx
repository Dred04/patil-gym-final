import React, { useRef } from 'react';
import { GalleryItem } from '../types/gym';
import { useElementParallax } from '../hooks/useElementParallax';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ArrowUpRight, Dumbbell, Apple } from 'lucide-react';

interface ParallaxGalleryCardProps {
  item: GalleryItem;
  index: number;
  onSelect: (item: GalleryItem) => void;
}

export const ParallaxGalleryCard: React.FC<ParallaxGalleryCardProps> = ({ item, index, onSelect }) => {
  const cardRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Varied speed for dynamic staggered depth between card columns
  const depthSpeed = item.depthSpeed || (index % 2 === 0 ? 0.2 : 0.28);
  const offsetY = useElementParallax(cardRef, { speed: depthSpeed, clamp: 70 });

  return (
    <button
      ref={cardRef}
      onClick={() => onSelect(item)}
      className="text-left group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-2xl w-full"
      aria-label={`View details for ${item.title}`}
    >
      <div className="relative w-full h-72 sm:h-84 rounded-2xl overflow-hidden bg-neutral-900/90 border border-white/[0.08] flex flex-col justify-between p-6 transition-all duration-400 group-hover:border-amber-500/60 shadow-xl group-hover:shadow-[0_20px_40px_-15px_rgba(245,158,11,0.15)] group-hover:-translate-y-1">
        
        {/* PARALLAX BACKGROUND IMAGE: Moves at subtle rate while foreground stays crisp */}
        <div
          className="absolute -top-12 -bottom-12 -left-3 -right-3 will-change-transform pointer-events-none transition-transform duration-75 ease-out"
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : `translate3d(0, ${offsetY}px, 0) scale(1.08)`,
          }}
        >
          <img
            src={item.imageUrl}
            alt={item.title}
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover ${item.objectPosition || 'object-center'} filter brightness-[0.58] contrast-[1.04] group-hover:brightness-[0.72] group-hover:scale-105 transition-all duration-500`}
          />
        </div>

        {/* Ambient Dark Scrims for perfect high contrast text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/55 to-neutral-950/25 pointer-events-none" />
        <div className="absolute inset-0 bg-neutral-950/20 group-hover:bg-neutral-950/10 transition-colors pointer-events-none" />
        <div className="absolute inset-0 athletic-stripe opacity-20 pointer-events-none" />

        {/* FOREGROUND LAYER 1: Header / Category Badge */}
        <div className="flex items-center justify-between z-10 relative">
          <span className="text-xs font-mono font-bold tracking-wider text-amber-400 bg-neutral-950/80 px-2.5 py-1 rounded border border-neutral-800/80 uppercase">
            {item.category}
          </span>
          <span className="w-8 h-8 rounded-lg bg-neutral-950/80 border border-neutral-800 flex items-center justify-center text-neutral-400 group-hover:text-amber-400 group-hover:border-amber-500/40 transition-colors">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>

        {/* FOREGROUND LAYER 2: Floating Equipment Chip */}
        <div className="z-10 relative my-auto py-2">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-950/70 border border-neutral-800/80 backdrop-blur-sm text-xs font-medium text-neutral-300 group-hover:border-amber-500/30 transition-colors">
            {item.svgBadge === 'DIET_GUIDANCE' ? (
              <Apple className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Dumbbell className="w-3.5 h-3.5 text-amber-400" />
            )}
            <span>{item.equipmentHighlight}</span>
          </div>
        </div>

        {/* FOREGROUND LAYER 3: Title & Station Details */}
        <div className="z-10 relative pt-3 border-t border-neutral-800/80">
          <h4 className="font-display text-xl sm:text-2xl font-black uppercase tracking-wide text-white group-hover:text-amber-400 transition-colors">
            {item.title}
          </h4>
          <p className="text-xs text-neutral-300 line-clamp-2 mt-1 leading-relaxed">
            {item.description}
          </p>
        </div>

      </div>
    </button>
  );
};
