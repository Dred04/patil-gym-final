import React from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { PatilGymLogo } from './PatilGymLogo';
import { Phone, MessageCircle, Navigation, ArrowRight, ShieldCheck } from 'lucide-react';

interface FinalCtaProps {
  onOpenEnquiry: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="py-20 sm:py-28 bg-neutral-950 border-b border-neutral-800 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute inset-0 athletic-grid opacity-20 pointer-events-none" />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        
        <div className="flex flex-col items-center gap-3">
          <PatilGymLogo size={64} className="w-16 h-16" />
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-amber-500">
            <ShieldCheck className="w-4 h-4" />
            <span>Local Strength & Fitness in Dharwad</span>
          </div>
        </div>

        <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-[0.95] max-w-3xl mx-auto">
          Start Your Workout Routine at Patil's Fitness Gym
        </h2>

        <p className="text-base sm:text-lg text-neutral-300 max-w-2xl mx-auto leading-relaxed">
          Morning batches starting at 6:00 AM and evening sessions till 9:30 PM. 
          Visit the gym today at Murgamath, Dharwad, or connect directly on phone or WhatsApp.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <a
            href={`tel:${GYM_DETAILS.phoneRaw}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-sm font-bold uppercase tracking-wider transition-all shadow-xl hover:shadow-amber-500/20 active:scale-95 cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            <span>Call: {GYM_DETAILS.phone}</span>
          </a>

          <a
            href={GYM_DETAILS.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-sm font-bold uppercase tracking-wider transition-all shadow-lg active:scale-95 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-emerald-300" />
            <span>Chat On WhatsApp</span>
          </a>

          <button
            onClick={onOpenEnquiry}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white text-sm font-semibold tracking-wider transition-all cursor-pointer"
          >
            <span>Submit Enquiry</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>

        <div className="pt-6 text-xs text-neutral-500 flex flex-wrap justify-center items-center gap-6">
          <span>Morning: 6:00 AM – 9:00 AM</span>
          <span aria-hidden="true">·</span>
          <span>Evening: 6:00 PM – 9:30 PM</span>
          <span aria-hidden="true">·</span>
          <span>F2JF+J7R, Dharwad 580006</span>
        </div>

      </div>
    </section>
  );
};
