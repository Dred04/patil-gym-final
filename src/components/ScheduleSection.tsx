import React from 'react';
import { GYM_DETAILS, BATCH_SCHEDULE } from '../data/gymData';
import { ScrollReveal } from '../hooks/useScrollReveal';
import { Clock, MessageCircle, Sun, Moon, CalendarCheck } from 'lucide-react';

export const ScheduleSection: React.FC = () => {
  const daysList = [
    { name: 'Mon', open: true },
    { name: 'Tue', open: true },
    { name: 'Wed', open: true },
    { name: 'Thu', open: true },
    { name: 'Fri', open: true },
    { name: 'Sat', open: true },
    { name: 'Sun', open: false },
  ];

  return (
    <section id="schedule" className="py-20 sm:py-28 bg-neutral-950 border-b border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl mb-12 sm:mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 mb-3 block">
              Discipline & Timing
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
              Training Batches
            </h2>
            <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
              Consistent morning and evening sessions designed to give lifters focused training hours 
              without floor crowding. Open Monday through Saturday.
            </p>
          </div>
        </ScrollReveal>

        {/* 2 Focused Aesthetic Batch Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {BATCH_SCHEDULE.map((batch, index) => {
            const isMorning = batch.id === 'morning';
            return (
              <ScrollReveal key={batch.id} delay={index * 150}>
                <div className="aesthetic-card rounded-3xl p-8 sm:p-10 flex flex-col justify-between space-y-8 relative overflow-hidden group h-full">
                  
                  {/* Subtle Ambient Glow */}
                  <div className={`absolute top-0 right-0 w-48 h-48 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 ${
                    isMorning ? 'bg-amber-500/10 group-hover:bg-amber-500/15' : 'bg-purple-500/10 group-hover:bg-purple-500/15'
                  }`} />

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-900 border border-white/[0.06] text-xs font-mono text-neutral-300">
                        {isMorning ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-purple-400" />}
                        <span>{batch.days}</span>
                      </div>
                      <span className="text-xs font-mono text-neutral-500">
                        Batch 0{index + 1}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-wide text-white">
                      {batch.label}
                    </h3>

                    <div className="text-4xl sm:text-5xl font-display font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 font-mono tracking-tight pt-1">
                      {batch.timeRange}
                    </div>

                    <p className="text-sm text-neutral-300 leading-relaxed pt-2">
                      {batch.idealFor}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/[0.06] flex items-center justify-between">
                    <span className="text-xs text-neutral-400 font-mono">
                      Floor Duration: {isMorning ? '3 Hours' : '3.5 Hours'}
                    </span>
                    <a
                      href={`https://wa.me/917483582862?text=Hi%20Patil%27s%20Fitness%20Gym%2C%20I%20want%20to%20visit%20during%20the%20${batch.id}%20batch.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors flex items-center gap-1.5"
                    >
                      <span>Reserve Spot</span>
                      <span>→</span>
                    </a>
                  </div>

                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Minimal Weekly Schedule Pill Strip */}
        <ScrollReveal delay={200}>
          <div className="aesthetic-card rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-neutral-900 text-amber-400">
                <CalendarCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                  Weekly Training Cadence
                </h4>
                <p className="text-xs text-neutral-400 mt-0.5">
                  6 Days Active Training · Sunday Floor Recovery & Maintenance
                </p>
              </div>
            </div>

            {/* Days pills */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {daysList.map((d) => (
                <div
                  key={d.name}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex flex-col items-center justify-center font-mono text-xs ${
                    d.open
                      ? 'bg-neutral-900 border border-white/[0.08] text-white'
                      : 'bg-neutral-950 border border-neutral-900 text-neutral-600'
                  }`}
                  title={d.open ? `${d.name}: Open (Morning & Evening)` : `${d.name}: Closed (Recovery)`}
                >
                  <span className="font-bold">{d.name}</span>
                  <span className={`w-1 h-1 rounded-full mt-0.5 ${d.open ? 'bg-amber-400' : 'bg-neutral-700'}`} />
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

      </div>
    </section>
  );
};
