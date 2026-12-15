import Hero from "@/components/Hero";
import SignatureSection from "@/components/SignatureSection";
import FounderSection from "@/components/FounderSection";
import NewsSection from "@/components/News";
import YourMoveBanner from "@/components/YourMoveBanner";
import StatsBar from "@/components/StatusBar";
import TransFormation from "@/components/TransFormation";
import { Metadata } from "next";
import { SeoContent, seoMetadata } from "@/lib/seo";

export const metadata: Metadata = seoMetadata("/");

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <Hero />
      <SignatureSection />
      <TransFormation />
      <StatsBar />
      <NewsSection />
      <YourMoveBanner />
      <FounderSection />

      <SeoContent path="/" />
    </main>
  );
}
