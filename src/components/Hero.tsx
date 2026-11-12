import React, { useEffect, useState } from 'react';
import { GYM_DETAILS, HERO_BACKGROUND } from '../data/gymData';
import { getGymLiveStatus, GymLiveStatus } from '../utils/timeUtils';
import { ParallaxHeroBackground } from './ParallaxHeroBackground';
import { PatilGymLogo } from './PatilGymLogo';
import { 
  MessageCircle, 
  Navigation, 
  Clock, 
  Star, 
  ArrowRight, 
  Dumbbell, 
  Cpu, 
  Apple, 
  ClipboardCheck, 
  HeartPulse, 
  TrendingUp, 
  Activity, 
  Sparkles 
} from 'lucide-react';

interface HeroProps {
  onOpenEnquiry: () => void;
  onOpenChat: () => void;
}

const HERO_BENEFITS = [
  {
    icon: Dumbbell,
    title: "Olympic Barbells",
    desc: "Train with Olympic barbells for strength and performance."
  },
  {
    icon: Cpu,
    title: "High-Tech Equipment",
    desc: "Work out with modern gym equipment."
  },
  {
    icon: Clock,
    title: "Flexible Workout Sessions",
    desc: "Train during our convenient morning and evening hours."
  },
  {
    icon: Apple,
    title: "Diet Guidance",
    desc: "Get guidance to support your fitness and nutrition goals."
  },
  {
    icon: ClipboardCheck,
    title: "Proper Training",
    desc: "Follow structured training with exercise guidance."
  },
  {
    icon: HeartPulse,
    title: "Health Guidance",
    desc: "Build healthier habits with fitness guidance."
  },
  {
    icon: TrendingUp,
    title: "Weight Loss & Muscle Gain",
    desc: "Work towards weight loss, muscle gain, and improved strength."
  },
  {
    icon: Activity,
    title: "Cardio Training",
    desc: "Improve endurance with dedicated cardio workouts."
  },
  {
    icon: Sparkles,
    title: "Fresh Workout Environment",
    desc: "Enjoy a clean, welcoming space to train."
  }
];

