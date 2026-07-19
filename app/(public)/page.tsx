import Hero from "@/components/Hero";
import SignatureSection from "@/components/SignatureSection";
import FounderSection from "@/components/FounderSection";
import NewsSection from "@/components/News";
import YourMoveBanner from "@/components/YourMoveBanner";
import StatsBar from "@/components/StatusBar";
import TransFormation from "@/components/TransFormation";
import BookConsultation from "@/components/BookConsultation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Skins By Srishti | India's First Vegan Stem Cell Aesthetics",
  description: "Experience premium, clinic-free, at-home cosmetology and wellness in Delhi NCR. Non-invasive, science-backed skin, hair, and body treatments by Srishti.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <Hero />
      <SignatureSection />
      <StatsBar />
      <FounderSection />
      <TransFormation />
      <BookConsultation />
      <NewsSection />
      <YourMoveBanner />

      {/* ── SEO Content Block (Hidden from UI, visible to crawlers) ── */}
      <section className="sr-only">
        <div>
          <p>
            Welcome to Skins by Srishti, your premier destination for <strong>At-Home Clinical Aesthetics</strong> in Delhi NCR. Founded by certified cosmetologist Srishti, our brand redefines the modern beauty experience by bringing advanced, clinic-grade procedures directly to the comfort and privacy of your home. We understand that our discerning clients—ranging from corporate leaders to celebrities—require highly effective, science-backed treatments without the hassle of clinic wait times.
          </p>
          <p>
            As India's first aesthetics brand to introduce Vegan Stem Cell and Vegetable Placenta therapy, we are at the forefront of regenerative wellness. Our comprehensive suite of non-invasive therapies includes cutting-edge IV drips for cellular repair, High-Intensity Focused Ultrasound (HIFU) for non-surgical face and neck lifting, and targeted Growth Factor Concentrate (GFC) protocols for evidence-based hair restoration. By combining these innovative modalities with custom amino acid supplementation and laser therapies, we ensure transformative results that enhance your natural beauty from the inside out.
          </p>
          <p>
            Whether your goal is targeted fat loss through lipolytic injectables, achieving a flawless complexion with carbon laser therapy, or systemic revitalization via anti-ageing IV drips, Skins by Srishti provides a holistic, wellness-first approach. Every treatment is designed with precision, utilizing medical-grade protocols that require zero incisions and minimal downtime. Experience the future of personalized, at-home clinical aesthetics and embark on a journey toward refined, ageless radiance today.
          </p>
        </div>
      </section>
    </main>
  );
}
