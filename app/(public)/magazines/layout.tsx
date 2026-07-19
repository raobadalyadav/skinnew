import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Magazines & Press | Skins By Srishti",
  description: "Read about Skins By Srishti in leading magazines and press. Discover how our luxury in-home aesthetics treatments are redefining cosmetology in India.",
  alternates: {
    canonical: "/magazines",
  },
};

export default function MagazinesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
