"use client";

import { usePathname } from "next/navigation";
import { WhatsAppButton } from "./WhatsAppButton";

export function StickyMobileBar() {
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#cbd5e1] bg-white px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <a
          href="#order-form"
          className="inline-flex flex-1 items-center justify-center rounded border border-[#614ce1] bg-[#614ce1] px-3 py-2.5 text-sm font-semibold text-white hover:bg-[#4f3cc9]"
        >
          <span>Order Form</span>
        </a>
        <WhatsAppButton
          prefill="Hello, I would like to place a CV writing or online apply order."
          label="WhatsApp"
          serviceName="Sticky Mobile WhatsApp"
          sourcePage={pathname || "/"}
          variant="compact"
          className="flex-1 py-2.5"
        />
      </div>
    </div>
  );
}
