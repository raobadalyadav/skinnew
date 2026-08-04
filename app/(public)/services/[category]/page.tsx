import dbConnect from "@/lib/db";
import Service from "@/models/Service";
import CategoryClientView from "./CategoryClientView";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  
  await dbConnect();
  
  const treatments = await Service.find({ signatureCategory: category, isActive: true })
    .lean<any[]>();
    
  // Deeply serialize Mongoose ObjectIds for Next.js client component boundary
  const serializedTreatments = JSON.parse(JSON.stringify(treatments));

  return <CategoryClientView category={category} initialTreatments={serializedTreatments} />;
}
