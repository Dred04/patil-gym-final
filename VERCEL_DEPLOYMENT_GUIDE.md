# Patil's Fitness Gym — Vercel Production Deployment Guide

This guide explains how to deploy the **Patil's Fitness Gym (Dharwad)** web application from GitHub to **Vercel** in production.

---

## 1. Detected Framework & Architecture

- **Frontend Framework:** React 19 + TypeScript + Tailwind CSS v4, bundled with **Vite 8** (`@vitejs/plugin-react` & `@tailwindcss/vite`).
- **Backend Architecture:** Express API (`src/server/apiApp.ts`) exposed as a **Vercel Node.js Serverless Function** at `/api/index.ts`.
  - In local development (`npm run dev`), `server.ts` mounts the shared API app alongside Vite's dev middleware on port `3000`.
  - On Vercel, static assets (`dist/`) are served by Vercel's Edge CDN, and all `/api/*` requests (`/api/chat`, `/api/dpdp/data-rights`, `/api/dpdp/consent/withdraw`, `/api/dpdp/admin/records`) are routed to the serverless function `/api/index.ts` without starting a persistent `app.listen()` HTTP server.
- **Enquiry Workflow:** Direct client-side validation + pre-filled WhatsApp redirect (`https://wa.me/917483582862`). No Google Sheets or external database is required for customer enquiries.

---

## 2. Build & Output Settings

Vercel automatically reads these settings from `vercel.json`, or you can verify them in **Project Settings → Build and Development Settings**:

| Setting | Value |
| :--- | :--- |
| **Framework Preset** | `Vite` |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |
| **Node.js Version** | `20.x` or `22.x` (Vercel default) |

---

## 3. Required Vercel Configuration (`vercel.json`)

The repository includes a production-ready `vercel.json` at the project root that configures:

1. **API Serverless Routing:** Rewrites `/api/(.*)` to `/api` (`/api/index.ts`), ensuring `POST /api/chat`, `POST /api/dpdp/data-rights`, `POST /api/dpdp/consent/withdraw`, and `GET /api/dpdp/admin/records` execute as serverless functions.
2. **SPA Deep-Link Routing:** Rewrites `/((?!api/|assets/).*)` to `/index.html` so refreshing or directly visiting `/privacy`, `/data-rights`, or `/terms` renders the React application instead of returning a `404 Not Found`.
3. **Hardened HTTP Security Headers:** Applies `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Permitted-Cross-Domain-Policies: none`, `Permissions-Policy`, `Content-Security-Policy`, and `Cache-Control: no-store` (for `/api/*`).

---

## 4. Environment Variables

Configure the following in **Vercel Dashboard → Project → Settings → Environment Variables** before deploying to Production:

### Server-Side Variables (Private — Never prefix with `VITE_`)

| Variable Name | Required? | Purpose |
| :--- | :--- | :--- |
| `GEMINI_API_KEY` | **Recommended** (Required for live Gemini AI generation) | Server-side API key used exclusively by `POST /api/chat` (`@google/genai`) for the Coach Patil AI assistant. **Never expose this key with a `VITE_` prefix.** If omitted, `/api/chat` gracefully falls back to verified gym information without crashing. |
| `ADMIN_STATUS_TOKEN` | Optional | High-entropy secret token required in the `Authorization: Bearer <token>` header to access `GET /api/dpdp/admin/records`. |

### Public Build-Time Variables (Optional / Pre-Launch Legal Configuration)

| Variable Name | Required? | Purpose |
| :--- | :--- | :--- |
| `VITE_LEGAL_ENTITY_NAME` | Pre-launch | Registered legal entity / proprietorship name displayed on `/privacy` and `/terms`. |
| `VITE_GRIEVANCE_OFFICER_NAME` | Pre-launch | Designated Grievance Officer name displayed in the Footer, `/privacy`, and `/data-rights`. |
| `VITE_GRIEVANCE_EMAIL` | Pre-launch | Designated Grievance Officer email displayed in the Footer, `/privacy`, and `/data-rights`. |

> **Note:** All Google Sheets environment variables (`GOOGLE_SHEETS_SPREADSHEET_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEETS_TAB_NAME`) have been permanently removed and are **not** used.

---

## 5. How to Import the GitHub Repository into Vercel

