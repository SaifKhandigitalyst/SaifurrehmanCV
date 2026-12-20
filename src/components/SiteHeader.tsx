"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";

const NAV_LINKS = [
  { href: "/cv-writing-service/", label: "CV Writing" },
  { href: "/cv-samples/", label: "Samples" },
  { href: "/online-apply-service/", label: "Online Apply" },
  { href: "/pricing/", label: "Pricing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#cbd5e1] bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[#0b1f3a] no-underline"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded border border-[#0b1f3a] bg-[#0b1f3a] text-sm font-extrabold tracking-tight text-white">
            SR
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-extrabold tracking-tight text-[#0b1f3a]">
              saifurrehman.cv
            </span>
            <span className="text-[11px] font-medium text-[#4b5563]">
              CV &amp; Online Apply · Pakistan
            </span>
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#614ce1]"
                    : "text-[#0b1f3a] hover:text-[#614ce1]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <WhatsAppButton
            prefill="Hello, I would like to inquire about CV writing or online apply services."
            label="WhatsApp 0347 9007473"
            serviceName="Header WhatsApp Inquiry"
            sourcePage={pathname || "/"}
            variant="compact"
          />
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e2e8f0] text-[#0b1f3a] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-[#e2e8f0] bg-white px-4 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-base font-semibold text-[#0b1f3a] hover:bg-[#f5f3ff] hover:text-[#614ce1]"
              >
                {link.label}
              </Link>
            ))}
            <WhatsAppButton
              prefill="Hello, I would like to inquire about CV writing or online apply services."
              label="WhatsApp 0347 9007473"
              serviceName="Mobile Menu WhatsApp Inquiry"
              sourcePage={pathname || "/"}
              className="mt-1 w-full"
            />
          </nav>
        </div>
      )}
    </header>
  );
}
