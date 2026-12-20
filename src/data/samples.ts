export interface CvSample {
  id: string;
  slug: string;
  title: string;
  fictionalName: string;
  targetRole: string;
  locationLine: string;
  audienceFilter: string;
  styleFilters: string[];
  pages: "one" | "two";
  summary: string;
  experience: {
    role: string;
    org: string;
    period: string;
    bullets: string[];
  }[];
  education: string[];
  skills: string[];
  languages: string[];
  extraBlock?: {
    label: string;
    lines: string[];
  };
  previewImage: string;
  zoomImage: string;
  previewAlt: string;
  whatsappUrl: string;
  designVariant:
    | "modern-violet"
    | "teacher-serif"
    | "ats-tech"
    | "banking-navy"
    | "sales-warm"
    | "gulf-band"
    | "europass-grid"
    | "executive-gold"
    | "nurse-teal"
    | "engineer-slate"
    | "student-mint"
    | "academic-ink";
}

export const AUDIENCE_FILTERS = [
  { id: "all", label: "All Samples" },
  { id: "Fresh Graduate", label: "Fresh Graduate" },
  { id: "Teacher", label: "Teacher" },
  { id: "IT / Software", label: "IT / Software" },
  { id: "Banking & Finance", label: "Banking & Finance" },
  { id: "Sales & Marketing", label: "Sales & Marketing" },
  { id: "Gulf — UAE / Saudi", label: "Gulf — UAE / Saudi" },
  { id: "Europass / Europe", label: "Europass / Europe" },
  { id: "Executive", label: "Executive" },
  { id: "Nurse / Healthcare", label: "Nurse / Healthcare" },
  { id: "Engineer", label: "Engineer" },
  { id: "Student / Internship", label: "Student / Internship" },
  { id: "Academic / Research", label: "Academic / Research" },
] as const;

export const STYLE_FILTERS = [
  "Modern",
  "Minimal",
  "Corporate",
  "Academic",
  "Europass Format",
  "ATS-Friendly",
  "One Page",
  "Two Pages",
] as const;

