import React, { useRef, useState } from 'react';
import { GALLERY_ITEMS, GYM_DETAILS } from '../data/gymData';
import { GalleryItem } from '../types/gym';
import { ParallaxGalleryCard } from './ParallaxGalleryCard';
import { useElementParallax } from '../hooks/useElementParallax';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { ScrollReveal } from '../hooks/useScrollReveal';
import { Instagram, ExternalLink, Dumbbell, Apple, X, Sparkles, ArrowUpRight } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const ambientOffset = useElementParallax(sectionRef, { speed: 0.15, clamp: 90 });

  return (
    <section 
      id="gallery" 
      ref={sectionRef} 
      className="relative py-20 sm:py-28 bg-neutral-950 border-b border-white/[0.06] overflow-hidden"
    >
      {/* Background ambient parallax lighting */}
      <div
        className="absolute top-1/3 -left-20 w-[500px] h-[500px] bg-amber-500/8 rounded-full blur-[140px] pointer-events-none will-change-transform"
        style={{
          transform: prefersReducedMotion ? 'none' : `translate3d(0, ${ambientOffset * -0.4}px, 0)`,
        }}
      />
      <div
        className="absolute bottom-1/4 -right-20 w-[450px] h-[450px] bg-amber-600/5 rounded-full blur-[120px] pointer-events-none will-change-transform"
        style={{
          transform: prefersReducedMotion ? 'none' : `translate3d(0, ${ambientOffset * 0.3}px, 0)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 sm:mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 mb-3 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Facility Showcase</span>
              </span>
              <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
                Authentic Iron Floor
              </h2>
              <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed">
                Real barbell platforms, free weight dumbbells, cable systems, and commercial cardio stations 
                with interactive parallax depth as you scroll.
              </p>
            </div>

            <a
              href={GYM_DETAILS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 border border-white/[0.08] hover:border-pink-500/40 text-xs font-semibold uppercase tracking-wider text-white transition-all shrink-0 group shadow-lg"
            >
              <Instagram className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
              <span>{GYM_DETAILS.instagramHandle}</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500" />
            </a>
          </div>
        </ScrollReveal>

        {/* Parallax Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {GALLERY_ITEMS.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 100}>
              <ParallaxGalleryCard
                item={item}
                index={index}
                onSelect={setSelectedItem}
              />
            </ScrollReveal>
          ))}
        </div>

        {/* Minimal Aesthetic Social Strip */}
        <ScrollReveal delay={200}>
          <div className="mt-16 aesthetic-card rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 flex items-center justify-center text-white shadow-xl shrink-0">
                <Instagram className="w-7 h-7" />
              </div>
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                  Daily Stories & Member Lifts
                </span>
                <h3 className="font-display text-2xl font-bold uppercase text-white mt-0.5">
                  Follow {GYM_DETAILS.instagramHandle}
                </h3>
                <p className="text-xs text-neutral-400 mt-1 max-w-lg">
                  Real workouts, form tips, and community motivation posted regularly directly from Dharwad.
                </p>
              </div>
            </div>

            <a
              href={GYM_DETAILS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-neutral-200 text-neutral-950 text-xs font-bold uppercase tracking-wider transition-all duration-300 shrink-0 cursor-pointer shadow-lg active:scale-95"
            >
              <span>Visit Instagram</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>

      </div>

      {/* Lightbox Modal with High-Res Image View */}
      {selectedItem && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/85 backdrop-blur-md animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-xl bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl space-y-0">
            
            {/* Modal Header */}
            <div className="p-5 sm:p-6 pb-4 flex items-start justify-between border-b border-neutral-800/80 bg-neutral-900/90">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-amber-500 font-bold">
                  {selectedItem.category}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white mt-0.5">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Photo Preview in Lightbox */}
            <div className="relative w-full h-64 sm:h-80 bg-neutral-950 overflow-hidden">
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className={`w-full h-full object-cover ${selectedItem.objectPosition || 'object-center'} filter brightness-[0.92] contrast-[1.04]`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-75" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-full bg-neutral-900/90 border border-neutral-700/80 text-xs font-medium text-amber-400 flex items-center gap-1.5 backdrop-blur-sm">
                  {selectedItem.svgBadge === 'DIET_GUIDANCE' ? (
                    <Apple className="w-3.5 h-3.5" />
                  ) : (
                    <Dumbbell className="w-3.5 h-3.5" />
                  )}
                  {selectedItem.equipmentHighlight}
                </span>
                <span className="text-[11px] font-mono text-neutral-400 bg-neutral-900/80 px-2 py-0.5 rounded-full">
                  Dharwad Station
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 space-y-4 bg-neutral-900">
              <p className="text-sm text-neutral-300 leading-relaxed">
                {selectedItem.description}
              </p>

              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between text-xs">
                <span className="text-neutral-400 font-mono">
                  Patil's Fitness Gym · Dharwad
                </span>
                <a
                  href={GYM_DETAILS.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider flex items-center gap-1"
                >
                  <span>View Instagram</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
