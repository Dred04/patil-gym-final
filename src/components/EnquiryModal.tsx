import React, { useState } from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { PatilGymLogo } from './PatilGymLogo';
import { EnquiryFormData } from '../types/gym';
import {
  buildEnquiryWhatsAppUrl,
  isSafeWhatsAppRedirectUrl,
  validateEnquiryPayload,
} from '../utils/enquiryWorkflow';
import { navigateToRoute } from '../utils/dpdpPreferences';
import { X, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

function openExternalWhatsAppLink(url: string) {
  if (!isSafeWhatsAppRedirectUrl(url)) return;
  const link = document.createElement('a');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    gender: '',
    address: '',
    batchPreference: 'morning',
    primaryGoal: 'strength',
    message: '',
    marketingConsent: false,
    collectionSource: 'enquiry_modal',
  });

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string>('');
  const [error, setError] = useState<string>('');

  if (!isOpen) return null;

  const buildWhatsAppUrl = () => {
    if (submittedWhatsAppUrl) return submittedWhatsAppUrl;
    return buildEnquiryWhatsAppUrl(formData);
  };

  const processEnquiry = () => {
    const result = validateEnquiryPayload(formData);
    if (!result.valid) {
      setError(result.firstError || 'Please complete all required fields');
      return;
    }

    setError('');
    const waUrl = buildEnquiryWhatsAppUrl(result.sanitized);
    if (!isSafeWhatsAppRedirectUrl(waUrl)) {
      setError('Unable to construct a valid WhatsApp enquiry link. Please check your details.');
      return;
    }

    setSubmittedWhatsAppUrl(waUrl);
    setSubmitted(true);
    openExternalWhatsAppLink(waUrl);
  };

  const handleWhatsAppSend = (e: React.FormEvent) => {
    e.preventDefault();
    processEnquiry();
  };

  const handleDirectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processEnquiry();
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/80 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-lg bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-5 my-auto">
        
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <PatilGymLogo size={40} className="w-10 h-10" />
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-amber-500 font-bold block">
                Patil's Fitness Gym · Dharwad
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white mt-0.5 leading-none">
                Membership Enquiry
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="py-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400 block">
              WhatsApp Ready · Action Required
            </span>
            <h4 className="text-lg font-bold text-white">
              Press Send in WhatsApp to Complete!
            </h4>
            <p className="text-xs sm:text-sm text-neutral-300">
              Thank you, {formData.name}. WhatsApp has opened with your pre-filled enquiry details—please review and press <strong>Send</strong> inside WhatsApp to deliver your message to Patil&apos;s Fitness Gym.
            </p>
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider text-center shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>Send via WhatsApp</span>
              </a>
              <a
                href={`tel:${GYM_DETAILS.phoneRaw}`}
                className="w-full py-2.5 px-4 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-white text-xs font-bold uppercase tracking-wider text-center"
              >
                Call Gym: {GYM_DETAILS.phone}
              </a>
              <button
                onClick={onClose}
                className="w-full py-2 px-4 text-xs text-neutral-400 hover:text-white cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleDirectSubmit} className="space-y-4">
            
            {error && (
              <div className="p-2.5 rounded bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                maxLength={100}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Your Name"
                className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Phone Number (WhatsApp) *
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs font-mono text-neutral-500">+91</span>
                  <input
                    type="tel"
                    required
                    maxLength={16}
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="74835 82862"
                    className="w-full pl-11 pr-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Gender (Optional)
                </label>
                <select
                  value={formData.gender || ''}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as '' | 'Male' | 'Female' })}
                  className="w-full px-3 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs focus:outline-none focus:border-amber-500"
                >
                  <option value="">Select (Optional)</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Applicant Address *
              </label>
              <input
                type="text"
                required
                maxLength={250}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="e.g. Near Murgamath, Dharwad"
                className="w-full px-3.5 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Batch
                </label>
                <select
                  value={formData.batchPreference}
                  onChange={(e) => setFormData({ ...formData, batchPreference: e.target.value as any })}
                  className="w-full px-3 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs focus:outline-none focus:border-amber-500"
                >
                  <option value="morning">Morning (6:00–9:00 AM)</option>
                  <option value="evening">Evening (6:00–9:30 PM)</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                  Goal
                </label>
                <select
                  value={formData.primaryGoal}
                  onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value as any })}
                  className="w-full px-3 py-2.5 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs focus:outline-none focus:border-amber-500"
                >
                  <option value="strength">Strength & Hypertrophy</option>
                  <option value="general_fitness">General Fitness</option>
                  <option value="weight_management">Weight Loss</option>
                  <option value="cardio_endurance">Conditioning</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Note or Question (Optional)
              </label>
              <textarea
                rows={2}
                maxLength={1000}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Ask about floor walk-in timing..."
                className="w-full px-3.5 py-2 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-xs placeholder:text-neutral-600 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-2.5 rounded-lg bg-neutral-950/70 border border-neutral-800/80 px-3 py-2.5">
              <p className="text-[11px] leading-relaxed text-neutral-300">
                Your details are used to prepare your pre-filled WhatsApp enquiry so Patil&apos;s Fitness Gym can respond. See our{' '}
                <a
                  href="/privacy"
                  onClick={(e) => {
                    onClose();
                    navigateToRoute('/privacy', e);
                  }}
                  className="text-amber-400 underline underline-offset-2 font-semibold"
                >
                  Privacy Notice
                </a>{' '}
                and{' '}
                <a
                  href="/data-rights"
                  onClick={(e) => {
                    onClose();
                    navigateToRoute('/data-rights', e);
                  }}
                  className="text-amber-400 underline underline-offset-2 font-semibold"
                >
                  Data Rights Portal
                </a>
                .
              </p>

              <label
                htmlFor="modal-marketing-consent"
                className="flex items-start gap-2 pt-2 border-t border-neutral-800/80 cursor-pointer select-none"
              >
                <input
                  id="modal-marketing-consent"
                  type="checkbox"
                  checked={Boolean(formData.marketingConsent)}
                  onChange={(e) =>
                    setFormData({ ...formData, marketingConsent: e.target.checked })
                  }
                  className="mt-0.5 w-3.5 h-3.5 accent-amber-500 rounded cursor-pointer shrink-0"
                />
                <span className="text-[10px] leading-relaxed text-neutral-400">
                  <strong className="text-neutral-200">Optional Promotional Updates:</strong> Receive
                  occasional promotional offers and special batch discounts via WhatsApp/phone.{' '}
                  <em>(Optional; withdraw anytime.)</em>
                </span>
              </label>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <button
                type="button"
                onClick={handleWhatsAppSend}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-emerald-300" />
                <span>Send via WhatsApp</span>
              </button>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold tracking-wider transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Prepare WhatsApp Message</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
