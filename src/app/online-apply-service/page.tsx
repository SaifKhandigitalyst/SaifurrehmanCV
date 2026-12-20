import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FaqSection } from "@/components/FaqSection";
import { OrderForm } from "@/components/OrderForm";
import { buildBreadcrumbSchema, buildServiceSchema, FaqItem } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Online Apply Service Pakistan — Govt Jobs, Admissions & Scholarships (Rs 249–399)",
  description:
    "Online form filling for KPPSC, PPSC, FPSC, ETEA, NTS, NJP, university admissions, and HEC scholarships. Rs 399 govt/admission, Rs 249 private job. Preview before submit.",
  alternates: {
    canonical: "/online-apply-service/",
  },
  openGraph: {
    title: "Online Apply Service Pakistan | saifurrehman.cv",
    description:
      "Error-free online form filling with WhatsApp preview before submit. Rs 399 govt/admission/scholarship, Rs 249 private job.",
    url: "/online-apply-service/",
  },
};

const APPLY_FAQS: FaqItem[] = [
  {
    question: "What is included in the Rs 399 government job and admission online apply service?",
    answer:
      "We resize your photo and scanned documents to portal limits, fill the complete KPPSC, PPSC, FPSC, ETEA, NTS, NJP, university, or scholarship form accurately, send you a WhatsApp preview to verify before final submission, and deliver the submitted slip or PDF.",
  },
  {
    question: "Do you pay the bank challan or PSID fee on my behalf?",
    answer:
      "No. Official application fees, bank challans, or PSID numbers are always paid directly by the applicant via bank, Easypaisa, or JazzCash. We never collect official department fees.",
  },
  {
    question: "How do I know my details are filled correctly before submitting?",
    answer:
      "Before clicking the final submit button, we send screenshots of the filled form on WhatsApp 0347 9007473 so you can verify your name, CNIC, marks, domicile, and test centre yourself.",
  },
  {
    question: "Do you charge for BISP or Benazir Income Support registration?",
    answer:
      "No. BISP and government cash-support registrations are free at official government offices. We never charge anyone for BISP or social-welfare registration.",
  },
];

