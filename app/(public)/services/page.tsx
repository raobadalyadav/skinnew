import { Metadata } from "next";
import { SeoContent, seoMetadata } from "@/lib/seo";
import ServicesClientView from "./ServicesClientView";

export const metadata: Metadata = seoMetadata("/services");

export default function ServicesPage() {
  return (
    <>
      <ServicesClientView />
      <SeoContent path="/services" />
    </>
  );
}
