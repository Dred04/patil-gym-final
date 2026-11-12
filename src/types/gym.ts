export interface EquipmentCategory {
  id: string;
  name: string;
  tagline: string;
  description: string;
  items: string[];
  focusAreas: string[];
  imageUrl?: string;
  imageAlt?: string;
  objectPosition?: string;
}

export interface BatchInfo {
  id: string;
  label: string;
  timeRange: string;
  startHour: number;
  startMinute: number;
  endHour: number;
  endMinute: number;
  idealFor: string;
  days: string;
}

export interface VerifiedReview {
  id: string;
  author: string;
  source: 'Google' | 'Justdial';
  rating: number;
  comment: string;
  highlight: string;
  date?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  description: string;
  svgBadge: string;
  imageUrl: string;
  equipmentHighlight: string;
  depthSpeed?: number;
  objectPosition?: string;
}

export interface EnquiryFormData {
  name: string;
  phone: string;
  gender?: '' | 'Male' | 'Female';
  address: string;
  batchPreference: 'morning' | 'evening' | 'flexible';
  primaryGoal: 'strength' | 'general_fitness' | 'weight_management' | 'cardio_endurance';
  message: string;
  marketingConsent?: boolean;
  collectionSource?: 'enquiry_section' | 'enquiry_modal';
}

export interface EnquiryFieldErrors {
  name?: string;
  phone?: string;
  gender?: string;
  address?: string;
  batchPreference?: string;
  primaryGoal?: string;
  message?: string;
}

export interface ConsentRecord {
  consentId: string;
  enquiryId: string;
  phoneHash: string;
  phoneMasked: string;
  purpose: 'promotional_marketing';
  status: 'GRANTED' | 'NOT_GRANTED' | 'WITHDRAWN';
  timestamp: string;
  noticeVersion: string;
  source: 'enquiry_section' | 'enquiry_modal' | 'data_rights_withdrawal';
  withdrawnAt?: string;
  changeNote: string;
}

export type DataRightsRequestType =
  | 'access'
  | 'correction'
  | 'erasure'
  | 'withdraw_consent'
  | 'grievance'
  | 'other';

export interface DataRightsRequestPayload {
  name: string;
  contact: string;
  requestType: DataRightsRequestType;
  description: string;
  referenceId?: string;
  preferredMethod: 'phone' | 'whatsapp' | 'email';
}

export interface DataRightsFieldErrors {
  name?: string;
  contact?: string;
  requestType?: string;
  description?: string;
  referenceId?: string;
  preferredMethod?: string;
}

export interface DataRightsSubmissionResponse {
  success: boolean;
  requestId?: string;
  submittedAt?: string;
  requestType?: DataRightsRequestType;
  status?: 'PENDING_IDENTITY_VERIFICATION' | 'WITHDRAWAL_RECORDED';
  consentWithdrawalId?: string;
  message?: string;
  error?: string;
  fieldErrors?: DataRightsFieldErrors;
}


