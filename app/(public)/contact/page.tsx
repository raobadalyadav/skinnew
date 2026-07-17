import BookConsultation from "@/components/BookConsultation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Skins by Srishti",
  description: "Reach out to our concierge team to begin your journey with Skins by Srishti in Delhi NCR.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-12 text-center">
        <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 tracking-tight">
          Contact <span className="italic text-muted-foreground">Us.</span>
        </h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto font-light">
          Have a question about our treatments or ready to begin your journey? Reach out to our concierge team.
        </p>
      </div>
      
      <BookConsultation />
    </main>
  );
}
