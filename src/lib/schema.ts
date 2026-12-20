import { SITE_CONFIG } from "@/data/services";

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_CONFIG.domain}/#person`,
        name: "Saif Ur Rehman",
        url: SITE_CONFIG.domain,
        email: SITE_CONFIG.email,
        telephone: SITE_CONFIG.whatsappE164,
        jobTitle: "CV Writer & Online Application Specialist",
        knowsAbout: [
          "CV Writing",
          "ATS Resume Optimisation",
          "Europass CV Format",
          "Pakistan Government Job Applications",
          "University Admission & Scholarship Forms",
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_CONFIG.domain}/#service`,
        name: "saifurrehman.cv — CV Writing & Online Apply Service",
        url: SITE_CONFIG.domain,
        telephone: SITE_CONFIG.whatsappE164,
        email: SITE_CONFIG.email,
        priceRange: "Rs 199 - Rs 3,999",
        areaServed: {
          "@type": "Country",
          name: "Pakistan",
        },
        founder: {
          "@id": `${SITE_CONFIG.domain}/#person`,
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: SITE_CONFIG.whatsappE164,
          availableLanguage: ["English", "Urdu"],
        },
      },
    ],
  };
}

export function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_CONFIG.domain}${item.url}`,
    })),
  };
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildServiceSchema(params: {
  name: string;
  description: string;
  url: string;
  offers: { name: string; price: number }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: params.name,
    description: params.description,
    url: `${SITE_CONFIG.domain}${params.url}`,
    provider: {
      "@id": `${SITE_CONFIG.domain}/#service`,
    },
    areaServed: {
      "@type": "Country",
      name: "Pakistan",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: params.name,
      itemListElement: params.offers.map((offer) => ({
        "@type": "Offer",
        name: offer.name,
        price: offer.price,
        priceCurrency: "PKR",
      })),
    },
  };
}
