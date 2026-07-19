import { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Science | Skins By Srishti",
  description: "Discover the science behind our non-invasive regenerative aesthetics, carbon laser therapy, and vegan stem cell placenta treatments in Delhi NCR.",
  alternates: {
    canonical: "/science",
  },
};

export default function ScienceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
