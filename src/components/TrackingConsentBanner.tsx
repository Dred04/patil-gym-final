import React, { useEffect, useState } from 'react';
import {
  getTrackingConsentPreferences,
  navigateToRoute,
  OPEN_PREFS_MODAL_EVENT,
  saveTrackingConsentPreferences,
  TRACKING_PREFS_EVENT,
  TrackingConsentPreferences,
} from '../utils/dpdpPreferences';
import { ShieldCheck, Settings2, X } from 'lucide-react';

export const TrackingConsentBanner: React.FC = () => {
  const [prefs, setPrefs] = useState<TrackingConsentPreferences>(() => getTrackingConsentPreferences());
  const [showManageModal, setShowManageModal] = useState(false);
  const [draftEmbeds, setDraftEmbeds] = useState(prefs.optionalThirdPartyEmbeds);

  useEffect(() => {
    const handlePrefsUpdate = () => {
      const updated = getTrackingConsentPreferences();
      setPrefs(updated);
      setDraftEmbeds(updated.optionalThirdPartyEmbeds);
    };
    const handleOpenModal = () => {
      const current = getTrackingConsentPreferences();
      setDraftEmbeds(current.optionalThirdPartyEmbeds);
      setShowManageModal(true);
    };

    window.addEventListener(TRACKING_PREFS_EVENT, handlePrefsUpdate);
    window.addEventListener(OPEN_PREFS_MODAL_EVENT, handleOpenModal);
    return () => {
      window.removeEventListener(TRACKING_PREFS_EVENT, handlePrefsUpdate);
      window.removeEventListener(OPEN_PREFS_MODAL_EVENT, handleOpenModal);
    };
  }, []);

  const handleAcceptAll = () => {
    const saved = saveTrackingConsentPreferences({
      optionalThirdPartyEmbeds: true,
      optionalAnalytics: false,
    });
    setPrefs(saved);
    setShowManageModal(false);
  };

  const handleRejectAll = () => {
    const saved = saveTrackingConsentPreferences({
      optionalThirdPartyEmbeds: false,
      optionalAnalytics: false,
    });
    setPrefs(saved);
    setShowManageModal(false);
  };

  const handleSaveCustom = () => {
    const saved = saveTrackingConsentPreferences({
      optionalThirdPartyEmbeds: draftEmbeds,
      optionalAnalytics: false,
    });
    setPrefs(saved);
    setShowManageModal(false);
  };

  if (prefs.decided && !showManageModal) {
    return null;
  }

  return (
    <>
      {/* Non-Intrusive Bottom Privacy & Third-Party Embed Consent Banner */}
      {!prefs.decided && !showManageModal && (
        <div
          role="region"
          aria-label="Privacy and third-party embed consent banner"
          className="fixed bottom-16 md:bottom-4 left-3 right-3 sm:left-6 sm:right-auto sm:max-w-lg z-40 rounded-2xl bg-neutral-950/95 border border-neutral-800 p-4 shadow-[0_16px_48px_rgba(0,0,0,0.85)] backdrop-blur-xl text-xs text-neutral-300 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-bold text-white uppercase tracking-wider font-mono text-[11px]">
                Privacy &amp; Third-Party Embed Preferences
              </div>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                We do not use advertising trackers or third-party analytics. We only ask your permission
                before loading the optional interactive Google Maps iframe in our Location section. Read our{' '}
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
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleRejectAll}
              className="flex-1 min-w-[110px] px-3 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer"
            >
              Reject Optional
            </button>
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 min-w-[110px] px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold uppercase tracking-wider text-[10px] transition-colors cursor-pointer"
            >
              Accept Optional
            </button>
            <button
              type="button"
              onClick={() => {
                setDraftEmbeds(prefs.optionalThirdPartyEmbeds);
                setShowManageModal(true);
              }}
              className="px-3 py-2 rounded-lg bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 text-neutral-400 hover:text-white font-semibold uppercase tracking-wider text-[10px] transition-colors cursor-pointer inline-flex items-center gap-1"
            >
              <Settings2 className="w-3 h-3 text-amber-400" />
              <span>Manage Preferences</span>
            </button>
          </div>
        </div>
      )}

      {/* Granular Preferences Modal */}
      {showManageModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage Privacy and Cookie Preferences"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md"
        >
          <div className="w-full max-w-lg rounded-2xl bg-neutral-900 border border-neutral-800 p-6 shadow-2xl space-y-5 text-xs text-neutral-300">
            <div className="flex items-start justify-between gap-3 border-b border-neutral-800 pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400 font-bold block">
                  DPDP Act · Granular Controls
                </span>
                <h3 className="font-display text-2xl font-black uppercase text-white mt-0.5">
                  Manage Privacy &amp; Embed Preferences
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowManageModal(false)}
                className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 cursor-pointer"
                aria-label="Close preferences dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {/* Category 1: Essential */}
              <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-white text-xs">
                    1. Strictly Essential Website Functionality
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Required for form security, abuse rate limiting, and saving your privacy choice in local
                    storage (<code className="text-neutral-300">pfg_dpdp_tracking_prefs_v1</code>). Contains
                    no personal identifiers.
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 font-mono text-[10px] font-bold uppercase shrink-0">
                  Always Active
                </span>
              </div>

              {/* Category 2: Optional Third-Party Embeds */}
              <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <label htmlFor="pref-map-embed" className="font-bold text-white text-xs cursor-pointer">
                    2. Optional Third-Party Google Maps Embed
                  </label>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Loads the interactive Google Maps iframe in the Location section. When disabled, no
                    third-party map iframe is loaded until you explicitly enable it.
                  </p>
                </div>
                <input
                  id="pref-map-embed"
                  type="checkbox"
                  checked={draftEmbeds}
                  onChange={(e) => setDraftEmbeds(e.target.checked)}
                  className="mt-1 w-4 h-4 accent-amber-500 rounded cursor-pointer shrink-0"
                />
              </div>

              {/* Category 3: Non-Essential Analytics & Ad Trackers */}
              <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-white text-xs">
                    3. Non-Essential Analytics &amp; Advertising Trackers
                  </div>
                  <p className="text-[11px] text-neutral-400 leading-relaxed">
                    Patil&apos;s Fitness Gym does not deploy third-party analytics scripts or ad-network
                    pixels on this website.
                  </p>
                </div>
                <span className="px-2 py-0.5 rounded bg-neutral-800 text-neutral-400 font-mono text-[10px] font-bold uppercase shrink-0">
                  None Used
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-neutral-800">
              <button
                type="button"
                onClick={handleRejectAll}
                className="px-4 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-bold uppercase tracking-wider text-[11px] cursor-pointer"
              >
                Reject Optional
              </button>
              <button
                type="button"
                onClick={handleSaveCustom}
                className="px-4 py-2.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-amber-500/40 text-amber-300 font-bold uppercase tracking-wider text-[11px] cursor-pointer"
              >
                Save Selection
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-4 py-2.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold uppercase tracking-wider text-[11px] cursor-pointer"
              >
                Accept Optional
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
