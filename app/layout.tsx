import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import WhatsAppButton from "@/components/WhatsAppButton";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Antalya Spor Salonu - EnerGyM | Kepez Fitness & Vücut Geliştirme",
  description: "Antalya Kepez Masadağı bölgesinde profesyonel spor salonu. Fitness, Cardio, Personal Training ve Vücut Geliştirme hizmetleri. Hemen fiyat bilgisi alın.",
  keywords: "Antalya spor salonu, Kepez fitness, Masadağı gym, Antalya vücut geliştirme, özel ders, personal trainer",
  openGraph: {
    title: "EnerGyM - Masadağı'nın En Yüksek Enerjisi",
    description: "Profesyonel ekipmanlar ve uzman eğitmenlerle hedeflerinize ulaşın.",
    url: "https://energym.com.tr", // Placeholder
    siteName: config.business.name,
    locale: "tr_TR",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ExerciseGym",
  "name": config.business.name,
  "image": "https://energym.com.tr/images/hero-bg.jpg", // Placeholder domain
  "telephone": config.business.phone,
  "url": "https://energym.com.tr",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Çankaya Mah. Barış Manço Blv. Topçuoğlu Park Evleri Sitesi No:207",
    "addressLocality": "Kepez",
    "addressRegion": "Antalya",
    "postalCode": "07090", // Approx
    "addressCountry": "TR"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "36.9378291",
    "longitude": "30.6774265"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday"
    ],
    "opens": "09:00",
    "closes": "23:00"
  },
  "priceRange": "₺₺"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <body className={`${outfit.variable} antialiased bg-neutral-900 text-white selection:bg-[var(--color-neon)] selection:text-neutral-900`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Preloader />
        <SmoothScroll />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