export const Hero: React.FC<HeroProps> = ({ onOpenEnquiry, onOpenChat }) => {
  const [liveStatus, setLiveStatus] = useState<GymLiveStatus>(getGymLiveStatus());
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStatus(getGymLiveStatus());
    }, 60000);

    const handleScroll = () => {
      setHasScrolled(window.scrollY > 80);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-36 border-b border-white/[0.06] bg-neutral-950">
      {/* Background Parallax Layer */}
      <ParallaxHeroBackground 
        imageUrl={HERO_BACKGROUND.image}
        altText={HERO_BACKGROUND.alt}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Aesthetic, Uncluttered Eyebrow Pill */}
        <div className="mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-neutral-900/60 border border-amber-500/25 backdrop-blur-md shadow-[0_0_20px_rgba(245,158,11,0.1)]">
            <span className="flex items-center gap-1.5 text-amber-400 font-bold text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>4.7 Rated</span>
            </span>
            <span className="w-1 h-1 rounded-full bg-neutral-600" />
            <span className="text-xs font-mono text-neutral-300 tracking-wider uppercase">
              Dharwad
            </span>
            <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-neutral-600" />
            <span className="hidden sm:inline-block text-xs text-neutral-400">
              Near Murgamath
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Main Hero Column - Clean & Spacious */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Title with Athletic Hierarchy & Generous Leading */}
            <div className="space-y-4">
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.93]">
                Be Ready for <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-yellow-500">
                  Every Exercise .
                </span>
              </h1>
            </div>

            {/* 9 Point-Wise Facility & Training Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5 pt-1">
              {HERO_BENEFITS.map((benefit) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={benefit.title}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-neutral-900/70 border border-white/[0.07] hover:border-amber-500/30 transition-colors backdrop-blur-sm"
                  >
                    <div className="p-1.5 rounded-lg bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-white leading-tight">
                        {benefit.title}
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-snug mt-0.5">
                        {benefit.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="text-base sm:text-lg text-neutral-300 max-w-xl leading-relaxed font-normal">
              Heavy-duty Olympic barbells, incremental dumbbell sets, 
              dual cable stations, and commercial cardio. Focused daily training batches at 
              <strong className="text-amber-400 font-semibold"> 6:00 AM – 9:00 AM</strong> and 
              <strong className="text-amber-400 font-semibold"> 6:00 PM – 9:30 PM</strong>.
            </p>

            {/* Streamlined, Aesthetic Dual Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenEnquiry}
                className="group relative overflow-hidden inline-flex items-center justify-center gap-3 px-7 py-4 rounded-2xl text-sm font-bold uppercase tracking-wider text-neutral-950 bg-amber-500 hover:bg-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:shadow-[0_0_40px_rgba(245,158,11,0.55)] transition-all duration-300 cursor-pointer active:scale-95"
              >
                <span>Enquire Membership</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <a
                href={GYM_DETAILS.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl text-sm font-semibold text-neutral-200 hover:text-white bg-neutral-900/60 hover:bg-neutral-800/80 border border-white/[0.08] hover:border-emerald-500/40 transition-all duration-300 backdrop-blur-md active:scale-95"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Owner</span>
              </a>
            </div>

            {/* Subtle, Clean Location & Phone Cue */}
            <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-neutral-400">
              <a
                href={GYM_DETAILS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-amber-400 transition-colors flex items-center gap-1.5"
              >
                <Navigation className="w-3.5 h-3.5 text-amber-400" />
                <span>Near Murgamath, Dharwad</span>
              </a>
              <span className="text-neutral-700 hidden sm:inline-block">·</span>
              <a
                href={`tel:${GYM_DETAILS.phoneRaw}`}
                className="hover:text-white transition-colors flex items-center gap-1.5 font-mono text-neutral-300"
              >
                <span>Call: {GYM_DETAILS.phone}</span>
              </a>
            </div>

          </div>

          {/* Right Column: Architectural Glass Live Status Panel */}
          <div className="lg:col-span-5">
            <div className="aesthetic-card rounded-3xl p-8 sm:p-9 space-y-7 backdrop-blur-2xl relative overflow-hidden group">
              
              {/* Soft Ambient Gold Glow in Card Corner */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/18 transition-all duration-700" />

              {/* Status Header */}
              <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-neutral-400">
                  Current Floor Activity
                </span>
                <div className="flex items-center gap-2">
                  <span 
                    className={`inline-block w-2.5 h-2.5 rounded-full ${
                      liveStatus.isOpen ? 'bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse' : 'bg-amber-400'
                    }`} 
                  />
                  <span className="text-xs font-mono text-neutral-300">
                    IST {liveStatus.istTimeString}
                  </span>
                </div>
              </div>

              {/* Live Status Headline */}
              <div>
                <div className="text-2xl sm:text-3xl font-display font-black uppercase tracking-wide text-white">
                  {liveStatus.statusText}
                </div>
                <p className="text-xs text-neutral-400 mt-1.5 leading-relaxed">
                  {liveStatus.nextSessionText}
                </p>
              </div>

              {/* Clean Batch Timetable */}
              <div className="space-y-3 pt-1">
                <div className="p-4 rounded-2xl bg-neutral-950/60 border border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-neutral-900 border border-white/[0.05] text-amber-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-neutral-400 font-medium">Morning Batch</div>
                      <div className="text-sm font-bold text-white font-mono">{GYM_DETAILS.hours.morning}</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-semibold text-amber-400/90">Mon – Sat</span>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-950/60 border border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-neutral-900 border border-white/[0.05] text-amber-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs text-neutral-400 font-medium">Evening Batch</div>
                      <div className="text-sm font-bold text-white font-mono">{GYM_DETAILS.hours.evening}</div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-semibold text-amber-400/90">Mon – Sat</span>
                </div>
              </div>

              {/* Verified Emblem Line */}
              <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between text-xs text-neutral-400">
                <div className="flex items-center gap-2.5">
                  <PatilGymLogo size={24} className="w-6 h-6" />
                  <span className="font-semibold text-neutral-300">Patil's Fitness Gym</span>
                </div>
                <span className="font-mono text-neutral-500">Dharwad 580006</span>
              </div>

            </div>
          </div>

        </div>

        {/* Subtle, Floating Scroll-Down Visual Effect Indicator */}
        <div 
          className={`mt-16 sm:mt-24 flex justify-center transition-all duration-700 ${
            hasScrolled ? 'opacity-0 translate-y-4 pointer-events-none' : 'opacity-100 translate-y-0'
          }`}
        >
          <a
            href="#equipment"
            className="group flex flex-col items-center gap-2.5 text-xs font-mono uppercase tracking-widest text-neutral-500 hover:text-amber-400 transition-colors"
            aria-label="Scroll down to explore facilities"
          >
            <span className="tracking-widest text-[11px]">Scroll to explore</span>
            <div className="w-5 h-9 rounded-full border border-neutral-700/80 flex items-start justify-center p-1 group-hover:border-amber-500/50 transition-colors">
              <div className="w-1.5 h-2.5 bg-amber-400 rounded-full animate-bounce" />
            </div>
          </a>
        </div>

      </div>
    </section>
  );
};
