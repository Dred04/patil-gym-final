/**
 * DRAFT — LEGAL REVIEW REQUIRED
 *
 * Centralized India Digital Personal Data Protection Act, 2023 (DPDP Act)
 * configuration, placeholders, retention inventory, and processor disclosures
 * for Patil's Fitness Gym (Dharwad, Karnataka).
 *
 * IMPORTANT PRE-LAUNCH REQUIREMENT:
 * Do NOT replace placeholders with guessed or fabricated legal entity names,
 * grievance officer identities, or unverified statutory timelines. The gym owner
 * and legal counsel must supply and approve all bracketed values before launch.
 */

export const PRIVACY_NOTICE_VERSION = '2026.11-dpdp-draft-v1';
export const LEGAL_DRAFT_BANNER = 'DRAFT — LEGAL REVIEW REQUIRED';

const envMeta = (import.meta as unknown as { env?: Record<string, string | undefined> }).env || {};

const configuredGrievanceOfficer = (envMeta.VITE_GRIEVANCE_OFFICER_NAME || '').trim();
const configuredGrievanceEmail = (envMeta.VITE_GRIEVANCE_EMAIL || '').trim();
const configuredLegalEntity = (envMeta.VITE_LEGAL_ENTITY_NAME || '').trim();

const isRealConfigValue = (val: string) =>
  Boolean(val) &&
  !val.startsWith('YOUR_') &&
  !val.startsWith('[') &&
  !val.includes('PLACEHOLDER') &&
  !val.includes('REQUIRED');

export const DPDP_CONFIG = {
  noticeVersion: PRIVACY_NOTICE_VERSION,
  lastUpdated: '11 November 2026',
  legalReviewStatus: LEGAL_DRAFT_BANNER,
  dataFiduciary: {
    brandName: "Patil's Fitness Gym",
    legalEntityName: isRealConfigValue(configuredLegalEntity)
      ? configuredLegalEntity
      : "[OWNER_INPUT_REQUIRED: Registered Legal Entity / Proprietorship Name of Patil's Fitness Gym]",
    registrationDetails:
      '[OWNER_INPUT_REQUIRED: Business Registration / Karnataka Shops & Commercial Establishments Reg. No., if applicable]',
    facilityAddress: 'F2JF+J7R, Near Murgamath, Dharwad, Karnataka 580006, India',
    primaryPhone: '+91 74835 82862',
    isLegalEntityConfigured: isRealConfigValue(configuredLegalEntity),
  },
  grievanceContact: {
    isConfigured:
      isRealConfigValue(configuredGrievanceOfficer) && isRealConfigValue(configuredGrievanceEmail),
    officerName: isRealConfigValue(configuredGrievanceOfficer)
      ? configuredGrievanceOfficer
      : '[PRE-LAUNCH_CONFIG_REQUIRED: Designated Grievance Officer Name]',
    designation: 'Grievance Officer / Privacy Contact (DPDP Act)',
    email: isRealConfigValue(configuredGrievanceEmail)
      ? configuredGrievanceEmail
      : '[PRE-LAUNCH_CONFIG_REQUIRED: Designated Grievance Email Address]',
    phone: '+91 74835 82862',
    postalAddress:
      "Grievance Officer, Patil's Fitness Gym, F2JF+J7R, Near Murgamath, Dharwad, Karnataka 580006, India",
    responseSlaNote:
      '[LEGAL_REVIEW_REQUIRED: Confirm applicable statutory response timeframe prescribed under the DPDP Act, 2023 and notified DPDP Rules]',
  },
} as const;

export interface DataRetentionItem {
  category: string;
  collectionPoint: string;
  purpose: string;
  storageLocation: string;
  thirdParty: string;
  proposedRetention: string;
  deletionProcedure: string;
  legalConfirmationRequired: string;
}

