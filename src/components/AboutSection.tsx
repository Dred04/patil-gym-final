import React from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { ScrollReveal } from '../hooks/useScrollReveal';
import { Dumbbell, Target, Sun, Flame, MapPin } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const pillars = [
    {
      icon: Dumbbell,
      title: "Fundamental Iron Discipline",
      description: "No gimmicks or useless clutter. Essential heavy barbells, incremental dumbbell sets, and plate-loaded leverage machines designed for progressive strength."
    },
    {
      icon: Sun,
      title: "Morning & Evening Batches",
      description: "Dedicated shifts from 6:00 AM to 9:00 AM for morning momentum, and 6:00 PM to 9:30 PM for post-work strength training sessions."
    },
    {
      icon: Target,
      title: "Spacious Training Floor",
      description: "Ample room between lifting stations, heavy-duty impact-absorbing rubber flooring, and clean organized racks to keep your sets efficient."
    },
    {
      icon: Flame,
      title: "Authentic Local Community",
      description: "Rated 4.7 stars across 66+ verified reviews for a focused, motivating atmosphere where dedicated lifters train with mutual respect."
    }
  ];

  return (
    <section id="about" className="py-20 sm:py-28 bg-neutral-950 border-b border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl mb-14 sm:mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 mb-3 block">
              The Training Culture
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
              About Patil's Fitness Gym
            </h2>
            <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
              Located in Dharwad, Karnataka near Murgamath, we provide a purpose-built 
              iron sanctuary built around hard work, consistency, and functional physical health.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Clean Bento Grid for Core Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <ScrollReveal key={pillar.title} delay={idx * 100}>
                <div className="aesthetic-card rounded-3xl p-8 sm:p-9 space-y-5 h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-2xl bg-neutral-900 border border-white/[0.06] flex items-center justify-center text-amber-400">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase tracking-wide text-white">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-neutral-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Authentic Community & Training Culture Showcase */}
        <ScrollReveal delay={150}>
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <div className="aesthetic-card rounded-3xl overflow-hidden group">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-neutral-900">
                <img
                  src="/assets/aistudio/IMG-20261010-WA0034_35d9003b.jpg"
                  alt="Patil's Fitness Gym Evening Batch community celebrating together on the gym floor in Dharwad"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[52%_36%] filter brightness-[0.82] contrast-[1.05] group-hover:scale-105 group-hover:brightness-95 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-500/30 text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300 mb-1.5">
                      Evening Batch · 6:00 PM – 9:30 PM
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                      Brotherhood & Community Spirit
                    </h3>
                  </div>
                </div>
              </div>
            </div>

            <div className="aesthetic-card rounded-3xl overflow-hidden group">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-neutral-900">
                <img
                  src="/assets/aistudio/IMG-20261010-WA0029_f6af873a.jpg"
                  alt="Dedicated members and training partners at Patil's Fitness Gym in Dharwad"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-[56%_28%] filter brightness-[0.82] contrast-[1.05] group-hover:scale-105 group-hover:brightness-95 transition-all duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/35 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-block px-2.5 py-1 rounded-md bg-amber-500/20 border border-amber-500/30 text-[10px] font-mono font-bold uppercase tracking-widest text-amber-300 mb-1.5">
                      Dharwad Iron Sanctuary
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-white">
                      Consistent Daily Training Partners
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Minimal Location Context Bar */}
        <ScrollReveal delay={200}>
          <div className="mt-10 aesthetic-card rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono text-neutral-400">Gym Address · Dharwad 580006</div>
                <div className="text-sm font-semibold text-white mt-0.5">{GYM_DETAILS.address} ({GYM_DETAILS.landmark})</div>
              </div>
            </div>

            <a
              href={GYM_DETAILS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1 shrink-0"
            >
              <span>View On Google Maps</span>
              <span>→</span>
            </a>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
