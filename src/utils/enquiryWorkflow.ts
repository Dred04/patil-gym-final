import {
  DataRightsFieldErrors,
  DataRightsRequestPayload,
  DataRightsRequestType,
  DataRightsSubmissionResponse,
  EnquiryFieldErrors,
  EnquiryFormData,
} from '../types/gym';
import { GYM_DETAILS } from '../data/gymData';

const VALID_BATCHES = ['morning', 'evening', 'flexible'] as const;
const VALID_GOALS = ['strength', 'general_fitness', 'weight_management', 'cardio_endurance'] as const;
const VALID_GENDERS = ['', 'Male', 'Female'] as const;
const VALID_REQUEST_TYPES: readonly DataRightsRequestType[] = [
  'access',
  'correction',
  'erasure',
  'withdraw_consent',
  'grievance',
  'other',
] as const;
const VALID_PREFERRED_METHODS = ['phone', 'whatsapp', 'email'] as const;

export function sanitizeInputText(value: unknown, maxLength = 250): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Normalizes a phone string into a clean 10-digit Indian mobile number if valid,
 * stripping +91, leading 0, spaces, hyphens, or parentheses.
 */
export function normalizeIndianPhone(rawPhone: unknown): string {
  if (typeof rawPhone !== 'string') return '';
  const digits = rawPhone.replace(/[^0-9]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidIndianMobile(cleanTenDigits: string): boolean {
  return /^[6-9]\d{9}$/.test(cleanTenDigits);
}

export function isValidEmailAddress(email: string): boolean {
  return /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/.test(email) && email.length <= 150;
}

export function formatBatchPreferenceLabel(batch: EnquiryFormData['batchPreference']): string {
  switch (batch) {
    case 'morning':
      return 'Morning Batch (6:00 AM – 9:00 AM)';
    case 'evening':
      return 'Evening Batch (6:00 PM – 9:30 PM)';
    case 'flexible':
    default:
      return 'Flexible / Any Batch';
  }
}

export function formatPrimaryGoalLabel(goal: EnquiryFormData['primaryGoal']): string {
  switch (goal) {
    case 'strength':
      return 'Strength & Hypertrophy Training';
    case 'general_fitness':
      return 'General Fitness & Active Routine';
    case 'weight_management':
      return 'Weight Loss & Body Composition';
    case 'cardio_endurance':
    default:
      return 'Stamina & Cardio Conditioning';
  }
}

export function validateEnquiryPayload(payload: unknown): {
  valid: boolean;
  sanitized: EnquiryFormData;
  fieldErrors: EnquiryFieldErrors;
  firstError: string;
} {
  const isPlainObject =
    typeof payload === 'object' &&
    payload !== null &&
    !Array.isArray(payload) &&
    Object.prototype.toString.call(payload) === '[object Object]';

  const raw = isPlainObject ? (payload as Partial<EnquiryFormData> & Record<string, unknown>) : {};

  // Reject automated bot submissions that populate hidden honeypot fields
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return {
      valid: false,
      sanitized: {
        name: '',
        phone: '',
        gender: '',
        address: '',
        batchPreference: 'morning',
        primaryGoal: 'general_fitness',
        message: '',
        marketingConsent: false,
        collectionSource: 'enquiry_section',
      },
      fieldErrors: {},
      firstError: 'Unable to process automated submission.',
    };
  }

  const name = sanitizeInputText(raw.name, 100);
  const phone = normalizeIndianPhone(raw.phone);
  const rawGender = typeof raw.gender === 'string' ? raw.gender.trim() : '';
  const gender: '' | 'Male' | 'Female' = (VALID_GENDERS as readonly string[]).includes(rawGender)
    ? (rawGender as '' | 'Male' | 'Female')
    : '';
  const address = sanitizeInputText(raw.address, 250);
  const rawBatch = typeof raw.batchPreference === 'string' ? raw.batchPreference.trim() : 'morning';
  const batchPreference: EnquiryFormData['batchPreference'] = (VALID_BATCHES as readonly string[]).includes(rawBatch)
    ? (rawBatch as EnquiryFormData['batchPreference'])
    : 'morning';
  const rawGoal = typeof raw.primaryGoal === 'string' ? raw.primaryGoal.trim() : 'general_fitness';
  const primaryGoal: EnquiryFormData['primaryGoal'] = (VALID_GOALS as readonly string[]).includes(rawGoal)
    ? (rawGoal as EnquiryFormData['primaryGoal'])
    : 'general_fitness';
  const message = sanitizeInputText(raw.message, 1000);

  // Granular consent: strictly boolean, defaults to false, never silently granted
  const marketingConsent = raw.marketingConsent === true;
  const collectionSource: 'enquiry_section' | 'enquiry_modal' =
    raw.collectionSource === 'enquiry_modal' ? 'enquiry_modal' : 'enquiry_section';

  const fieldErrors: EnquiryFieldErrors = {};

  if (!isPlainObject) {
    fieldErrors.name = 'Invalid enquiry request format';
  }

  if (!name || name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 characters)';
  }

  if (!phone || !isValidIndianMobile(phone)) {
    fieldErrors.phone = 'Please enter a valid 10-digit Indian mobile number';
  }

  if (!address || address.length < 3) {
    fieldErrors.address = 'Please enter your residential address';
  }

  if (typeof raw.gender === 'string' && raw.gender.trim() !== '' && !(VALID_GENDERS as readonly string[]).includes(raw.gender.trim())) {
    fieldErrors.gender = 'Please select a valid gender option';
  }

  if (typeof raw.batchPreference === 'string' && !(VALID_BATCHES as readonly string[]).includes(raw.batchPreference.trim())) {
    fieldErrors.batchPreference = 'Please select a valid workout batch preference';
  }

  if (typeof raw.primaryGoal === 'string' && !(VALID_GOALS as readonly string[]).includes(raw.primaryGoal.trim())) {
    fieldErrors.primaryGoal = 'Please select a valid fitness goal';
  }

  const firstError =
    fieldErrors.name ||
    fieldErrors.phone ||
    fieldErrors.address ||
    fieldErrors.gender ||
    fieldErrors.batchPreference ||
    fieldErrors.primaryGoal ||
    '';

  return {
    valid: Object.keys(fieldErrors).length === 0,
    sanitized: {
      name,
      phone,
      gender,
      address,
      batchPreference,
      primaryGoal,
      message,
      marketingConsent,
      collectionSource,
    },
    fieldErrors,
    firstError,
  };
}

