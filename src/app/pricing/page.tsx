import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/data/services";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { FaqSection } from "@/components/FaqSection";
import { OrderForm } from "@/components/OrderForm";
import { buildBreadcrumbSchema, buildServiceSchema, FaqItem } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Pricing — CV Writing Rs 499–3,999 & Online Apply Rs 249–399 | saifurrehman.cv",
  description:
    "Full fixed PKR pricing for CV writing, ATS resumes, Europass CVs, cover letters, LinkedIn optimisation, and government/private online apply in Pakistan. Price-match promise included.",
  alternates: {
    canonical: "/pricing/",
  },
  openGraph: {
    title: "Fixed PKR Pricing & CV+Apply Bundles | saifurrehman.cv",
    description:
      "Lowest transparent market rates in Pakistan: Basic CV Rs 499, ATS Rs 1,499, Europass/Gulf Rs 1,999, Govt Online Apply Rs 399.",
    url: "/pricing/",
  },
};

const PRICING_FAQS: FaqItem[] = [
  {
    question: "How does your price-match promise work?",
    answer:
      "If you share a genuine quote from another Pakistani CV or online apply service that offers the exact same scope and deliverables for less, we match that price before you confirm your order.",
  },
  {
    question: "Are there any extra charges for revisions or Word format?",
    answer:
      "No. Every CV package includes 2 revisions and both PDF and editable Word (.docx) files at the listed fixed price with zero hidden fees.",
  },
  {
    question: "How do I pay for my CV or online apply order?",
    answer:
      "We do not collect card payments on the website. Once you confirm your package on WhatsApp 0347 9007473, we share JazzCash, Easypaisa, or bank transfer details directly.",
  },
];

