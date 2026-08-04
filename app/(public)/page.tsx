import Hero from "@/components/Hero";
import SignatureSection from "@/components/SignatureSection";
import FounderSection from "@/components/FounderSection";
import NewsSection from "@/components/News";
import YourMoveBanner from "@/components/YourMoveBanner";
import StatsBar from "@/components/StatusBar";
import TransFormation from "@/components/TransFormation";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "At-Home Skin & Aesthetic Treatments in Delhi NCR | Srishti",
  description: "Clinic-grade skin, face and body treatments delivered at your home across Delhi, Noida and Gurgaon. HIFU, carbon laser and YAG toning by certified cosmetologist.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": "https://www.skinsbysrishti.com/#faq",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is at-home skin treatment?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "At-home skin treatment means professional aesthetic procedures delivered at your residence rather than at a clinic. The practitioner brings the equipment, sets up in a prepared space in your home, performs the treatment and clears everything afterwards. The treatment protocol is the same as it would be in a clinic."
        }
      },
      {
        "@type": "Question",
        "name": "Which areas of Delhi NCR do you cover?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We cover Delhi, Noida, Gurgaon, Ghaziabad and Faridabad. Availability varies by date and location, so message +91 97735 79126 with your area and we will confirm."
        }
      },
      {
        "@type": "Question",
        "name": "Is at-home treatment as effective as a clinic?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "For device-based treatments such as HIFU, carbon laser and Nd:YAG toning, the result depends on the device, the settings and the operator, none of which change with location. What changes is convenience and privacy."
        }
      },
      {
        "@type": "Question",
        "name": "What do I need to prepare at home?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A clean room with space for the equipment, access to a power point, and good lighting. We confirm the specific requirements when your appointment is booked."
        }
      },
      {
        "@type": "Question",
        "name": "How do I book a consultation?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Call or WhatsApp +91 97735 79126, or use the consultation booking page. Consultations can be done remotely before you commit to any treatment."
        }
      }
    ]
  };

  return (
    <main className="min-h-screen w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero />
      <SignatureSection />
      <TransFormation />
      <StatsBar />
      <NewsSection />
      <YourMoveBanner />
      <FounderSection />

      {/* ── SEO Content Block (Hidden from UI, visible to crawlers) ── */}
      <section className="sr-only">
        <h2>Clinic-Grade Aesthetic Treatments, Delivered to Your Door</h2>
        <p>What we do: Skins by Srishti brings non-invasive aesthetic treatments to your home across Delhi, Noida and Gurgaon. Instead of travelling to a clinic and waiting, the equipment and the practitioner come to you. Treatments include HIFU for non-surgical lifting, carbon laser facials, Nd:YAG laser toning for pigmentation, and targeted anti-ageing protocols, all delivered in a single private appointment.</p>
        
        <h3>Why at-home changes the experience</h3>
        <p>Most people delay aesthetic treatment for reasons that have nothing to do with the treatment itself. Clinic waiting rooms, travel across NCR traffic, and the awkwardness of being seen. Removing those removes the main reason courses go unfinished.</p>
        <ul>
          <li>Total privacy. No reception, no waiting room, nobody you know sitting opposite you.</li>
          <li>Your schedule. Appointments arranged around your day rather than a clinic rota.</li>
          <li>One practitioner throughout. The same person assesses you, treats you and reviews your progress, so nothing is lost between sessions.</li>
          <li>Same equipment. The devices used are the same class of professional equipment used in clinics. The location changes, the technology does not.</li>
        </ul>

        <h3>Our treatment areas</h3>
        <ul>
          <li>Face: HIFU lifting, anti-ageing protocols</li>
          <li>Skin: Carbon laser facial, Nd:YAG toning, pigmentation and acne protocols</li>
          <li>Hair: Hair fall assessment and treatment protocols</li>
          <li>Body: Non-surgical contouring and fat reduction</li>
        </ul>

        <h3>How it works</h3>
        <ol>
          <li>Consultation. We assess your concern, your skin type and your history, and tell you honestly what is achievable.</li>
          <li>Protocol. You receive a plan with the number of sessions, the interval between them and what to expect at each stage.</li>
          <li>Treatment at home. Equipment is brought to you and set up in a clean, prepared space.</li>
          <li>Review. Progress is assessed between sessions and the protocol adjusted.</li>
        </ol>

        <h3>Where we operate</h3>
        <p>Delhi, Noida, Gurgaon, Ghaziabad and Faridabad. Call or WhatsApp +91 97735 79126 to check availability in your area, or reserve a consultation.</p>

        <h3>FAQs</h3>
        <h4>What is at-home skin treatment?</h4>
        <p>At-home skin treatment means professional aesthetic procedures delivered at your residence rather than at a clinic. The practitioner brings the equipment, sets up in a prepared space in your home, performs the treatment and clears everything afterwards. The treatment protocol is the same as it would be in a clinic.</p>
        
        <h4>Which areas of Delhi NCR do you cover?</h4>
        <p>We cover Delhi, Noida, Gurgaon, Ghaziabad and Faridabad. Availability varies by date and location, so message +91 97735 79126 with your area and we will confirm.</p>
        
        <h4>Is at-home treatment as effective as a clinic?</h4>
        <p>For device-based treatments such as HIFU, carbon laser and Nd:YAG toning, the result depends on the device, the settings and the operator, none of which change with location. What changes is convenience and privacy.</p>
        
        <h4>What do I need to prepare at home?</h4>
        <p>A clean room with space for the equipment, access to a power point, and good lighting. We confirm the specific requirements when your appointment is booked.</p>
        
        <h4>How do I book a consultation?</h4>
        <p>Call or WhatsApp +91 97735 79126, or use the consultation booking page. Consultations can be done remotely before you commit to any treatment.</p>
      </section>
    </main>
  );
}
