import type { Metadata } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileOrderBar } from "@/components/layout/MobileOrderBar";
import { BUSINESS, formattedAddress } from "@/lib/utils";

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS.siteUrl),
  title: {
    default: "Ciao Mein — Fresh Cantonese Take-Out in West Lethbridge",
    template: "%s | Ciao Mein",
  },
  description:
    "Family-run Chinese and Cantonese take-out in West Lethbridge. Made to order, no MSG, fresh every time. Order online for pickup or delivery.",
  keywords: [
    "Chinese food Lethbridge",
    "Cantonese Lethbridge",
    "Ciao Mein",
    "West Lethbridge take-out",
    "Chinese delivery Lethbridge",
  ],
  openGraph: {
    type: "website",
    siteName: "Ciao Mein",
    title: "Ciao Mein — Fresh Cantonese Take-Out in West Lethbridge",
    description:
      "Made to order Chinese and Cantonese food. No MSG. Family recipes. Order online for pickup or delivery.",
    url: BUSINESS.siteUrl,
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ciao Mein — Fresh Cantonese Take-Out in West Lethbridge",
    description:
      "Made to order Chinese and Cantonese food. No MSG. Order online for pickup or delivery.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

function RestaurantJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: BUSINESS.name,
    image: `${BUSINESS.siteUrl}/og.jpg`,
    "@id": BUSINESS.siteUrl,
    url: BUSINESS.siteUrl,
    telephone: BUSINESS.phone,
    priceRange: "$$",
    servesCuisine: ["Chinese", "Cantonese"],
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.city,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postal,
      addressCountry: BUSINESS.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 49.6828,
      longitude: -112.8962,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "16:00",
        closes: "20:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.2",
      reviewCount: "200",
    },
    hasMenu: `${BUSINESS.siteUrl}/menu`,
    acceptsReservations: "False",
    sameAs: [BUSINESS.facebook],
    description: `Family-run Chinese and Cantonese take-out at ${formattedAddress()}. Made to order, no MSG.`,
  };
  return (
    <Script
      id="restaurant-jsonld"
      type="application/ld+json"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body className="flex min-h-screen flex-col bg-cream">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1 pb-24 md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileOrderBar />
        <RestaurantJsonLd />
      </body>
    </html>
  );
}
