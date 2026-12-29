import type { Metadata } from "next";
import { Bodoni_Moda, EB_Garamond, Jost, Mrs_Saint_Delafield } from "next/font/google";
import Script from "next/script";
import Header from "@/components/v2/Header";
import Footer from "@/components/v2/Footer";

// Public website (v2 design), now the live site and open to search engines.

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], variable: "--v2-bodoni" });
const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--v2-garamond" });
const jost = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--v2-jost" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--v2-script" });

export const metadata: Metadata = {
  title: { default: "Skins by Srishti — At-Home Clinical Aesthetics in Delhi NCR", template: "%s | Skins by Srishti" },
  description: "Non-invasive regenerative aesthetics for skin, hair and body — delivered at home across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.",
  // "./" resolves to each page's own path on metadataBase, without query strings
  alternates: { canonical: "./" },
  icons: { icon: "/favicon.svg" },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${bodoni.variable} ${garamond.variable} ${jost.variable} ${script.variable} min-h-screen w-full bg-cream font-garamond text-ink antialiased`}>
      <Header />
      {children}
      <Footer />
      {/* Microsoft Clarity: public pages only, so session recordings never capture client data in /wp-admin */}
      <Script id="microsoft-clarity" strategy="afterInteractive">
        {`
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "zsuozmlh5k");
        `}
      </Script>
    </div>
  );
}