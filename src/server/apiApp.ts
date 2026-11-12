import crypto from 'crypto';
import express, { Express, NextFunction, Request, Response } from 'express';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import {
  getRestrictedDpdpAuditSummary,
  processDataRightsRequest,
  recordMarketingConsentWithdrawal,
} from './dpdpComplianceService';
import {
  isValidEmailAddress,
  isValidIndianMobile,
  normalizeIndianPhone,
  sanitizeInputText,
} from '../utils/enquiryWorkflow';

dotenv.config();

const IS_PRODUCTION = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);

export const SECURITY_CSP_HEADER = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://images.unsplash.com https://*.googleapis.com https://*.gstatic.com",
  "frame-src 'self' https://maps.google.com https://www.google.com",
  "connect-src 'self' ws: wss: https://fonts.googleapis.com https://fonts.gstatic.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

function extractClientIp(req: Request): string {
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  const forwardedFor = req.headers['x-forwarded-for'];
  if (typeof forwardedFor === 'string' && forwardedFor.trim()) {
    return forwardedFor.split(',')[0].trim().slice(0, 64);
  }
  const rawIp = req.ip || req.socket?.remoteAddress || 'unknown';
  return rawIp.slice(0, 64);
}

/**
 * Memory-bounded sliding-window rate limiter per client IP.
 * Note on Vercel Serverless: Provides per-instance burst protection within warm serverless function
 * containers. For global distributed rate-limiting across concurrent serverless instances, configure
 * Vercel WAF Rate Limiting or an external store such as Upstash Redis.
 */
interface RateLimitBucket {
  timestamps: number[];
}

function createRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  message: string;
}) {
  const buckets = new Map<string, RateLimitBucket>();
  const MAX_TRACKED_IPS = 2000;

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const clientKey = extractClientIp(req);

    if (buckets.size >= MAX_TRACKED_IPS) {
      for (const [key, bucket] of buckets.entries()) {
        const active = bucket.timestamps.filter((t) => now - t < options.windowMs);
        if (active.length === 0) {
          buckets.delete(key);
        } else {
          bucket.timestamps = active;
        }
      }
      if (buckets.size >= MAX_TRACKED_IPS) {
        const oldestKey = buckets.keys().next().value;
        if (oldestKey) buckets.delete(oldestKey);
      }
    }

    const existing = buckets.get(clientKey) || { timestamps: [] };
    existing.timestamps = existing.timestamps.filter((t) => now - t < options.windowMs);

    if (existing.timestamps.length >= options.maxRequests) {
      const retryAfterSeconds = Math.max(
        1,
        Math.ceil((options.windowMs - (now - existing.timestamps[0])) / 1000)
      );
      res.setHeader('Retry-After', String(retryAfterSeconds));
      return res.status(429).json({
        success: false,
        error: options.message,
      });
    }

    existing.timestamps.push(now);
    buckets.set(clientKey, existing);
    next();
  };
}

const chatRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 20,
  message:
    'Too many chat messages sent in a short period. Please wait a moment or message us on WhatsApp at +91 74835 82862.',
});

const dpdpSubmissionRateLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 8,
  message:
    'Too many privacy requests from this connection. Please wait a few minutes or call +91 74835 82862 directly.',
});

const statusRateLimiter = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 30,
  message: 'Too many status requests. Please slow down.',
});

function getServerGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY' || apiKey.startsWith('YOUR_')) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const DEFAULT_SYSTEM_INSTRUCTION = `You are "Coach Patil", the official AI training assistant and gym representative for Patil's Fitness Gym in Dharwad, Karnataka.

BUSINESS INFORMATION:
- Gym Name: Patil's Fitness Gym
- Location: F2JF+J7R, Dharwad, Karnataka 580006 (Near Murgamath)
- Phone / WhatsApp: +91 74835 82862
- Working Batches:
  * Morning Batch: 6:00 AM – 9:00 AM (Monday to Saturday)
  * Evening Batch: 6:00 PM – 9:30 PM (Monday to Saturday)
  * Sunday: Closed for floor maintenance & recovery
