import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { SITE_CONFIG } from "@/data/services";
import { buildOrganizationSchema } from "@/lib/schema";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-ui",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.domain),
  title: {
    default: "CV Writing & Online Apply Service in Pakistan — saifurrehman.cv",
    template: "%s | saifurrehman.cv",
  },
  description:
    "Human-written CV writing (Rs 499–3,999), ATS & Europass CVs, and government/private online apply service (Rs 249–399) across Pakistan. WhatsApp 0347 9007473.",
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "saifurrehman.cv",
    images: [
      {
        url: "/images/og-saifurrehman-cv.webp",
        width: 1200,
        height: 630,
        alt: "saifurrehman.cv — CV Writing & Online Apply Service in Pakistan",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og-saifurrehman-cv.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgSchema = buildOrganizationSchema();

  return (
    <html lang="en" className={`${plusJakarta.variable} ${fraunces.variable}`}>
      <body className="min-h-screen flex flex-col antialiased pb-24 md:pb-0">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <StickyMobileBar />
      </body>
    </html>
  );
}
