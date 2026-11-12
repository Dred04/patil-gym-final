import { PRIVACY_NOTICE_VERSION } from '../data/dpdpConfig';

export const TRACKING_PREFS_STORAGE_KEY = 'pfg_dpdp_tracking_prefs_v1';
export const TRACKING_PREFS_EVENT = 'pfg-dpdp-prefs-changed';
export const OPEN_PREFS_MODAL_EVENT = 'pfg-dpdp-open-prefs-modal';
export const SPA_ROUTE_EVENT = 'pfg-spa-route-changed';

export interface TrackingConsentPreferences {
  decided: boolean;
  optionalThirdPartyEmbeds: boolean;
  optionalAnalytics: boolean;
  updatedAt: string;
  noticeVersion: string;
}

const DEFAULT_UNDETERMINED_PREFS: TrackingConsentPreferences = {
  decided: false,
  optionalThirdPartyEmbeds: false,
  optionalAnalytics: false,
  updatedAt: '',
  noticeVersion: PRIVACY_NOTICE_VERSION,
};

export function getTrackingConsentPreferences(): TrackingConsentPreferences {
  if (typeof window === 'undefined') {
    return DEFAULT_UNDETERMINED_PREFS;
  }
  try {
    const raw = window.localStorage.getItem(TRACKING_PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_UNDETERMINED_PREFS;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_UNDETERMINED_PREFS;
    return {
      decided: Boolean(parsed.decided),
      optionalThirdPartyEmbeds: parsed.decided ? Boolean(parsed.optionalThirdPartyEmbeds) : false,
      optionalAnalytics: parsed.decided ? Boolean(parsed.optionalAnalytics) : false,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
      noticeVersion: typeof parsed.noticeVersion === 'string' ? parsed.noticeVersion : PRIVACY_NOTICE_VERSION,
    };
  } catch {
    return DEFAULT_UNDETERMINED_PREFS;
  }
}

export function saveTrackingConsentPreferences(choices: {
  optionalThirdPartyEmbeds: boolean;
  optionalAnalytics: boolean;
}): TrackingConsentPreferences {
  const next: TrackingConsentPreferences = {
    decided: true,
    optionalThirdPartyEmbeds: Boolean(choices.optionalThirdPartyEmbeds),
    optionalAnalytics: Boolean(choices.optionalAnalytics),
    updatedAt: new Date().toISOString(),
    noticeVersion: PRIVACY_NOTICE_VERSION,
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(TRACKING_PREFS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in private browsing
    }
    window.dispatchEvent(new CustomEvent(TRACKING_PREFS_EVENT, { detail: next }));
  }
  return next;
}

export function openTrackingPreferencesManager(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(OPEN_PREFS_MODAL_EVENT));
  }
}

export function navigateToRoute(path: string, e?: { preventDefault: () => void }): void {
  if (e) {
    e.preventDefault();
  }
  if (typeof window !== 'undefined') {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new CustomEvent(SPA_ROUTE_EVENT, { detail: path }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
