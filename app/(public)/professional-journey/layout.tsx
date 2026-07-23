import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Journey | Skins By Srishti",
  description: "Explore the professional journey of Srishti, along with our mission and vision for holistic aesthetics and wellness.",
  alternates: {
    canonical: "/professional-journey",
  },
};

export default function ProfessionalJourneyLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