export default function OnlineApplyServicePage() {
  const applyServices = SERVICES.filter((s) => s.category === "apply");
  const docServices = SERVICES.filter((s) => s.category === "docs");

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Online Apply Service", url: "/online-apply-service/" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "Online Apply Service Pakistan",
    description:
      "Online form filling for government jobs (KPPSC, PPSC, FPSC, ETEA, NTS, NJP), university admissions, scholarships, and private jobs across Pakistan.",
    url: "/online-apply-service/",
    offers: [...applyServices, ...docServices].map((s) => ({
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
        {/* Asymmetric Hero */}
        <header className="grid gap-8 border-b border-[#e2e8f0] pb-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4b5563]">
              <Link href="/" className="hover:text-[#614ce1]">
                Home
              </Link>{" "}
              / <span className="text-[#0b1f3a]">Online Apply Service</span>
            </nav>
            <h1 className="fluid-h1 mt-3 text-[#0b1f3a]">
              Online Apply Service Pakistan — Govt Jobs, Admissions &amp;
              Scholarships
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#374151] sm:text-lg">
              Short on time or stuck on portal photo/PDF size limits? We fill
              out KPPSC, PPSC, FPSC, ETEA, NTS, NJP, university admission, and
              scholarship forms using your verified details — and send a
              WhatsApp screenshot preview before final submission.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <WhatsAppButton
                prefill="Hello, I need help with an online application. Sharing the job or admission advertisement now."
                label="Send Job / Form on WhatsApp"
                serviceName="Online Apply Hero CTA"
                sourcePage="/online-apply-service/"
              />
              <Link
                href="/pricing/"
                className="inline-flex items-center rounded-[6px] border border-[#cbd5e1] bg-white px-5 py-3 text-[15px] font-semibold text-[#0b1f3a] hover:border-[#614ce1]"
              >
                See CV + Apply Bundle
              </Link>
            </div>
          </div>

          <aside className="border-l-2 border-[#0b1f3a] bg-white p-5 text-sm lg:col-span-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-[#614ce1]">
              Portals We Handle Daily
            </p>
            <p className="mt-2 font-medium leading-relaxed text-[#0b1f3a]">
              KPPSC · PPSC · FPSC · ETEA · NTS · PTS · OTS · NJP (National Job
              Portal) · HEC Scholarships · University Admission Portals · Rozee
              &amp; Indeed
            </p>
            <p className="mt-3 border-t border-[#e2e8f0] pt-3 text-xs leading-relaxed text-[#4b5563]">
              <strong>Important:</strong> We are an independent private service —
              not affiliated with any government department or testing agency.
              Official challan/PSID fees are always paid directly by the client.
            </p>
          </aside>
        </header>

        {/* Core Apply Rates — Asymmetric Two-Track Comparison */}
        <section aria-labelledby="apply-rates-heading">
          <h2 id="apply-rates-heading" className="fluid-h2 text-[#0b1f3a]">
            Online Apply Service Fees
          </h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            {applyServices.map((svc, idx) => (
              <div
                key={svc.id}
                className={
                  idx === 0
                    ? "lg:col-span-7 border-t-4 border-[#0b1f3a] bg-white p-6 sm:p-8"
                    : "lg:col-span-5 border-t-4 border-[#cbd5e1] bg-[#faf9f6] p-6 sm:p-8"
                }
              >
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-bold text-[#0b1f3a]">
                    {svc.name}
                  </h3>
                  <span className="shrink-0 text-2xl font-extrabold tabular-nums text-[#614ce1]">
                    {svc.price}
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#4b5563]">{svc.whoFor}</p>
                <ul className="mt-4 space-y-2 border-t border-[#e2e8f0] pt-4 text-sm text-[#374151]">
                  {svc.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-2">
                      <span className="font-bold text-[#614ce1]" aria-hidden="true">
                        —
                      </span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <WhatsAppButton
                    prefill={svc.whatsappPrefill}
                    label={`Apply Now — ${svc.price}`}
                    serviceName={svc.name}
                    sourcePage="/online-apply-service/"
                    variant="compact"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3 Non-Negotiable Apply Promises — Single Ruled Editorial Strip */}
        <section
          aria-labelledby="apply-rules-heading"
          className="bg-[#0b1f3a] p-6 text-white sm:p-8"
        >
          <h2 id="apply-rules-heading" className="fluid-h2 text-white">
            3 Non-Negotiable Apply Promises
          </h2>
          <div className="mt-6 grid gap-8 border-t border-[#1e3a5f] pt-6 md:grid-cols-3">
            <div>
              <span className="text-xs font-bold tabular-nums text-[#c4b5fd]">
                01
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">
                Preview Before Submit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                Before final submission, we send you a full screenshot of the
                completed form on WhatsApp so you can verify your name, CNIC,
                marks, and test centre.
              </p>
            </div>
            <div>
              <span className="text-xs font-bold tabular-nums text-[#c4b5fd]">
                02
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">
                Official Fee Paid by Client
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                You pay the department or testing agency challan / PSID fee
                directly via bank, Easypaisa, or JazzCash. We never collect
                official fees on your behalf.
              </p>
            </div>
            <div>
              <span className="text-xs font-bold tabular-nums text-[#c4b5fd]">
                03
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">
                Private Service &amp; No-BISP Rule
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
                We are a private service desk — not a government body. We never
                charge for BISP or government cash-support registration, which
                is always free at official offices.
              </p>
            </div>
          </div>
        </section>

        {/* Document Prep, Translation & Typing — Ruled Ledger */}
        <section aria-labelledby="doc-prep-heading">
          <h2 id="doc-prep-heading" className="fluid-h2 text-[#0b1f3a]">
            Document Preparation, Translation &amp; Typing
          </h2>
          <p className="mt-2 text-sm text-[#4b5563]">
            Photo and CNIC resizing for strict portal KB limits, PDF merging and
            compression, Urdu↔English translation, and typing services:
          </p>
          <div className="mt-5 divide-y divide-[#e2e8f0] border-t border-b border-[#e2e8f0] bg-white">
            {docServices.map((svc) => (
              <div
                key={svc.id}
                className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="max-w-xl">
                  <h3 className="text-base font-bold text-[#0b1f3a]">
                    {svc.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#4b5563]">{svc.whoFor}</p>
                </div>
                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <span className="text-lg font-extrabold tabular-nums text-[#614ce1]">
                    {svc.price}
                  </span>
                  <WhatsAppButton
                    prefill={svc.whatsappPrefill}
                    label="Order on WhatsApp"
                    serviceName={svc.name}
                    sourcePage="/online-apply-service/"
                    variant="compact"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* What Happens Next — 3-Step Apply Process */}
        <section
          aria-labelledby="apply-steps-heading"
          className="border-t border-b border-[#e2e8f0] bg-white px-5 py-8 sm:px-8"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 id="apply-steps-heading" className="fluid-h2 text-[#0b1f3a]">
                What Happens Next — 3-Step Process
              </h2>
              <p className="mt-2 text-sm text-[#4b5563]">
                Everything runs directly on WhatsApp — zero website file
                uploads.
              </p>
            </div>
            <ol className="grid gap-6 sm:grid-cols-3 lg:col-span-8">
              <li className="border-t-2 border-[#0b1f3a] pt-3">
                <span className="text-xs font-bold tabular-nums text-[#614ce1]">
                  01
                </span>
                <h3 className="mt-1 text-base font-bold text-[#0b1f3a]">
                  Share Job Ad &amp; Details
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                  Send the job or admission ad and required details on WhatsApp
                  (reply within 15–30 minutes). We confirm the scope and fee
                  first.
                </p>
              </li>
              <li className="border-t-2 border-[#0b1f3a] pt-3">
                <span className="text-xs font-bold tabular-nums text-[#614ce1]">
                  02
                </span>
                <h3 className="mt-1 text-base font-bold text-[#0b1f3a]">
                  Form Fill &amp; Preview
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                  We fill out the portal form and send you a WhatsApp screenshot
                  preview for approval before final submission (within 24
                  hours).
                </p>
              </li>
              <li className="border-t-2 border-[#0b1f3a] pt-3">
                <span className="text-xs font-bold tabular-nums text-[#614ce1]">
                  03
                </span>
                <h3 className="mt-1 text-base font-bold text-[#0b1f3a]">
                  Slip Delivery &amp; 7-Day Delete
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#374151]">
                  Once you confirm, we submit and send your confirmation slip or
                  PDF. You pay any official challan directly; files are deleted
                  within 7 days.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* FAQs */}
        <FaqSection heading="Online Apply FAQs" faqs={APPLY_FAQS} />

        {/* Order Form */}
        <OrderForm
          defaultService="Online Apply — Govt Job / Admission / Scholarship"
          sourcePage="/online-apply-service/"
          heading="Book an Online Apply Request"
          subheading="Enter your name, WhatsApp number, and the job or admission title, then send the advertisement on WhatsApp."
        />

        {/* Editorial Closing */}
        <section className="flex flex-col gap-4 border-t-2 border-[#0b1f3a] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="fluid-h2 text-[#0b1f3a]">
              Deadline Approaching? Message Us Now
            </h2>
            <p className="mt-1 text-sm text-[#4b5563]">
              Send the job advertisement or university portal link on WhatsApp —
              we will confirm the required documents and fixed fee right away.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton
              prefill="Hello, I need an urgent online application submitted. Sharing the advertisement now."
              label="WhatsApp 0347 9007473"
              serviceName="Online Apply Final CTA"
              sourcePage="/online-apply-service/"
            />
            <Link
              href="/cv-writing-service/"
              className="inline-flex items-center rounded-[6px] border border-[#cbd5e1] bg-white px-5 py-3 text-[15px] font-semibold text-[#0b1f3a] hover:border-[#614ce1]"
            >
              Need a CV Too?
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
