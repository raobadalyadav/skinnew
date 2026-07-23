import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meet the Founder | Skins By Srishti",
  description: "Read the professional journey of Srishti, how she overcame PCOD, and her mission to revolutionize holistic aesthetics and wellness in India.",
  alternates: {
    canonical: "/founder",
  },
};

export default function FounderLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
