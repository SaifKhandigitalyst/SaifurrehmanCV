import Link from "next/link";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="border-t-2 border-[#0b1f3a] bg-white p-6 sm:p-10">
        <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#614ce1]">
          404 · Page Not Found · saifurrehman.cv
        </p>
        <h1 className="fluid-h1 mt-2 text-[#0b1f3a]">
          Page Not Found
        </h1>
        <p className="mt-3 max-w-xl text-base leading-relaxed text-[#374151]">
          The link you opened may have moved or been mistyped. Browse our core
          services and sample gallery below, or message us directly on WhatsApp.
        </p>

        <div className="mt-8 grid gap-4 border-t border-[#e2e8f0] pt-6 sm:grid-cols-2">
          <Link
            href="/cv-writing-service/"
            className="border border-[#e2e8f0] bg-[#faf9f6] p-4 transition-colors hover:border-[#614ce1]"
          >
            <p className="text-sm font-bold text-[#0b1f3a]">
              CV Writing Service →
            </p>
            <p className="mt-1 text-xs text-[#4b5563]">
              Basic Rs 499 · ATS Rs 1,499 · Europass/Gulf Rs 1,999
            </p>
          </Link>
          <Link
            href="/cv-samples/"
            className="border border-[#e2e8f0] bg-[#faf9f6] p-4 transition-colors hover:border-[#614ce1]"
          >
            <p className="text-sm font-bold text-[#0b1f3a]">
              12 CV Samples Gallery →
            </p>
            <p className="mt-1 text-xs text-[#4b5563]">
              Preview layouts, zoom in, then order your preferred style
            </p>
          </Link>
          <Link
            href="/online-apply-service/"
            className="border border-[#e2e8f0] bg-[#faf9f6] p-4 transition-colors hover:border-[#614ce1]"
          >
            <p className="text-sm font-bold text-[#0b1f3a]">
              Online Apply Service →
            </p>
            <p className="mt-1 text-xs text-[#4b5563]">
              Govt Job / Admission Rs 399 · Private Job Rs 249
            </p>
          </Link>
          <Link
            href="/pricing/"
            className="border border-[#e2e8f0] bg-[#faf9f6] p-4 transition-colors hover:border-[#614ce1]"
          >
            <p className="text-sm font-bold text-[#0b1f3a]">
              Full Rate Card &amp; Bundles →
            </p>
            <p className="mt-1 text-xs text-[#4b5563]">
              Fixed PKR pricing for all 16 services and bundles
            </p>
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#e2e8f0] pt-6">
          <WhatsAppButton
            prefill="Hello, I would like information about CV writing or online apply services."
            label="WhatsApp 0347 9007473"
            serviceName="404 Page WhatsApp CTA"
            sourcePage="/404"
          />
          <Link
            href="/"
            className="inline-flex items-center rounded border border-[#cbd5e1] bg-white px-5 py-3 text-base font-semibold text-[#0b1f3a] hover:border-[#614ce1]"
          >
            Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
