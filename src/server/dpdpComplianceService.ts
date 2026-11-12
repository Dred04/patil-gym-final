import crypto from 'crypto';
import { PRIVACY_NOTICE_VERSION } from '../data/dpdpConfig';
import {
  ConsentRecord,
  DataRightsRequestPayload,
  DataRightsSubmissionResponse,
} from '../types/gym';
import {
  normalizeIndianPhone,
  validateDataRightsPayload,
} from '../utils/enquiryWorkflow';

export interface StoredDataRightsRecord {
  requestId: string;
  submittedAt: string;
  name: string;
  contactMasked: string;
  contactHash: string;
  requestType: DataRightsRequestPayload['requestType'];
  referenceId: string;
  preferredMethod: DataRightsRequestPayload['preferredMethod'];
  description: string;
  status: 'PENDING_IDENTITY_VERIFICATION' | 'WITHDRAWAL_RECORDED';
  consentWithdrawalId?: string;
}

const MAX_LEDGER_RECORDS = 1000;
const DEDUP_WINDOW_MS = 2 * 60 * 1000;

// Server-side in-memory audit ledger & marketing suppression registry (never publicly exposed)
const consentLedger: ConsentRecord[] = [];
const dataRightsLedger: StoredDataRightsRecord[] = [];
const marketingSuppressionSet = new Set<string>(); // stores phoneHash of users who did not grant or withdrew marketing consent
const activeMarketingConsentSet = new Set<string>(); // stores phoneHash of users with currently active marketing consent
const recentRightsSubmissions = new Map<string, number>();

export function clearDpdpLedgersForTest(): void {
  consentLedger.length = 0;
  dataRightsLedger.length = 0;
  marketingSuppressionSet.clear();
  activeMarketingConsentSet.clear();
  recentRightsSubmissions.clear();
}

export function formatSubmissionTimestampIST(date = new Date()): string {
  const formatted = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);
  return `${formatted} IST`;
}

export function hashContactIdentifier(rawContact: string): string {
  const normalizedPhone = normalizeIndianPhone(rawContact);
  const canonical = normalizedPhone.length === 10 ? normalizedPhone : rawContact.trim().toLowerCase();
  return crypto.createHash('sha256').update(`pfg-dpdp-v1:${canonical}`).digest('hex');
}

export function maskContactIdentifier(rawContact: string): string {
  const normalizedPhone = normalizeIndianPhone(rawContact);
  if (normalizedPhone.length === 10) {
    return `+91 XXXXXX${normalizedPhone.slice(-4)}`;
  }
  const trimmed = rawContact.trim();
  const atIndex = trimmed.indexOf('@');
  if (atIndex > 1) {
    return `${trimmed[0]}***${trimmed.slice(atIndex - 1)}`;
  }
  return 'REDACTED';
}

export function generateConsentRecordId(date = new Date()): string {
  const istParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(date)
    .replace(/-/g, '');
  const randomToken = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `CNS-${istParts}-${randomToken}`;
}

export function generateDataRightsRequestId(date = new Date()): string {
  const istParts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(date)
    .replace(/-/g, '');
  const randomToken = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `DPR-${istParts}-${randomToken}`;
}

export async function recordConsentEvent(params: {
  enquiryId: string;
  phone: string;
  marketingConsentGranted: boolean;
  source: ConsentRecord['source'];
  now?: Date;
}): Promise<ConsentRecord> {
  const now = params.now || new Date();
  const consentId = generateConsentRecordId(now);
  const timestamp = formatSubmissionTimestampIST(now);
  const phoneHash = hashContactIdentifier(params.phone);
  const phoneMasked = maskContactIdentifier(params.phone);

  const status: ConsentRecord['status'] = params.marketingConsentGranted ? 'GRANTED' : 'NOT_GRANTED';
  const changeNote = params.marketingConsentGranted
    ? 'Explicitly opted in via unticked checkbox at collection point'
    : 'Optional marketing checkbox left unticked (not granted; enquiry-only processing)';

  const record: ConsentRecord = {
    consentId,
    enquiryId: params.enquiryId,
    phoneHash,
    phoneMasked,
    purpose: 'promotional_marketing',
    status,
    timestamp,
    noticeVersion: PRIVACY_NOTICE_VERSION,
    source: params.source,
    withdrawnAt: '',
    changeNote,
  };

  if (params.marketingConsentGranted) {
    activeMarketingConsentSet.add(phoneHash);
    marketingSuppressionSet.delete(phoneHash);
  } else {
    activeMarketingConsentSet.delete(phoneHash);
    marketingSuppressionSet.add(phoneHash);
  }

  if (consentLedger.length >= MAX_LEDGER_RECORDS) {
    consentLedger.shift();
  }
  consentLedger.push(record);

  return record;
}

export async function recordMarketingConsentWithdrawal(params: {
  contact: string;
  referenceId?: string;
  reason?: string;
  now?: Date;
}): Promise<ConsentRecord> {
  const now = params.now || new Date();
  const consentId = generateConsentRecordId(now);
  const timestamp = formatSubmissionTimestampIST(now);
  const phoneHash = hashContactIdentifier(params.contact);
  const phoneMasked = maskContactIdentifier(params.contact);

  // Immediately stop future marketing processing for this identifier
  activeMarketingConsentSet.delete(phoneHash);
  marketingSuppressionSet.add(phoneHash);

  const record: ConsentRecord = {
    consentId,
    enquiryId: params.referenceId || 'DIRECT_WITHDRAWAL',
    phoneHash,
    phoneMasked,
    purpose: 'promotional_marketing',
    status: 'WITHDRAWN',
    timestamp,
    noticeVersion: PRIVACY_NOTICE_VERSION,
    source: 'data_rights_withdrawal',
    withdrawnAt: timestamp,
    changeNote: params.reason
      ? `Marketing consent withdrawn by Data Principal: ${params.reason.slice(0, 180)}`
      : 'Marketing consent withdrawn by Data Principal; future promotional outreach suppressed',
  };

  if (consentLedger.length >= MAX_LEDGER_RECORDS) {
    consentLedger.shift();
  }
  consentLedger.push(record);

  return record;
}