export const CV_SAMPLES: CvSample[] = [
  {
    id: "sample-01",
    slug: "fresh-graduate-modern",
    title: "Fresh Graduate — Modern",
    fictionalName: "Ayesha Khan — SAMPLE",
    targetRole: "Entry-Level Marketing / Admin Assistant",
    locationLine: "Lahore, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Fresh Graduate",
    styleFilters: ["Modern", "One Page", "ATS-Friendly"],
    pages: "one",
    summary:
      "Recent BBA graduate with internship experience in social media content and office administration. Organised, quick to learn new tools, and comfortable writing in English and Urdu for customer-facing work.",
    experience: [
      {
        role: "Marketing Intern",
        org: "Sample Media Agency, Lahore",
        period: "Jun–Aug 2025 (fictional)",
        bullets: [
          "Drafted weekly social media captions and a simple content calendar in Excel.",
          "Helped reply to customer messages using approved templates; escalated complaints politely.",
          "Compiled basic reach screenshots into a weekly report for the supervisor.",
        ],
      },
      {
        role: "University Society Volunteer",
        org: "Sample Business Society",
        period: "2024–2025 (fictional)",
        bullets: [
          "Registered participants at two campus events and maintained the attendance sheet.",
          "Designed simple event posters in Canva from the society's own brand colours.",
        ],
      },
    ],
    education: [
      "BBA (Marketing) — Sample University, Lahore (2021–2025, fictional)",
      "Intermediate (I.Com) — Sample College, Lahore (2019–2021, fictional)",
    ],
    skills: [
      "MS Word",
      "MS Excel (basic formulas)",
      "Canva",
      "Social media posting",
      "Email writing",
      "Data entry",
      "Customer messages",
    ],
    languages: [
      "Urdu (native)",
      "English (good written, conversational spoken)",
      "Punjabi (spoken)",
    ],
    previewImage: "/images/samples/fresh-graduate-modern.webp",
    zoomImage: "/images/samples/fresh-graduate-modern-zoom.webp",
    previewAlt:
      "Sample CV preview — Fresh Graduate Modern style for entry-level marketing assistant, fictional data, one page",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Fresh%20Graduate%20Modern%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "modern-violet",
  },
  {
    id: "sample-02",
    slug: "teacher-professional",
    title: "Teacher — Professional",
    fictionalName: "Muhammad Bilal — SAMPLE",
    targetRole: "Secondary School Teacher (Mathematics)",
    locationLine: "Peshawar, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Teacher",
    styleFilters: ["Minimal", "One Page", "ATS-Friendly"],
    pages: "one",
    summary:
      "Mathematics teacher with classroom experience at secondary level and a calm, structured teaching style. Focuses on concept clarity, regular short tests, and clear communication with parents.",
    experience: [
      {
        role: "Mathematics Teacher",
        org: "Sample Public School, Peshawar",
        period: "2022–Present (fictional)",
        bullets: [
          "Teach Mathematics to Classes 9–10; prepare lesson plans aligned to the board syllabus.",
          "Run weekly 20-minute concept checks and maintain a simple marks tracker in Excel.",
          "Conduct parent meetings each term and share progress notes in Urdu and English.",
        ],
      },
      {
        role: "Home Tutor — Mathematics, Classes 8–10",
        org: "Private Tutoring",
        period: "2020–2022 (fictional)",
        bullets: [
          "Prepared chapter-wise practice worksheets and past-paper revision plans.",
        ],
      },
    ],
    education: [
      "MSc Mathematics — Sample University, Peshawar (2018–2020, fictional)",
      "B.Ed — Sample Institute of Education (2021, fictional)",
      "BSc (Maths, Physics) — Sample College (2016–2018, fictional)",
    ],
    skills: [
      "Lesson planning",
      "Board exam preparation",
      "Classroom management",
      "MS Word / Excel",
      "Worksheet design",
      "Parent communication",
    ],
    languages: ["Urdu (native)", "Pashto (native spoken)", "English (good)"],
    previewImage: "/images/samples/teacher-professional.webp",
    zoomImage: "/images/samples/teacher-professional-zoom.webp",
    previewAlt:
      "Sample CV preview — Teacher Professional style for secondary school mathematics teacher, fictional data, one page",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Teacher%20Professional%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "teacher-serif",
  },
  {
    id: "sample-03",
    slug: "it-software-ats",
    title: "IT / Software — ATS",
    fictionalName: "Usman Tariq — SAMPLE",
    targetRole: "Frontend Developer (React)",
    locationLine: "Islamabad, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "IT / Software",
    styleFilters: ["Modern", "ATS-Friendly", "One Page"],
    pages: "one",
    summary:
      "Frontend developer with experience building responsive React interfaces and working with REST APIs. Careful with accessibility, page speed, and clean, reviewable code.",
    experience: [
      {
        role: "Frontend Developer",
        org: "Sample Software House, Islamabad",
        period: "2023–Present (fictional)",
        bullets: [
          "Built reusable React components for a client dashboard used by office staff daily.",
          "Reduced page load time by compressing images and splitting heavy routes (sample figure).",
          "Wrote form validation and error states so users could fix mistakes without support calls.",
        ],
      },
      {
        role: "Junior Web Developer",
        org: "Sample Agency",
        period: "2021–2023 (fictional)",
        bullets: [
          "Converted design files into responsive HTML/CSS pages tested on mobile and desktop.",
          "Fixed layout bugs reported by QA and documented fixes in the project tracker.",
        ],
      },
    ],
    education: [
      "BS Computer Science — Sample University, Islamabad (2017–2021, fictional)",
    ],
    skills: [
      "JavaScript",
      "React",
      "HTML5",
      "CSS3",
      "REST APIs",
      "Git / GitHub",
      "Responsive design",
      "Basic testing",
      "Figma (handoff)",
    ],
    languages: ["Urdu (native)", "English (professional written)"],
    previewImage: "/images/samples/it-software-ats.webp",
    zoomImage: "/images/samples/it-software-ats-zoom.webp",
    previewAlt:
      "Sample CV preview — IT Software ATS style for frontend developer, fictional data, one page",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20IT%20Software%20ATS%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "ats-tech",
  },
  {
    id: "sample-04",
    slug: "banking-corporate",
    title: "Banking — Corporate",
    fictionalName: "Fatima Noor — SAMPLE",
    targetRole: "Branch Operations / Customer Services Officer",
    locationLine: "Karachi, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Banking & Finance",
    styleFilters: ["Corporate", "Minimal", "ATS-Friendly"],
    pages: "one",
    summary:
      "Customer services professional with branch operations exposure and a strong record of accurate documentation. Polite under pressure and careful with compliance checklists and cash-handling procedure.",
    experience: [
      {
        role: "Customer Services Officer",
        org: "Sample Bank Branch, Karachi",
        period: "2022–Present (fictional)",
        bullets: [
          "Opened accounts after verifying CNIC and supporting documents against the checklist.",
          "Resolved routine queries on cards, statements and mobile banking registration.",
          "Balanced daily transaction reports and flagged mismatches to the operations manager.",
        ],
      },
      {
        role: "Intern",
        org: "Sample Microfinance Office",
        period: "2021 (fictional)",
        bullets: [
          "Filed loan documents, updated spreadsheets, and assisted with customer calls.",
        ],
      },
    ],
    education: [
      "BBA (Finance) — Sample University, Karachi (2017–2021, fictional)",
      "Intermediate (Commerce) — Sample College (2015–2017, fictional)",
    ],
    skills: [
      "Account opening documentation",
      "KYC checklist",
      "MS Excel",
      "Core banking system (basic)",
      "Complaint handling",
      "Cash procedure awareness",
    ],
    languages: ["Urdu (native)", "English (good)", "Sindhi (spoken, basic)"],
    previewImage: "/images/samples/banking-corporate.webp",
    zoomImage: "/images/samples/banking-corporate-zoom.webp",
    previewAlt:
      "Sample CV preview — Banking Corporate style for branch operations officer, fictional data, one page",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Banking%20Corporate%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "banking-navy",
  },
  {
    id: "sample-05",
    slug: "sales-target",
    title: "Sales — Target",
    fictionalName: "Ahmed Raza — SAMPLE",
    targetRole: "Sales Executive (FMCG / Distribution)",
    locationLine: "Faisalabad, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Sales & Marketing",
    styleFilters: ["Modern", "One Page"],
    pages: "one",
    summary:
      "Field sales executive experienced in retail visits, order booking and payment follow-up across a defined territory. Known for honest reporting and steady relationships with shopkeepers.",
    experience: [
      {
        role: "Sales Executive",
        org: "Sample Distribution Company, Faisalabad",
        period: "2022–Present (fictional)",
        bullets: [
          "Visit assigned retail outlets daily; book orders and check shelf stock and expiry.",
          "Follow up outstanding payments politely and update the collection sheet same day.",
          "Report competitor prices and new product launches to the area manager weekly.",
        ],
      },
      {
        role: "Order Booker",
        org: "Sample Beverages Distributor",
        period: "2020–2022 (fictional)",
        bullets: [
          "Maintained route list, confirmed deliveries, and resolved short-supply complaints.",
        ],
      },
    ],
    education: [
      "BA — Sample University (2016–2018, fictional)",
      "Intermediate — Sample College, Faisalabad (2014–2016, fictional)",
    ],
    skills: [
      "Territory visits",
      "Order booking",
      "Payment follow-up",
      "MS Excel (basic)",
      "WhatsApp business communication",
      "Route planning",
    ],
    languages: ["Punjabi (native spoken)", "Urdu (fluent)", "English (basic)"],
    extraBlock: {
      label: "Core Strengths",
      lines: ["Territory coverage", "Collections discipline", "Daily reporting"],
    },
    previewImage: "/images/samples/sales-target.webp",
    zoomImage: "/images/samples/sales-target-zoom.webp",
    previewAlt:
      "Sample CV preview — Sales Target style for FMCG sales executive, fictional data, one page",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Sales%20Target%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "sales-warm",
  },
  {
    id: "sample-06",
    slug: "gulf-uae-saudi",
    title: "Gulf — UAE / Saudi",
    fictionalName: "Imran Shahid — SAMPLE",
    targetRole: "Storekeeper / Warehouse Assistant (UAE / Saudi Arabia)",
    locationLine: "Gujranwala, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Gulf — UAE / Saudi",
    styleFilters: ["Corporate", "Two Pages"],
    pages: "two",
    summary:
      "Storekeeper with experience in receiving, binning, stock counts and dispatch documentation. Careful with expiry dates, labelling, and keeping the store ready for audit at any time.",
    experience: [
      {
        role: "Storekeeper",
        org: "Sample Trading Company, Gujranwala",
        period: "2021–Present (fictional)",
        bullets: [
          "Receive goods against delivery notes; check quantity, damage and expiry before binning.",
          "Maintain stock cards and a simple Excel inventory; report low stock before it runs out.",
          "Prepare dispatch lists and load vehicles in route order to reduce delivery errors.",
        ],
      },
      {
        role: "Warehouse Helper",
        org: "Sample Logistics Yard",
        period: "2019–2021 (fictional)",
        bullets: [
          "Picked and packed orders, labelled cartons, and assisted in monthly stock counts.",
        ],
      },
    ],
    education: [
      "Intermediate — Sample College, Gujranwala (2015–2017, fictional)",
      "Matric — Sample High School (2013–2015, fictional)",
    ],
    skills: [
      "Inventory records",
      "Receiving & dispatch",
      "Stock counting",
      "MS Excel (basic)",
      "Barcode labels",
      "Forklift awareness (no licence claimed)",
    ],
    languages: [
      "Urdu (native)",
      "Punjabi (spoken)",
      "English (basic work English)",
      "Arabic (basic greetings/numbers — sample level only)",
    ],
    extraBlock: {
      label: "Personal Details (Gulf format — sample placeholders)",
      lines: [
        "Nationality: Pakistani (sample) · Passport: Available on request (sample)",
        "Availability: Ready to relocate (sample)",
      ],
    },
    previewImage: "/images/samples/gulf-uae-saudi.webp",
    zoomImage: "/images/samples/gulf-uae-saudi-zoom.webp",
    previewAlt:
      "Sample CV preview — Gulf UAE Saudi style for storekeeper and warehouse assistant, fictional data, two pages",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Gulf%20UAE%20Saudi%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "gulf-band",
  },
  {
    id: "sample-07",
    slug: "europass-europe",
    title: "Europass — Europe",
    fictionalName: "Zainab Ali — SAMPLE",
    targetRole: "Administrative Assistant (Europe / Scholarship Applications)",
    locationLine: "Islamabad, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Europass / Europe",
    styleFilters: ["Europass Format", "Two Pages"],
    pages: "two",
    summary:
      "Administrative assistant with experience in document handling, scheduling and email correspondence in English. Organised, discreet with records, and comfortable learning new office systems.",
    experience: [
      {
        role: "Administrative Assistant",
        org: "Sample Consultancy Office, Islamabad",
        period: "2022–Present (fictional)",
        bullets: [
          "Maintain client files, appointment calendar and incoming/outgoing document register.",
          "Draft routine emails and letters from approved templates; proofread before sending.",
          "Prepare meeting notes and track follow-up actions to completion.",
        ],
      },
      {
        role: "Office Intern",
        org: "Sample NGO Office",
        period: "2021 (fictional)",
        bullets: [
          "Scanned and indexed documents, updated contact lists, assisted at reception.",
        ],
      },
    ],
    education: [
      "BA (English) — Sample University, Islamabad (2017–2021, fictional)",
      "EQF note: Level shown as sample only — real level verified from client documents.",
    ],
    skills: [
      "Document management",
      "Scheduling",
      "MS Office",
      "Email correspondence",
      "Data entry",
      "Record keeping",
    ],
    languages: [
      "Urdu — Mother tongue",
      "English — Listening B2 · Reading B2 · Spoken B1 · Writing B2 (CEFR sample)",
      "German — A1 (sample, beginner)",
    ],
    extraBlock: {
      label: "Europass Format Note",
      lines: [
        "Europass format — for European jobs and scholarships (original layout, no official endorsement claimed).",
      ],
    },
    previewImage: "/images/samples/europass-europe.webp",
    zoomImage: "/images/samples/europass-europe-zoom.webp",
    previewAlt:
      "Sample CV preview — Europass Europe style for administrative assistant, fictional data, two pages",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Europass%20Europe%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "europass-grid",
  },
  {
    id: "sample-08",
    slug: "executive-leadership",
    title: "Executive — Leadership",
    fictionalName: "Khalid Mehmood — SAMPLE",
    targetRole: "Operations Manager",
    locationLine: "Lahore, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Executive",
    styleFilters: ["Corporate", "Minimal", "Two Pages"],
    pages: "two",
    summary:
      "Operations manager experienced in leading multi-site teams, vendor coordination and monthly performance reporting. Known for clear priorities, calm escalation handling, and practical cost control.",
    experience: [
      {
        role: "Operations Manager",
        org: "Sample Services Company, Lahore",
        period: "2020–Present (fictional)",
        bullets: [
          "Lead a team of supervisors across three sites; set weekly targets and review progress.",
          "Renegotiated routine vendor terms and tightened purchase approvals (sample scope).",
          "Present a monthly operations report to senior management with risks and actions.",
        ],
      },
      {
        role: "Assistant Manager Operations",
        org: "Sample Logistics Firm",
        period: "2016–2020 (fictional)",
        bullets: [
          "Coordinated dispatch schedules, resolved client escalations, trained new supervisors.",
        ],
      },
      {
        role: "Operations Executive",
        org: "Sample Trading Company",
        period: "2012–2016 (fictional)",
        bullets: [
          "Handled order processing, stock reconciliation and customer follow-up.",
        ],
      },
    ],
    education: [
      "MBA (Operations) — Sample University, Lahore (2010–2012, fictional)",
      "B.Com — Sample College (2007–2010, fictional)",
    ],
    skills: [
      "Team leadership",
      "Vendor management",
      "Budget awareness",
      "Performance reporting",
      "Process improvement",
      "Client escalation handling",
    ],
    languages: ["Urdu (native)", "English (professional)", "Punjabi (spoken)"],
    previewImage: "/images/samples/executive-leadership.webp",
    zoomImage: "/images/samples/executive-leadership-zoom.webp",
    previewAlt:
      "Sample CV preview — Executive Leadership style for operations manager, fictional data, two pages",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Executive%20Leadership%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "executive-gold",
  },
  {
    id: "sample-09",
    slug: "nurse-healthcare",
    title: "Nurse / Healthcare",
    fictionalName: "Maryam Siddiqui — SAMPLE",
    targetRole: "Staff Nurse (Medical Ward)",
    locationLine: "Rawalpindi, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Nurse / Healthcare",
    styleFilters: ["Minimal", "ATS-Friendly", "One Page"],
    pages: "one",
    summary:
      "Staff nurse with medical-ward experience in patient monitoring, medication administration as prescribed, and accurate nursing notes. Compassionate with patients and families; strict about hygiene and handover.",
    experience: [
      {
        role: "Staff Nurse",
        org: "Sample Hospital, Rawalpindi",
        period: "2022–Present (fictional)",
        bullets: [
          "Monitor vital signs, record observations, and escalate changes to the duty doctor.",
          "Administer prescribed medication and IV fluids following ward protocol and double-checks.",
          "Complete nursing notes and handover clearly at every shift change.",
        ],
      },
      {
        role: "Nursing Intern",
        org: "Sample Teaching Hospital",
        period: "2021–2022 (fictional)",
        bullets: [
          "Assisted with patient admission, basic care, and infection-control routine.",
        ],
      },
    ],
    education: [
      "BS Nursing (Generic) — Sample Nursing College, Rawalpindi (2017–2021, fictional)",
      "PNC registration: sample placeholder — real number only from client documents.",
    ],
    skills: [
      "Vital signs & observation",
      "Medication administration (as prescribed)",
      "IV cannulation assistance",
      "Infection control",
      "Nursing documentation",
      "Patient education",
    ],
    languages: ["Urdu (native)", "English (good)", "Punjabi (spoken)"],
    previewImage: "/images/samples/nurse-healthcare.webp",
    zoomImage: "/images/samples/nurse-healthcare-zoom.webp",
    previewAlt:
      "Sample CV preview — Nurse Healthcare style for medical ward staff nurse, fictional data, one page",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Nurse%20Healthcare%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "nurse-teal",
  },
  {
    id: "sample-10",
    slug: "engineer-technical",
    title: "Engineer — Technical",
    fictionalName: "Hamza Iqbal — SAMPLE",
    targetRole: "Civil Site Engineer",
    locationLine: "Multan, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Engineer",
    styleFilters: ["Modern", "ATS-Friendly", "Two Pages"],
    pages: "two",
    summary:
      "Civil site engineer experienced in setting out, quantity checks and daily progress reporting on building projects. Careful with drawings, safety briefings, and coordination between contractor and consultant.",
    experience: [
      {
        role: "Site Engineer",
        org: "Sample Construction Company, Multan",
        period: "2021–Present (fictional)",
        bullets: [
          "Supervise daily site activities against drawings and the approved work schedule.",
          "Check reinforcement and formwork before concrete pours; record inspection notes.",
          "Prepare daily progress reports with photos and material consumption updates.",
        ],
      },
      {
        role: "Junior Engineer",
        org: "Sample Contractor Office",
        period: "2019–2021 (fictional)",
        bullets: [
          "Assisted with quantity take-offs, bar bending schedules and site measurements.",
        ],
      },
    ],
    education: [
      "BS Civil Engineering — Sample University, Multan (2015–2019, fictional)",
      "PEC registration: sample placeholder — verified from client documents only.",
    ],
    skills: [
      "AutoCAD (2D)",
      "Quantity estimation",
      "Site supervision",
      "MS Excel / Word",
      "Drawing reading",
      "Safety briefing support",
    ],
    languages: ["Urdu (native)", "English (good technical)", "Saraiki (spoken)"],
    previewImage: "/images/samples/engineer-technical.webp",
    zoomImage: "/images/samples/engineer-technical-zoom.webp",
    previewAlt:
      "Sample CV preview — Engineer Technical style for civil site engineer, fictional data, two pages",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Engineer%20Technical%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "engineer-slate",
  },
  {
    id: "sample-11",
    slug: "student-internship",
    title: "Student / Internship",
    fictionalName: "Ali Hassan — SAMPLE",
    targetRole: "Internship Applicant (Business / Office Support)",
    locationLine: "Swat, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Student / Internship",
    styleFilters: ["Modern", "One Page"],
    pages: "one",
    summary:
      "Final-year BBA student seeking an internship in office administration and customer support. Reliable with documents, spreadsheets and polite phone/email communication.",
    experience: [
      {
        role: "Class Project Lead",
        org: "Sample University",
        period: "2025 (fictional)",
        bullets: [
          "Coordinated a four-student market survey; compiled results into charts for presentation.",
        ],
      },
      {
        role: "Volunteer",
        org: "Sample Community Library",
        period: "2024 (fictional)",
        bullets: [
          "Helped catalogue donated books and assisted visitors at the front desk on weekends.",
        ],
      },
    ],
    education: [
      "BBA (in progress, final year) — Sample University, Swat (2022–2026, fictional)",
      "Intermediate — Sample College (2020–2022, fictional)",
      "Relevant coursework: Principles of Marketing · Business Communication · Statistics",
    ],
    skills: [
      "MS Word",
      "MS Excel (basic)",
      "PowerPoint",
      "Email writing",
      "Data entry",
      "Presentation",
    ],
    languages: ["Pashto (native)", "Urdu (fluent)", "English (good written)"],
    previewImage: "/images/samples/student-internship.webp",
    zoomImage: "/images/samples/student-internship-zoom.webp",
    previewAlt:
      "Sample CV preview — Student Internship style for business internship applicant, fictional data, one page",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Student%20Internship%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "student-mint",
  },
  {
    id: "sample-12",
    slug: "academic-research",
    title: "Academic — Research",
    fictionalName: "Dr. Sana Tariq — SAMPLE",
    targetRole: "Lecturer / Research Assistant (Physics)",
    locationLine: "Peshawar, Pakistan · sample@example.com · 03XX-XXXXXXX",
    audienceFilter: "Academic / Research",
    styleFilters: ["Academic", "Two Pages"],
    pages: "two",
    summary:
      "Physics lecturer and researcher with teaching experience at undergraduate level and a publication record in applied physics topics. Interested in laboratory teaching, student mentoring, and collaborative research.",
    experience: [
      {
        role: "Lecturer, Physics",
        org: "Sample University, Peshawar",
        period: "2021–Present (fictional)",
        bullets: [
          "Teach undergraduate mechanics and thermodynamics; supervise final-year projects.",
          "Design laboratory manuals and assessment rubrics for practical examinations.",
        ],
      },
      {
        role: "Research Assistant",
        org: "Sample Research Lab",
        period: "2018–2021 (fictional)",
        bullets: [
          "Collected and analysed experimental data; prepared figures and draft manuscripts.",
        ],
      },
    ],
    education: [
      "PhD Physics — Sample University (2017–2021, fictional)",
      "MPhil Physics — Sample University (2015–2017, fictional)",
      "MSc Physics — Sample University (2013–2015, fictional)",
    ],
    skills: [
      "Undergraduate teaching",
      "Laboratory supervision",
      "Data analysis",
      "Scientific writing",
      "MS Office",
      "Reference management (basic)",
    ],
    languages: ["Urdu (native)", "English (academic, fluent)", "Pashto (spoken)"],
    extraBlock: {
      label: "Publications (fictional format placeholders)",
      lines: [
        '"Sample Paper Title on Applied Physics Topic," Sample Journal, 2023 (fictional).',
        '"Second Sample Paper Title," Sample Conference Proceedings, 2022 (fictional).',
      ],
    },
    previewImage: "/images/samples/academic-research.webp",
    zoomImage: "/images/samples/academic-research-zoom.webp",
    previewAlt:
      "Sample CV preview — Academic Research style for physics lecturer and researcher, fictional data, two pages",
    whatsappUrl:
      "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Academic%20Research%20sample.%20Sharing%20my%20details%20now.",
    designVariant: "academic-ink",
  },
];

