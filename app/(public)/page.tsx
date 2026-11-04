import Hero from "@/components/Hero";
import SignatureSection from "@/components/SignatureSection";
import FounderSection from "@/components/FounderSection";
import NewsSection from "@/components/News";
import YourMoveBanner from "@/components/YourMoveBanner";
import StatsBar from "@/components/StatusBar";
import TransFormation from "@/components/TransFormation";
import ConsultationFee from "@/components/ConsultationFee";
import { Metadata } from "next";
import { SeoContent, seoMetadata } from "@/lib/seo";
import { SITE_FLAGS } from "@/lib/site-flags";

export const metadata: Metadata = seoMetadata("/");

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <Hero />
      {SITE_FLAGS.home.signatureSection && <SignatureSection />}
      {SITE_FLAGS.home.transformations && <TransFormation />}
      {SITE_FLAGS.home.consultationFee && <ConsultationFee />}
      <StatsBar />
      {SITE_FLAGS.home.pressLogos && <NewsSection />}
      {SITE_FLAGS.home.moveBanner && <YourMoveBanner />}
      <FounderSection />

      <SeoContent path="/" />
    </main>
  );
}
