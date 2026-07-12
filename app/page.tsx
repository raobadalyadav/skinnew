import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SignatureSection from "@/components/SignatureSection";
import TestimonialSection from "@/components/TestimonialSection";
import FounderSection from "@/components/FounderSection";
import ProcessSection from "@/components/ProcessSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      <SignatureSection />
      <TestimonialSection />
      <FounderSection />
      <ProcessSection />
      <Footer />
    </main>
  );
}
