# Patil's Fitness Gym — Personal Data Breach Response Runbook (DPDP Act, 2023)

> **LEGAL NOTICE:** `DRAFT — LEGAL REVIEW REQUIRED`  
> This Personal Data Breach Response Runbook is an operational incident-response guide prepared for **Patil's Fitness Gym (Dharwad, Karnataka)**. All statutory notification triggers, timelines, and communication templates must be reviewed and approved by qualified Indian privacy/cybersecurity legal counsel before reliance in an actual incident.

---

## 1. What Constitutes a Suspected Personal-Data Breach

Under Section 2(u) of India's Digital Personal Data Protection Act, 2023 (DPDP Act), a **personal data breach** means any unauthorized processing of personal data or accidental disclosure, acquisition, sharing, use, alteration, destruction, or loss of access to personal data that compromises the confidentiality, integrity, or availability of personal data.

For **Patil's Fitness Gym**, suspected breaches include (but are not limited to):
1. **Device / WhatsApp Account Compromise:** Loss, theft, or unauthorized session access on a gym phone or computer logged into the official WhatsApp Business/Owner account (`+91 74835 82862`).
2. **Server API Key or Admin Token Leak:** Exposure of `GEMINI_API_KEY` or `ADMIN_STATUS_TOKEN` in a public repository, client bundle, chat log, or unauthorized device.
3. **Application / Hosting Compromise:** Unauthorized modification of the Cloud Run / server environment, or exploitation of an API endpoint resulting in unauthorized disclosure, alteration, or deletion of customer privacy records.

---

## 2. How Gym Staff Must Report an Incident Internally

Any trainer, desk staff member, developer, or contractor who notices a suspected breach must report it **immediately (within 30 minutes of discovery)** to:

- **Primary Incident Lead (Gym Owner / Management):** `[OWNER_INPUT_REQUIRED: Name & Direct Phone of Gym Owner]` (`+91 74835 82862`)
- **Designated Grievance / Privacy Officer:** `[PRE-LAUNCH_CONFIG_REQUIRED: Designated Grievance Officer Name & Email]`
- **Technical / Hosting Administrator:** `[OWNER_INPUT_REQUIRED: Technical Contact Email & Phone]`

**What to include in the initial alert:**
- Date and exact time (IST) the issue was discovered.
- Which system is involved (WhatsApp device, Website/Cloud Run, GitHub repository).
- What was observed (e.g., leaked credential alert, lost phone, anomalous server requests).
- **DO NOT** forward screenshots containing raw customer personal data over unencrypted public channels.

---

## 3. Immediate Containment Steps (Target: Within 1 Hour of Discovery)

1. **If `GEMINI_API_KEY` or `ADMIN_STATUS_TOKEN` Is Suspected:**
   - Revoke and rotate the key in Google AI Studio / Google Cloud Console and update the environment secret in the hosting environment.
2. **If a Gym Phone / WhatsApp Session Is Lost or Compromised:**
   - Remotely log out all linked WhatsApp Web/Desktop devices, lock or wipe the lost device via Google Find My Device / iCloud, and contact the mobile carrier to block the SIM if stolen.
3. **If the Website / API Endpoint Is Under Active Exploitation:**
   - Restrict ingress traffic in Cloud Run while preserving server logs.

---

## 4. How to Preserve Forensic Evidence

- **Do NOT delete logs** before capturing an immutable snapshot:
  1. Export Google Cloud Run / server container logs covering the suspected incident window (timestamps, HTTP status codes, IP addresses, error messages).
  2. Maintain a chronological chain-of-custody log (`Incident_ID`, `Timestamp_IST`, `Actor`, `Action_Taken`, `Evidence_File_Hash`).

---

## 5. Assessing Affected Systems and Personal Data

Determine and document:
1. **Root Cause & Vector:** How did the unauthorized access or accidental exposure occur?
2. **Time Window:** Earliest possible start timestamp (`T_start`) through containment timestamp (`T_contained`).
3. **Data Categories Exposed:**
   - Applicant Full Names?
   - Phone Numbers (`+91 ...`)?
   - Residential Addresses in Dharwad?
   - Gender / Batch Preferences / Fitness Goals / Enquiry Messages?
   - Data Rights or Grievance descriptions?
   - *(Note: Verify that no financial/payment data or government IDs were present, as the website does not collect them by design.)*

---

## 6. Identifying Affected Individuals (Data Principals)

1. Cross-reference the affected communication or server audit window during `[T_start, T_contained]`.
2. Compile a deduplicated list of affected Data Principals containing:
   - `Request ID` (if applicable)
   - `Full Name`
   - `Registered Phone Number` (or Email, if provided on a Data Rights request)
   - Specific fields affected for that individual.

