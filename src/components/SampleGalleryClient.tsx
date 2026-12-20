"use client";

import { useEffect, useRef, useState } from "react";
import { ZoomIn, X } from "lucide-react";
import {
  AUDIENCE_FILTERS,
  CV_SAMPLES,
  CvSample,
  STYLE_FILTERS,
} from "@/data/samples";
import { WhatsAppButton } from "./WhatsAppButton";

export function SampleGalleryClient() {
  const [audience, setAudience] = useState<string>("all");
  const [styleFilter, setStyleFilter] = useState<string>("all");
  const [zoomSample, setZoomSample] = useState<CvSample | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const filtered = CV_SAMPLES.filter((s) => {
    const matchAudience = audience === "all" || s.audienceFilter === audience;
    const matchStyle =
      styleFilter === "all" || s.styleFilters.includes(styleFilter);
    return matchAudience && matchStyle;
  });

  useEffect(() => {
    if (!zoomSample) return;
    closeBtnRef.current?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setZoomSample(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomSample]);

  function closeModal() {
    setZoomSample(null);
    triggerRef.current?.focus();
  }

  return (
    <div>
      {/* Filters */}
      <div className="border-t-2 border-[#0b1f3a] border-b border-[#e2e8f0] bg-white p-5 sm:p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#4b5563]">
            Filter by Role / Category
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Filter samples by role">
            {AUDIENCE_FILTERS.map((f) => {
              const active = audience === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setAudience(f.id)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? "border-[#614ce1] bg-[#614ce1] text-white"
                      : "border-[#e2e8f0] bg-[#faf9f6] text-[#0b1f3a] hover:border-[#614ce1]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 border-t border-[#e2e8f0] pt-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#4b5563]">
            Filter by Layout Style
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Filter samples by style">
            <button
              type="button"
              onClick={() => setStyleFilter("all")}
              aria-pressed={styleFilter === "all"}
              className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                styleFilter === "all"
                  ? "border-[#0b1f3a] bg-[#0b1f3a] text-white"
                  : "border-[#e2e8f0] bg-white text-[#0b1f3a] hover:border-[#0b1f3a]"
              }`}
            >
              All Styles
            </button>
            {STYLE_FILTERS.map((st) => {
              const active = styleFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStyleFilter(st)}
                  aria-pressed={active}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "border-[#0b1f3a] bg-[#0b1f3a] text-white"
                      : "border-[#e2e8f0] bg-white text-[#0b1f3a] hover:border-[#0b1f3a]"
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-4 text-sm font-medium text-[#4b5563]"
        >
          Showing {filtered.length} of {CV_SAMPLES.length} original CV samples
          (all fictional data).
        </p>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 border border-[#cbd5e1] bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#0b1f3a]">
            Don&apos;t see your exact field?
          </p>
          <p className="mt-2 text-sm text-[#4b5563]">
            Tell us your field and target role on WhatsApp — we will recommend
            the right CV layout for you.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setAudience("all");
                setStyleFilter("all");
              }}
              className="rounded-lg border border-[#e2e8f0] bg-white px-4 py-2.5 text-sm font-semibold text-[#0b1f3a] hover:bg-[#faf9f6]"
            >
              Reset Filters
            </button>
            <WhatsAppButton
              prefill="Hello, I need a CV sample and format recommendation for my field."
              label="WhatsApp par Field Batayen"
              serviceName="Sample Filter Help"
              sourcePage="/cv-samples/"
            />
          </div>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sample, index) => (
            <article
              key={sample.id}
              className="flex flex-col border border-[#cbd5e1] bg-white"
            >
              <div className="relative bg-[#f8fafc] p-3">
                <button
                  type="button"
                  onClick={(e) => {
                    triggerRef.current = e.currentTarget;
                    setZoomSample(sample);
                  }}
                  className="group relative block w-full border border-[#e2e8f0] bg-white text-left"
                  aria-label={`Zoom — view full size: ${sample.title}`}
                >
                  <img
                    src={sample.previewImage}
                    alt={sample.previewAlt}
                    width={800}
                    height={1131}
                    loading={index < 3 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    decoding={index < 3 ? "sync" : "async"}
                    className="h-auto w-full object-cover transition-transform duration-200 group-hover:scale-[1.015]"
                  />
                  <span className="mt-2 inline-flex w-full items-center justify-center gap-1.5 border-t border-[#e2e8f0] bg-[#faf9f6] py-2 text-xs font-semibold text-[#0b1f3a] group-hover:text-[#614ce1]">
                    <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zoom — View Full Size</span>
                  </span>
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#614ce1]">
                      SAMPLE — Fictional data
                    </span>
                    <span className="text-xs font-medium text-[#4b5563]">
                      {sample.pages === "two" ? "2 Pages" : "1 Page A4"}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0b1f3a]">
                    {sample.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#4b5563]">
                    Target role: {sample.targetRole}
                  </p>
                  <p className="mt-2 text-xs font-medium text-[#4b5563]">
                    {sample.audienceFilter} · {sample.styleFilters.join(" · ")}
                  </p>
                </div>

                <div className="mt-5">
                  <WhatsAppButton
                    prefill={`Hello, I would like my CV designed in this style: ${sample.title.replace(" — ", " ")} sample. Sharing my details now.`}
                    label="Order This Style"
                    serviceName={`Sample Order: ${sample.title}`}
                    sourcePage="/cv-samples/"
                    className="w-full text-sm"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Trust note under grid */}
      <p className="mt-8 border-l-2 border-[#0b1f3a] bg-white p-4 text-sm leading-relaxed text-[#4b5563]">
        <strong className="text-[#0b1f3a]">Honesty &amp; Privacy Note:</strong>{" "}
        These samples are shown for layout and writing quality only. All names
        and details are fictional. We never display real client CVs without
        permission, never add fabricated degrees or experience, and operate
        strictly as a private CV service — not a government department,
        university, or testing body.
      </p>

      {/* Lightbox Modal */}
      {zoomSample && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="zoom-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1f3a]/80 p-3 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden border border-[#cbd5e1] bg-white">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] px-4 py-3 sm:px-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#614ce1]">
                  SAMPLE — Fictional data
                </p>
                <h3
                  id="zoom-modal-title"
                  className="text-base font-bold text-[#0b1f3a] sm:text-lg"
                >
                  {zoomSample.title} — {zoomSample.targetRole}
                </h3>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeModal}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#e2e8f0] px-3 py-1.5 text-sm font-semibold text-[#0b1f3a] hover:bg-[#faf9f6]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Close</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto bg-[#f8fafc] p-4 sm:p-6">
              <img
                src={zoomSample.zoomImage}
                alt={zoomSample.previewAlt}
                width={1600}
                height={2263}
                className="mx-auto h-auto w-full max-w-2xl rounded-lg border border-[#e2e8f0] bg-white shadow-sm"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-[#e2e8f0] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <p className="text-xs text-[#4b5563]">
                {zoomSample.audienceFilter} · {zoomSample.styleFilters.join(" · ")}
              </p>
              <WhatsAppButton
                prefill={`Hello, I would like my CV designed in this style: ${zoomSample.title.replace(" — ", " ")} sample. Sharing my details now.`}
                label="Order This Style"
                serviceName={`Sample Zoom Order: ${zoomSample.title}`}
                sourcePage="/cv-samples/"
                variant="compact"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
