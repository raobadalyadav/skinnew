import ServiceForm from "@/components/admin/ServiceForm";
import { notFound } from "next/navigation";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default async function EditServicePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const headersList = await headers();
  const host = headersList.get("host");
  const protocol = process.env.NODE_ENV === "development" ? "http" : "https";
  
  let service = null;
  try {
    const res = await fetch(`${protocol}://${host}/api/graphql`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `
          query {
            getServiceById(id: "${id}") {
              id
              name
              slug
              description
              tagline
              offerLabel
              category
              signatureCategory
              suitableFor
              duration
              image
              gifsWomen
              gifsMen
              isSignature
              isCustomPricing
              order
              isActive
              variants { name price label area sessions duration bestFor }
              benefits { category items }
              faqs { question answer }
              bestFor
              idealCandidates
              notRecommendedFor
              keyIngredients
              beforeTreatment
              afterTreatment
              treatmentProtocol { recommendedProgram frequency duration downtime completeCourse combinationTreatments }
              seoTitle
              seoDescription
              focusKeyword
              secondaryKeywords
              seoIntro
              seoWhatIsIt
              seoHowItWorks
              seoWhoItsFor
              seoWhatToExpect
              seoCostNote
              seoWhyBookWithUs
            }
          }
        `,
      }),
      cache: "no-store",
    });
    
    const data = await res.json();
    service = data.data?.getServiceById;
  } catch (error) {
    console.error("Failed to fetch service", error);
  }

  if (!service) {
    notFound();
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex flex-col gap-2">
        <h1 className="text-4xl font-serif tracking-tight text-foreground">Edit Service</h1>
        <p className="text-muted-foreground text-lg">Update details for {service.name}.</p>
      </div>

      <ServiceForm initialData={service} />
    </div>
  );
}
