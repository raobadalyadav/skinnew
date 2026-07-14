import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import Script from "next/script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Shrishti's Aesthetics | Nurse-Led Clinic in Milton Keynes",
  description: "Premium nurse-led aesthetic clinic in Central Milton Keynes. Led by Georgina Sexton, specialising in natural, full-face rejuvenation and clinical precision.",
  keywords: ["Aesthetics Milton Keynes", "Lip fillers", "Skin rejuvenation", "Nurse-led clinic", "Georgina Sexton", "Face treatments"],
  authors: [{ name: "Georgina Sexton" }],
  openGraph: {
    title: "Shrishti's Aesthetics | Premium Clinic",
    description: "Nurse-led aesthetic clinic in Central Milton Keynes. Specialising in natural, full-face rejuvenation.",
    url: "https://shrishtisaesthetics.com",
    siteName: "Shrishti's Aesthetics",
    images: [
      {
        url: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1200&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Shrishti's Aesthetics Clinic",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shrishti's Aesthetics",
    description: "Premium nurse-led aesthetic clinic in Central Milton Keynes.",
    images: ["https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?q=80&w=1200&auto=format&fit=crop"],
  },
  other: {
    "geo.region": "GB-BKM",
    "geo.placename": "Milton Keynes",
    "geo.position": "52.0406;-0.7594",
    "ICBM": "52.0406, -0.7594"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en" suppressHydrationWarning={true}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          {children}
        </Providers>
        <Script
          id="schema-clinic"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "MedicalClinic",
              "name": "Shrishti's Aesthetics",
              "founder": {
                "@type": "Person",
                "name": "Georgina Sexton"
              },
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "851 South Fifth Street, Fortuna House",
                "addressLocality": "Milton Keynes",
                "postalCode": "MK9 2PQ",
                "addressCountry": "UK"
              },
              "telephone": "01308 040 331",
              "email": "INFO@SHRISHTISAESTHETICS.COM",
              "url": "https://shrishtisaesthetics.com",
              "openingHoursSpecification": [
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  "opens": "10:00",
                  "closes": "18:00"
                },
                {
                  "@type": "OpeningHoursSpecification",
                  "dayOfWeek": "Saturday",
                  "opens": "11:00",
                  "closes": "15:00"
                }
              ]
            })
          }}
        />
      </body>
    </html>
  );
}
