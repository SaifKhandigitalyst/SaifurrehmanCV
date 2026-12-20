"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { ORDER_FORM_SERVICES, whatsappLink } from "@/data/services";
import { WhatsAppGlyph } from "./WhatsAppGlyph";

interface OrderFormProps {
  defaultService?: string;
  sourcePage: string;
  heading?: string;
  subheading?: string;
}

export function OrderForm({
  defaultService = "CV Basic (Fresh / Student)",
  sourcePage,
  heading = "Order Now — Quick Request Form",
  subheading = "Enter your name, WhatsApp number, and service below. Do not upload documents here — you will share files directly on WhatsApp.",
}: OrderFormProps) {
  const [name, setName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [service, setService] = useState(defaultService);
  const [details, setDetails] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<{
    service: string;
    price: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmedName = name.trim();
    const cleanedWa = whatsapp.replace(/[^\d+]/g, "");

    if (trimmedName.length < 2) {
      setError("Please enter your full name (minimum 2 characters).");
      return;
    }
    if (!/^(\+?92|0)?3\d{9}$/.test(cleanedWa) && !/^\+?\d{10,15}$/.test(cleanedWa)) {
      setError(
        "Please enter a valid WhatsApp number (e.g. 0300 1234567 or +923001234567)."
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          whatsapp: whatsapp.trim(),
          service,
          sourcePage,
          details: details.trim(),
          channel: "form",
          website,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        error?: string;
        service?: string;
        price?: string;
      };
      if (!res.ok || !data.ok) {
        setError(
          data.error ||
            "Could not submit right now. Please message directly on WhatsApp 0347 9007473."
        );
      } else {
        setSuccess({
          service: data.service || service,
          price: data.price || "",
        });
      }
    } catch {
      setError(
        "Network error. Please message directly on WhatsApp 0347 9007473."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const continueUrl = whatsappLink(
    `Hello, I just submitted an order request on saifurrehman.cv.\nName: ${name}\nService: ${service}${details ? `\nDetails: ${details}` : ""}`
  );

  return (
    <section
      id="order-form"
      className="scroll-mt-20 border-t-2 border-[#0b1f3a] bg-white p-6 sm:p-8"
      aria-labelledby="order-form-heading"
    >
      <h2 id="order-form-heading" className="fluid-h2 text-[#0b1f3a]">
        {heading}
      </h2>
      <p className="mt-2 text-sm text-[#4b5563] sm:text-base">{subheading}</p>

      {success ? (
        <div className="mt-6 border-l-4 border-[#15803d] bg-[#f0fdf4] p-5">
          <div className="flex items-start gap-3">
            <CheckCircle2
              className="mt-0.5 h-6 w-6 shrink-0 text-[#15803d]"
              aria-hidden="true"
            />
            <div>
              <p className="text-base font-bold text-[#0b1f3a]">
                Request received for {success.service}
                {success.price ? ` (${success.price})` : ""}.
              </p>
              <p className="mt-1 text-sm text-[#374151]">
                Click the button below to share your existing CV or job/admission
                details on WhatsApp so we can begin right away.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a
                  href={continueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-[6px] border border-[#16a34a] bg-[#25d366] px-5 py-2.5 text-sm font-bold tracking-[-0.01em] text-[#052e16] shadow-[0_1px_2px_rgba(5,46,22,0.12)] transition-all duration-150 hover:bg-[#1ec85c] hover:shadow-[0_3px_10px_rgba(37,211,102,0.28)] active:translate-y-[1px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b1f3a] focus-visible:ring-offset-2"
                >
                  <WhatsAppGlyph className="h-[18px] w-[18px] shrink-0" />
                  <span>Continue on WhatsApp (0347 9007473)</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSuccess(null);
                    setDetails("");
                  }}
                  className="rounded border border-[#cbd5e1] bg-white px-4 py-2.5 text-sm font-semibold text-[#0b1f3a] hover:bg-[#f8fafc]"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
          {/* Honeypot field — hidden from humans */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="order-website">Website</label>
            <input
              id="order-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="order-name"
                className="block text-sm font-semibold text-[#0b1f3a]"
              >
                Your Full Name *
              </label>
              <input
                id="order-name"
                name="name"
                type="text"
                required
                placeholder="e.g. Muhammad Bilal"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 w-full rounded-[6px] border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94a3b8]"
              />
            </div>

            <div>
              <label
                htmlFor="order-whatsapp"
                className="block text-sm font-semibold text-[#0b1f3a]"
              >
                WhatsApp Number *
              </label>
              <input
                id="order-whatsapp"
                name="whatsapp"
                type="tel"
                required
                placeholder="e.g. 0300 1234567"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94a3b8]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="order-service"
              className="block text-sm font-semibold text-[#0b1f3a]"
            >
              Service *
            </label>
            <select
              id="order-service"
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-sm text-[#111827]"
            >
              {ORDER_FORM_SERVICES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="order-details"
              className="block text-sm font-semibold text-[#0b1f3a]"
            >
              Brief Details (Optional — target job, deadline, or city)
            </label>
            <textarea
              id="order-details"
              name="details"
              rows={3}
              placeholder="e.g. Need a fresh BBA graduate CV, or applying for a KPPSC Lecturer post."
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              className="mt-1.5 w-full rounded-[6px] border border-[#cbd5e1] bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-[#94a3b8]"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg border border-[#fecaca] bg-[#fef2f2] px-3.5 py-2.5 text-sm font-medium text-[#991b1b]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center rounded bg-[#614ce1] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4f3cc9] disabled:opacity-60"
            >
              <span>{submitting ? "Submitting..." : "Submit Order Request"}</span>
            </button>
            <p className="text-xs text-[#4b5563]">
              Payment confirmed on WhatsApp after reviewing scope. No documents
              stored on this site.
            </p>
          </div>
        </form>
      )}
    </section>
  );
}
