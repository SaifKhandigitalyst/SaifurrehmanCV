export const SITE_CONFIG = {
  brandName: "Saif Ur Rehman",
  siteName: "saifurrehman.cv",
  domain: "https://saifurrehman.cv",
  whatsappDisplay: "0347 9007473",
  whatsappE164: "+923479007473",
  whatsappBaseUrl: "https://wa.me/923479007473",
  email: "prosaifurrehman@gmail.com",
  country: "Pakistan",
  deliveryStandard: "24–48 hours standard (same-day express option)",
  revisionsIncluded: "2 revisions included",
  deletionPolicyDays: 7,
  lastUpdated: "2026-12-18",
};

export function whatsappLink(prefilledText: string): string {
  return `${SITE_CONFIG.whatsappBaseUrl}?text=${encodeURIComponent(prefilledText)}`;
}

export interface ServiceItem {
  id: string;
  name: string;
  category: "cv" | "apply" | "career" | "docs";
  price: string;
  numericPrice: number;
  priceUnit?: string;
  turnaround: string;
  whoFor: string;
  includes: string[];
  whatsappPrefill: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "cv-basic",
    name: "CV Basic (Fresh / Student)",
    category: "cv",
    price: "Rs 499",
    numericPrice: 499,
    turnaround: "24–48 hours",
    whoFor: "Fresh graduates, students, internships, and first-time job seekers.",
    includes: [
      "1-page clean, readable A4 CV",
      "Delivered in both PDF and editable Word (.docx)",
      "Honest education, projects & skills structuring",
      "2 revisions included",
    ],
    whatsappPrefill:
      "Hello, I would like to order CV Basic (Rs 499). Sharing my details now.",
  },
  {
    id: "cv-ats",
    name: "CV ATS Professional",
    category: "cv",
    price: "Rs 1,499",
    numericPrice: 1499,
    turnaround: "24–48 hours",
    whoFor:
      "Experienced professionals applying on Rozee.pk, LinkedIn, Indeed, NJP, and corporate portals.",
    includes: [
      "Role-targeted keywords for Applicant Tracking Systems (ATS)",
      "1–2 page structured layout with action-focused bullets",
      "Delivered in PDF + editable Word (.docx)",
      "2 revisions included",
    ],
    whatsappPrefill:
      "Hello, I would like to order CV ATS Professional (Rs 1,499). Sharing my target role and current CV.",
  },
  {
    id: "cv-international",
    name: "CV International / Europass / Gulf",
    category: "cv",
    price: "Rs 1,999",
    numericPrice: 1999,
    turnaround: "24–48 hours",
    whoFor:
      "Applicants for UAE/Saudi Gulf roles, European jobs, or international scholarships.",
    includes: [
      "Europass structure (CEFR language grid & EQF clarity) or Gulf corporate format",
      "Clean, honest formatting ready for overseas HR",
      "Delivered in PDF + Word (.docx)",
      "2 revisions included",
    ],
    whatsappPrefill:
      "Hello, I would like to order an International / Europass / Gulf CV (Rs 1,999).",
  },
  {
    id: "cv-executive",
    name: "CV Executive / Academic",
    category: "cv",
    price: "Rs 3,999",
    numericPrice: 3999,
    turnaround: "48 hours",
    whoFor:
      "Senior managers, directors, university lecturers, and PhD/research applicants.",
    includes: [
      "2+ page executive or academic research CV",
      "Publications, teaching, leadership scope & achievements structured clearly",
      "Delivered in PDF + Word (.docx)",
      "2 revisions included",
    ],
    whatsappPrefill:
      "Hello, I would like to order an Executive / Academic CV (Rs 3,999).",
  },
  {
    id: "cover-letter",
    name: "Cover Letter Add-on",
    category: "career",
    price: "Rs 499",
    numericPrice: 499,
    turnaround: "24 hours",
    whoFor: "Job seekers applying to corporate, NGO, or overseas roles.",
    includes: [
      "Tailored to your target job post and real experience",
      "PDF + editable Word (.docx)",
    ],
    whatsappPrefill:
      "Hello, I would like to order a Cover Letter (Rs 499).",
  },
  {
    id: "linkedin-optimisation",
    name: "LinkedIn Profile Optimisation",
    category: "career",
    price: "Rs 1,499",
    numericPrice: 1499,
    turnaround: "48 hours",
    whoFor: "Professionals wanting a clear, searchable LinkedIn profile.",
    includes: [
      "Headline, About section, Experience bullets & Skills list",
      "Delivered as a copy-paste guide you apply to your account",
    ],
    whatsappPrefill:
      "Hello, I would like to order LinkedIn Profile Optimisation (Rs 1,499).",
  },
  {
    id: "cv-review",
    name: "CV Review Only",
    category: "cv",
    price: "Rs 399",
    numericPrice: 399,
    turnaround: "24 hours",
    whoFor: "Applicants who already have a CV and want honest written feedback.",
    includes: [
      "Section-by-section feedback on ATS, clarity & formatting",
      "Actionable checklist sent on WhatsApp",
    ],
    whatsappPrefill:
      "Hello, I would like to order a CV Review (Rs 399).",
  },
  {
    id: "apply-govt",
    name: "Online Apply — Govt Job / Admission / Scholarship",
    category: "apply",
    price: "Rs 399",
    numericPrice: 399,
    turnaround: "Same day / within 24h",
    whoFor:
      "Applicants for KPPSC, PPSC, FPSC, ETEA, NTS, PTS, OTS, NJP, university admissions & HEC scholarships.",
    includes: [
      "Complete form filling with your verified details",
      "Screenshot preview sent on WhatsApp before final submission",
      "Challan / PSID slip shared for you to pay official fee directly",
    ],
    whatsappPrefill:
      "Hello, I need help with a Govt Job / Admission / Scholarship Online Apply (Rs 399).",
  },
  {
    id: "apply-private",
    name: "Online Apply — Private Job",
    category: "apply",
    price: "Rs 249",
    numericPrice: 249,
    turnaround: "Same day / within 24h",
    whoFor: "Job seekers applying on company portals, Rozee.pk, Indeed, or email.",
    includes: [
      "Form submission or professional job email dispatch",
      "Preview before submit & confirmation screenshot",
    ],
    whatsappPrefill:
      "Hello, I need help with a Private Job Online Apply (Rs 249).",
  },
  {
    id: "sop-motivation",
    name: "Motivation Letter / SOP",
    category: "career",
    price: "Rs 999",
    numericPrice: 999,
    turnaround: "24–48 hours",
    whoFor: "University admission and scholarship applicants.",
    includes: [
      "Original, honest Statement of Purpose based on your academic goals",
      "PDF + editable Word (.docx)",
    ],
    whatsappPrefill:
      "Hello, I would like to order a Motivation Letter / SOP (Rs 999).",
  },
  {
    id: "application-letter",
    name: "Application Letter / Job Email",
    category: "career",
    price: "Rs 299",
    numericPrice: 299,
    turnaround: "24 hours",
    whoFor: "Formal job applications, leave/request letters, or HR emails.",
    includes: [
      "Clear, polite English or Urdu application",
      "Ready to send or print",
    ],
    whatsappPrefill:
      "Hello, I would like to order an Application Letter / Job Email (Rs 299).",
  },
  {
    id: "portal-profile",
    name: "NJP / Rozee / Indeed Profile Building",
    category: "career",
    price: "Rs 999",
    numericPrice: 999,
    turnaround: "24–48 hours",
    whoFor: "Job seekers who want complete, accurate job-portal profiles.",
    includes: [
      "Profile setup & experience/education entry",
      "You change your portal password immediately after completion",
    ],
    whatsappPrefill:
      "Hello, I would like NJP / Rozee / Indeed Profile Building (Rs 999).",
  },
  {
    id: "biodata-design",
    name: "Biodata Design",
    category: "cv",
    price: "Rs 499",
    numericPrice: 499,
    turnaround: "24 hours",
    whoFor: "Families and individuals needing a clean, respectful biodata PDF.",
    includes: [
      "Clean, dignified single-page layout",
      "Delivered in PDF + Word",
    ],
    whatsappPrefill:
      "Hello, I would like to order a Biodata Design (Rs 499).",
  },
  {
    id: "doc-prep",
    name: "Document Preparation (Photo Resize / PDF Merge / Cleanup)",
    category: "docs",
    price: "Rs 199–399",
    numericPrice: 199,
    turnaround: "Same day",
    whoFor: "Applicants stuck on portal KB limits, passport-photo dimensions, or blurry scans.",
    includes: [
      "Exact KB/pixel resizing for KPPSC/PPSC/FPSC/ETEA/HEC portals",
      "PDF merge, compression & scan cleanup",
    ],
    whatsappPrefill:
      "Hello, I need Document Preparation (photo resize / PDF merge / cleanup).",
  },
  {
    id: "translation",
    name: "Urdu ↔ English Translation",
    category: "docs",
    price: "Rs 299/page",
    numericPrice: 299,
    turnaround: "24–48 hours",
    whoFor: "Letters, statements, and general documents (non-notarised).",
    includes: [
      "Human translation between Urdu and English",
      "Delivered in Word + PDF",
    ],
    whatsappPrefill:
      "Hello, I need Urdu-English Translation (Rs 299/page).",
  },
  {
    id: "typing",
    name: "Typing / Composing",
    category: "docs",
    price: "Rs 199/page",
    numericPrice: 199,
    turnaround: "24 hours",
    whoFor: "Handwritten notes, applications, or Urdu/English documents.",
    includes: [
      "Clean typing and formatting in MS Word + PDF",
    ],
    whatsappPrefill:
      "Hello, I need Typing / Composing (Rs 199/page).",
  },
];

export const ORDER_FORM_SERVICES = [
  "CV Basic (Fresh / Student)",
  "CV ATS Professional",
  "CV International / Europass / Gulf",
  "CV Executive / Academic",
  "Cover Letter Add-on",
  "LinkedIn Profile Optimisation",
  "CV Review Only",
  "Online Apply — Govt Job / Admission / Scholarship",
  "Online Apply — Private Job",
  "Motivation Letter / SOP",
  "Application Letter / Job Email",
  "NJP / Rozee / Indeed Profile Building",
  "Biodata Design",
  "Document Preparation (Resize / PDF Merge / Cleanup)",
  "Urdu ↔ English Translation",
  "Typing / Composing",
  "CV + Online Apply Bundle",
];

export const PHASE_2_PLANNED_ROUTES = [
  "/ats-cv/",
  "/europass-cv/",
  "/government-job-apply/",
  "/university-admission-apply/",
  "/scholarship-apply/",
  "/cover-letter-service/",
  "/linkedin-profile-optimisation/",
  "/about/",
  "/contact/",
  "/guides/",
];