export function validateDataRightsPayload(payload: unknown): {
  valid: boolean;
  sanitized: DataRightsRequestPayload;
  fieldErrors: DataRightsFieldErrors;
  firstError: string;
} {
  const isPlainObject =
    typeof payload === 'object' &&
    payload !== null &&
    !Array.isArray(payload) &&
    Object.prototype.toString.call(payload) === '[object Object]';

  const raw = isPlainObject ? (payload as Partial<DataRightsRequestPayload> & Record<string, unknown>) : {};

  // Reject automated bot submissions that populate hidden honeypot fields
  if (typeof raw.website === 'string' && raw.website.trim().length > 0) {
    return {
      valid: false,
      sanitized: {
        name: '',
        contact: '',
        requestType: 'access',
        description: '',
        referenceId: '',
        preferredMethod: 'phone',
      },
      fieldErrors: {},
      firstError: 'Unable to process automated submission.',
    };
  }

  const name = sanitizeInputText(raw.name, 100);
  const rawContact = sanitizeInputText(raw.contact, 150);
  const normalizedPhone = normalizeIndianPhone(rawContact);
  const isPhoneContact = isValidIndianMobile(normalizedPhone);
  const isEmailContact = isValidEmailAddress(rawContact);
  const contact = isPhoneContact ? normalizedPhone : rawContact;

  const rawType = typeof raw.requestType === 'string' ? raw.requestType.trim() : '';
  const requestType: DataRightsRequestType = (VALID_REQUEST_TYPES as readonly string[]).includes(rawType)
    ? (rawType as DataRightsRequestType)
    : 'access';

  const description = sanitizeInputText(raw.description, 1200);
  const referenceId = sanitizeInputText(raw.referenceId, 60);

  const rawMethod = typeof raw.preferredMethod === 'string' ? raw.preferredMethod.trim() : 'phone';
  const preferredMethod: 'phone' | 'whatsapp' | 'email' = (
    VALID_PREFERRED_METHODS as readonly string[]
  ).includes(rawMethod)
    ? (rawMethod as 'phone' | 'whatsapp' | 'email')
    : 'phone';

  const fieldErrors: DataRightsFieldErrors = {};

  if (!isPlainObject) {
    fieldErrors.name = 'Invalid request format';
  }

  if (!name || name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 characters)';
  }

  if (!rawContact || (!isPhoneContact && !isEmailContact)) {
    fieldErrors.contact = 'Please enter a valid 10-digit Indian mobile number or email address';
  }

  if (!rawType || !(VALID_REQUEST_TYPES as readonly string[]).includes(rawType)) {
    fieldErrors.requestType = 'Please select a valid privacy request category';
  }

  if (!description || description.length < 5) {
    fieldErrors.description = 'Please provide a brief description of your request (at least 5 characters)';
  }

  if (
    typeof raw.preferredMethod === 'string' &&
    !(VALID_PREFERRED_METHODS as readonly string[]).includes(raw.preferredMethod.trim())
  ) {
    fieldErrors.preferredMethod = 'Please select a valid preferred response method';
  }

  const firstError =
    fieldErrors.name ||
    fieldErrors.contact ||
    fieldErrors.requestType ||
    fieldErrors.description ||
    fieldErrors.preferredMethod ||
    '';

  return {
    valid: Object.keys(fieldErrors).length === 0,
    sanitized: {
      name,
      contact,
      requestType,
      description,
      referenceId,
      preferredMethod,
    },
    fieldErrors,
    firstError,
  };
}

