import type { Metadata } from "next";
import { Bodoni_Moda, EB_Garamond, Jost, Mrs_Saint_Delafield } from "next/font/google";
import Header from "@/components/v2/Header";
import Footer from "@/components/v2/Footer";
import Interactions from "@/components/v2/Interactions";
import "./v2.css";

// Website v2 (new design), built alongside the live v1 site. Kept out of search
// until it replaces v1, so the two never compete as duplicate content.

const bodoni = Bodoni_Moda({ subsets: ["latin"], weight: ["400", "500"], variable: "--v2-bodoni" });
const garamond = EB_Garamond({ subsets: ["latin"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--v2-garamond" });
const jost = Jost({ subsets: ["latin"], weight: ["400", "500"], variable: "--v2-jost" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--v2-script" });

export const metadata: Metadata = {
  title: { default: "Skins by Srishti — At-Home Clinical Aesthetics in Delhi NCR", template: "%s | Skins by Srishti" },
  description: "Non-invasive regenerative aesthetics for skin, hair and body — delivered at home across Delhi, Noida, Gurgaon, Ghaziabad and Faridabad.",
  robots: { index: false, follow: false },
  icons: { icon: "/v2/favicon.svg" },
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`v2 ${bodoni.variable} ${garamond.variable} ${jost.variable} ${script.variable}`}>
      <Header />
      {children}
      <Footer />
      <Interactions />
    </div>
  );
}
