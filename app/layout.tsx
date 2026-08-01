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
  metadataBase: new URL("https://www.skinsbysrishti.com"),
  title: "Srishti Cosmetologist | Non Invasive Cosmetology",
  description: "Skins By Srishti: Premium clinic-free, at-home cosmetology brand in Delhi NCR.",
  keywords: ["Aesthetics Delhi NCR", "Cosmetologist", "Skin rejuvenation", "Srishti", "Face treatments"],
  authors: [{ name: "Srishti" }],
  openGraph: {
    title: "Srishti Cosmetologist | Skins by Srishti",
    description: "Premium clinic-free, at-home cosmetology brand in Delhi NCR.",
    url: "https://www.skinsbysrishti.com",
    siteName: "Skins by Srishti",
    images: [
      {
        url: "https://www.skinsbysrishti.com/_next/image?url=%2FLogonew.png&w=828&q=75",
        width: 1200,
        height: 630,
        alt: "Skins by Srishti",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Srishti Cosmetologist",
    description: "Premium clinic-free, at-home cosmetology brand in Delhi NCR.",
    images: ["https://www.skinsbysrishti.com/_next/image?url=%2FLogonew.png&w=828&q=75"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  verification: {
    google: "9rPYSg0tnX7ebKTlGJihG0RkDPSgSKjo_xOVytV6eWo",
  },

  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Noida",
    "geo.position": "28.5355;77.3910",
    "ICBM": "28.5355, 77.3910"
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
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-5HGDR9BC');
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe 
            src="https://www.googletagmanager.com/ns.html?id=GTM-5HGDR9BC"
            height="0" 
            width="0" 
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        {/* Google tag (gtag.js) */}
        <Script 
          src="https://www.googletagmanager.com/gtag/js?id=G-R8E7K6FJ9H" 
          strategy="afterInteractive" 
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-R8E7K6FJ9H');
          `}
        </Script>
        
        <Providers>
          {children}
        </Providers>
        <Script
          id="schema-local-business"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              "name": "Srishti Cosmetologist",
              "image": "https://www.skinsbysrishti.com/_next/image?url=%2FLogonew.png&w=828&q=75",
              "@id": "",
              "url": "https://www.skinsbysrishti.com/",
              "telephone": "+91 97735 79126",
              "priceRange": "000",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Noida",
                "addressLocality": "Noida",
                "postalCode": "201301",
                "addressCountry": "IN"
              },
              "geo": {
                "@type": "GeoCoordinates",
                "latitude": 28.5355,
                "longitude": 77.3910
              },
              "openingHoursSpecification": {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                  "Saturday",
                  "Sunday"
                ],
                "opens": "00:00",
                "closes": "23:59"
              },
              "sameAs": [
                "https://www.instagram.com/skinsbysrishti/",
                "https://www.youtube.com/@SkinsbySrishti",
                "https://www.linkedin.com/company/skins-by-srishti/",
                "https://www.skinsbysrishti.com/"
              ] 
            })
          }}
        />

        <Script
          id="schema-person"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org/",
              "@type": "Person",
              "name": "Srishti Cosmetologist",
              "url": "https://www.skinsbysrishti.com",
              "image": "https://www.skinsbysrishti.com/_next/image?url=%2Faboutimages.png&w=1080&q=75",
              "sameAs": [
                "https://www.instagram.com/skinsbysrishti/",
                "https://www.youtube.com/@SkinsbySrishti",
                "https://www.linkedin.com/company/skins-by-srishti/",
                "https://www.skinsbysrishti.com/"
              ],
              "jobTitle": "Srishti non invasive cosmetologist",
              "worksFor": {
                "@type": "Organization",
                "name": "Skins by Srishti"
              }  
            })
          }}
        />

        <Script
          id="schema-blog"
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BlogPosting",
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": "https://www.skinsbysrishti.com"
              },
              "headline": "Srishti non invasive cosmetologist",
              "description": "Skins By Srishti: 30 target keywords across four buckets — at-home differentiator, city+treatment local intent, signature/branded treatments, and bottom-funnel cost/booking terms — to drive calls, clicks, and leads for this clinic-free, at-home cosmetology brand.",
              "image": "https://www.skinsbysrishti.com/_next/image?url=%2FLogonew.png&w=828&q=75",  
              "author": {
                "@type": "Person",
                "name": "Srishti",
                "url": "https://www.skinsbysrishti.com/blog"
              },  
              "publisher": {
                "@type": "Organization",
                "name": "",
                "logo": {
                  "@type": "ImageObject",
                  "url": ""
                }
              },
              "datePublished": ""
            })
          }}
        />
      </body>
    </html>
  );
}