export const DATA_RETENTION_INVENTORY: DataRetentionItem[] = [
  {
    category: 'Applicant Name, Phone Number, Gender (optional), Residential Address, Batch Preference, Fitness Goal & Enquiry Message',
    collectionPoint: 'Membership Enquiry Form (#enquiry) and Quick Enquiry Modal',
    purpose: 'Preparing a pre-filled WhatsApp enquiry message so the prospective member can contact Patil\'s Fitness Gym regarding Morning or Evening batch availability',
    storageLocation: 'Formatted in browser memory and pre-filled into the user\'s WhatsApp application; not stored in a website database',
    thirdParty: 'WhatsApp / Meta Platforms (only if the user confirms and taps Send in WhatsApp)',
    proposedRetention: '[OWNER_AND_LEGAL_CONFIRMATION_REQUIRED: Not persisted on website servers; WhatsApp chat retention governed by gym owner\'s business phone policy]',
    deletionProcedure: 'Cleared from the browser form upon tab close; WhatsApp chat thread deletion upon verified erasure request via /data-rights',
    legalConfirmationRequired: 'Confirm whether local tax, accounting, or commercial establishment rules require separate record retention once an applicant converts into a paying gym member.',
  },
  {
    category: 'Granular Consent & Withdrawal Audit Records (Consent ID, Reference ID, Phone Hash/Reference, Purpose, Status, Policy Version, Timestamps)',
    collectionPoint: 'Membership Enquiry Form (#enquiry), Quick Enquiry Modal, and Consent Withdrawal Portal (/data-rights)',
    purpose: 'Demonstrating verifiable DPDP consent and recording withdrawal of optional marketing consent so future promotional messages cease immediately',
    storageLocation: 'Restricted server-side DPDP audit ledger',
    thirdParty: 'None (restricted internal server memory)',
    proposedRetention: '[LEGAL_CONFIRMATION_REQUIRED: Retain consent/withdrawal audit trail for applicable statutory limitation period to demonstrate compliance]',
    deletionProcedure: 'Retained as minimal suppression/audit proof even after marketing consent withdrawal so the user is not contacted again for marketing.',
    legalConfirmationRequired: 'Legal counsel to confirm exact retention period for consent logs and suppression lists under the DPDP Act, 2023.',
  },
  {
    category: 'Data Principal Rights & Grievance Requests (Request ID, Name, Contact Phone/Email, Request Category, Description, Status, Timestamps)',
    collectionPoint: 'Data Principal Rights & Grievance Portal (/data-rights)',
    purpose: 'Investigating, verifying identity for, and fulfilling requests for access, correction, erasure, consent withdrawal, or grievance redressal',
    storageLocation: 'Restricted server-side DPDP ledger',
    thirdParty: 'None (restricted internal server memory)',
    proposedRetention: '[LEGAL_CONFIRMATION_REQUIRED: Retain request handling log as evidence of grievance resolution and statutory compliance]',
    deletionProcedure: 'Restricted administrative purge following expiration of statutory dispute/audit window.',
    legalConfirmationRequired: 'Confirm record-keeping obligations for Data Protection Board of India inquiries and grievance logs.',
  },
  {
    category: 'Coach Patil AI Chatbot Messages',
    collectionPoint: 'Floating AI Gym Assistant (GymChatbot.tsx -> POST /api/chat)',
    purpose: 'Providing real-time answers regarding gym timings, equipment, and general workout warmup routines',
    storageLocation: 'Transient React state in browser memory during the active session; not written to application disk',
    thirdParty: 'Google LLC (Gemini API via server-side @google/genai SDK)',
    proposedRetention: 'Cleared immediately when the browser tab closes or when the user clicks Reset Conversation; subject to Google Cloud/Gemini API data-processing terms',
    deletionProcedure: 'User can clear session immediately via the Reset button in the chat header; no persistent application database record exists to delete.',
    legalConfirmationRequired: 'Verify Google Gemini API workspace/project settings regarding API prompt logging and international processing locations.',
  },
  {
    category: 'Client IP Address & Request Timestamps (Abuse Prevention & Rate Limiting)',
    collectionPoint: 'Express backend API endpoints (/api/chat, /api/dpdp/*)',
    purpose: 'Preventing automated spam, denial-of-service, and brute-force abuse of public forms and AI endpoints',
    storageLocation: 'Volatile server RAM (sliding-window Map capped at 2,000 keys) and hosting provider infrastructure access logs',
    thirdParty: 'Hosting / Cloud Infrastructure Provider (e.g., Google Cloud Run)',
    proposedRetention: '60 seconds to 10 minutes in application memory; hosting provider log retention governed by cloud project log bucket settings',
    deletionProcedure: 'Automatically evicted from application RAM upon sliding-window expiry or process restart.',
    legalConfirmationRequired: 'Confirm cloud hosting log retention period (e.g., 30 days in Cloud Logging) with deployment administrator.',
  },
  {
    category: 'Third-Party Embed & Tracking Consent Preferences',
    collectionPoint: 'Privacy & Third-Party Embed Consent Banner',
    purpose: 'Remembering whether the visitor allowed or rejected optional third-party embeds (such as the interactive Google Maps iframe)',
    storageLocation: 'Browser localStorage key pfg_dpdp_tracking_prefs_v1 on the visitor device',
    thirdParty: 'None (stored locally in visitor browser)',
    proposedRetention: 'Stored locally until cleared by the visitor or updated via the Footer "Privacy & Cookie Preferences" control',
    deletionProcedure: 'Visitor can click "Reject Optional" or clear site storage in browser settings at any time.',
    legalConfirmationRequired: 'None required for strictly local preference storage, subject to general notice review.',
  },
];

