import React from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { DPDP_CONFIG } from '../data/dpdpConfig';
import { navigateToRoute, openTrackingPreferencesManager } from '../utils/dpdpPreferences';
import { PatilGymLogo } from './PatilGymLogo';
import { Instagram, MapPin, Phone, Clock, ArrowUp, Navigation, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800/80 pt-16 pb-24 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-neutral-800/80">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <PatilGymLogo size={44} className="w-11 h-11" />
              <div className="flex flex-col">
                <span className="font-display text-2xl font-black uppercase tracking-wider text-white leading-none">
                  Patil's Fitness Gym
                </span>
                <span className="text-[10px] font-mono tracking-widest text-amber-500 font-semibold uppercase mt-0.5">
                  Dharwad, Karnataka
                </span>
              </div>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Dedicated strength training, free weights, and cardio conditioning facility located in Dharwad, Karnataka.
            </p>
            <div className="pt-2">
              <a
                href={GYM_DETAILS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
              >
                <Instagram className="w-4 h-4 text-pink-400" />
                <span>Follow {GYM_DETAILS.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-200 mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="/#about" onClick={() => navigateToRoute('/')} className="hover:text-white transition-colors">About & Culture</a>
              </li>
              <li>
                <a href="/#equipment" onClick={() => navigateToRoute('/')} className="hover:text-white transition-colors">Training Equipment</a>
              </li>
              <li>
                <a href="/#schedule" onClick={() => navigateToRoute('/')} className="hover:text-white transition-colors">Morning & Evening Batches</a>
              </li>
              <li>
                <a href="/#gallery" onClick={() => navigateToRoute('/')} className="hover:text-white transition-colors">Facility Showcase</a>
              </li>
              <li>
                <a href="/#reviews" onClick={() => navigateToRoute('/')} className="hover:text-white transition-colors">Verified Member Reviews</a>
              </li>
              <li>
                <a href="/#location" onClick={() => navigateToRoute('/')} className="hover:text-white transition-colors">Location & Directions</a>
              </li>
            </ul>
          </div>

          {/* Timings */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-200 mb-4">
              Batch Timings
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-neutral-200 font-semibold">Morning Session</div>
                  <div className="font-mono text-neutral-400">{GYM_DETAILS.hours.morning}</div>
                  <div className="text-[10px] text-neutral-500">Monday – Saturday</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-neutral-200 font-semibold">Evening Session</div>
                  <div className="font-mono text-neutral-400">{GYM_DETAILS.hours.evening}</div>
                  <div className="text-[10px] text-neutral-500">Monday – Saturday</div>
                </div>
              </div>

              <div className="text-[11px] text-neutral-500 pt-1">
                Sunday: Closed for maintenance
              </div>
            </div>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-200 mb-4">
              Gym Location
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-neutral-200 font-semibold">Address</div>
                  <div>{GYM_DETAILS.address}</div>
                  <div className="text-neutral-500">({GYM_DETAILS.landmark})</div>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <div className="text-neutral-200 font-semibold">Phone Inquiries</div>
                  <a href={`tel:${GYM_DETAILS.phoneRaw}`} className="font-mono text-neutral-300 hover:text-white">
                    {GYM_DETAILS.phone}
                  </a>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={GYM_DETAILS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-400 hover:text-amber-300 underline underline-offset-4"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open Google Maps</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* DPDP Privacy Links & Grievance Redressal Contact Bar */}
        <div className="py-6 border-b border-neutral-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <a
              href="/privacy"
              onClick={(e) => navigateToRoute('/privacy', e)}
              className="text-neutral-300 hover:text-amber-400 font-semibold transition-colors inline-flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-amber-500" />
              <span>Privacy Notice</span>
            </a>
            <a
              href="/data-rights"
              onClick={(e) => navigateToRoute('/data-rights', e)}
              className="text-neutral-300 hover:text-amber-400 font-semibold transition-colors"
            >
              Data Rights &amp; Withdraw Consent
            </a>
            <a
              href="/terms"
              onClick={(e) => navigateToRoute('/terms', e)}
              className="text-neutral-300 hover:text-amber-400 font-semibold transition-colors"
            >
              Terms &amp; Conditions
            </a>
            <button
              type="button"
              onClick={openTrackingPreferencesManager}
              className="text-neutral-400 hover:text-white underline underline-offset-4 transition-colors cursor-pointer"
            >
              Privacy &amp; Cookie Preferences
            </button>
          </div>

          <div className="text-[11px] text-neutral-500 font-mono">
            <span>Grievance Contact: </span>
            <span className="text-neutral-300">{DPDP_CONFIG.grievanceContact.officerName}</span>
            <span> · </span>
            <span className="text-amber-400/90">{DPDP_CONFIG.grievanceContact.email}</span>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © {new Date().getFullYear()} Patil's Fitness Gym. All rights reserved. Dharwad, Karnataka.
          </div>

          <div className="flex items-center gap-6">
            <span>Verified Local Business</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

