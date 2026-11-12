# Patil's Fitness Gym — Vercel Production Deployment Report

**Date:** 12 November 2026  
**Project:** Patil's Fitness Gym (Dharwad, Karnataka)  
**Target Platform:** GitHub + Vercel (Vite Static Frontend + Vercel Node.js Serverless Functions)

---

## 1. Files Changed & Created

### Created Files
- `/src/server/apiApp.ts` — Extracted the Express API application (`createApiApp()`) into a shared, reusable module containing all API endpoints (`POST /api/chat`, `POST /api/dpdp/data-rights`, `POST /api/dpdp/consent/withdraw`, `GET /api/dpdp/admin/records`), security middleware, IP extraction, rate limiters, and error handlers.
- `/api/index.ts` — Created the Vercel Serverless Function entry point that exports `createApiApp()` directly without calling `app.listen()` or importing development Vite middleware.
- `/vercel.json` — Created the Vercel deployment configuration specifying `framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, `/api/(.*)` serverless rewrites, SPA deep-link fallback rewrites (`/((?!api/|assets/).*)` -> `/index.html`), and CDN-level HTTP security headers.
- `/VERCEL_DEPLOYMENT_GUIDE.md` — Created the step-by-step Vercel setup, environment variable, deployment, testing, and custom domain guide.
- `/VERCEL_DEPLOYMENT_REPORT.md` — Created this technical deployment readiness report.

### Modified Files
- `/server.ts` — Updated the local development/standalone server entry point to mount the shared `createApiApp()` instance and only start the HTTP listener (`app.listen`) and Vite middleware when `!process.env.VERCEL`, eliminating route duplication.
- `/src/components/Header.tsx` — Enhanced client-side navigation so clicking the brand logo or section anchors (`#equipment`, `#schedule`, `#gallery`, `#location`) while viewing nested routes (`/privacy`, `/data-rights`, `/terms`) navigates back to `/` smoothly without requiring a full page reload.
- `/.gitignore` — Added `.vercel/` to ensure local Vercel CLI artifacts are excluded from GitHub alongside `node_modules/`, `dist/`, and `.env*`.
- `/.env.example` — Updated with clean placeholder names and documentation for Vercel Server-Side vs. Build-Time environment variables.

### Removed Files
- `/public/assets/aistudio/patil_s-fitness-gym_d2953e41.zip` — Removed an unused archive from `public/` so it is not copied into the production `dist/` bundle or committed to GitHub.

---

## 2. Architecture & Backend Compatibility Changes

1. **Zero-Duplication Shared API Architecture (`src/server/apiApp.ts` + `api/index.ts` + `server.ts`):**
   - Previously, `server.ts` defined all Express routes inline and unconditionally executed `await import('vite')` (in dev) and `app.listen(portNumber, '0.0.0.0')` at module load time.
   - On Vercel, serverless functions must export a request handler `(req, res)` without binding a persistent port or loading dev-only bundler middleware.
   - By isolating the API routes and security middleware in `src/server/apiApp.ts`, `/api/index.ts` cleanly exports the Express app for Vercel's Node.js Serverless runtime, while `server.ts` reuses the exact same API app for local `npm run dev`.
2. **SPA Routing & Deep-Link Refresh Support (`vercel.json` + `Header.tsx`):**
   - Configured `vercel.json` rewrites so that `/api/*` requests are routed to `/api/index.ts` and all non-asset client routes (`/privacy`, `/data-rights`, `/terms`) rewrite to `/index.html`, preventing `404 Not Found` errors on browser refresh.
3. **Stateless Serverless Logging for DPDP Endpoints:**
   - Added structured, privacy-masked JSON audit log output (`DPDP_DATA_RIGHTS_REQUEST` and `DPDP_MARKETING_CONSENT_WITHDRAWN`) on `POST /api/dpdp/data-rights` and `POST /api/dpdp/consent/withdraw` so that Vercel Runtime Logs capture every privacy request reference ID and timestamp even across serverless cold starts.

---

## 3. Security Changes

1. **API Key Protection (`GEMINI_API_KEY`):**
   - Confirmed `GEMINI_API_KEY` is read exclusively on the backend (`process.env.GEMINI_API_KEY` in `src/server/apiApp.ts`) and never exposed via `VITE_` variables or client bundles.
   - If `GEMINI_API_KEY` is unset or a placeholder, `getServerGeminiClient()` returns `null` and `/api/chat` responds gracefully using verified gym information without throwing an unhandled error.
