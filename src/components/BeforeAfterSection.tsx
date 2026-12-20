import { BEFORE_AFTER_SAMPLE } from "@/data/samples";
import { WhatsAppButton } from "./WhatsAppButton";

export function BeforeAfterSection({ sourcePage = "/" }: { sourcePage?: string }) {
  const { beforeText, beforeWeaknesses, afterStructured, afterChanges } =
    BEFORE_AFTER_SAMPLE;

  return (
    <section
      aria-labelledby="before-after-heading"
      className="border-t border-b border-[#cbd5e1] bg-white px-5 py-8 sm:px-8"
    >
      <div className="max-w-3xl">
        <h2 id="before-after-heading" className="fluid-h2 text-[#0b1f3a]">
          Same Facts, Clearer Structure — Weak Draft vs. Redesigned CV
        </h2>
        <p className="mt-2 text-sm text-[#4b5563] sm:text-base">
          Both versions represent the same fictional applicant (Ahmed Raza — SAMPLE)
          with identical background details. No degrees or roles were added — only
          the writing, hierarchy, and ATS readability were rebuilt.
        </p>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* BEFORE */}
        <div className="border-t-2 border-[#991b1b] border-x border-b border-x-[#e2e8f0] border-b-[#e2e8f0] bg-[#faf9f6] p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#e2e8f0] pb-3">
            <span className="text-sm font-bold text-[#991b1b]">
              BEFORE — Typical Unstructured Draft
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-[#4b5563]">
              [SAMPLE · Fictional]
            </span>
          </div>
          <pre className="mt-4 overflow-x-auto whitespace-pre-wrap border border-[#e2e8f0] bg-white p-4 font-mono text-xs leading-relaxed text-[#374151]">
            {beforeText}
          </pre>
          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#991b1b]">
              Common Weaknesses
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-[#4b5563]">
              {beforeWeaknesses.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* AFTER */}
        <div className="border-t-2 border-[#15803d] border-x border-b border-x-[#cbd5e1] border-b-[#cbd5e1] bg-white p-5">
          <div className="flex items-center justify-between gap-2 border-b border-[#e2e8f0] pb-3">
            <span className="text-sm font-bold text-[#15803d]">
              AFTER — Clean, ATS-Readable Redesign
            </span>
            <span className="font-mono text-[11px] font-bold uppercase tracking-wide text-[#0b1f3a]">
              [SAMPLE · Fictional]
            </span>
          </div>

          <div className="mt-4 border border-[#e2e8f0] bg-[#faf9f6] p-4 text-xs leading-relaxed text-[#111827]">
            <p className="text-base font-extrabold text-[#0b1f3a]">
              {afterStructured.name}
            </p>
            <p className="font-semibold text-[#614ce1]">
              {afterStructured.roleLine}
            </p>
            <p className="text-[#4b5563]">{afterStructured.contactLine}</p>

            <p className="mt-3 font-bold uppercase tracking-wider text-[#0b1f3a]">
              Summary
            </p>
            <p className="mt-1 text-[#374151]">{afterStructured.summary}</p>

            <p className="mt-3 font-bold uppercase tracking-wider text-[#0b1f3a]">
              Experience (Fictional Sample)
            </p>
            {afterStructured.experience.map((exp) => (
              <div key={exp.title} className="mt-1.5">
                <p className="font-semibold text-[#0b1f3a]">{exp.title}</p>
                <ul className="ml-4 list-disc text-[#374151]">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}

            <p className="mt-3 font-bold uppercase tracking-wider text-[#0b1f3a]">
              Education
            </p>
            <p className="mt-1 text-[#374151]">{afterStructured.education}</p>

            <p className="mt-3 font-bold uppercase tracking-wider text-[#0b1f3a]">
              Skills
            </p>
            <p className="mt-1 text-[#374151]">{afterStructured.skills}</p>
          </div>

          <div className="mt-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#15803d]">
              What Changed
            </p>
            <ul className="mt-2 space-y-1.5 text-sm text-[#374151]">
              {afterChanges.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e2e8f0] pt-5">
        <p className="text-sm font-medium text-[#4b5563]">
          Already have a CV? Send it on WhatsApp and we will rebuild it with
          the same clarity and role focus.
        </p>
        <WhatsAppButton
          prefill="Hello, I would like my existing CV redesigned in the Before/After style. Sharing my current CV now."
          label="Redesign My Existing CV"
          serviceName="Before/After CV Redesign"
          sourcePage={sourcePage}
        />
      </div>
    </section>
  );
}
