import React, { useState, useEffect, useRef } from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { navigateToRoute } from '../utils/dpdpPreferences';
import { PatilGymLogo } from './PatilGymLogo';
import { Sparkles, ArrowRight, ChevronDown, Dumbbell, Clock, Image, MapPin } from 'lucide-react';

interface HeaderProps {
  onOpenEnquiry: () => void;
  onOpenChat: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenEnquiry, onOpenChat }) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId: number | null = null;
    const handleScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 25);
        rafId = null;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navLinks = [
    { label: 'Facilities', href: '#equipment', icon: Dumbbell },
    { label: 'Schedule', href: '#schedule', icon: Clock },
    { label: 'Gallery', href: '#gallery', icon: Image },
    { label: 'Location', href: '#location', icon: MapPin },
  ];

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      navigateToRoute('/', e);
    }
  };

  const handleSectionLinkClick = (hash: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    setDropdownOpen(false);
    if (typeof window !== 'undefined' && window.location.pathname !== '/') {
      e.preventDefault();
      navigateToRoute('/');
      setTimeout(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    }
  };

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-500 ease-out ${
        isScrolled
          ? 'bg-neutral-950/85 backdrop-blur-2xl border-b border-amber-500/20 shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85)] py-0'
          : 'bg-gradient-to-b from-neutral-950/90 via-neutral-950/40 to-transparent backdrop-blur-sm border-b border-transparent py-1.5 sm:py-2.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          className={`flex items-center justify-between gap-3 transition-all duration-500 ${
            isScrolled ? 'h-16 sm:h-17' : 'h-18 sm:h-22'
          }`}
        >
          {/* Zone 1: Clean Single-Line Brand Wordmark & Emblem */}
          <div className="flex items-center min-w-0">
            <a 
              href="/" 
              onClick={handleBrandClick}
              className="group flex items-center gap-2.5 sm:gap-3 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg p-1"
              aria-label="Patil's Fitness Gym Home"
            >
              <PatilGymLogo 
                size={40} 
                className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-500 group-hover:scale-105 group-hover:rotate-2" 
              />
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-1.5 whitespace-nowrap leading-none">
                  <span className="font-display text-base xs:text-lg sm:text-2xl font-black uppercase tracking-wider text-white group-hover:text-amber-400 transition-colors">
                    Patil's Fitness
                  </span>
                  <span className="font-display text-base xs:text-lg sm:text-2xl font-light uppercase tracking-widest text-amber-500">
                    Gym
                  </span>
                  <span className="hidden lg:inline-block text-[10px] font-mono tracking-widest text-neutral-500 uppercase ml-1">
                    · Dharwad
                  </span>
                </div>
                <span className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.18em] text-neutral-400 mt-1 leading-none whitespace-nowrap">
                  Be Ready for Every Exercise
                </span>
              </div>
            </a>
          </div>

          {/* Zone 2: Clean Consolidated Dropdown Menu + Streamlined Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* All-in-one Navigation Dropdown Box */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest border transition-all duration-300 cursor-pointer ${
                  dropdownOpen
                    ? 'bg-neutral-900 text-amber-400 border-amber-500/40 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                    : 'bg-neutral-900/70 text-neutral-300 hover:text-white border-white/10 hover:border-amber-500/30'
                }`}
                aria-expanded={dropdownOpen}
                aria-haspopup="true"
                aria-label="Navigation Menu"
              >
                <span>Menu</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-amber-400 transition-transform duration-300 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div
                  className="absolute right-0 mt-2.5 w-56 rounded-2xl bg-neutral-950/95 backdrop-blur-2xl border border-amber-500/25 shadow-[0_20px_50px_rgba(0,0,0,0.9)] p-2 z-50 animate-in fade-in zoom-in-95 duration-200"
                  role="menu"
                >
                  <div className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-neutral-500 border-b border-neutral-800/80 mb-1">
                    Quick Navigation
                  </div>
                  <div className="flex flex-col space-y-0.5">
                    {navLinks.map((link) => {
                      const Icon = link.icon;
                      return (
                        <a
                          key={link.label}
                          href={link.href}
                          onClick={(e) => handleSectionLinkClick(link.href, e)}
                          className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-amber-400 hover:bg-neutral-900/80 transition-colors group"
                          role="menuitem"
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon className="w-3.5 h-3.5 text-amber-500/70 group-hover:text-amber-400 transition-colors" />
                            {link.label}
                          </span>
                          <ArrowRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-amber-400 transition-all" />
                        </a>
                      );
                    })}
                  </div>
                  <div className="mt-1.5 pt-2 border-t border-neutral-800/80 px-3 py-1 flex items-center justify-between text-[11px] text-neutral-400">
                    <span>Call Us</span>
                    <a
                      href={`tel:${GYM_DETAILS.phoneRaw}`}
                      className="text-amber-400 hover:underline font-mono"
                    >
                      {GYM_DETAILS.phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

