import { Metadata } from "next";
import { SeoContent, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/science");

export default function ScienceLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <SeoContent path="/science" />
    </>
  );
}
