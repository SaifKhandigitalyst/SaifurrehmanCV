"use client";

import { WhatsAppGlyph } from "./WhatsAppGlyph";
import { whatsappLink } from "@/data/services";

interface WhatsAppButtonProps {
  prefill: string;
  label: string;
  serviceName?: string;
  sourcePage?: string;
  details?: string;
  className?: string;
  variant?: "primary" | "compact" | "outline" | "dark";
}

export function WhatsAppButton({
  prefill,
  label,
  serviceName = "WhatsApp Quick Inquiry",
  sourcePage = "/",
  details = "",
  className = "",
  variant = "primary",
}: WhatsAppButtonProps) {
  const href = whatsappLink(prefill);

  function handleClick() {
    try {
      const payload = JSON.stringify({
        channel: "whatsapp_click",
        service: serviceName,
        sourcePage,
        details: details || prefill.slice(0, 140),
      });
      if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        const blob = new Blob([payload], { type: "application/json" });
        navigator.sendBeacon("/api/leads", blob);
      } else {
        fetch("/api/leads", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        }).catch(() => {});
      }
    } catch {
      // Never block WhatsApp navigation if logging fails
    }
  }

  const baseStyles =
    variant === "outline"
      ? "inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#16a34a] bg-white px-4 py-2.5 text-sm font-bold tracking-[-0.01em] text-[#14532d] shadow-[0_1px_2px_rgba(11,31,58,0.06)] transition-all duration-150 hover:bg-[#f0fdf4] hover:border-[#15803d] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#16a34a] focus-visible:ring-offset-2"
      : variant === "compact"
        ? "inline-flex items-center justify-center gap-2 rounded-[6px] border border-[#16a34a] bg-[#25d366] px-3.5 py-2 text-sm font-bold tracking-[-0.01em] text-[#052e16] shadow-[0_1px_2px_rgba(5,46,22,0.12)] transition-all duration-150 hover:bg-[#1ec85c] hover:shadow-[0_3px_10px_rgba(37,211,102,0.28)] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b1f3a] focus-visible:ring-offset-2"
        : variant === "dark"
          ? "inline-flex items-center justify-center gap-2.5 rounded-[6px] border border-[#4ade80]/60 bg-[#25d366] px-5 py-3 text-[15px] font-bold tracking-[-0.01em] text-[#052e16] shadow-[0_2px_8px_rgba(0,0,0,0.25)] transition-all duration-150 hover:bg-[#22c55e] hover:shadow-[0_4px_16px_rgba(37,211,102,0.35)] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b1f3a]"
          : "inline-flex items-center justify-center gap-2.5 rounded-[6px] border border-[#16a34a] bg-[#25d366] px-5 py-3 text-[15px] font-bold tracking-[-0.01em] text-[#052e16] shadow-[0_1px_3px_rgba(5,46,22,0.14)] transition-all duration-150 hover:bg-[#1ec85c] hover:shadow-[0_4px_14px_rgba(37,211,102,0.28)] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b1f3a] focus-visible:ring-offset-2";

  const glyphSize = variant === "compact" ? "h-4 w-4 shrink-0" : "h-[18px] w-[18px] shrink-0";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={`${baseStyles} ${className}`.trim()}
    >
      <WhatsAppGlyph className={glyphSize} />
      <span>{label}</span>
    </a>
  );
}
