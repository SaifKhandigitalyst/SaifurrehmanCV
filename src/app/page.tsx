import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CV_SAMPLES } from "@/data/samples";
import { SERVICES, SITE_CONFIG } from "@/data/services";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { FaqSection } from "@/components/FaqSection";
import { OrderForm } from "@/components/OrderForm";
import { buildBreadcrumbSchema, buildServiceSchema, FaqItem } from "@/lib/schema";

export const metadata: Metadata = {
  title: "CV Writing & Online Apply Service in Pakistan (Rs 249–3,999)",
  description:
    "Human-written CV writing from Rs 499, ATS & Europass CVs, and KPPSC/PPSC/FPSC/ETEA/university online apply from Rs 399 across Pakistan. WhatsApp 0347 9007473.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "CV Writing & Online Apply Service in Pakistan — saifurrehman.cv",
    description:
      "Preview 12 real CV layouts first, then order. Basic CV Rs 499, ATS CV Rs 1,499, Europass/Gulf Rs 1,999, Govt Online Apply Rs 399. WhatsApp 0347 9007473.",
    url: "/",
  },
};

const HOME_FAQS: FaqItem[] = [
  {
    question: "How much does a professional CV cost in Pakistan at saifurrehman.cv?",
    answer:
      "A clean 1-page Basic CV for fresh graduates or students costs Rs 499. An ATS Professional CV costs Rs 1,499, an International Europass or Gulf CV costs Rs 1,999, and an Executive or Academic CV costs Rs 3,999, delivered in PDF and Word.",
  },
  {
    question: "What is the fee and process for online job or admission applications?",
    answer:
      "Our service fee is Rs 399 for government jobs, university admissions, and scholarships, and Rs 249 for private job applications. We fill out the form and send you a screenshot preview on WhatsApp to verify before final submission.",
  },
  {
    question: "Do I need to upload my CNIC or degrees on the website?",
    answer:
      "No. You never upload documents to this website. Share your details or documents only on WhatsApp 0347 9007473, and we delete all client files within 7 days after your CV or application is delivered.",
  },
  {
    question: "How long does CV delivery take and are revisions included?",
    answer:
      "Standard delivery takes 24 to 48 hours, with a same-day express option when urgent. Every CV package includes 2 revisions at no extra cost so you can adjust wording or layout after reviewing.",
  },
  {
    question: "Do you pay the official challan or PSID fee on my behalf?",
    answer:
      "No. Official department, testing agency, or university challan/PSID fees are always paid directly by the applicant via bank, Easypaisa, or JazzCash. We only charge our fixed service fee for form preparation and submission.",
  },
];