/**
 * Verifies that a WhatsApp redirect URL strictly targets the official Patil's Fitness Gym WhatsApp endpoint over HTTPS.
 */
export function isSafeWhatsAppRedirectUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      parsed.hostname === 'wa.me' &&
      parsed.pathname === `/${GYM_DETAILS.phoneRaw}`
    );
  } catch {
    return false;
  }
}

/**
 * Generates the pre-filled WhatsApp enquiry link for +91 74835 82862.
 * Note: Opening this URL pre-fills the message in WhatsApp; the customer still confirms and taps Send inside WhatsApp.
 */
export function buildEnquiryWhatsAppUrl(data: EnquiryFormData, enquiryId?: string): string {
  const batchLabel = formatBatchPreferenceLabel(data.batchPreference);
  const goalLabel = formatPrimaryGoalLabel(data.primaryGoal);
  const cleanPhone = normalizeIndianPhone(data.phone) || data.phone.trim();

  const lines: string[] = [
    `*New Membership Enquiry - Patil's Fitness Gym*`,
    ``,
    ...(enquiryId ? [`*Enquiry ID:* ${enquiryId}`] : []),
    `*Name:* ${data.name.trim()}`,
    `*Phone:* +91 ${cleanPhone}`,
    ...(data.gender ? [`*Gender:* ${data.gender}`] : []),
    `*Address:* ${data.address.trim()}`,
    `*Fitness Goal:* ${goalLabel}`,
    `*Preferred Workout Time:* ${batchLabel}`,
    ...(data.message.trim() ? [`*Message:* ${data.message.trim()}`] : []),
    ``,
    `Sent via Patil's Fitness Gym Website.`,
  ];

  const encodedText = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${GYM_DETAILS.phoneRaw}?text=${encodedText}`;
}

export async function submitDataRightsRequestToBackend(
  data: DataRightsRequestPayload
): Promise<DataRightsSubmissionResponse> {
  const response = await fetch('/api/dpdp/data-rights', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  let body: DataRightsSubmissionResponse;
  try {
    body = await response.json();
  } catch {
    return {
      success: false,
      error: 'Unexpected response from the server. Please try again or call +91 74835 82862.',
    };
  }

  if (!response.ok || !body.success) {
    return {
      success: false,
      error: body.error || 'Unable to submit your privacy request right now. Please check your details and retry.',
      fieldErrors: body.fieldErrors,
    };
  }

  return body;
}

