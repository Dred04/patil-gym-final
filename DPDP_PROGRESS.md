# Patil's Fitness Gym — India DPDP Act, 2023 Compliance Progress Log

> **LEGAL NOTICE:** `DRAFT — LEGAL REVIEW REQUIRED`  
> This document and the accompanying privacy, consent, terms, data-rights, and breach-response artifacts are engineering and operational implementations designed to support alignment with India's Digital Personal Data Protection Act, 2023 (DPDP Act). They do not constitute formal legal advice or a certification of legal compliance. All legal notices, retention schedules, and statutory procedures must be reviewed and approved by qualified Indian legal counsel prior to production reliance.

---

## A. Project Status

- **Current Git Branch:** `compliance/dpdp`
- **Date of Audit & Implementation:** 2026-11-12
- **Overall Implementation Status:** Completed (with direct WhatsApp enquiry workflow and zero external database storage for enquiries).
- **Git Push Confirmation:** **CONFIRMED — NO PUSH OCCURRED.**

---

## B. Personal Data Inventory

| Data Category | Collection Point | Purpose | Storage Location | Third Party / Processor | Retention |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Applicant Full Name, Phone Number, Gender (Optional), Residential Address, Batch Preference, Fitness Goal & Message** | Membership Enquiry Form (`#enquiry` in `EnquirySection.tsx`), Quick Enquiry Modal (`EnquiryModal.tsx`) | Format a pre-filled WhatsApp enquiry message so the prospective member can send it to Patil's Fitness Gym (`+91 74835 82862`) | Browser memory only; pre-filled into user's WhatsApp client URL (no website database or server storage) | WhatsApp / Meta Platforms (only when user confirms and taps Send in WhatsApp) | Transient in browser form; WhatsApp chat retention governed by gym owner's business phone policy |
| **Granular Consent & Withdrawal Records** (`consentId`, `enquiryId`, `purpose`, `status`, `noticeVersion`, `timestamp`, `source`, `withdrawnAt`) | Consent Withdrawal Portal (`/data-rights`) | Demonstrate verifiable consent withdrawal for optional promotional messages | Restricted server-side in-memory DPDP audit store | None | `[LEGAL_AND_OWNER_CONFIRMATION_REQUIRED]` |
| **Data Rights & Grievance Requests** (`requestId`, `name`, `contact`, `requestType`, `description`, `referenceId`, `preferredMethod`, `status`, `submittedAt`) | Data Rights & Grievance Portal (`/data-rights`) | Process access, correction, erasure, consent withdrawal, and grievance redressal requests under the DPDP Act | Restricted server-side in-memory DPDP store | None | `[LEGAL_AND_OWNER_CONFIRMATION_REQUIRED]` |
| **AI Chatbot Conversation Messages** | Coach Patil AI Chatbot (`GymChatbot.tsx` -> `POST /api/chat`) | Answer user questions about batch timings, equipment, and workouts | React component memory during active tab session; not persisted to disk by the app | Google LLC (Gemini API via `@google/genai` SDK) | Transient in application memory (cleared on page reload or Reset button) |
| **Client IP Address & Request Timestamps** | Express Server (`server.ts` rate limiter & request handling) | Abuse prevention, rate limiting (`POST /api/chat`, `POST /api/dpdp/*`), and transport security | In-memory `Map` in `server.ts` (`MAX_TRACKED_IPS = 2000`) | Hosting infrastructure provider (Google Cloud Run request logs) | Application memory: `60 seconds` to `10 minutes` sliding window |
| **Privacy & Third-Party Embed Preferences** | Privacy & Embed Consent Banner (`TrackingConsentBanner.tsx`) | Remember whether the visitor has accepted or rejected optional third-party embeds (such as the interactive Google Maps iframe) | Browser `localStorage` key `pfg_dpdp_tracking_prefs_v1` | None (local browser preference only) | Until cleared by user in browser or changed via "Privacy & Cookie Preferences" in footer |