export const BEFORE_AFTER_SAMPLE = {
  person: "Ahmed Raza — SAMPLE (Sales Executive, Faisalabad)",
  whatsappUrl:
    "https://wa.me/923479007473?text=Hello%2C%20I%20would%20like%20my%20CV%20designed%20in%20this%20style%3A%20Before%20After%20Redesign%20sample.%20Sharing%20my%20details%20now.",
  beforeText: `CURRICULAM VITAE
Name: Ahmed Raza
Father Name: (sample)
Address: Faisalabad (full home address written here — sample)
Mobile: 03XX-XXXXXXX
Objective: To obtain a challenging position in a reputed organization where I can utilize my skills and grow with the company.
Qualification: BA, Inter, Matric
Experience: Sales executive in distribution company. Order booker.
Skills: Hard working, honest, punctual, team player, computer knowledge.
Hobbies: Cricket, watching TV.
Reference: Will be furnished on demand.`,
  beforeWeaknesses: [
    "Spelling/format issues, no target role, generic objective.",
    "Experience has no duties, territory, or reporting detail.",
    "Skills are claims without tools or evidence; private home address should not be printed in full.",
    "Hard to scan in 10 seconds; no clear headings for ATS or a busy manager.",
  ],
  afterStructured: {
    name: "AHMED RAZA — SAMPLE",
    roleLine: "Sales Executive (FMCG / Distribution) · Faisalabad",
    contactLine: "sample@example.com · 03XX-XXXXXXX",
    summary:
      "Field sales executive experienced in retail visits, order booking and payment follow-up across a defined territory. Known for honest reporting and steady relationships with shopkeepers.",
    experience: [
      {
        title: "Sales Executive — Sample Distribution Company, Faisalabad (2022–Present)",
        bullets: [
          "Visit assigned retail outlets daily; book orders and check shelf stock.",
          "Follow up outstanding payments and update the collection sheet same day.",
          "Report competitor prices and new launches to the area manager weekly.",
        ],
      },
      {
        title: "Order Booker — Sample Beverages Distributor (2020–2022)",
        bullets: [
          "Maintained route list, confirmed deliveries, resolved short-supply issues.",
        ],
      },
    ],
    education: "BA — Sample University (2016–2018) · Intermediate — Sample College",
    skills:
      "Territory visits · Order booking · Payment follow-up · MS Excel (basic) · WhatsApp business communication · Route planning",
    languages: "Punjabi (native spoken) · Urdu (fluent) · English (basic)",
  },
  afterChanges: [
    "Clear target role + 2-line summary instead of a generic objective.",
    "Duties written as short action bullets a manager can scan in seconds.",
    'Real tools named (MS Excel, WhatsApp business) instead of "computer knowledge".',
    "Private details removed; one-page, print-ready, ATS-readable headings.",
    "No new degree, job, figure or achievement was added — same sample facts, presented professionally.",
  ],
};
