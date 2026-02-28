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
    url: "https://energym.tr",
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
  "@graph": [
    {
      "@type": "ExerciseGym",
      "@id": "https://energym.tr/#gym",
      "name": config.business.name,
      "image": "https://energym.tr/images/hero-bg.jpg",
      "telephone": config.business.phone,
      "url": "https://energym.tr",
      "logo": "https://energym.tr/icon.svg",
      "description": "Antalya Kepez Masadağı bölgesinde profesyonel spor salonu. Fitness, Cardio, Personal Training ve Vücut Geliştirme hizmetleri.",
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
      "priceRange": "₺₺",
      "sameAs": [
        config.business.instagramLink
      ],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "reviewCount": "128",
        "bestRating": "5",
        "worstRating": "1"
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://energym.tr/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "EnerGyM spor salonu çalışma saatleri nedir?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "EnerGyM, Pazartesi'den Cumartesi'ye kadar sabah 09:00 ile akşam 23:00 saatleri arasında hizmet vermektedir."
          }
        },
        {
          "@type": "Question",
          "name": "Özel ders (Personal Training) hizmetiniz var mı?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Evet, uzman eğitmenlerimiz eşliğinde hedeflerinize yönelik birebir Personal Training hizmetimiz bulunmaktadır."
          }
        },
        {
          "@type": "Question",
          "name": "EnerGyM Antalya nerede bulunuyor?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Salonumuz Antalya Kepez ilçesi, Masadağı bölgesinde Barış Manço Bulvarı üzerinde, Topçuoğlu Park Evleri Sitesi'nde merkezi bir konumda yer almaktadır."
          }
        }
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className="dark">
      <body className={`${outfit.variable} antialiased bg-neutral-900 text-white selection:bg-[var(--color-neon)] selection:text-neutral-900 overflow-x-hidden w-full max-w-[100vw]`}>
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
