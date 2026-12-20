import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/services";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Terms of Service & Disclaimers | saifurrehman.cv",
  description:
    "Terms of service for saifurrehman.cv: private service disclaimer, no job or admission guarantees, authentic information only, official fee rule, and revision policy.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Terms of Service", url: "/terms/" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 sm:py-14">
        <header>
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4b5563]">
            <Link href="/" className="hover:text-[#614ce1]">
              Home
            </Link>{" "}
            / <span className="text-[#0b1f3a]">Terms of Service</span>
          </nav>
          <h1 className="fluid-h1 mt-3 text-[#0b1f3a]">
            Terms of Service &amp; Disclaimers
          </h1>
          <p className="mt-2 text-sm text-[#4b5563]">
            Last updated: {SITE_CONFIG.lastUpdated} · {SITE_CONFIG.siteName}
          </p>
        </header>

        <div className="divide-y divide-[#e2e8f0] border-t-2 border-[#0b1f3a] border-b border-[#e2e8f0] bg-white px-5 sm:px-8 text-sm leading-relaxed text-[#374151] sm:text-base">
          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              1. Independent Private Service
            </h2>
            <p className="mt-2">
              {SITE_CONFIG.siteName} is an independent private CV writing and
              online form-assistance service operated by Saif Ur Rehman. We are
              not affiliated with any government department, testing service
              (KPPSC, PPSC, FPSC, ETEA, NTS, PTS, OTS), university, or BISP
              office.
            </p>
          </section>

          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              2. No Job, Interview, or Admission Guarantees
            </h2>
            <p className="mt-2">
              A clear, well-structured CV or accurately submitted application
              helps present your real profile professionally, but hiring,
              shortlisting, test results, visa issuance, and admissions depend
              solely on the respective employer, institution, or department. We
              never promise guaranteed jobs or interviews.
            </p>
          </section>

          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              3. Authentic Information Only
            </h2>
            <p className="mt-2">
              We only include true education, experience, dates, and
              certifications provided by you. We refuse requests to fabricate
              degrees, experience letters, licences, or official documents.
            </p>
          </section>

          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              4. Official Challan / PSID Fees
            </h2>
            <p className="mt-2">
              Our service fee covers form filling and document preparation only.
              Any official application fee, challan, or PSID must be paid
              directly by the applicant to the official bank or payment channel.
            </p>
          </section>

          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              5. Revisions &amp; Delivery
            </h2>
            <p className="mt-2">
              Standard CV turnaround is 24–48 hours and includes 2 rounds of
              revisions within 7 days of initial delivery. For online apply
              orders, you are responsible for verifying the WhatsApp preview
              before final submission.
            </p>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#cbd5e1] pt-6">
          <p className="text-sm font-medium text-[#0b1f3a]">
            Need clarification before ordering?
          </p>
          <WhatsAppButton
            prefill="Hello, I need clarification on your terms of service and revision policy."
            label="WhatsApp 0347 9007473"
            serviceName="Terms Inquiry"
            sourcePage="/terms/"
            variant="compact"
          />
        </div>
      </div>
    </>
  );
}