---

## 7. Incident Documentation Register

Every suspected or confirmed incident must be logged in a restricted internal Incident Register with:
- **Incident Reference ID:** `INC-YYYYMMDD-XX`
- **Discovery Date/Time (IST) & Reporter**
- **Containment Date/Time (IST)**
- **Nature & Severity of Breach**
- **Number of Data Principals Affected & Data Categories**
- **Remedial Actions Taken to Mitigate Harm**
- **Whether Notification to the Data Protection Board of India and Affected Individuals Was Triggered, and Timestamps of Dispatch**

---

## 8. Internal Escalation & Statutory Reporting Timeline (72-Hour Checkpoint vs. Legal Obligations)

> **CRITICAL DISTINCTION — INTERNAL TARGETS vs. STATUTORY OBLIGATIONS (`DRAFT — LEGAL REVIEW REQUIRED`):**
> - **DPDP Act Section 8(6):** Requires the Data Fiduciary, in the event of a personal data breach, to give the **Data Protection Board of India** and **each affected Data Principal** intimation of such breach *in such form and manner as may be prescribed* by the Central Government under the notified DPDP Rules.
> - **72-Hour Checkpoint Workflow:** Draft/published proposals and international benchmarks commonly structure breach reporting around an initial rapid intimation followed by a **72-hour detailed Board filing checkpoint**. However, because commencement notifications and exact rule sub-clauses issued by the Ministry of Electronics and Information Technology (MeitY) govern the legally binding hours and portal mechanics, **legal counsel must confirm the currently enforced statutory deadline at the time of any incident**.
> - **CERT-In Direction (IT Act, 2000):** Note that certain cybersecurity incidents in India are separately subject to a **6-hour reporting requirement to CERT-In** under the CERT-In Directions of April 2022.

### Operational Escalation Timeline (Internal Targets)

| Checkpoint | Target Window | Responsible Role | Required Action |
| :--- | :--- | :--- | :--- |
| **Stage 1: Triage & Containment** | **T + 0 to 1 Hour** | Technical Admin & Gym Owner | Isolate affected system/device, revoke leaked keys, preserve logs. |
| **Stage 2: Legal & Scope Assessment** | **T + 1 to 6 Hours** | Gym Owner, Grievance Officer & Legal Counsel | Determine whether a reportable personal data breach occurred; assess CERT-In 6-hour applicability and initial DPDP Board intimation requirement. |
| **Stage 3: Affected Individual Intimation** | **Without Undue Delay (as approved by Counsel)** | Grievance Officer | Notify each affected Data Principal in clear, plain language (Template B below). |
| **Stage 4: 72-Hour Board Dossier Checkpoint** | **Within T + 72 Hours (or earlier statutory deadline)** | Gym Owner & Legal Counsel | Complete and submit the comprehensive incident report, root-cause analysis, and mitigation filing to the Data Protection Board of India (Template A below). |

---

## 9. Draft Notification Templates (`DRAFT — LEGAL REVIEW REQUIRED`)

### Template A: Draft Notification to the Data Protection Board of India

> **STATUS:** `DRAFT — LEGAL REVIEW REQUIRED`  
> **FILING DESTINATION:** `[OFFICIAL_PORTAL_OR_ADDRESS_TO_BE_CONFIRMED_BY_LEGAL_COUNSEL — Do not use unverified third-party URLs or emails]`

