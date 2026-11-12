import React, { useState } from 'react';
import { GYM_DETAILS } from '../data/gymData';
import { EnquiryFieldErrors, EnquiryFormData } from '../types/gym';
import { ScrollReveal } from '../hooks/useScrollReveal';
import {
  buildEnquiryWhatsAppUrl,
  isSafeWhatsAppRedirectUrl,
  validateEnquiryPayload,
} from '../utils/enquiryWorkflow';
import { navigateToRoute } from '../utils/dpdpPreferences';
import { MessageCircle, Send, CheckCircle2, Phone, AlertCircle } from 'lucide-react';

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

export const EnquirySection: React.FC = () => {
  const [formData, setFormData] = useState<EnquiryFormData>({
    name: '',
    phone: '',
    gender: '',
    address: '',
    batchPreference: 'morning',
    primaryGoal: 'general_fitness',
    message: '',
    marketingConsent: false,
    collectionSource: 'enquiry_section',
  });

  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [submitError, setSubmitError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submittedWhatsAppUrl, setSubmittedWhatsAppUrl] = useState<string>('');

  const buildWhatsAppUrl = () => {
    if (submittedWhatsAppUrl) return submittedWhatsAppUrl;
    return buildEnquiryWhatsAppUrl(formData);
  };

  const processEnquiry = () => {
    const result = validateEnquiryPayload(formData);
    setErrors(result.fieldErrors);
    if (!result.valid) {
      setSubmitError(result.firstError);
      return;
    }

    setSubmitError('');
    const waUrl = buildEnquiryWhatsAppUrl(result.sanitized);
    if (!isSafeWhatsAppRedirectUrl(waUrl)) {
      setSubmitError('Unable to construct a valid WhatsApp enquiry link. Please check your details and try again.');
      return;
    }

    setSubmittedWhatsAppUrl(waUrl);
    setSubmitted(true);
    openExternalWhatsAppLink(waUrl);
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processEnquiry();
  };

  const handleDirectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processEnquiry();
  };

  return (
    <section id="enquiry" className="py-20 sm:py-28 bg-neutral-950 border-b border-white/[0.06] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 mb-3 block">
              Direct Floor Access
            </span>
            <h2 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-tight">
              Membership Enquiry
            </h2>
            <p className="mt-4 text-base sm:text-lg text-neutral-400">
              Send an instant enquiry directly to Coach Patil. Connect via WhatsApp or prepare your details 
              for confirmation of batch availability.
            </p>
          </div>
        </ScrollReveal>

        {submitted ? (
          <div className="aesthetic-card p-8 sm:p-12 rounded-3xl text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">
                WhatsApp Message Ready · Action Required in WhatsApp
              </span>
              <h3 className="font-display text-3xl font-bold uppercase text-white mt-1">
                Press Send in WhatsApp, {formData.name}!
              </h3>
              <p className="text-sm text-neutral-300 max-w-md mx-auto mt-2 leading-relaxed">
                WhatsApp has been opened with your pre-filled enquiry for the {formData.batchPreference} batch.
                Please review the message and press <strong>Send</strong> inside WhatsApp to complete and deliver your enquiry to Patil&apos;s Fitness Gym.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <a
                href={`tel:${GYM_DETAILS.phoneRaw}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                <Phone className="w-4 h-4 text-amber-400" />
                <span>Call +91 74835 82862</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Open in WhatsApp</span>
              </a>

              <button
                onClick={() => {
                  setSubmitted(false);
                  setSubmitError('');
                }}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-transparent text-neutral-400 hover:text-white text-xs font-medium underline underline-offset-4 cursor-pointer"
              >
                Edit details or prepare another enquiry
              </button>
            </div>
          </div>
        ) : (
          <ScrollReveal delay={100}>
            <div className="aesthetic-card p-8 sm:p-12 rounded-3xl">
              <form onSubmit={handleDirectSubmit} className="space-y-6">
              {submitError && (
                <div
                  role="alert"
                  className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-start gap-3"
                >
                  <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span>{submitError}</span>
                </div>
              )}
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Name */}
                <div>
                  <label htmlFor="enquiry-name" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Your Full Name <span className="text-amber-500">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ramesh Patil"
                    className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                  />
                  {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="enquiry-phone" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Phone Number (WhatsApp) <span className="text-amber-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-xs font-mono text-neutral-500">
                      +91
                    </span>
                    <input
                      id="enquiry-phone"
                      type="tel"
                      required
                      maxLength={16}
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="74835 82862"
                      className="w-full pl-12 pr-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 font-mono transition-colors"
                    />
                  </div>
                  {errors.phone && <p className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                </div>
              </div>

              {/* Gender (Optional) & Applicant Address (Required) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="enquiry-gender" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Gender <span className="text-neutral-500 font-normal">(Optional)</span>
                  </label>
                  <select
                    id="enquiry-gender"
                    value={formData.gender || ''}
                    onChange={(e) => setFormData({ ...formData, gender: e.target.value as '' | 'Male' | 'Female' })}
                    className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                  >
                    <option value="">Select Gender (Optional)</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-address" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Applicant Address <span className="text-amber-500">*</span>
                  </label>
                  <input
                    id="enquiry-address"
                    type="text"
                    required
                    maxLength={250}
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="e.g. Near Murgamath, Dharwad"
                    className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                  />
                  {errors.address && <p className="text-xs text-red-400 mt-1">{errors.address}</p>}
                </div>
              </div>

              {/* Batch & Goal Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="enquiry-batch" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Preferred Batch
                  </label>
                  <select
                    id="enquiry-batch"
                    value={formData.batchPreference}
                    onChange={(e) => setFormData({ ...formData, batchPreference: e.target.value as any })}
                    className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                  >
                    <option value="morning">Morning (6:00 AM – 9:00 AM)</option>
                    <option value="evening">Evening (6:00 PM – 9:30 PM)</option>
                    <option value="flexible">Flexible / Any Batch</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="enquiry-goal" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Primary Fitness Goal
                  </label>
                  <select
                    id="enquiry-goal"
                    value={formData.primaryGoal}
                    onChange={(e) => setFormData({ ...formData, primaryGoal: e.target.value as any })}
                    className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                  >
                    <option value="general_fitness">General Fitness & Active Routine</option>
                    <option value="strength">Strength & Hypertrophy Training</option>
                    <option value="weight_management">Weight Loss & Body Composition</option>
                    <option value="cardio_endurance">Stamina & Cardio Conditioning</option>
                  </select>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="enquiry-message" className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                  Optional Questions or Specific Training Needs
                </label>
                <textarea
                  id="enquiry-message"
                  rows={3}
                  maxLength={1000}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Ask about floor walk-ins, timings, or workout routine support..."
                  className="w-full px-4 py-3 rounded-lg bg-neutral-950 border border-neutral-800 text-white text-sm placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-colors"
                />
              </div>

              {/* DPDP Act Transparent Notice & Separate Unticked Optional Marketing Consent */}
              <div className="space-y-3 rounded-xl bg-neutral-950/70 border border-neutral-800/80 p-4">
                <p className="text-[11px] leading-relaxed text-neutral-300">
                  <strong>Enquiry Processing Notice:</strong> Your Name, Phone Number, Address, and Batch
                  Preference are used to prepare your pre-filled WhatsApp enquiry so Patil&apos;s Fitness Gym
                  can respond regarding membership and batch availability. Read our{' '}
                  <a
                    href="/privacy"
                    onClick={(e) => navigateToRoute('/privacy', e)}
                    className="text-amber-400 underline underline-offset-2 font-semibold"
                  >
                    Privacy Notice
                  </a>{' '}
                  or exercise your access, correction, erasure, or withdrawal rights anytime at{' '}
                  <a
                    href="/data-rights"
                    onClick={(e) => navigateToRoute('/data-rights', e)}
                    className="text-amber-400 underline underline-offset-2 font-semibold"
                  >
                    Data Rights Portal
                  </a>
                  .
                </p>

                <label
                  htmlFor="enquiry-marketing-consent"
                  className="flex items-start gap-2.5 pt-2 border-t border-neutral-800/80 cursor-pointer select-none"
                >
                  <input
                    id="enquiry-marketing-consent"
                    type="checkbox"
                    checked={Boolean(formData.marketingConsent)}
                    onChange={(e) =>
                      setFormData({ ...formData, marketingConsent: e.target.checked })
                    }
                    className="mt-0.5 w-4 h-4 accent-amber-500 rounded cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-relaxed text-neutral-400">
                    <strong className="text-neutral-200">Optional Promotional Updates:</strong> I would also
                    like to receive occasional promotional offers, special membership discounts, and event
                    announcements from Patil&apos;s Fitness Gym via WhatsApp or phone.{' '}
                    <em>(Optional — leaving this unticked will not affect your enquiry. Withdraw anytime.)</em>
                  </span>
                </label>
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleWhatsAppSubmit}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md active:scale-95"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-300" />
                  <span>Send Direct WhatsApp Enquiry</span>
                </button>

                <button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 px-6 rounded-lg bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md active:scale-95"
                >
                  <Send className="w-4 h-4" />
                  <span>Prepare WhatsApp Enquiry</span>
                </button>
              </div>

              <div className="text-center text-xs text-neutral-500">
                You can also call the gym directly anytime at <a href={`tel:${GYM_DETAILS.phoneRaw}`} className="text-neutral-300 font-semibold underline underline-offset-2">{GYM_DETAILS.phone}</a>.
              </div>

            </form>
          </div>
        </ScrollReveal>
      )}

      </div>
    </section>
  );
};
