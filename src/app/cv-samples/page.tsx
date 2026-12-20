import type { Metadata } from "next";
import Link from "next/link";
import { CV_SAMPLES } from "@/data/samples";
import { SampleGalleryClient } from "@/components/SampleGalleryClient";
import { BeforeAfterSection } from "@/components/BeforeAfterSection";
import { FaqSection } from "@/components/FaqSection";
import { OrderForm } from "@/components/OrderForm";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buildBreadcrumbSchema, buildServiceSchema, FaqItem } from "@/lib/schema";

export const metadata: Metadata = {
  title: "12 CV Samples Pakistan — Fresh, IT, Teacher, Gulf, Europass | saifurrehman.cv",
  description:
    "Browse 12 original CV design samples before ordering: Fresh Graduate, Teacher, IT/Software, Banking, Sales, Gulf, Europass, Executive, Nurse, Engineer, Student, and Academic.",
  alternates: {
    canonical: "/cv-samples/",
  },
  openGraph: {
    title: "12 Original CV Design Samples — Preview First, Order Later | saifurrehman.cv",
    description:
      "See real fictional CV layouts across 12 roles. Click to zoom and order your chosen style on WhatsApp 0347 9007473.",
    url: "/cv-samples/",
  },
};

const SAMPLES_FAQS: FaqItem[] = [
  {
    question: "Are these real client CVs or fictional examples?",
    answer:
      "All 12 samples use 100% fictional names, phone numbers, and sample details, and each preview is clearly labelled SAMPLE — Fictional data. We never publish real client documents.",
  },
  {
    question: "Can I order a specific sample style with my own information?",
    answer:
      "Yes. Click 'Order this style' on any sample card to open WhatsApp with that style name prefilled, or mention the sample name in the order form below.",
  },
  {
    question: "Will my final CV be editable after delivery?",
    answer:
      "Yes. Every CV order is delivered in both print-ready PDF and editable Microsoft Word (.docx) format within 24–48 hours, with 2 revisions included.",
  },
];

export default function CvSamplesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "CV Samples", url: "/cv-samples/" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "Custom CV Design & Writing Samples Pakistan",
    description:
      "12 original role-specific CV formats including Fresh Graduate, ATS IT, Europass, Gulf, Teaching, Healthcare, Engineering, and Executive CVs.",
    url: "/cv-samples/",
    offers: [
      { name: "CV Basic (Fresh / Student)", price: 499 },
      { name: "CV ATS Professional", price: 1499 },
      { name: "CV International / Europass / Gulf", price: 1999 },
      { name: "CV Executive / Academic", price: 3999 },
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

      <div className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 sm:py-14">
        {/* Unboxed Editorial Header */}
        <header className="border-b border-[#e2e8f0] pb-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4b5563]">
            <Link href="/" className="hover:text-[#614ce1]">
              Home
            </Link>{" "}
            / <span className="text-[#0b1f3a]">CV Samples ({CV_SAMPLES.length})</span>
          </nav>
          <h1 className="fluid-h1 mt-3 text-[#0b1f3a]">
            CV Samples — Preview Every Layout Before You Order
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151] sm:text-lg">
            Browse 12 original CV samples below — fresh graduate, teacher, IT,
            banking, Gulf, Europass, and more. Every sample uses fictional names
            and details purely to show layout and writing quality. Your CV is
            written from scratch using your real credentials.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              prefill="Hello, I viewed the CV samples and would like to order a custom CV."
              label="Order Custom CV on WhatsApp"
              serviceName="Samples Page Hero WhatsApp"
              sourcePage="/cv-samples/"
            />
            <Link
              href="/pricing/"
              className="inline-flex items-center rounded-[6px] border border-[#cbd5e1] bg-white px-5 py-3 text-[15px] font-semibold text-[#0b1f3a] hover:border-[#614ce1]"
            >
              See Prices (From Rs 499)
            </Link>
          </div>
        </header>

        {/* Interactive Gallery */}
        <SampleGalleryClient />

        {/* Before / After */}
        <BeforeAfterSection sourcePage="/cv-samples/" />

        {/* FAQs */}
        <FaqSection
          heading="Questions About Our Sample CVs"
          faqs={SAMPLES_FAQS}
        />

        {/* Order Form */}
        <OrderForm
          defaultService="CV ATS Professional"
          sourcePage="/cv-samples/"
          heading="Order Your Chosen CV Style"
          subheading="Mention the sample style you liked in the Details field below, or message us directly on WhatsApp."
        />

        {/* Left-Aligned Closing Band */}
        <section className="flex flex-col gap-4 border-t-2 border-[#0b1f3a] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="fluid-h2 text-[#0b1f3a]">
              Need Help Picking the Right CV Style?
            </h2>
            <p className="mt-1 text-sm text-[#4b5563] sm:text-base">
              Tell us your target job or country (Pakistan, UAE/Saudi, Europe)
              on WhatsApp — we will recommend the right format.
            </p>
          </div>
          <WhatsAppButton
            prefill="Hello, could you suggest the best CV sample for my field?"
            label="Ask on WhatsApp (0347 9007473)"
            serviceName="Samples Final CTA"
            sourcePage="/cv-samples/"
          />
        </section>
      </div>
    </>
  );
}
