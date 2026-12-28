import type { Metadata } from "next";
import "./globals.css";
import "./arovia-catalog.css";
import "./admin/admin.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined);
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "OnlineStore",
      "@id": siteUrl ? `${siteUrl}/#store` : undefined,
      name: "Riheti — Maison de Parfum",
      description: "Boutique de parfums pour femme, homme et tous les styles au Maroc.",
      telephone: "+212664838263",
      priceRange: "24–49 MAD",
      currenciesAccepted: "MAD",
      paymentAccepted: "Cash",
      areaServed: { "@type": "Country", name: "Morocco" },
      availableLanguage: ["Arabic", "French"],
      url: siteUrl
    },
    {
      "@type": "WebSite",
      "@id": siteUrl ? `${siteUrl}/#website` : undefined,
      name: "Riheti",
      url: siteUrl,
      inLanguage: ["ar-MA", "fr-MA"],
      publisher: { "@id": siteUrl ? `${siteUrl}/#store` : undefined }
    }
  ]
};

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: {
    default: "Riheti — Parfums Élégants au Maroc | Maison de Parfum",
    template: "%s | Riheti"
  },
  description:
    "Découvrez Riheti, votre boutique de parfums au Maroc. Parfums pour femme, homme et mixtes en 20 ml, 30 ml et 50 ml. Choisissez votre fragrance et commandez facilement sur WhatsApp.",
  applicationName: "Riheti — Maison de Parfum",
  keywords: [
    "parfum Maroc", "acheter parfum Maroc", "parfum femme Maroc",
    "parfum homme Maroc", "parfum mixte", "parfum oriental",
    "eau de parfum", "Riheti", "عطور المغرب", "عطور نسائية",
    "عطور رجالية", "شراء العطور"
  ],
  category: "shopping",
  openGraph: {
    type: "website",
    siteName: "Riheti — Maison de Parfum",
    title: "Riheti — Parfums Élégants au Maroc",
    description:
      "Explorez une collection de parfums pour femme, homme et tous les styles. Trouvez votre signature olfactive et commandez sur WhatsApp.",
    locale: "fr_MA",
    alternateLocale: ["ar_MA"],
    url: siteUrl
  },
  twitter: {
    card: "summary_large_image",
    title: "Riheti — Parfums Élégants au Maroc",
    description:
      "Découvrez votre prochain parfum préféré. Collection femme, homme, oriental et mixte au Maroc."
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