export function isMarketingConsentActiveForContact(rawContact: string): boolean {
  const hash = hashContactIdentifier(rawContact);
  if (marketingSuppressionSet.has(hash)) return false;
  return activeMarketingConsentSet.has(hash);
}

export async function processDataRightsRequest(
  rawPayload: unknown,
  options?: {
    now?: Date;
  }
): Promise<{ httpStatus: number; body: DataRightsSubmissionResponse }> {
  const validation = validateDataRightsPayload(rawPayload);
  if (!validation.valid) {
    return {
      httpStatus: 400,
      body: {
        success: false,
        error: validation.firstError || 'Please check the highlighted fields and try again.',
        fieldErrors: validation.fieldErrors,
      },
    };
  }

  const { sanitized } = validation;
  const now = options?.now || new Date();
  const nowMs = now.getTime();

  for (const [key, ts] of recentRightsSubmissions.entries()) {
    if (nowMs - ts > DEDUP_WINDOW_MS) {
      recentRightsSubmissions.delete(key);
    }
  }

  const dedupKey = crypto
    .createHash('sha256')
    .update(
      [
        sanitized.contact.toLowerCase(),
        sanitized.requestType,
        sanitized.description.toLowerCase(),
      ].join('|')
    )
    .digest('hex');

  if (recentRightsSubmissions.has(dedupKey)) {
    return {
      httpStatus: 409,
      body: {
        success: false,
        error:
          'This exact privacy request was already submitted moments ago. Please wait a couple of minutes before submitting a duplicate request.',
      },
    };
  }

  const requestId = generateDataRightsRequestId(now);
  const submittedAt = formatSubmissionTimestampIST(now);
  const contactHash = hashContactIdentifier(sanitized.contact);
  const contactMasked = maskContactIdentifier(sanitized.contact);

  let consentWithdrawalId: string | undefined;
  let status: StoredDataRightsRecord['status'] = 'PENDING_IDENTITY_VERIFICATION';

  if (sanitized.requestType === 'withdraw_consent') {
    const withdrawalRecord = await recordMarketingConsentWithdrawal({
      contact: sanitized.contact,
      referenceId: sanitized.referenceId || requestId,
      reason: sanitized.description,
      now,
    });
    consentWithdrawalId = withdrawalRecord.consentId;
    status = 'WITHDRAWAL_RECORDED';
  }

  const storedRecord: StoredDataRightsRecord = {
    requestId,
    submittedAt,
    name: sanitized.name,
    contactMasked,
    contactHash,
    requestType: sanitized.requestType,
    referenceId: sanitized.referenceId || 'N/A',
    preferredMethod: sanitized.preferredMethod,
    description: sanitized.description,
    status,
    consentWithdrawalId,
  };

  if (dataRightsLedger.length >= MAX_LEDGER_RECORDS) {
    dataRightsLedger.shift();
  }
  dataRightsLedger.push(storedRecord);
  recentRightsSubmissions.set(dedupKey, nowMs);

  const responseMessage =
    sanitized.requestType === 'withdraw_consent'
      ? `Your marketing consent withdrawal has been recorded (Reference #${requestId}, Consent Record #${consentWithdrawalId}). Optional promotional outreach to your contact number has been suppressed. Lawful processing completed prior to withdrawal remains unaffected.`
      : `Your request (#${requestId}) has been securely logged under status PENDING_IDENTITY_VERIFICATION. To protect your privacy against unauthorized disclosure, our designated personnel will verify your identity via your registered contact before fulfilling access, correction, or erasure.`;

  return {
    httpStatus: 201,
    body: {
      success: true,
      requestId,
      submittedAt,
      requestType: sanitized.requestType,
      status,
      consentWithdrawalId,
      message: responseMessage,
    },
  };
}

/**
 * Restricted summary for authorized personnel only (requires ADMIN_STATUS_TOKEN).
 * Never returns raw unmasked contact numbers or unverified private records to public callers.
 */
export function getRestrictedDpdpAuditSummary() {
  return {
    noticeVersion: PRIVACY_NOTICE_VERSION,
    totalConsentRecordsInMemory: consentLedger.length,
    totalDataRightsRequestsInMemory: dataRightsLedger.length,
    suppressedMarketingCount: marketingSuppressionSet.size,
    activeMarketingConsentCount: activeMarketingConsentSet.size,
    recentConsentRecords: consentLedger.slice(-10).map((r) => ({
      consentId: r.consentId,
      enquiryId: r.enquiryId,
      phoneMasked: r.phoneMasked,
      purpose: r.purpose,
      status: r.status,
      timestamp: r.timestamp,
      noticeVersion: r.noticeVersion,
      source: r.source,
      withdrawnAt: r.withdrawnAt || null,
    })),
    recentDataRightsRequests: dataRightsLedger.slice(-10).map((d) => ({
      requestId: d.requestId,
      submittedAt: d.submittedAt,
      contactMasked: d.contactMasked,
      requestType: d.requestType,
      referenceId: d.referenceId,
      status: d.status,
      consentWithdrawalId: d.consentWithdrawalId || null,
    })),
  };
}
