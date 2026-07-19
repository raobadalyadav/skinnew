import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Treatments & Services | Skins By Srishti",
  description: "Explore our range of premium at-home non-invasive treatments, including Vegan Stem Cell therapy, HIFU, Carbon Laser, and IV Drips in Delhi NCR.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
