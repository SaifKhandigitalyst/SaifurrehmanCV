"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/data/services";
import { WhatsAppButton } from "./WhatsAppButton";

export function SiteFooter() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="border-t border-[#e2e8f0] bg-[#0b1f3a] text-[#e2e8f0]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-lg font-extrabold tracking-tight text-white">
              saifurrehman.cv
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#cbd5e1]">
              Saif Ur Rehman — CV Writing &amp; Online Apply Services for
              Pakistan. Clear pricing, real sample previews, 24–48 hour delivery,
              and honest guidance for students, fresh graduates, teachers,
              professionals, and overseas applicants.
            </p>
            <div className="mt-5">
              <WhatsAppButton
                prefill="Hello, I have a question about saifurrehman.cv services."
                label={`WhatsApp ${SITE_CONFIG.whatsappDisplay}`}
                serviceName="Footer WhatsApp Inquiry"
                sourcePage={pathname || "/"}
                variant="dark"
              />
            </div>
            <p className="mt-3 text-sm text-[#cbd5e1]">
              Email:{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="underline underline-offset-4 hover:text-white"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#cbd5e1]">
              Services
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/cv-writing-service/" className="hover:text-white">
                  CV Writing Service
                </Link>
              </li>
              <li>
                <Link href="/cv-samples/" className="hover:text-white">
                  12 Sample CVs Gallery
                </Link>
              </li>
              <li>
                <Link href="/online-apply-service/" className="hover:text-white">
                  Online Apply Service
                </Link>
              </li>
              <li>
                <Link href="/pricing/" className="hover:text-white">
                  Full Price List &amp; Bundles
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#cbd5e1]">
              Trust &amp; Policies
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy (7-Day Document Deletion)
                </Link>
              </li>
              <li>
                <Link href="/terms/" className="hover:text-white">
                  Terms of Service &amp; Disclaimers
                </Link>
              </li>
            </ul>
            <p className="mt-4 border-l-2 border-[#614ce1] pl-3 text-xs leading-relaxed text-[#cbd5e1]">
              <strong className="text-white">Private Service Disclaimer:</strong>{" "}
              saifurrehman.cv is an independent private service — not a
              government department, testing agency (KPPSC/PPSC/FPSC/ETEA/NTS),
              or university. Official challan/PSID fees are always paid directly
              by the applicant. We never charge for BISP or government cash
              support (always free at official offices).
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-xs text-[#94a3b8] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} saifurrehman.cv — Saif Ur Rehman, Pakistan.</p>
          <p>
            Documents shared via WhatsApp only, never stored on this website,
            deleted within 7 days of completion.
          </p>
        </div>
      </div>
    </footer>
  );
}
