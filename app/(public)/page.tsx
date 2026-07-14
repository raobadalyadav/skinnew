import Hero from "@/components/Hero";
import SignatureSection from "@/components/SignatureSection";
import FounderSection from "@/components/FounderSection";
import NewsSection from "@/components/News";
import YourMoveBanner from "@/components/YourMoveBanner";
import StatsBar from "@/components/StatusBar";
import TransFormation from "@/components/TransFormation";
export default function Home() {
  return (
    <main className="min-h-screen w-full">
      <Hero />
      <StatsBar />
      <SignatureSection />
      <FounderSection />
      <TransFormation />
      <NewsSection />
      <YourMoveBanner />
    </main>
  );
}
