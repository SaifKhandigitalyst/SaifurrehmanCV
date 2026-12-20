import { FaqItem, buildFaqSchema } from "@/lib/schema";

export function FaqSection({
  heading = "Frequently Asked Questions",
  faqs,
}: {
  heading?: string;
  faqs: FaqItem[];
}) {
  const faqSchema = buildFaqSchema(faqs);

  return (
    <section aria-labelledby="faq-heading" className="space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <h2 id="faq-heading" className="fluid-h2 text-[#0b1f3a]">
        {heading}
      </h2>
      <div className="divide-y divide-[#e2e8f0] border-t-2 border-[#0b1f3a] border-b border-[#e2e8f0] bg-white">
        {faqs.map((faq) => (
          <div key={faq.question} className="p-5 sm:p-6">
            <h3 className="text-base font-bold text-[#0b1f3a] sm:text-lg">
              {faq.question}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#374151] sm:text-base">
              {faq.answer}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