1. Push your local Git branch to your GitHub repository (ensure `.env` is excluded via `.gitignore`).
2. Log in to [https://vercel.com/dashboard](https://vercel.com/dashboard) and click **Add New... → Project**.
3. Select **Import Git Repository** and choose your **Patil's Fitness Gym** GitHub repository.
4. Confirm that Vercel detects:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Expand the **Environment Variables** section and add `GEMINI_API_KEY` (and optional `ADMIN_STATUS_TOKEN` / `VITE_*` variables) for the **Production**, **Preview**, and **Development** environments.

---

## 6. How to Deploy

1. Click **Deploy** in the Vercel setup screen.
2. Vercel will install dependencies, run `vite build` to generate the static frontend in `dist/`, and bundle `/api/index.ts` as a serverless function.
3. Subsequent commits pushed to your production Git branch on GitHub will automatically trigger a new Production deployment on Vercel; pull requests or non-production branches will generate isolated Preview deployments.

---

## 7. How to Test the Deployed Website

After Vercel completes the deployment, verify the following on your `.vercel.app` URL:

1. **Homepage & Visual Assets (`/`)**:
   - Confirm the hero image, gym logo, equipment cards, schedule status badge, gallery lightbox, and location card load without broken images or console errors.
2. **DirectSPA Route Refresh (`/privacy`, `/data-rights`, `/terms`)**:
   - Navigate to `/privacy`, `/data-rights`, and `/terms` and press **Refresh (F5 / Cmd+R)** in the browser to verify that `vercel.json` serves the SPA cleanly with HTTP `200`.
3. **Membership Enquiry Form (`#enquiry` & Quick Enquiry Modal)**:
   - Submit with empty/invalid fields and confirm validation errors appear.
   - Submit valid details and confirm WhatsApp opens (`https://wa.me/917483582862?text=...`) with the pre-filled message and displays the instruction to press **Send** in WhatsApp.
4. **Coach Patil AI Chatbot (`POST /api/chat`)**:
   - Click the floating **Coach AI** button, send a question (e.g., *"What are the morning and evening batch hours?"*), and verify a `200 OK` JSON response is returned.
5. **Security & Admin Protection (`GET /api/dpdp/admin/records`)**:
   - Open `/api/dpdp/admin/records` in a browser without a bearer token and confirm it returns `401 Unauthorized`.

---

## 8. How to Connect a Custom Domain

1. Open your project in the **Vercel Dashboard → Settings → Domains**.
2. Enter your custom domain (e.g., `patilsfitnessgym.in` or `www.patilsfitnessgym.com`) and click **Add**.
3. At your domain registrar (e.g., GoDaddy, Namecheap, Cloudflare, Hostinger), configure the DNS records displayed by Vercel:
   - **Apex Domain (`@`):** `A` record pointing to `76.76.21.21`
   - **Subdomain (`www`):** `CNAME` record pointing to `cname.vercel-dns.com`
4. Wait for DNS propagation; Vercel will automatically provision and renew a free Let's Encrypt SSL/TLS certificate (HTTPS).

---

## 9. Known Serverless Limitations & Optional External Services

Because Vercel executes `/api/*` routes inside stateless, auto-scaling **Serverless Functions** rather than a single long-lived Node.js process:

1. **Per-Instance Rate Limiting (`src/server/apiApp.ts`):**
   - The built-in sliding-window rate limiter tracks client IPs (`x-real-ip` / `x-forwarded-for`) in memory within each warm serverless instance. This protects against rapid bursts hitting the same warm instance, but state is not shared across separate concurrent cold starts.
   - **Simplest Production Alternative (if needed):** Enable **Vercel WAF Rate Limiting** in the Vercel Dashboard or connect **Upstash Redis (`@upstash/ratelimit`)** via the Vercel Marketplace.
2. **Ephemeral In-Memory DPDP Audit Ledger (`src/server/dpdpComplianceService.ts`):**
   - When a visitor submits a privacy request (`POST /api/dpdp/data-rights`) or marketing consent withdrawal (`POST /api/dpdp/consent/withdraw`), the serverless function validates the input, generates a reference ID (`DPR-...` / `CNS-...`), writes a structured, masked audit event (`DPDP_DATA_RIGHTS_REQUEST` / `DPDP_MARKETING_CONSENT_WITHDRAWN`) to **Vercel Runtime Logs** (`stdout`), and keeps a copy in the warm instance's memory.
   - Because serverless memory resets on cold starts, in-memory arrays do not persist indefinitely across function restarts.
   - **Simplest Production Alternatives (if long-term server-side persistence is required):**
     - Attach **Vercel KV (Upstash Redis)** or **Vercel Postgres (Neon)** to persist `ConsentRecord` and `StoredDataRightsRecord` entries, or
     - Configure an email notification service (such as **Resend**) inside `/api/dpdp/*` to email each privacy request directly to the designated Grievance Officer.
