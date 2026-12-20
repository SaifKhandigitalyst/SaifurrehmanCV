import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/services";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { buildBreadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Privacy Policy — 7-Day Document Deletion | saifurrehman.cv",
  description:
    "How saifurrehman.cv handles client documents, CNIC/degree privacy, 7-day deletion after completion, WhatsApp-only sharing, and portal password safety.",
  alternates: {
    canonical: "/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Privacy Policy", url: "/privacy-policy/" },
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
            / <span className="text-[#0b1f3a]">Privacy Policy</span>
          </nav>
          <h1 className="fluid-h1 mt-3 text-[#0b1f3a]">
            Privacy Policy — Document Handling &amp; 7-Day Deletion
          </h1>
          <p className="mt-2 text-sm text-[#4b5563]">
            Last updated: {SITE_CONFIG.lastUpdated} · Applies to{" "}
            {SITE_CONFIG.siteName}
          </p>
        </header>

        <div className="divide-y divide-[#e2e8f0] border-t-2 border-[#0b1f3a] border-b border-[#e2e8f0] bg-white px-5 sm:px-8 text-sm leading-relaxed text-[#374151] sm:text-base">
          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              1. No Documents Stored on This Website
            </h2>
            <p className="mt-2">
              You never upload your CNIC, degrees, transcripts, photos, or old
              CVs to {SITE_CONFIG.siteName}. The website order form only collects
              your name, WhatsApp number, selected service, and optional brief
              notes so we can contact you.
            </p>
          </section>

          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              2. WhatsApp-Only Document Sharing &amp; 7-Day Deletion
            </h2>
            <p className="mt-2">
              All client documents required for CV writing or online job/admission
              applications are shared directly via WhatsApp (
              {SITE_CONFIG.whatsappDisplay}). Documents are used solely to
              prepare your requested CV or submit your approved form, and are
              permanently deleted within <strong>7 days</strong> of order
              completion.
            </p>
          </section>

          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              3. Never Shared, Sold, or Published
            </h2>
            <p className="mt-2">
              We never sell, share, or publish client personal details, phone
              numbers, or CVs. Every sample shown on our{" "}
              <Link href="/cv-samples/" className="font-semibold text-[#614ce1] underline">
                CV Samples
              </Link>{" "}
              page uses 100% fictional data.
            </p>
          </section>

          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              4. Portal Passwords &amp; Official Fees
            </h2>
            <p className="mt-2">
              If an online application portal requires logging into your account
              (such as KPPSC, PPSC, FPSC, ETEA, NJP, or a university portal), we
              never store your password after the submission is complete and we
              strongly advise you to change your password immediately afterward.
            </p>
          </section>

          <section className="py-6">
            <h2 className="fluid-h3 text-[#0b1f3a]">5. Contact for Deletion</h2>
            <p className="mt-2">
              To request immediate deletion of your order record or WhatsApp
              files earlier than 7 days, message us on WhatsApp{" "}
              {SITE_CONFIG.whatsappDisplay} or email {SITE_CONFIG.email}.
            </p>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#cbd5e1] pt-6">
          <p className="text-sm font-medium text-[#0b1f3a]">
            Questions about privacy? Message Saif Ur Rehman directly.
          </p>
          <WhatsAppButton
            prefill="Hello, I have a question about the privacy policy and 7-day document deletion."
            label="WhatsApp 0347 9007473"
            serviceName="Privacy Policy Inquiry"
            sourcePage="/privacy-policy/"
            variant="compact"
          />
        </div>
      </div>
    </>
  );
}
