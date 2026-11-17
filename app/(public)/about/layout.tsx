import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Skins By Srishti | Premium Aesthetics in Delhi NCR",
  description: "Learn about Skins By Srishti, India's first premium clinic-free, at-home cosmetology brand in Delhi NCR offering non-invasive, evidence-based aesthetic treatments.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
