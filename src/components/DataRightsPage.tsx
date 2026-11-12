import React, { useState } from 'react';
import { DPDP_CONFIG, LEGAL_DRAFT_BANNER } from '../data/dpdpConfig';
import { GYM_DETAILS } from '../data/gymData';
import {
  DataRightsFieldErrors,
  DataRightsRequestPayload,
  DataRightsRequestType,
} from '../types/gym';
import { navigateToRoute } from '../utils/dpdpPreferences';
import {
  submitDataRightsRequestToBackend,
  validateDataRightsPayload,
} from '../utils/enquiryWorkflow';
import {
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Lock,
  UserCheck,
  Mail,
  Phone,
  Ban,
} from 'lucide-react';

export const DataRightsPage: React.FC = () => {
  const [formData, setFormData] = useState<DataRightsRequestPayload>({
    name: '',
    contact: '',
    requestType: 'access',
    description: '',
    referenceId: '',
    preferredMethod: 'phone',
  });

  const [errors, setErrors] = useState<DataRightsFieldErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    requestId: string;
    submittedAt: string;
    status: string;
    consentWithdrawalId?: string;
    message: string;
  } | null>(null);

  // Quick Direct Consent Withdrawal state
  const [withdrawContact, setWithdrawContact] = useState('');
  const [withdrawRefId, setWithdrawRefId] = useState('');
  const [withdrawReason, setWithdrawReason] = useState('');
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [withdrawError, setWithdrawError] = useState('');
  const [withdrawSuccess, setWithdrawSuccess] = useState<{
    consentId: string;
    withdrawnAt: string;
    message: string;
  } | null>(null);

  const handleRequestSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validation = validateDataRightsPayload(formData);
    setErrors(validation.fieldErrors);
    if (!validation.valid) {
      setSubmitError(validation.firstError);
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await submitDataRightsRequestToBackend(formData);
      if (!response.success) {
        if (response.fieldErrors) setErrors(response.fieldErrors);
        setSubmitError(
          response.error || 'Unable to submit your privacy request right now. Please check your details and try again.'
        );
        return;
      }

      setSubmittedResult({
        requestId: response.requestId || '',
        submittedAt: response.submittedAt || '',
        status: response.status || 'PENDING_IDENTITY_VERIFICATION',
        consentWithdrawalId: response.consentWithdrawalId,
        message: response.message || 'Your privacy request has been securely recorded.',
      });
    } catch {
      setSubmitError('Network error while submitting your request. Please check your connection and retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDirectConsentWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isWithdrawing) return;

    const trimmedContact = withdrawContact.trim();
    if (!trimmedContact) {
      setWithdrawError('Please enter your 10-digit Indian mobile number or email address.');
      return;
    }

    setIsWithdrawing(true);
    setWithdrawError('');

    try {
      const res = await fetch('/api/dpdp/consent/withdraw', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contact: trimmedContact,
          referenceId: withdrawRefId.trim() || undefined,
          reason: withdrawReason.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setWithdrawError(data.error || 'Unable to process consent withdrawal. Please check your contact number.');
        return;
      }
      setWithdrawSuccess({
        consentId: data.consentId,
        withdrawnAt: data.withdrawnAt,
        message: data.message,
      });
    } catch {
      setWithdrawError('Network error while recording consent withdrawal. Please try again.');
    } finally {
      setIsWithdrawing(false);
    }
  };

  return (
    <section className="py-12 sm:py-20 bg-neutral-950 min-h-screen text-neutral-200 border-b border-neutral-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-neutral-800">
          <a
            href="/"
            onClick={(e) => navigateToRoute('/', e)}
            className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-amber-400 hover:text-amber-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Patil&apos;s Fitness Gym Home</span>
          </a>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-500/40 text-amber-300 text-xs font-mono font-bold uppercase tracking-wider">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{LEGAL_DRAFT_BANNER}</span>
          </div>
        </div>

        {/* Heading */}
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>DPDP Act, 2023 · Data Principal Rights &amp; Grievance Redressal</span>
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
            Data Rights &amp; Consent Portal
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-3xl leading-relaxed">
            Use this portal to request access to your personal data, request correction or erasure, withdraw
            optional marketing consent, or raise a privacy grievance with <strong>{GYM_DETAILS.name}</strong>.
          </p>
        </div>

        {/* Security & Identity Verification Safeguard Notice */}
        <div className="p-5 rounded-2xl bg-neutral-900/90 border border-neutral-800 space-y-2 text-xs sm:text-sm">
          <div className="font-bold text-amber-400 uppercase tracking-wider font-mono flex items-center gap-2">
            <Lock className="w-4 h-4 shrink-0" />
            <span>Identity Verification &amp; Data Minimization Safeguard</span>
          </div>
          <p className="text-neutral-300 leading-relaxed">
            To protect customers against unauthorized disclosure or tampering, submitting a name or phone
            number on this page <strong>never automatically displays private records on screen</strong>. Our
            authorized staff will verify your identity via your registered contact channel before fulfilling
            access, correction, or erasure requests.{' '}
            <strong>
              Do not enter Aadhaar numbers, PAN numbers, or government ID numbers in this form.
            </strong>
          </p>
        </div>

        {/* Section A: 1-Step Marketing Consent Withdrawal */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold flex items-center gap-1.5">
              <Ban className="w-3.5 h-3.5" />
              <span>Instant Marketing Opt-Out</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              Withdraw Optional Marketing Consent
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              If you previously opted in to receive promotional offers or batch announcements and wish to
              withdraw that consent, enter your registered mobile number below. Future promotional messages
              will stop immediately. Lawful processing completed before withdrawal is not affected.
            </p>
          </div>

          {withdrawSuccess ? (
            <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-2 text-xs sm:text-sm">
              <div className="flex items-center gap-2 text-emerald-400 font-bold font-mono uppercase">
                <CheckCircle2 className="w-4 h-4" />
                <span>Withdrawal Recorded · ID #{withdrawSuccess.consentId}</span>
              </div>
              <p className="text-neutral-200">{withdrawSuccess.message}</p>
              <div className="text-[11px] font-mono text-neutral-400">
                Timestamp: {withdrawSuccess.withdrawnAt}
              </div>
              <button
                type="button"
                onClick={() => {
                  setWithdrawSuccess(null);
                  setWithdrawContact('');
                  setWithdrawRefId('');
                  setWithdrawReason('');
                }}
                className="text-xs text-amber-400 underline underline-offset-2 pt-1 cursor-pointer"
              >
                Submit another withdrawal
              </button>
            </div>
          ) : (
            <form onSubmit={handleDirectConsentWithdraw} className="space-y-4">
              {withdrawError && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{withdrawError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="withdraw-contact"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5"
                  >
                    Registered Mobile Number (or Email) <span className="text-amber-500">*</span>
                  </label>
                  <input
                    id="withdraw-contact"
                    type="text"
                    required
                    maxLength={100}
                    value={withdrawContact}
                    onChange={(e) => setWithdrawContact(e.target.value)}
                    placeholder="e.g. 98765 43210"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div>
                  <label
                    htmlFor="withdraw-ref"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5"
                  >
                    Enquiry / Consent ID <span className="text-neutral-500 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="withdraw-ref"
                    type="text"
                    maxLength={60}
                    value={withdrawRefId}
                    onChange={(e) => setWithdrawRefId(e.target.value)}
                    placeholder="e.g. PFG-20261111-ABC123"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isWithdrawing}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                {isWithdrawing && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{isWithdrawing ? 'Recording Withdrawal...' : 'Withdraw Marketing Consent Now'}</span>
              </button>
            </form>
          )}
        </div>

        {/* Section B: Full Data Principal Rights & Grievance Request Form */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
              Formal Statutory Request Form
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
              Submit a Data Rights or Grievance Request
            </h2>
            <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
              Select the type of request below. You will receive an immediate acknowledgement reference ID.
            </p>
          </div>

          {submittedResult ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-400 font-mono text-xs font-bold uppercase">
                <CheckCircle2 className="w-5 h-5" />
                <span>
                  Request Logged · Reference #{submittedResult.requestId} · Status: {submittedResult.status}
                </span>
              </div>
              <p className="text-sm text-neutral-200 leading-relaxed">{submittedResult.message}</p>
              <div className="text-xs font-mono text-neutral-400">
                Recorded Timestamp: {submittedResult.submittedAt}
              </div>
              <button
                type="button"
                onClick={() => {
                  setSubmittedResult(null);
                  setFormData({
                    name: '',
                    contact: '',
                    requestType: 'access',
                    description: '',
                    referenceId: '',
                    preferredMethod: 'phone',
                  });
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-xs font-semibold text-white cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleRequestSubmit} className="space-y-5">
              {submitError && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="rights-name"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Full Name <span className="text-amber-500">*</span>
                  </label>
                  <input
                    id="rights-name"
                    type="text"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your Full Name"
                    className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500"
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label
                    htmlFor="rights-contact"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Registered Mobile Number or Email <span className="text-amber-500">*</span>
                  </label>
                  <input
                    id="rights-contact"
                    type="text"
                    required
                    maxLength={150}
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="10-digit mobile or email"
                    className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 font-mono"
                  />
                  {errors.contact && <p className="text-xs text-red-400 mt-1">{errors.contact}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label
                    htmlFor="rights-type"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Request Category <span className="text-amber-500">*</span>
                  </label>
                  <select
                    id="rights-type"
                    value={formData.requestType}
                    onChange={(e) =>
                      setFormData({ ...formData, requestType: e.target.value as DataRightsRequestType })
                    }
                    className="w-full px-3.5 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                  >
                    <option value="access">Request Access to Personal Data</option>
                    <option value="correction">Request Correction / Update</option>
                    <option value="erasure">Request Erasure / Deletion</option>
                    <option value="withdraw_consent">Withdraw Marketing Consent</option>
                    <option value="grievance">Raise a Privacy Grievance</option>
                    <option value="other">Other Privacy-Related Request</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="rights-ref"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Enquiry ID <span className="text-neutral-500 font-normal">(If available)</span>
                  </label>
                  <input
                    id="rights-ref"
                    type="text"
                    maxLength={60}
                    value={formData.referenceId || ''}
                    onChange={(e) => setFormData({ ...formData, referenceId: e.target.value })}
                    placeholder="e.g. PFG-20261111-..."
                    className="w-full px-3.5 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs sm:text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rights-method"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2"
                  >
                    Preferred Response Method
                  </label>
                  <select
                    id="rights-method"
                    value={formData.preferredMethod}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        preferredMethod: e.target.value as 'phone' | 'whatsapp' | 'email',
                      })
                    }
                    className="w-full px-3.5 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs sm:text-sm focus:outline-none focus:border-amber-500"
                  >
                    <option value="phone">Phone Call</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="email">Email</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="rights-description"
                  className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2"
                >
                  Details of Your Request <span className="text-amber-500">*</span>
                </label>
                <textarea
                  id="rights-description"
                  rows={4}
                  required
                  maxLength={1200}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe the personal data you wish to access, correct, or erase, or state your privacy grievance (please do not include Aadhaar or government ID numbers)..."
                  className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500"
                />
                {errors.description && <p className="text-xs text-red-400 mt-1">{errors.description}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 text-neutral-950 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg"
              >
                {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>{isSubmitting ? 'Submitting Request...' : 'Submit Privacy / Data Rights Request'}</span>
              </button>
            </form>
          )}
        </div>

        {/* Grievance Contact Block */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-3 text-xs sm:text-sm">
          <h3 className="font-display text-xl font-bold uppercase text-white">
            Designated Grievance Officer Contact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
            <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800">
              <div className="text-neutral-500 font-mono text-[11px] uppercase flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-amber-400" />
                <span>Officer Name</span>
              </div>
              <div className="font-mono text-amber-300 text-xs mt-1 break-words">
                {DPDP_CONFIG.grievanceContact.officerName}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800">
              <div className="text-neutral-500 font-mono text-[11px] uppercase flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <span>Grievance Email</span>
              </div>
              <div className="font-mono text-amber-300 text-xs mt-1 break-words">
                {DPDP_CONFIG.grievanceContact.email}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800">
              <div className="text-neutral-500 font-mono text-[11px] uppercase flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span>Contact Number</span>
              </div>
              <div className="font-mono text-neutral-200 text-xs mt-1">
                {DPDP_CONFIG.grievanceContact.phone}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
