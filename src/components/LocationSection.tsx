import React, { useEffect, useState } from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { ScrollReveal } from '../hooks/useScrollReveal';
import {
  getTrackingConsentPreferences,
  navigateToRoute,
  saveTrackingConsentPreferences,
  TRACKING_PREFS_EVENT,
} from '../utils/dpdpPreferences';
import { MapPin, Navigation, Copy, Check, Clock, ExternalLink, ShieldCheck } from 'lucide-react';

export const LocationSection: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [mapEmbedAllowed, setMapEmbedAllowed] = useState<boolean>(
    () => getTrackingConsentPreferences().optionalThirdPartyEmbeds
  );

  useEffect(() => {
    const syncPrefs = () => {
      setMapEmbedAllowed(getTrackingConsentPreferences().optionalThirdPartyEmbeds);
    };
    window.addEventListener(TRACKING_PREFS_EVENT, syncPrefs);
    return () => window.removeEventListener(TRACKING_PREFS_EVENT, syncPrefs);
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${GYM_DETAILS.name}, ${GYM_DETAILS.address}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleEnableMapEmbed = () => {
    saveTrackingConsentPreferences({
      optionalThirdPartyEmbeds: true,
      optionalAnalytics: false,
    });
    setMapEmbedAllowed(true);
  };

  return (
    <section id="location" className="py-20 sm:py-28 bg-neutral-950 border-b border-white/[0.06] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <ScrollReveal>
          <div className="max-w-3xl mb-14 sm:mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 mb-3 block">
              Dharwad Facility Pin
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
              Location & Directions
            </h2>
            <p className="mt-4 text-base sm:text-lg text-neutral-400 leading-relaxed">
              Located conveniently in Dharwad, Karnataka near Murgamath. 
              Drop in during morning or evening active sessions to tour the equipment and meet the trainers.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Location Details Card */}
          <div className="lg:col-span-5">
            <ScrollReveal delay={100} className="h-full">
              <div className="aesthetic-card rounded-3xl p-8 sm:p-9 flex flex-col justify-between space-y-8 h-full">
                <div className="space-y-6">
                  
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-semibold block mb-1">
                      Facility Coordinates
                    </span>
                    <h3 className="font-display text-3xl font-black uppercase text-white">
                      {GYM_DETAILS.name}
                    </h3>
                    <div className="mt-4 flex items-start gap-3.5 text-sm text-neutral-300">
                      <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0 mt-0.5">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-white text-base leading-snug">{GYM_DETAILS.address}</p>
                        <p className="text-xs text-neutral-400 mt-1 font-mono">Landmark: {GYM_DETAILS.landmark}</p>
                        <p className="text-[11px] font-mono text-neutral-500 mt-1">Plus Code: {GYM_DETAILS.plusCode}</p>
                      </div>
                    </div>
                  </div>

                  {/* Floor Timings Quick Glance */}
                  <div className="p-5 rounded-2xl bg-neutral-950/70 border border-white/[0.04] space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-amber-400">
                      <Clock className="w-4 h-4" />
                      <span>Active Hours</span>
                    </div>
                    <div className="text-xs text-neutral-300 flex justify-between pt-1">
                      <span>Morning Session:</span>
                      <span className="font-mono font-bold text-white">{GYM_DETAILS.hours.morning}</span>
                    </div>
                    <div className="text-xs text-neutral-300 flex justify-between">
                      <span>Evening Session:</span>
                      <span className="font-mono font-bold text-white">{GYM_DETAILS.hours.evening}</span>
                    </div>
                  </div>

                </div>

                {/* Clean Actions */}
                <div className="space-y-3 pt-4 border-t border-white/[0.06]">
                  <a
                    href={GYM_DETAILS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.25)] hover:shadow-[0_0_25px_rgba(245,158,11,0.4)]"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Open in Google Maps</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 text-xs font-semibold tracking-wider border border-white/[0.06] transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-neutral-400" />}
                    <span>{copied ? "Address Copied to Clipboard" : "Copy Address to Clipboard"}</span>
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Interactive Google Maps Frame (Consent-Gated for DPDP Privacy) */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={200} className="h-full">
              <div className="aesthetic-card rounded-3xl overflow-hidden min-h-[380px] h-full flex flex-col">
                <div className="p-4 bg-neutral-950 border-b border-white/[0.06] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs font-medium text-neutral-300">
                      Google Maps · Patil's Fitness Gym
                    </span>
                  </div>
                  <a
                    href={GYM_DETAILS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-amber-400 hover:text-amber-300 flex items-center gap-1 font-medium font-mono"
                  >
                    <span>Full Screen</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="flex-1 w-full h-full min-h-[360px] relative">
                  {mapEmbedAllowed ? (
                    <iframe
                      title="Patil's Fitness Gym Dharwad Location"
                      src="https://maps.google.com/maps?q=Patil's%20Fitness%20Gym%2C%20Dharwad%2C%20Karnataka&t=&z=15&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="100%"
                      className="w-full h-full border-0 grayscale-[30%] contrast-[105%] opacity-90 hover:opacity-100 transition-opacity"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[360px] p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-neutral-950/90 space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div className="max-w-md space-y-1.5">
                        <h4 className="font-display text-xl font-bold uppercase text-white">
                          Interactive Map Paused for Your Privacy
                        </h4>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          Loading the embedded Google Map connects your browser to Google LLC servers and may
                          set third-party cookies. Enable the interactive embed below or open the pin
                          directly in Google Maps. See our{' '}
                          <a
                            href="/privacy"
                            onClick={(e) => navigateToRoute('/privacy', e)}
                            className="text-amber-400 underline underline-offset-2"
                          >
                            Privacy Notice
                          </a>
                          .
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                        <button
                          type="button"
                          onClick={handleEnableMapEmbed}
                          className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          Enable Interactive Map
                        </button>
                        <a
                          href={GYM_DETAILS.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-semibold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5"
                        >
                          <span>Open Externally</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </ScrollReveal>
          </div>

        </div>

      </div>
    </section>
  );
};

