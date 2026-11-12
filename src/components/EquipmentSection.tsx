import React, { useState } from 'react';
import { VERIFIED_EQUIPMENT } from '../data/gymData';
import { ScrollReveal } from '../hooks/useScrollReveal';
import { Check, ArrowRight, ShieldCheck, Dumbbell } from 'lucide-react';

interface EquipmentSectionProps {
  onOpenEnquiry: () => void;
}

export const EquipmentSection: React.FC<EquipmentSectionProps> = ({ onOpenEnquiry }) => {
  const [activeTabId, setActiveTabId] = useState<string>(VERIFIED_EQUIPMENT[0].id);

  const activeCategory = VERIFIED_EQUIPMENT.find(c => c.id === activeTabId) || VERIFIED_EQUIPMENT[0];

  return (
    <section id="equipment" className="py-20 sm:py-28 bg-neutral-950 border-b border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <ScrollReveal>
          <div className="max-w-3xl mb-12 sm:mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 mb-3 block">
              Equipment & Specifications
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
              Verified Training Floor
            </h2>
            <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
              Authentic iron setup tailored for progressive strength and daily discipline. 
              Selectorized cable stations, heavy barbells, free-weight machines, and commercial cardio machinery.
            </p>
          </div>
        </ScrollReveal>

        {/* Minimal Tab Controls */}
        <ScrollReveal delay={100}>
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-neutral-900/60 backdrop-blur-md border border-white/[0.06] rounded-2xl mb-10 max-w-full overflow-x-auto">
            {VERIFIED_EQUIPMENT.map((category) => {
              const isActive = category.id === activeTabId;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveTabId(category.id)}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-neutral-950 shadow-[0_0_20px_rgba(245,158,11,0.3)]'
                      : 'text-neutral-400 hover:text-white hover:bg-neutral-800/40'
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Active Category Showcase with Aesthetic Glass Card */}
        <ScrollReveal delay={200}>
          <div className="aesthetic-card rounded-3xl p-8 sm:p-12 transition-all duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              
              {/* Left Column: Description & Verified Items */}
              <div className="lg:col-span-7 space-y-8">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold block mb-1">
                    {activeCategory.tagline}
                  </span>
                  <h3 className="font-display text-3xl sm:text-4xl font-black uppercase tracking-wide text-white">
                    {activeCategory.name}
                  </h3>
                  <p className="text-sm sm:text-base text-neutral-300 mt-3 leading-relaxed">
                    {activeCategory.description}
                  </p>
                </div>

                {/* Verified Equipment Inventory with Soft Padding */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                    Floor Inventory
                  </h4>
                  <div className="grid grid-cols-1 gap-2.5">
                    {activeCategory.items.map((item, idx) => (
                      <div 
                        key={idx}
                        className="flex items-start gap-3.5 p-3.5 rounded-xl bg-neutral-950/70 border border-white/[0.04] hover:border-amber-500/30 transition-colors"
                      >
                        <div className="p-1 rounded-md bg-amber-500/10 text-amber-400 mt-0.5 shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-medium text-neutral-200 leading-snug">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Category Visual & Target Movements */}
              <div className="lg:col-span-5 space-y-6">
                {activeCategory.imageUrl && (
                  <div className="relative h-56 sm:h-64 rounded-2xl overflow-hidden bg-neutral-950 border border-white/[0.08] shadow-xl group">
                    <img
                      src={activeCategory.imageUrl}
                      alt={activeCategory.imageAlt || activeCategory.name}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full object-cover ${activeCategory.objectPosition || 'object-center'} filter brightness-[0.88] contrast-[1.04] group-hover:scale-105 transition-transform duration-500`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent pointer-events-none" />
                    <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-neutral-950/85 border border-white/[0.08] text-[11px] font-mono font-semibold text-amber-400 backdrop-blur-md">
                        <Dumbbell className="w-3.5 h-3.5" />
                        <span>{activeCategory.name}</span>
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-300 bg-neutral-950/75 px-2 py-0.5 rounded">
                        Verified Zone
                      </span>
                    </div>
                  </div>
                )}

                <div className="p-7 sm:p-8 rounded-2xl bg-neutral-950/80 border border-white/[0.06] space-y-6">
                  
                  <div>
                    <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3">
                      Target Focus Areas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {activeCategory.focusAreas.map((area, idx) => (
                        <span
                          key={idx}
                          className="px-3.5 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs font-semibold text-neutral-300"
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-5 border-t border-white/[0.06] text-xs text-neutral-400 space-y-2.5">
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Heavy steel construction & non-slip rubber platforms</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>Sanitized & inspected between morning & evening batches</span>
                    </div>
                  </div>

                  <button
                    onClick={onOpenEnquiry}
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] active:scale-95"
                  >
                    <span>Tour The Equipment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                </div>
              </div>

            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