export interface ThirdPartyProcessorItem {
  provider: string;
  serviceUsed: string;
  dataShared: string;
  purpose: string;
  classification: 'Essential for Requested Service' | 'Optional / Consent-Gated' | 'Infrastructure';
  reviewNotes: string;
}

export const THIRD_PARTY_PROCESSORS: ThirdPartyProcessorItem[] = [
  {
    provider: 'WhatsApp / Meta Platforms, Inc.',
    serviceUsed: 'wa.me Click-to-Chat External Redirect',
    dataShared: 'Pre-filled enquiry text (Name, Phone, Address, Batch, Goal) only when opened and sent by the user',
    purpose: 'Allowing the prospective member to initiate a direct WhatsApp conversation with the gym owner (+91 74835 82862)',
    classification: 'Essential for Requested Service',
    reviewNotes: 'The website never transmits messages via a background WhatsApp Business Cloud API; the user reviews and manually taps Send inside their own WhatsApp application.',
  },
  {
    provider: 'Google LLC (Google Gemini API)',
    serviceUsed: 'Server-side @google/genai SDK (/api/chat)',
    dataShared: 'Text messages typed into the Coach Patil AI assistant (up to 20 messages per conversation)',
    purpose: 'Generating helpful responses about gym hours, equipment, and workouts when a visitor uses the chatbot',
    classification: 'Essential for Requested Service',
    reviewNotes: 'Only invoked when a visitor actively opens and messages the Coach AI assistant. Visitors are advised not to enter sensitive personal data into the chat.',
  },
  {
    provider: 'Google LLC (Google Maps Embed)',
    serviceUsed: 'Embedded Google Maps iframe in Location & Directions section',
    dataShared: 'Browser IP address, User-Agent, and standard Google Maps cookies when the embedded map iframe loads',
    purpose: 'Displaying an interactive map pin of the Dharwad facility near Murgamath',
    classification: 'Optional / Consent-Gated',
    reviewNotes: 'Gated behind the visitor’s third-party embed consent choice. When rejected or not yet accepted, a static location card and direct external link remain available without loading the third-party iframe.',
  },
  {
    provider: 'Google Fonts & Unsplash CDN',
    serviceUsed: 'Static web fonts (fonts.googleapis.com / fonts.gstatic.com) and 1 stock nutrition card image (images.unsplash.com)',
    dataShared: 'Standard HTTP asset request headers (IP address, User-Agent, Referer)',
    purpose: 'Rendering typography and facility showcase imagery',
    classification: 'Infrastructure',
    reviewNotes: 'Can be self-hosted prior to production launch if legal counsel recommends eliminating third-party CDN asset requests.',
  },
];