2. **Same-Origin POST Enforcement:**
   - Added `isAllowedSameOriginRequest(req)` on `/api/*` `POST` routes (`src/server/apiApp.ts`), blocking cross-origin `POST` requests whose `Origin` header host does not match `x-forwarded-host` / `host` (`HTTP 403`).
3. **Reverse-Proxy Client IP Extraction (`extractClientIp`):**
   - Updated the rate limiter to inspect `x-real-ip` and `x-forwarded-for` (populated by Vercel's edge proxy) before falling back to `req.ip`.
4. **CDN & Function Security Headers:**
   - Configured `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Permitted-Cross-Domain-Policies: none`, `Permissions-Policy`, and `Cache-Control: no-store` (on `/api/*`) in both `vercel.json` (for static CDN responses) and `src/server/apiApp.ts` (for serverless responses).

---

## 4. Build & Lint Results

- **TypeScript Check (`npm run lint` / `tsc --noEmit`):** **PASSED** (0 errors).
- **Production Build (`npm run build` / `vite build`):** **PASSED** (compiled static bundle into `dist/` with zero warnings or missing asset references).

---

## 5. Tests Executed (Local Verification)

All tests below were executed locally against the compiled codebase and live local server (`http://localhost:3000`):

1. **Serverless Handler Export Test:** Verified `/api/index.ts` exports a valid Express function handler without invoking `app.listen()` — **PASSED**.
2. **`vercel.json` Schema & Rewrite Validation:** Verified `framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`, `/api/(.*)` -> `/api`, and `/((?!api/|assets/).*)` -> `/index.html` — **PASSED**.
3. **SPA Route & Security Header Check:** Verified `/`, `/privacy`, `/data-rights`, and `/terms` return `HTTP 200` with `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Content-Security-Policy` — **PASSED**.
4. **Static Asset Resolution:** Verified `/assets/aistudio/WhatsApp_Image_2026-10-31_at_4.36.29_PM_8300df42.jpeg` resolves with `HTTP 200` — **PASSED**.
5. **Enquiry Validation & WhatsApp Link Generation:** Verified `validateEnquiryPayload`, `buildEnquiryWhatsAppUrl`, and `isSafeWhatsAppRedirectUrl` (`https://wa.me/917483582862?text=...`) — **PASSED**.
6. **Chatbot API Endpoint (`POST /api/chat`):** Verified live request returns `HTTP 200` JSON with `Cache-Control: no-store` — **PASSED**.
7. **Cross-Origin API Protection:** Verified `POST /api/chat` with `Origin: https://malicious-site.example.com` is rejected with `HTTP 403` — **PASSED**.
8. **DPDP Endpoints & Admin Bearer Protection:** Verified `POST /api/dpdp/data-rights` (`HTTP 201`), `POST /api/dpdp/consent/withdraw` (`HTTP 200`), and unauthenticated `GET /api/dpdp/admin/records` (`HTTP 401`) — **PASSED**.

*(Note: Live cloud deployment on Vercel has not yet been executed; after importing the repository into Vercel and setting `GEMINI_API_KEY`, run the post-deployment checklist in Section 7 of `VERCEL_DEPLOYMENT_GUIDE.md`.)*

---

## 6. Remaining Requirements & Known Serverless Considerations

1. **Configure `GEMINI_API_KEY` in Vercel Dashboard:** Add `GEMINI_API_KEY` in **Vercel Project Settings → Environment Variables** so Coach Patil AI uses live Gemini model generation in production.
2. **Pre-Launch Legal Placeholders:** Before commercial reliance on `/privacy`, `/data-rights`, and `/terms`, supply the gym's registered legal entity name and designated Grievance Officer contact via `VITE_LEGAL_ENTITY_NAME`, `VITE_GRIEVANCE_OFFICER_NAME`, and `VITE_GRIEVANCE_EMAIL` in Vercel Environment Variables.
3. **Serverless Memory Scope:** As documented in `VERCEL_DEPLOYMENT_GUIDE.md`, in-memory rate-limit buckets and in-memory DPDP audit arrays in `dpdpComplianceService.ts` are scoped to individual warm serverless function instances (with masked audit events also written to Vercel Runtime Logs). If global multi-instance rate limiting or long-term database persistence for `/data-rights` submissions is desired in the future, connect Vercel WAF / Upstash Redis or Vercel Postgres.
