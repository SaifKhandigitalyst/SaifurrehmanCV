import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FaqSection } from "@/components/FaqSection";
import { OrderForm } from "@/components/OrderForm";
import { buildBreadcrumbSchema, buildServiceSchema, FaqItem } from "@/lib/schema";

export const metadata: Metadata = {
  title: "CV Writing Service Pakistan — Basic Rs 499, ATS Rs 1,499, Europass Rs 1,999",
  description:
    "Human-written CV & resume writing service in Pakistan. Fresh graduate CV Rs 499, ATS Professional Rs 1,499, Europass/Gulf Rs 1,999, Executive/Academic Rs 3,999. PDF + Word in 24–48h.",
  alternates: {
    canonical: "/cv-writing-service/",
  },
  openGraph: {
    title: "Professional CV Writing Service Pakistan | saifurrehman.cv",
    description:
      "Honest, human-written CVs in PDF and Word. 24–48h delivery, 2 revisions included. WhatsApp 0347 9007473.",
    url: "/cv-writing-service/",
  },
};

const CV_FAQS: FaqItem[] = [
  {
    question: "What is the difference between CV Basic and CV ATS Professional?",
    answer:
      "CV Basic (Rs 499) is a clean 1-page layout ideal for fresh graduates and students. CV ATS Professional (Rs 1,499) includes role-targeted keywords, action-oriented experience bullets, and ATS-safe structure for Rozee.pk, LinkedIn, Indeed, and corporate portals.",
  },
  {
    question: "Do you make Europass CVs with CEFR language levels for Europe jobs and scholarships?",
    answer:
      "Yes. Our International / Europass / Gulf package (Rs 1,999) follows the Europass section structure including the CEFR language grid and EQF education clarity, using only your verified qualifications.",
  },
  {
    question: "Will I receive an editable Word file along with the PDF?",
    answer:
      "Yes. Every CV package includes both a print-ready PDF and an editable Microsoft Word (.docx) file so you can update phone numbers or dates later if needed.",
  },
  {
    question: "Can you add extra experience or degrees to make my CV look stronger?",
    answer:
      "No. We never invent degrees, job titles, dates, licences, or fake achievements. Instead, we present your real education, internships, skills, and duties clearly so recruiters and ATS systems understand your strengths.",
  },
];