```text
DRAFT — LEGAL REVIEW REQUIRED

TO:
The Chairperson / Registrar,
Data Protection Board of India
[INSERT OFFICIAL PORTAL / ADDRESS AS NOTIFIED BY MEITY]

SUBJECT: Intimation of Personal Data Breach under Section 8(6) of the Digital Personal Data Protection Act, 2023 — Patil's Fitness Gym, Dharwad (Incident Ref: [INC-YYYYMMDD-XX])

1. DETAILS OF DATA FIDUCIARY:
   - Brand / Trade Name: Patil's Fitness Gym
   - Legal Entity Name: [OWNER_INPUT_REQUIRED: Registered Legal Entity Name]
   - Address: F2JF+J7R, Near Murgamath, Dharwad, Karnataka 580006, India
   - Designated Grievance Officer / Point of Contact: [PRE-LAUNCH_CONFIG_REQUIRED: Name, Email, Phone]

2. SUMMARY & TIMELINE OF THE BREACH:
   - Date & Time of Occurrence (Estimated, IST): [INSERT TIMESTAMP]
   - Date & Time of Detection (IST): [INSERT TIMESTAMP]
   - Date & Time of Containment (IST): [INSERT TIMESTAMP]
   - Filing Type: [Initial Intimation / 72-Hour Detailed Update]

3. NATURE & CAUSE OF THE PERSONAL DATA BREACH:
   - Description of Incident: [Describe whether unauthorized access, credential exposure, or device compromise occurred]
   - Affected System(s): [e.g., Official Gym WhatsApp Device / Backend API]

4. CATEGORIES OF PERSONAL DATA & APPROXIMATE NUMBER OF DATA PRINCIPALS AFFECTED:
   - Approximate Number of Individuals Affected: [INSERT NUMBER]
   - Categories of Personal Data Involved: [e.g., Name, Mobile Phone Number, Residential Locality/Address, Batch Preference, Fitness Goal]
   - Confirmation of Excluded Data: No financial account data, payment card details, biometric records, or government ID numbers (Aadhaar/PAN) are collected by the system.

5. POTENTIAL IMPACT & MITIGATION / REMEDIAL MEASURES TAKEN:
   - Immediate Containment Actions: [e.g., Credentials revoked and rotated at HH:MM IST; device session terminated]
   - Measures to Prevent Recurrence: [INSERT TECHNICAL & ORGANISATIONAL MEASURES]

6. NOTIFICATION TO AFFECTED DATA PRINCIPALS:
   - Status of Individual Notifications: [Sent on YYYY-MM-DD HH:MM IST / Scheduled]
   - Copy of Notice Provided to Data Principals: [Attached as Annexure A]

Authorized Signatory:
[NAME & DESIGNATION]
For Patil's Fitness Gym, Dharwad
Date: [YYYY-MM-DD]
```

---

### Template B: Draft Notification to Affected Individuals (Data Principals)

> **STATUS:** `DRAFT — LEGAL REVIEW REQUIRED`  
> *(Under the DPDP Act, notices to Data Principals must be clear, plain, and accessible, with the option to access information in English or any Eighth Schedule language such as Kannada.)*

```text
DRAFT — LEGAL REVIEW REQUIRED

SUBJECT: Important Notice Regarding Your Enquiry Information — Patil's Fitness Gym, Dharwad

Dear [Name of Data Principal],

We are writing to inform you of a data security incident involving Patil's Fitness Gym (Near Murgamath, Dharwad).

1. WHAT HAPPENED:
On [Date], we detected [brief, plain-language description of the incident]. We immediately took steps to stop the issue and secure our systems at [Time] on [Date].

2. WHAT INFORMATION WAS INVOLVED:
Based on our review, the information associated with your gym enquiry included:
- Your Name
- Your Mobile Phone Number
- Your Residential Address / Locality provided on the enquiry form
- Your Preferred Workout Batch and Fitness Goal
Please note that Patil's Fitness Gym does NOT collect or store bank account details, credit/debit card numbers, passwords, or Aadhaar/government ID numbers.

3. WHAT WE HAVE DONE:
- We immediately revoked the affected access credentials and locked down system permissions.
- We have strengthened our security controls to prevent this from happening again.
- We have reported this incident to the relevant authorities as required by law.

4. WHAT YOU CAN DO TO PROTECT YOURSELF:
- Please be cautious of any unsolicited phone calls, SMS, or WhatsApp messages claiming to be from Patil's Fitness Gym that ask for online payments, OTPs, or sensitive personal documents.
- Patil's Fitness Gym will NEVER ask you for an OTP, bank PIN, or Aadhaar number over phone or WhatsApp.

5. WHO TO CONTACT FOR HELP OR QUESTIONS:
If you have any questions, wish to exercise your rights, or wish to raise a grievance, please contact our Grievance Officer:
- Name: [PRE-LAUNCH_CONFIG_REQUIRED: Designated Grievance Officer Name]
- Email: [PRE-LAUNCH_CONFIG_REQUIRED: Designated Grievance Email]
- Phone: +91 74835 82862
- Online Data Rights Portal: [INSERT PRODUCTION DOMAIN]/data-rights

We sincerely regret any inconvenience or concern this incident may cause.

Sincerely,
Management & Grievance Officer
Patil's Fitness Gym, Dharwad, Karnataka 580006
```

---

## 10. Post-Incident Recovery and Prevention Checklist

- [ ] Rotate all environment secrets (`GEMINI_API_KEY`, `ADMIN_STATUS_TOKEN`) before restoring full operations.
- [ ] Review server rate-limiting thresholds and Cloud Run ingress logs for anomalous IP ranges.
- [ ] Conduct a post-mortem review within 7 days of containment and update `DPDP_PROGRESS.md` and this runbook with lessons learned.