export default function PricingPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Pricing", url: "/pricing/" },
  ]);

  const serviceSchema = buildServiceSchema({
    name: "CV Writing & Online Apply Fixed Pricing Pakistan",
    description:
      "Complete PKR price list for CV writing, career add-ons, online apply, document preparation, translation, and typing services.",
    url: "/pricing/",
    offers: SERVICES.map((s) => ({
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
        {/* Unboxed Editorial Header */}
        <header className="border-b border-[#e2e8f0] pb-8">
          <nav aria-label="Breadcrumb" className="text-xs font-medium text-[#4b5563]">
            <Link href="/" className="hover:text-[#614ce1]">
              Home
            </Link>{" "}
            / <span className="text-[#0b1f3a]">Pricing</span>
          </nav>
          <h1 className="fluid-h1 mt-3 max-w-3xl text-[#0b1f3a]">
            Transparent Fixed Pricing — Full 16-Service Rate Card
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#374151] sm:text-lg">
            Every service has a clear, upfront PKR fee. Standard delivery is
            24–48 hours (same-day express available) and every CV includes 2
            revisions. Price-match promise: if a verified provider quotes less
            for the exact same scope, we match it.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              prefill="Hello, I reviewed your pricing page and would like to book an order."
              label="Confirm Order on WhatsApp"
              serviceName="Pricing Hero CTA"
              sourcePage="/pricing/"
            />
            <Link
              href="/cv-samples/"
              className="inline-flex items-center rounded-[6px] border border-[#cbd5e1] bg-white px-5 py-3 text-[15px] font-semibold text-[#0b1f3a] hover:border-[#614ce1]"
            >
              View 12 CV Samples First
            </Link>
          </div>
        </header>

        {/* Full Price Table */}
        <section aria-labelledby="price-table-heading">
          <h2 id="price-table-heading" className="fluid-h2 text-[#0b1f3a]">
            Complete Service Rate Card (PKR)
          </h2>
          <div className="mt-5 overflow-x-auto border-t border-b border-[#e2e8f0] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#e2e8f0] bg-[#faf9f6] text-xs font-bold uppercase tracking-wider text-[#4b5563]">
                  <th className="px-5 py-4">Service</th>
                  <th className="px-5 py-4">Best For</th>
                  <th className="px-5 py-4">Turnaround</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4 text-right">Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0]">
                {SERVICES.map((svc) => (
                  <tr key={svc.id} className="hover:bg-[#faf9f6]">
                    <td className="px-5 py-4 font-bold text-[#0b1f3a]">
                      {svc.name}
                    </td>
                    <td className="px-5 py-4 text-[#4b5563]">{svc.whoFor}</td>
                    <td className="px-5 py-4 whitespace-nowrap text-[#374151]">
                      {svc.turnaround}
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap font-extrabold tabular-nums text-[#614ce1]">
                      {svc.price}
                    </td>
                    <td className="px-5 py-4 text-right">
                      <WhatsAppButton
                        prefill={svc.whatsappPrefill}
                        label="Order"
                        serviceName={svc.name}
                        sourcePage="/pricing/"
                        variant="compact"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Asymmetric Bundles (7 cols) + Price-Match Note (5 cols) */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 border-t-2 border-[#0b1f3a] bg-white p-6 sm:p-7">
            <h2 className="fluid-h3 text-[#0b1f3a]">
              CV + Online Apply Bundle Discounts
            </h2>
            <dl className="mt-4 divide-y divide-[#e2e8f0] text-sm text-[#374151]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                <dt>
                  <strong className="text-[#0b1f3a]">Fresh Starter Bundle:</strong>{" "}
                  CV Basic (Rs 499) + Private Job Apply (Rs 249)
                </dt>
                <dd className="font-extrabold tabular-nums text-[#614ce1]">
                  Rs 649 <span className="font-normal text-[#4b5563]">(Save Rs 99)</span>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                <dt>
                  <strong className="text-[#0b1f3a]">
                    Govt / Scholarship Ready:
                  </strong>{" "}
                  CV ATS (Rs 1,499) + Cover Letter (Rs 499) + Govt/Admission Apply (Rs 399)
                </dt>
                <dd className="font-extrabold tabular-nums text-[#614ce1]">
                  Rs 2,099 <span className="font-normal text-[#4b5563]">(Save Rs 298)</span>
                </dd>
              </div>
              <div className="flex flex-wrap items-baseline justify-between gap-2 py-3">
                <dt>
                  <strong className="text-[#0b1f3a]">Europe / Gulf Bundle:</strong>{" "}
                  Europass/Gulf CV (Rs 1,999) + Motivation Letter / SOP (Rs 999)
                </dt>
                <dd className="font-extrabold tabular-nums text-[#614ce1]">
                  Rs 2,699 <span className="font-normal text-[#4b5563]">(Save Rs 299)</span>
                </dd>
              </div>
            </dl>
            <div className="mt-5">
              <WhatsAppButton
                prefill="Hello, I would like to order a CV + Online Apply bundle with the bundle discount."
                label="Order Bundle on WhatsApp"
                serviceName="CV + Online Apply Bundle"
                sourcePage="/pricing/"
                variant="compact"
              />
            </div>
          </div>

          <aside className="lg:col-span-5 bg-[#0b1f3a] p-6 text-white sm:p-7">
            <h2 className="fluid-h3 text-white">
              Price-Match &amp; Delivery Terms
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#e2e8f0]">
              If you receive a lower quote from a verified Pakistani provider
              for the exact same scope (PDF + editable Word, human writing, 2
              revisions), share it on WhatsApp and we will match that rate.
            </p>
            <ul className="mt-4 space-y-2 border-t border-[#1e3a5f] pt-4 text-sm text-[#cbd5e1]">
              <li>— Standard turnaround: 24–48 hours (reply in 15–30 min)</li>
              <li>— Same-day express option available</li>
              <li>— 2 free revisions included on all CV orders</li>
              <li>— Payment method (JazzCash / Easypaisa / Bank) confirmed on WhatsApp 0347 9007473</li>
              <li>— Official challan/PSID paid directly by client (never collected by us)</li>
            </ul>
          </aside>
        </section>

        {/* Payment Clarity */}
        <section
          aria-labelledby="payment-clarity-heading"
          className="border-t border-b border-[#e2e8f0] bg-white px-5 py-6 sm:px-8"
        >
          <h2 id="payment-clarity-heading" className="fluid-h3 text-[#0b1f3a]">
            Payment Clarity — No Website Card Forms, Direct Confirmation
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#374151]">
            For your security, we never publish bank or JazzCash/Easypaisa
            account numbers on this website and do not collect card payments
            here. Once you confirm your package on WhatsApp{" "}
            <strong className="text-[#0b1f3a]">0347 9007473</strong>, we share
            the payment details directly. Official government, ETEA, KPPSC,
            PPSC, or university challan/PSID fees are always paid directly by
            the applicant.
          </p>
        </section>

        {/* FAQs */}
        <FaqSection heading="Pricing & Payment FAQs" faqs={PRICING_FAQS} />

        {/* Order Form */}
        <OrderForm
          sourcePage="/pricing/"
          heading="Start Your Order at Fixed Price"
          subheading="Select your package and send your details — we will confirm on WhatsApp."
        />
      </div>
    </>
  );
}