export default function CvWritingServicePage() {
  const cvPackages = SERVICES.filter((s) => s.category === "cv");
  const careerAddons = SERVICES.filter((s) => s.category === "career");

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "CV Writing Service", url: "/cv-writing-service/" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "CV Writing Service Pakistan",
    description:
      "Human-written CV Basic, ATS Professional, Europass/Gulf, Executive/Academic CVs, Cover Letters, and LinkedIn Optimisation in Pakistan.",
    url: "/cv-writing-service/",
    offers: [...cvPackages, ...careerAddons].map((s) => ({
      name: s.name,
      price: s.numericPrice,
    })),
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

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-10 sm:px-6 sm:py-14">
        {/* Unboxed Split Editorial Header */}
        <header className="grid gap-8 border-b border-[#e2e8f0] pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4b5563]">
              <Link href="/" className="hover:text-[#614ce1]">
                Home
              </Link>{" "}
              / <span className="text-[#0b1f3a]">CV Writing Service</span>
            </nav>
            <h1 className="fluid-h1 mt-3 text-[#0b1f3a]">
              CV Writing Service in Pakistan — Human-Written &amp; ATS-Ready
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#374151] sm:text-lg">
              Whether you are a fresh graduate, school teacher, software
              engineer, banker, or applying to the Gulf and Europe — your CV is
              written from your real credentials within 24–48 hours. Every
              package includes PDF + editable Word (.docx) and 2 revisions.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton
                prefill="Hello, I would like to order a CV. Sharing my target role and details now."
                label="Order CV on WhatsApp (0347 9007473)"
                serviceName="CV Service Hero CTA"
                sourcePage="/cv-writing-service/"
              />
              <Link
                href="/cv-samples/"
                className="inline-flex items-center rounded-[6px] border border-[#cbd5e1] bg-white px-5 py-3 text-[15px] font-semibold text-[#0b1f3a] hover:border-[#614ce1]"
              >
                Browse 12 CV Samples
              </Link>
            </div>
          </div>

          <aside className="border-t border-[#e2e8f0] pt-5 text-sm lg:col-span-4 lg:border-t-0 lg:border-l lg:pl-8 lg:pt-0">
            <p className="text-xs font-bold uppercase tracking-wider text-[#614ce1]">
              Included in Every CV
            </p>
            <dl className="mt-3 space-y-2.5 text-[#374151]">
              <div className="flex justify-between border-b border-[#e2e8f0] pb-2">
                <dt>Price range</dt>
                <dd className="font-bold text-[#0b1f3a]">Rs 499 – Rs 3,999</dd>
              </div>
              <div className="flex justify-between border-b border-[#e2e8f0] pb-2">
                <dt>Standard turnaround</dt>
                <dd className="font-bold text-[#0b1f3a]">24–48 hours</dd>
              </div>
              <div className="flex justify-between border-b border-[#e2e8f0] pb-2">
                <dt>Editable source</dt>
                <dd className="font-bold text-[#0b1f3a]">PDF + Word (.docx)</dd>
              </div>
              <div className="flex justify-between">
                <dt>Revisions</dt>
                <dd className="font-bold text-[#0b1f3a]">2 free rounds</dd>
              </div>
            </dl>
          </aside>
        </header>

        {/* Core CV Packages — Specification Rows (No repetitive card grid) */}
        <section aria-labelledby="cv-packages-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="cv-packages-heading" className="fluid-h2 text-[#0b1f3a]">
              CV Packages &amp; Who Each One Is For
            </h2>
            <Link
              href="/cv-samples/"
              className="text-sm font-semibold text-[#614ce1] hover:underline"
            >
              See visual samples before ordering →
            </Link>
          </div>

          <div className="mt-6 divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0] bg-white">
            {cvPackages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className="grid gap-6 px-5 py-7 sm:px-7 lg:grid-cols-12 lg:items-start"
              >
                <div className="lg:col-span-5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold tabular-nums text-[#614ce1]">
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-bold text-[#0b1f3a]">
                      {pkg.name}
                    </h3>
                  </div>
                  <div className="mt-2 flex items-baseline gap-3">
                    <span className="text-2xl font-extrabold tabular-nums text-[#0b1f3a]">
                      {pkg.price}
                    </span>
                    <span className="text-xs font-medium text-[#4b5563]">
                      · Turnaround: {pkg.turnaround}
                    </span>
                  </div>
                  <div className="mt-4">
                    <WhatsAppButton
                      prefill={pkg.whatsappPrefill}
                      label={`Order ${pkg.name} — ${pkg.price}`}
                      serviceName={pkg.name}
                      sourcePage="/cv-writing-service/"
                      variant="compact"
                    />
                  </div>
                </div>

                <div className="lg:col-span-7">
                  <p className="text-sm leading-relaxed text-[#374151]">
                    <strong className="text-[#0b1f3a]">Best for:</strong>{" "}
                    {pkg.whoFor}
                  </p>
                  <ul className="mt-3 grid gap-x-6 gap-y-2 text-sm text-[#374151] sm:grid-cols-2">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2">
                        <span className="font-bold text-[#614ce1]" aria-hidden="true">
                          —
                        </span>
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Career Add-Ons — Ruled Two-Column Ledger */}
        <section aria-labelledby="addons-heading">
          <h2 id="addons-heading" className="fluid-h2 text-[#0b1f3a]">
            Cover Letters, LinkedIn, SOP &amp; Portal Profiles
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#4b5563] sm:text-base">
            Order individually or pair any add-on with a CV package at a bundle
            discount.
          </p>

          <div className="mt-6 grid gap-x-10 divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0] md:grid-cols-2 md:divide-y-0">
            {careerAddons.map((svc) => (
              <div
                key={svc.id}
                className="flex items-start justify-between gap-4 border-b border-[#e2e8f0] py-5"
              >
                <div>
                  <h3 className="text-base font-bold text-[#0b1f3a]">
                    {svc.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#4b5563]">{svc.whoFor}</p>
                  <p className="mt-1 text-xs text-[#6b7280]">
                    Turnaround: {svc.turnaround}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-2">
                  <span className="text-lg font-extrabold tabular-nums text-[#614ce1]">
                    {svc.price}
                  </span>
                  <WhatsAppButton
                    prefill={svc.whatsappPrefill}
                    label="Order"
                    serviceName={svc.name}
                    sourcePage="/cv-writing-service/"
                    variant="compact"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3-Step Process — Horizontal Ruled Band */}
        <section
          aria-labelledby="cv-process-heading"
          className="bg-[#0b1f3a] p-6 text-white sm:p-8"
        >
          <h2 id="cv-process-heading" className="fluid-h2 text-white">
            How Your CV Is Written
          </h2>
          <div className="mt-6 grid gap-6 border-t border-[#1e3a5f] pt-6 md:grid-cols-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#c4b5fd]">
                Step 1 · WhatsApp Intake
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#e2e8f0]">
                Send your existing CV, degree details, or target job ad on
                WhatsApp (typical reply within 15–30 minutes). No website
                upload required.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#c4b5fd]">
                Step 2 · Human Writing &amp; ATS Structure
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#e2e8f0]">
                We structure your real skills and experience into clean,
                ATS-readable sections — with zero fabricated degrees or false
                claims.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#c4b5fd]">
                Step 3 · Review, Revisions &amp; Final Files
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#e2e8f0]">
                Review your draft within 24–48 hours, request up to 2 included
                revisions, and receive your final PDF and editable Word file.
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <FaqSection heading="CV Writing FAQs" faqs={CV_FAQS} />

        {/* Order Form */}
        <OrderForm
          defaultService="CV ATS Professional"
          sourcePage="/cv-writing-service/"
          heading="Book Your CV Order"
          subheading="Enter your name, WhatsApp number, and preferred package. We reply within 15–30 minutes."
        />

        {/* Editorial Closing */}
        <section className="flex flex-col gap-4 border-t-2 border-[#0b1f3a] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="fluid-h2 text-[#0b1f3a]">
              Still Comparing CV Styles?
            </h2>
            <p className="mt-1 text-sm text-[#4b5563]">
              Preview all 12 sample layouts or tell us your target field on
              WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/cv-samples/"
              className="inline-flex items-center rounded-[6px] border border-[#cbd5e1] bg-white px-5 py-3 text-[15px] font-semibold text-[#0b1f3a] hover:border-[#614ce1]"
            >
              View 12 CV Samples
            </Link>
            <WhatsAppButton
              prefill="Hello, I would like a CV package and sample recommendation for my field."
              label="WhatsApp 0347 9007473"
              serviceName="CV Service Final CTA"
              sourcePage="/cv-writing-service/"
            />
          </div>
        </section>
      </div>
    </>
  );
}
