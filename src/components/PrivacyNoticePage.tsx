import React from 'react';
import {
  DATA_RETENTION_INVENTORY,
  DPDP_CONFIG,
  LEGAL_DRAFT_BANNER,
  THIRD_PARTY_PROCESSORS,
} from '../data/dpdpConfig';
import { GYM_DETAILS } from '../data/gymData';
import { navigateToRoute, openTrackingPreferencesManager } from '../utils/dpdpPreferences';
import {
  ArrowLeft,
  ShieldCheck,
  AlertTriangle,
  FileText,
  Scale,
  Server,
  Clock,
  UserCheck,
  Mail,
  Phone,
  MapPin,
  Settings2,
} from 'lucide-react';

export const PrivacyNoticePage: React.FC = () => {
  return (
    <section className="py-12 sm:py-20 bg-neutral-950 min-h-screen text-neutral-200 border-b border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Navigation & Draft Legal Review Banner */}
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

        {/* Page Title */}
        <div className="space-y-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            <span>India Digital Personal Data Protection Act, 2023 (DPDP Act) Notice</span>
          </span>
          <h1 className="font-display text-4xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
            Privacy Notice
          </h1>
          <p className="text-sm sm:text-base text-neutral-400 max-w-3xl leading-relaxed">
            This Privacy Notice explains in plain language how <strong>{GYM_DETAILS.name}</strong> collects,
            uses, stores, shares, and protects your digital personal data when you use this website, submit a
            membership enquiry, chat with Coach Patil AI, or exercise your statutory data rights.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-neutral-500 pt-1">
            <span>Notice Version: {DPDP_CONFIG.noticeVersion}</span>
            <span>·</span>
            <span>Last Updated: {DPDP_CONFIG.lastUpdated}</span>
            <span>·</span>
            <span>Status: {DPDP_CONFIG.legalReviewStatus}</span>
          </div>
        </div>

        {/* Pre-Launch Legal & Owner Review Callout */}
        <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/30 space-y-2 text-xs sm:text-sm text-amber-200">
          <div className="font-bold uppercase tracking-wider font-mono text-amber-400 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Pre-Launch Notice Status: {LEGAL_DRAFT_BANNER}</span>
          </div>
          <p className="text-neutral-300 leading-relaxed">
            Bracketed fields marked with <code className="text-amber-300">[OWNER_INPUT_REQUIRED]</code>,{' '}
            <code className="text-amber-300">[PRE-LAUNCH_CONFIG_REQUIRED]</code>, or{' '}
            <code className="text-amber-300">[LEGAL_REVIEW_REQUIRED]</code> are intentional configuration
            placeholders that must be confirmed by the gym owner and qualified Indian legal counsel prior to
            final commercial reliance.
          </p>
        </div>

        {/* 1. Data Fiduciary Identity */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-amber-400" />
            <span>1. Who Operates This Website (Data Fiduciary)</span>
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            Under India&apos;s Digital Personal Data Protection Act, 2023 (DPDP Act), the operator of this
            website who determines the purpose and means of processing your personal data is:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-1.5">
              <div className="text-neutral-500 font-mono text-xs uppercase">Gym Brand Name</div>
              <div className="font-semibold text-white">{DPDP_CONFIG.dataFiduciary.brandName}</div>
              <div className="text-neutral-500 font-mono text-xs uppercase pt-2">Registered Legal Entity</div>
              <div className="text-amber-300 font-mono text-xs break-words">
                {DPDP_CONFIG.dataFiduciary.legalEntityName}
              </div>
              <div className="text-neutral-500 font-mono text-xs uppercase pt-2">Registration Details</div>
              <div className="text-amber-300 font-mono text-xs break-words">
                {DPDP_CONFIG.dataFiduciary.registrationDetails}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800 space-y-1.5">
              <div className="text-neutral-500 font-mono text-xs uppercase">Physical Facility Location</div>
              <div className="text-neutral-200">{DPDP_CONFIG.dataFiduciary.facilityAddress}</div>
              <div className="text-neutral-500 font-mono text-xs uppercase pt-2">Official Gym Phone / WhatsApp</div>
              <div className="text-neutral-200 font-mono">{DPDP_CONFIG.dataFiduciary.primaryPhone}</div>
            </div>
          </div>
        </div>

        {/* 2, 3, 4. What We Collect, Where, and Why (Necessary vs Optional Processing) */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-amber-400" />
            <span>2. Necessary Enquiry Processing vs. Optional Processing</span>
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            We strictly separate personal data that is <strong>necessary to respond to your enquiry</strong>{' '}
            from <strong>optional processing</strong> such as promotional offers or optional third-party map
            embeds:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-neutral-950/90 border border-emerald-500/30 space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-mono text-[11px] font-bold uppercase">
                Service-Necessary Processing
              </span>
              <h3 className="text-base font-bold text-white">
                Responding to Your Gym Admission / Batch Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                When you fill out the Membership Enquiry Form, we collect your <strong>Full Name</strong>,{' '}
                <strong>Phone Number</strong>, <strong>Residential Address</strong>,{' '}
                <strong>Preferred Batch</strong>, <strong>Primary Fitness Goal</strong>, and optional{' '}
                <strong>Gender</strong> or <strong>Message</strong> solely so Coach Patil and gym staff can
                record your enquiry and contact you regarding batch availability and admission.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-950/90 border border-amber-500/30 space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded bg-amber-500/15 text-amber-300 font-mono text-[11px] font-bold uppercase">
                Strictly Optional &amp; Unbundled
              </span>
              <h3 className="text-base font-bold text-white">
                Promotional Updates &amp; Third-Party Map Embeds
              </h3>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                <strong>Promotional / Marketing Messages:</strong> Controlled by a separate, unticked checkbox
                on the enquiry form. Leaving it unticked will <em>never</em> block or delay your gym enquiry.
                <br />
                <strong>Interactive Google Maps Embed:</strong> Controlled by the Privacy &amp; Embed Banner.
                We do not use advertising pixels or behavioral analytics trackers.
              </p>
            </div>
          </div>
        </div>

        {/* 5, 6, 7. Full Personal Data & Retention Inventory */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-amber-400" />
            <span>3. Personal Data Collected, Storage &amp; Retention Schedule</span>
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            The table below lists every category of personal data processed by this website, where it is
            collected, where it is stored, and how long it is retained:
          </p>

          <div className="overflow-x-auto border border-neutral-800 rounded-2xl">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-neutral-900/90 text-neutral-300 border-b border-neutral-800 font-mono uppercase">
                  <th className="p-3.5">Data Category</th>
                  <th className="p-3.5">Collection Point</th>
                  <th className="p-3.5">Purpose</th>
                  <th className="p-3.5">Storage Location</th>
                  <th className="p-3.5">Proposed Retention &amp; Deletion</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/80 bg-neutral-950/60">
                {DATA_RETENTION_INVENTORY.map((item, idx) => (
                  <tr key={idx} className="align-top">
                    <td className="p-3.5 font-semibold text-white">{item.category}</td>
                    <td className="p-3.5 text-neutral-300">{item.collectionPoint}</td>
                    <td className="p-3.5 text-neutral-300">{item.purpose}</td>
                    <td className="p-3.5 text-neutral-300">{item.storageLocation}</td>
                    <td className="p-3.5 text-neutral-300 space-y-1">
                      <div className="text-amber-300 font-mono text-[11px]">{item.proposedRetention}</div>
                      <div className="text-neutral-400">{item.deletionProcedure}</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Third-Party Processors */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white flex items-center gap-2.5">
            <Server className="w-5 h-5 text-amber-400" />
            <span>4. Third-Party Services &amp; Data Processors</span>
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            We do not sell or rent your personal information. Personal data is shared only with the following
            service providers to operate the features you use:
          </p>

          <div className="grid grid-cols-1 gap-4">
            {THIRD_PARTY_PROCESSORS.map((proc, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-neutral-950/80 border border-neutral-800 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-1 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold text-white text-sm">{proc.provider}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-neutral-900 border border-neutral-700 text-amber-400 uppercase">
                      {proc.classification}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300">
                    <strong>Data Shared:</strong> {proc.dataShared}
                  </p>
                  <p className="text-xs text-neutral-400">
                    <strong>Purpose:</strong> {proc.purpose}
                  </p>
                  <p className="text-[11px] text-neutral-500 italic">{proc.reviewNotes}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 8, 9, 10. Your DPDP Rights: Access, Correction, Erasure & Consent Withdrawal */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white flex items-center gap-2.5">
            <UserCheck className="w-5 h-5 text-amber-400" />
            <span>5. Your Rights Under the DPDP Act &amp; How to Withdraw Consent</span>
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            As a Data Principal under India&apos;s DPDP Act, 2023, you have the right to:
          </p>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm text-neutral-300">
            <li className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800">
              <strong className="text-white block mb-1">1. Request Access &amp; Summary</strong>
              Obtain a summary of the personal data we hold about your enquiries and the third parties with
              whom it has been shared.
            </li>
            <li className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800">
              <strong className="text-white block mb-1">2. Request Correction or Updating</strong>
              Correct inaccurate or misleading personal details or update your contact information.
            </li>
            <li className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800">
              <strong className="text-white block mb-1">3. Request Erasure</strong>
              Request deletion of your personal data from our enquiry register when it is no longer necessary
              for the purpose collected, subject to any legal retention requirements.
            </li>
            <li className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800">
              <strong className="text-white block mb-1">4. Withdraw Optional Consent Anytime</strong>
              Withdraw optional marketing consent or disable third-party embeds at any time. Withdrawal stops
              future marketing messages immediately and does not affect the lawfulness of processing carried
              out before withdrawal.
            </li>
          </ul>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="/data-rights"
              onClick={(e) => navigateToRoute('/data-rights', e)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 text-xs font-bold uppercase tracking-wider transition-all shadow-md"
            >
              <span>Open Data Rights &amp; Consent Withdrawal Portal</span>
            </a>

            <button
              type="button"
              onClick={openTrackingPreferencesManager}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-neutral-200 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
            >
              <Settings2 className="w-4 h-4 text-amber-400" />
              <span>Manage Cookie &amp; Embed Preferences</span>
            </button>
          </div>
        </div>

        {/* 11 & 12. Grievance Redressal & Material Changes */}
        <div className="aesthetic-card rounded-3xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">
            6. Grievance Redressal Contact &amp; Notice Updates
          </h2>
          <p className="text-sm text-neutral-300 leading-relaxed">
            If you have any questions, concerns, or grievances regarding the processing of your personal data
            or the exercise of your DPDP rights, you may contact our Grievance Officer or submit a formal
            grievance through our{' '}
            <a
              href="/data-rights"
              onClick={(e) => navigateToRoute('/data-rights', e)}
              className="text-amber-400 underline underline-offset-2"
            >
              Data Rights &amp; Grievance Portal
            </a>
            :
          </p>

          <div className="p-5 rounded-2xl bg-neutral-950/90 border border-neutral-800 space-y-3 text-xs sm:text-sm">
            <div className="flex items-start gap-2.5">
              <UserCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-neutral-400">Designated Officer: </span>
                <span className="font-mono text-amber-300">
                  {DPDP_CONFIG.grievanceContact.officerName}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Mail className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-neutral-400">Grievance Email: </span>
                <span className="font-mono text-amber-300">{DPDP_CONFIG.grievanceContact.email}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Phone className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-neutral-400">Gym Contact Phone: </span>
                <span className="font-mono text-neutral-200">{DPDP_CONFIG.grievanceContact.phone}</span>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-neutral-400">Postal Address: </span>
                <span className="text-neutral-200">{DPDP_CONFIG.grievanceContact.postalAddress}</span>
              </div>
            </div>
            <div className="text-[11px] font-mono text-neutral-400 pt-1 border-t border-neutral-800">
              Response Timeframe Note: {DPDP_CONFIG.grievanceContact.responseSlaNote}
            </div>
          </div>

          <p className="text-xs text-neutral-400 leading-relaxed">
            <strong>Escalation to the Data Protection Board of India:</strong> In accordance with the DPDP
            Act, 2023, if your grievance is not resolved after exhausting the grievance redressal mechanism
            above, you have the right to approach the Data Protection Board of India in the manner prescribed
            under the DPDP Act and notified Rules.
          </p>

          <p className="text-xs text-neutral-400 leading-relaxed">
            <strong>Material Changes to This Notice:</strong> Whenever we make material changes to our
            personal data practices, we will update the version number and date at the top of this page and,
            where required by law for active consent records, notify affected individuals or request fresh
            consent.
          </p>
        </div>
      </div>
    </section>
  );
};