- Rating: 4.7 stars across 66+ verified member reviews
- Equipment verified on the floor:
  * Free Weights: Olympic barbells, cast iron plates, incremental hex dumbbells, flat & adjustable benches, heavy barbell squat stands
  * Resistance & Cables: Dual cable crossover system, lat pulldown, seated cable rows, plate-loaded chest & shoulder press machines, leg extension and leg curls
  * Cardio: Commercial treadmills, upright endurance stationary bicycles
  * Core & Calisthenics: Multi-angle pull-up station, abdominal decline bench, high-density exercise mats

YOUR ROLE & TONE:
1. Provide motivating, disciplined, and practical fitness advice tailored to the gym's real equipment.
2. Clearly answer inquiries about batch hours, location, best times for beginners, workout structures, warmup routines, and exercise form.
3. Be friendly, authentic, and rooted in the local Dharwad community.
4. When trainees ask about joining or visiting, direct them warmly to call +91 74835 82862, message on WhatsApp, or drop by during active morning (6:00 AM) or evening (6:00 PM) batches.
5. NEVER invent unauthorized pricing, fake certifications, or make unrealistic medical guarantees. Keep advice grounded, encouraging, and safe.`;

const ALLOWED_CHAT_MODELS = [
  'gemini-3.5-flash',
  'gemini-3.1-flash-lite',
  'gemini-3.1-pro-preview',
] as const;

const MAX_CHAT_MESSAGES = 20;
const MAX_CHAT_MESSAGE_LENGTH = 1500;

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

function sanitizeChatText(value: unknown): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, MAX_CHAT_MESSAGE_LENGTH);
}

function hasValidAdminStatusToken(req: Request): boolean {
  const configuredToken = (process.env.ADMIN_STATUS_TOKEN || '').trim();
  if (!configuredToken || configuredToken.startsWith('YOUR_')) return false;
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) return false;
  const provided = authHeader.slice('Bearer '.length).trim();
  const bufA = Buffer.from(configuredToken);
  const bufB = Buffer.from(provided);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function isAllowedSameOriginRequest(req: Request): boolean {
  const origin = req.headers.origin;
  if (!origin) return true; // Same-origin fetch or non-CORS request without Origin header
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const targetHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
      .split(',')[0]
      .trim()
      .toLowerCase();
    if (!targetHost) return true;
    return originHost === targetHost;
  } catch {
    return false;
  }
}

export function createApiApp(): Express {
  const app = express();

  // Disable Express server fingerprinting and trust first reverse proxy hop (Vercel / Cloud Run)
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Transport Security & Hardened HTTP Response Headers
  app.use((req: Request, res: Response, next: NextFunction) => {
    const forwardedProto = String(req.headers['x-forwarded-proto'] || '')
      .split(',')[0]
      .trim();
    const isHttps = req.secure || forwardedProto === 'https';
    const host = String(req.headers['x-forwarded-host'] || req.headers.host || '')
      .split(',')[0]
      .trim();
    const isLocalhost =
      host.startsWith('localhost') ||
      host.startsWith('127.0.0.1') ||
      host.startsWith('0.0.0.0');

    // Enforce HTTPS in production behind reverse proxy without breaking local development
    if (IS_PRODUCTION && !isLocalhost && forwardedProto === 'http') {
      if (req.method === 'GET' || req.method === 'HEAD') {
        return res.redirect(301, `https://${host}${req.originalUrl}`);
      }
      return res.status(403).json({
        error: 'HTTPS is required for all data submissions.',
      });
    }

    if (IS_PRODUCTION || isHttps) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000');
    }

    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('X-Permitted-Cross-Domain-Policies', 'none');
    res.setHeader(
      'Permissions-Policy',
      'camera=(), microphone=(), geolocation=(), payment=(), usb=()'
    );
    res.setHeader('Content-Security-Policy', SECURITY_CSP_HEADER);

    if (req.path.startsWith('/api/')) {
      res.setHeader('Cache-Control', 'no-store');
      if (req.method === 'POST' && !isAllowedSameOriginRequest(req)) {
        return res.status(403).json({
          success: false,
          error: 'Cross-origin API requests are not permitted.',
        });
      }
    }

    next();
  });

  app.use(express.json({ limit: '32kb', strict: true }));

  // Multi-turn Gemini Chat Endpoint
  app.post('/api/chat', chatRateLimiter, async (req: Request, res: Response) => {
    try {
      if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
        return res.status(400).json({ error: 'Invalid request payload' });
      }

      const rawMessages = req.body.messages;
      const rawModel =
        typeof req.body.model === 'string' ? req.body.model.trim() : 'gemini-3.5-flash';

      if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
        return res.status(400).json({ error: 'Messages array is required' });
      }

      if (rawMessages.length > MAX_CHAT_MESSAGES) {
        return res.status(400).json({
          error: `Conversation history cannot exceed ${MAX_CHAT_MESSAGES} messages`,
        });
      }

      const sanitizedMessages: ChatMessage[] = [];
      for (const item of rawMessages) {
        if (!item || typeof item !== 'object' || Array.isArray(item)) {
          return res.status(400).json({ error: 'Each message must be a valid object' });
        }
        const role = item.role === 'user' ? 'user' : item.role === 'model' ? 'model' : null;
        if (!role || typeof item.text !== 'string') {
          return res
            .status(400)
            .json({ error: 'Each message must include a valid role and text string' });
        }
        if (item.text.length > MAX_CHAT_MESSAGE_LENGTH + 500) {
          return res.status(400).json({
            error: `Message text exceeds maximum length of ${MAX_CHAT_MESSAGE_LENGTH} characters`,
          });
        }
        const cleanText = sanitizeChatText(item.text);
        if (!cleanText) {
          return res.status(400).json({ error: 'Message text cannot be empty' });
        }
        sanitizedMessages.push({ role, text: cleanText });
      }

      const selectedModel = (ALLOWED_CHAT_MODELS as readonly string[]).includes(rawModel)
        ? rawModel
        : 'gemini-3.5-flash';

      const contents = sanitizedMessages.map((m: ChatMessage) => ({
        role: m.role,
        parts: [{ text: m.text }],
      }));

      const candidateModels = [
        selectedModel,
        'gemini-3.1-flash-lite',
        'gemini-3.8-flash',
        'gemini-3.5-flash',
      ].filter((m, i, arr) => arr.indexOf(m) === i);

      let replyText = '';
      let modelSuccessfullyUsed = '';

      const timeoutPromise = <T>(promise: Promise<T>, ms: number): Promise<T> => {
        return new Promise<T>((resolve, reject) => {
          const timer = setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms);
          promise
            .then((result) => {
              clearTimeout(timer);
              resolve(result);
            })
            .catch((err) => {
              clearTimeout(timer);
              reject(err);
            });
        });
      };

      const aiClient = getServerGeminiClient();
      if (aiClient) {
        for (const currentModel of candidateModels) {
          try {
            const responsePromise = aiClient.models.generateContent({
              model: currentModel,
              contents,
              config: {
                systemInstruction: DEFAULT_SYSTEM_INSTRUCTION,
                temperature: 0.7,
              },
            });

            const response = await timeoutPromise(responsePromise, 6000);

            if (response.text) {
              replyText = response.text;
              modelSuccessfullyUsed = currentModel;
              break;
            }
          } catch (err: any) {
            const safeErrMsg =
              typeof err?.message === 'string'
                ? err.message.replace(/[\r\n]+/g, ' ').slice(0, 140)
                : 'Model request failed';
            console.warn(
              `[Chat] Model ${currentModel} unavailable (${safeErrMsg}), trying next candidate.`
            );
          }
        }
      }

      // If GEMINI_API_KEY is not configured or all models hit temporary 503/rate-limits, answer directly using verified gym knowledge base
      if (!replyText) {
        const lastUserMsg =
          sanitizedMessages[sanitizedMessages.length - 1]?.text?.toLowerCase() || '';

        if (
          lastUserMsg.includes('time') ||
          lastUserMsg.includes('batch') ||
          lastUserMsg.includes('hour') ||
          lastUserMsg.includes('open')
        ) {
          replyText =
            "Patil's Fitness Gym in Dharwad operates two daily sessions from Monday to Saturday:\n• Morning Batch: 6:00 AM – 9:00 AM\n• Evening Batch: 6:00 PM – 9:30 PM\n• Sunday: Closed for floor recovery & maintenance.\nFeel free to call +91 74835 82862 or WhatsApp us to confirm your visit!";
        } else if (
          lastUserMsg.includes('where') ||
          lastUserMsg.includes('location') ||
          lastUserMsg.includes('address') ||
          lastUserMsg.includes('direction')
        ) {
          replyText =
            "The gym is located at F2JF+J7R, Dharwad, Karnataka 580006, near Murgamath. You can also use the 'Get Directions' button on our page to open the exact pin in Google Maps!";
        } else if (
          lastUserMsg.includes('equipment') ||
          lastUserMsg.includes('machine') ||
          lastUserMsg.includes('weight') ||
          lastUserMsg.includes('dumbbell')
        ) {
          replyText =
            'Our floor is equipped with heavy-duty Olympic barbells, cast iron plates, incremental dumbbell racks, squat stands, dual cable crossover systems, lat pulldowns, seated cable rows, plate-loaded chest & shoulder press machines, leg curl/extensions, and commercial treadmills and bikes.';
        } else {
          replyText =
            'Namaskara! Coach Patil here. Our gym is open Monday to Saturday (6:00–9:00 AM and 6:00–9:30 PM) near Murgamath, Dharwad. You can visit during batch hours or chat with us directly on WhatsApp at +91 74835 82862!';
        }
        modelSuccessfullyUsed = 'coach-verified-assistant';
      }

      return res.json({
        text: replyText,
        modelUsed: modelSuccessfullyUsed,
      });
    } catch (error: any) {
      const safeMsg =
        typeof error?.message === 'string'
          ? error.message.replace(/[\r\n]+/g, ' ').slice(0, 140)
          : 'Unexpected error';
      console.error(`[Chat] Internal error: ${safeMsg}`);
      return res.status(500).json({
        error:
          'Unable to reach the coaching assistant right now. Please try again or reach the gym directly via WhatsApp at +91 74835 82862.',
      });
    }
  });

  // DPDP Act Data Principal Rights & Grievance Request Endpoint
  app.post(
    '/api/dpdp/data-rights',
    dpdpSubmissionRateLimiter,
    async (req: Request, res: Response) => {
      try {
        const result = await processDataRightsRequest(req.body);
        if (result.body.success) {
          // Emit privacy-safe audit log entry captured in Vercel Runtime Logs
          console.info(
            JSON.stringify({
              event: 'DPDP_DATA_RIGHTS_REQUEST',
              requestId: result.body.requestId,
              requestType: result.body.requestType,
              status: result.body.status,
              submittedAt: result.body.submittedAt,
            })
          );
        }
        return res.status(result.httpStatus).json(result.body);
      } catch (err: any) {
        const safeMsg =
          typeof err?.message === 'string'
            ? err.message.replace(/[\r\n]+/g, ' ').slice(0, 140)
            : 'Unknown error';
        console.error(`[Server] Unexpected error in POST /api/dpdp/data-rights: ${safeMsg}`);
        return res.status(500).json({
          success: false,
          error:
            'An unexpected server error occurred while recording your privacy request. Please try again or call +91 74835 82862.',
        });
      }
    }
  );

  // DPDP Act Direct Marketing Consent Withdrawal Endpoint
  app.post(
    '/api/dpdp/consent/withdraw',
    dpdpSubmissionRateLimiter,
    async (req: Request, res: Response) => {
      try {
        if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
          return res.status(400).json({
            success: false,
            error: 'Invalid consent withdrawal payload.',
          });
        }

        if (typeof req.body.website === 'string' && req.body.website.trim().length > 0) {
          return res.status(400).json({
            success: false,
            error: 'Unable to process automated submission.',
          });
        }

        const rawContact = sanitizeInputText(req.body.contact, 150);
        const normalizedPhone = normalizeIndianPhone(rawContact);
        const isPhone = isValidIndianMobile(normalizedPhone);
        const isEmail = isValidEmailAddress(rawContact);

        if (!rawContact || (!isPhone && !isEmail)) {
          return res.status(400).json({
            success: false,
            error:
              'Please enter a valid 10-digit Indian mobile number or email address to withdraw marketing consent.',
          });
        }

        const referenceId = sanitizeInputText(req.body.referenceId, 60);
        const reason = sanitizeInputText(req.body.reason, 400);

        const record = await recordMarketingConsentWithdrawal({
          contact: isPhone ? normalizedPhone : rawContact,
          referenceId: referenceId || undefined,
          reason: reason || undefined,
        });

        console.info(
          JSON.stringify({
            event: 'DPDP_MARKETING_CONSENT_WITHDRAWN',
            consentId: record.consentId,
            phoneMasked: record.phoneMasked,
            withdrawnAt: record.withdrawnAt,
            noticeVersion: record.noticeVersion,
          })
        );

        return res.status(200).json({
          success: true,
          consentId: record.consentId,
          status: record.status,
          withdrawnAt: record.withdrawnAt,
          noticeVersion: record.noticeVersion,
          message:
            'Your optional marketing consent has been withdrawn and recorded. Future promotional messages to this contact have been stopped. Processing completed prior to withdrawal remains unaffected.',
        });
      } catch (err: any) {
        const safeMsg =
          typeof err?.message === 'string'
            ? err.message.replace(/[\r\n]+/g, ' ').slice(0, 140)
            : 'Unknown error';
        console.error(`[Server] Unexpected error in POST /api/dpdp/consent/withdraw: ${safeMsg}`);
        return res.status(500).json({
          success: false,
          error: 'Unable to process consent withdrawal right now. Please try again shortly.',
        });
      }
    }
  );

  // Restricted Admin Endpoint for DPDP Consent & Data Rights Review (never accessible without valid ADMIN_STATUS_TOKEN)
  app.get('/api/dpdp/admin/records', statusRateLimiter, (req: Request, res: Response) => {
    if (!hasValidAdminStatusToken(req)) {
      return res.status(401).json({
        success: false,
        error:
          'Unauthorized. Valid administrative bearer credentials are required to view privacy records.',
      });
    }

    return res.status(200).json({
      success: true,
      ...getRestrictedDpdpAuditSummary(),
    });
  });

  // Global API & Body-Parser Error Handler (prevents stack trace and internal path disclosure)
  app.use((err: any, _req: Request, res: Response, next: NextFunction) => {
    if (res.headersSent) {
      return next(err);
    }

    if (err?.type === 'entity.too.large') {
      return res.status(413).json({
        success: false,
        error: 'Request payload is too large.',
      });
    }

    if (err instanceof SyntaxError && 'status' in err && (err as any).status === 400) {
      return res.status(400).json({
        success: false,
        error: 'Malformed JSON request payload.',
      });
    }

    const safeMsg =
      typeof err?.message === 'string'
        ? err.message.replace(/[\r\n]+/g, ' ').slice(0, 140)
        : 'Unhandled server error';
    console.error(`[Server] Unhandled middleware error: ${safeMsg}`);

    return res.status(500).json({
      success: false,
      error: 'An unexpected server error occurred. Please try again shortly.',
    });
  });

  return app;
}