export default function HomePage() {
  const featuredSamples = CV_SAMPLES.slice(0, 3);
  const cvPackages = SERVICES.filter((s) => s.category === "cv").slice(0, 4);
  const applyServices = SERVICES.filter((s) => s.category === "apply");

  const breadcrumbSchema = buildBreadcrumbSchema([{ name: "Home", url: "/" }]);
  const serviceSchema = buildServiceSchema({
    name: "CV Writing & Online Apply Service Pakistan",
    description:
      "Done-for-you CV writing, ATS resume optimisation, Europass formatting, and government/university/private online form submission across Pakistan.",
    url: "/",
    offers: [
      { name: "CV Basic (Fresh / Student)", price: 499 },
      { name: "CV ATS Professional", price: 1499 },
      { name: "CV International / Europass / Gulf", price: 1999 },
      { name: "CV Executive / Academic", price: 3999 },
      { name: "Online Apply — Govt Job / Admission / Scholarship", price: 399 },
      { name: "Online Apply — Private Job", price: 249 },
    ],
  });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Samples-first Editorial Hero */}
      <section className="border-b border-[#e2e8f0] bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-16">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#614ce1]">
              Direct Human Desk · Pakistan
            </p>
            <h1 className="fluid-h1 mt-3 text-[#0b1f3a]">
              Preview Real Layouts First — CV Writing &amp; Online Apply Service
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#374151] sm:text-lg">
              Human-written CVs and guided online applications for KPPSC, PPSC,
              FPSC, ETEA, NTS, NJP, university admissions, and scholarships at
              transparent fixed rates. Basic CVs start at{" "}
              <strong className="text-[#0b1f3a]">Rs 499</strong> and Govt
              Online Apply starts at{" "}
              <strong className="text-[#0b1f3a]">Rs 399</strong>.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <WhatsAppButton
                prefill="Hello, I would like to order a CV or get help with an online application. Sharing my details now."
                label="WhatsApp 0347 9007473"
                serviceName="Hero Primary WhatsApp"
                sourcePage="/"
              />
              <Link
                href="/cv-samples/"
                className="inline-flex items-center gap-2 rounded-[6px] border border-[#cbd5e1] bg-[#faf9f6] px-5 py-3 text-[15px] font-semibold text-[#0b1f3a] transition-colors hover:border-[#614ce1] hover:text-[#614ce1]"
              >
                <span>See All 12 Samples</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <dl className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-[#e2e8f0] pt-5 text-sm">
              <div>
                <dt className="text-xs text-[#4b5563]">Standard Delivery</dt>
                <dd className="font-bold text-[#0b1f3a]">24–48 Hours</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4b5563]">Revisions</dt>
                <dd className="font-bold text-[#0b1f3a]">2 Included</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4b5563]">File Format</dt>
                <dd className="font-bold text-[#0b1f3a]">PDF + Word</dd>
              </div>
              <div>
                <dt className="text-xs text-[#4b5563]">Doc Privacy</dt>
                <dd className="font-bold text-[#0b1f3a]">7-Day Delete</dd>
              </div>
            </dl>
          </div>

          {/* Paper-like Portfolio Spread */}
          <div className="lg:col-span-6">
            <div className="flex items-baseline justify-between border-b border-[#e2e8f0] pb-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#0b1f3a]">
                Real CV Layouts (Fictional Sample Data)
              </p>
              <Link
                href="/cv-samples/"
                className="text-xs font-semibold text-[#614ce1] hover:underline"
              >
                Open 12-sample gallery →
              </Link>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-3.5 sm:gap-5">
              {featuredSamples.map((sample, idx) => (
                <Link
                  key={sample.id}
                  href="/cv-samples/"
                  className={`group block border border-[#cbd5e1] bg-white shadow-[0_14px_30px_-12px_rgba(11,31,58,0.16)] transition-all duration-200 hover:-translate-y-1 hover:border-[#614ce1] ${
                    idx === 1 ? "sm:translate-y-4" : ""
                  }`}
                >
                  <img
                    src={sample.previewImage}
                    alt={sample.previewAlt}
                    width={800}
                    height={1131}
                    loading="eager"
                    fetchPriority={idx === 0 ? "high" : undefined}
                    className="h-auto w-full object-cover"
                  />
                  <span className="block border-t border-[#e2e8f0] bg-[#faf9f6] px-2.5 py-2 text-[11px] font-semibold text-[#0b1f3a] group-hover:text-[#614ce1]">
                    {sample.audienceFilter}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Flow */}
      <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6 sm:py-16">
        {/* Asymmetric Rate Ledger + Online Apply Desk */}
        <section aria-labelledby="services-heading">
          <div className="flex flex-col gap-3 border-b border-[#e2e8f0] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 id="services-heading" className="fluid-h2 text-[#0b1f3a]">
                Fixed Rates — No Hidden Charges
              </h2>
              <p className="mt-2 text-sm text-[#4b5563] sm:text-base">
                Every CV is delivered in PDF and editable Word (.docx).
                Price-match promise: if any verified provider offers the exact
                same scope for less, we match it.
              </p>
            </div>
            <Link
              href="/pricing/"
              className="text-sm font-semibold text-[#614ce1] hover:underline"
            >
              Full 16-service rate table →
            </Link>
          </div>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left 7 cols: Ruled CV Packages Ledger */}
            <div className="lg:col-span-7">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#4b5563]">
                CV Writing Packages
              </h3>
              <div className="mt-3 divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0] bg-white">
                {cvPackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className="flex flex-col gap-3 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-5"
                  >
                    <div className="max-w-md">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <h4 className="text-base font-bold text-[#0b1f3a] sm:text-lg">
                          {pkg.name}
                        </h4>
                        <span className="text-xs font-medium text-[#4b5563]">
                          · {pkg.turnaround}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-[#4b5563]">
                        {pkg.whoFor}
                      </p>
                      <p className="mt-1.5 text-xs text-[#374151]">
                        Includes: {pkg.includes.slice(0, 2).join(" · ")}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-2">
                      <span className="text-xl font-extrabold tabular-nums text-[#0b1f3a]">
                        {pkg.price}
                      </span>
                      <WhatsAppButton
                        prefill={pkg.whatsappPrefill}
                        label={`Order ${pkg.price}`}
                        serviceName={pkg.name}
                        sourcePage="/"
                        variant="compact"
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs text-[#4b5563]">
                Also available:{" "}
                <Link
                  href="/cv-writing-service/"
                  className="font-semibold text-[#614ce1] hover:underline"
                >
                  Cover Letter (Rs 499), LinkedIn Optimisation (Rs 1,499), SOP
                  (Rs 999), CV Review (Rs 399)
                </Link>
              </p>
            </div>

            {/* Right 5 cols: Navy Online Apply Desk */}
            <aside className="lg:col-span-5 bg-[#0b1f3a] p-6 text-white sm:p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-[#c4b5fd]">
                Online Apply Desk
              </p>
              <h3 className="mt-2 text-xl font-bold text-white">
                Govt Jobs, Admissions &amp; Private Applications
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                KPPSC, PPSC, FPSC, ETEA, NTS, NJP, HEC scholarships, and
                university portals — we send a screenshot preview on WhatsApp
                for your review before final submission.
              </p>

              <div className="mt-5 divide-y divide-[#1e3a5f] border-t border-b border-[#1e3a5f]">
                {applyServices.map((svc) => (
                  <div key={svc.id} className="py-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <h4 className="text-base font-bold text-white">
                        {svc.name}
                      </h4>
                      <span className="shrink-0 text-lg font-extrabold tabular-nums text-[#c4b5fd]">
                        {svc.price}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#cbd5e1]">{svc.whoFor}</p>
                    <div className="mt-3">
                      <WhatsAppButton
                        prefill={svc.whatsappPrefill}
                        label={`Apply — ${svc.price}`}
                        serviceName={svc.name}
                        sourcePage="/"
                        variant="dark"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between text-xs text-[#cbd5e1]">
                <span>Challan / PSID paid directly by client</span>
                <Link
                  href="/online-apply-service/"
                  className="font-semibold text-white underline hover:text-[#c4b5fd]"
                >
                  Apply rules →
                </Link>
              </div>
            </aside>
          </div>
        </section>

        {/* How It Works — Ruled Editorial Timeline (No 3-card grid) */}
        <section
          aria-labelledby="how-it-works-heading"
          className="border-t border-b border-[#e2e8f0] py-10"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="how-it-works-heading" className="fluid-h2 text-[#0b1f3a]">
                How It Works — 3 Simple Steps
              </h2>
              <p className="mt-2 text-sm text-[#4b5563]">
                No website file uploads required — everything is handled
                directly on WhatsApp.
              </p>
            </div>
            <ol className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              <li className="border-t-2 border-[#0b1f3a] pt-3">
                <span className="text-xs font-bold tabular-nums text-[#614ce1]">
                  01
                </span>
                <h3 className="mt-1 text-base font-bold text-[#0b1f3a]">
                  Share Details on WhatsApp
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                  Submit the quick order form or send your old CV, education
                  record, or job ad to{" "}
                  <strong>{SITE_CONFIG.whatsappDisplay}</strong>. Replies
                  typically arrive within 15–30 minutes.
                </p>
              </li>
              <li className="border-t-2 border-[#0b1f3a] pt-3">
                <span className="text-xs font-bold tabular-nums text-[#614ce1]">
                  02
                </span>
                <h3 className="mt-1 text-base font-bold text-[#0b1f3a]">
                  Review Draft or Form Preview
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                  Your CV draft arrives in 24–48 hours with 2 included
                  revisions. For online applications, we send a full screenshot
                  preview before final submission.
                </p>
              </li>
              <li className="border-t-2 border-[#0b1f3a] pt-3">
                <span className="text-xs font-bold tabular-nums text-[#614ce1]">
                  03
                </span>
                <h3 className="mt-1 text-base font-bold text-[#0b1f3a]">
                  Delivery &amp; 7-Day Deletion
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                  Receive your final PDF + Word files or official submission
                  slip. All client documents are permanently deleted within 7
                  days of completion.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* Before / After Proof */}
        <BeforeAfterSection sourcePage="/" />

        {/* About This Desk — Saif Ur Rehman */}
        <section
          aria-labelledby="about-desk-heading"
          className="grid gap-8 border-t-2 border-[#0b1f3a] bg-white px-5 py-8 sm:px-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <h2 id="about-desk-heading" className="fluid-h2 text-[#0b1f3a]">
              Saif Ur Rehman — Direct, Human-Written Desk
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#374151]">
              <strong>saifurrehman.cv</strong> is an independent private desk
              where every CV and online application is prepared manually by{" "}
              <strong>Saif Ur Rehman</strong> — never spun through an
              automated template generator.
            </p>
          </div>
          <div className="grid gap-6 text-sm sm:grid-cols-2 lg:col-span-7">
            <div className="border-l-2 border-[#15803d] pl-4">
              <p className="font-bold text-[#0b1f3a]">What This Service Is</p>
              <ul className="mt-2 space-y-1.5 text-[#374151]">
                <li>— Honest, human-written CVs (PDF + editable Word)</li>
                <li>— Guided online apply with WhatsApp preview first</li>
                <li>— Fixed PKR rates confirmed before starting</li>
                <li>— Payment details (JazzCash/Easypaisa/Bank) shared on WhatsApp after scope check</li>
              </ul>
            </div>
            <div className="border-l-2 border-[#cbd5e1] pl-4">
              <p className="font-bold text-[#0b1f3a]">What This Service Is Not</p>
              <ul className="mt-2 space-y-1.5 text-[#4b5563]">
                <li>— Not a government department, university, or testing agency</li>
                <li>— No fake degrees, dates, or job/interview guarantees</li>
                <li>— Official challan/PSID fees never collected by us</li>
                <li>— No bank/JazzCash numbers published on this site</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Honest Rules & Privacy Manifesto */}
        <section
          aria-labelledby="trust-heading"
          className="grid gap-8 border-t border-b border-[#e2e8f0] bg-white px-5 py-8 sm:px-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-4">
            <h2 id="trust-heading" className="fluid-h2 text-[#0b1f3a]">
              Honest Rules &amp; Document Privacy
            </h2>
            <p className="mt-2 text-sm text-[#4b5563]">
              Clear boundaries from day one: we are a private service desk, not
              affiliated with any government body.
            </p>
          </div>
          <dl className="grid gap-x-8 gap-y-5 text-sm sm:grid-cols-2 lg:col-span-8">
            <div>
              <dt className="font-bold text-[#0b1f3a]">Private service only</dt>
              <dd className="mt-1 text-[#4b5563]">
                Not affiliated with KPPSC, PPSC, FPSC, ETEA, NTS, NJP, or any
                university.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#0b1f3a]">No fake credentials</dt>
              <dd className="mt-1 text-[#4b5563]">
                We never invent degrees, experience, licences, or guarantee jobs
                and interviews.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#0b1f3a]">Official fees by client</dt>
              <dd className="mt-1 text-[#4b5563]">
                Challan or PSID fees are paid directly by you to the bank or
                Easypaisa/JazzCash.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#0b1f3a]">No BISP charging</dt>
              <dd className="mt-1 text-[#4b5563]">
                Benazir Income Support / cash-support registration is free at
                official offices — we never charge for it.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#0b1f3a]">7-day file deletion</dt>
              <dd className="mt-1 text-[#4b5563]">
                Documents are shared via WhatsApp only, never stored on this
                site, and deleted within 7 days.
              </dd>
            </div>
            <div>
              <dt className="font-bold text-[#0b1f3a]">Portal passwords</dt>
              <dd className="mt-1 text-[#4b5563]">
                When an account is used for applying, change your portal
                password right after submission.
              </dd>
            </div>
          </dl>
        </section>

        {/* FAQs */}
        <FaqSection
          heading="Common Questions — CV & Online Apply"
          faqs={HOME_FAQS}
        />

        {/* Order Form */}
        <OrderForm sourcePage="/" />

        {/* Left-Aligned Editorial Closing Band */}
        <section className="flex flex-col gap-5 border-t-2 border-[#0b1f3a] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-xl">
            <h2 className="fluid-h2 text-[#0b1f3a]">
              Ready to Order Your CV or Submit Your Application?
            </h2>
            <p className="mt-2 text-sm text-[#374151] sm:text-base">
              Send your target role or job advertisement directly on WhatsApp —
              we will confirm the right package and exact PKR fee before
              starting.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton
              prefill="Hello, I am ready to start my CV or online apply order."
              label="Message on WhatsApp (0347 9007473)"
              serviceName="Home Final CTA"
              sourcePage="/"
            />
            <Link
              href="/cv-writing-service/"
              className="inline-flex items-center rounded-[6px] border border-[#cbd5e1] bg-white px-5 py-3 text-[15px] font-semibold text-[#0b1f3a] hover:border-[#614ce1]"
            >
              Explore CV Packages
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
