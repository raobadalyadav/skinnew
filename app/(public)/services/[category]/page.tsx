import dbConnect from "@/lib/db";
import Service from "@/models/Service";
import { CONCERNS } from "@/lib/concerns";
import { SeoContent } from "@/lib/seo";
import CategoryClientView from "./CategoryClientView";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;

  await dbConnect();

  const concerns = CONCERNS[category];
  if (concerns) {
    // Resolve "Treatment starts from" prices and card imagery from live services
    const slugs = [...new Set(concerns.flatMap((c) => [c.imageFrom, ...(c.priceFrom ? [c.priceFrom.slug] : [])]))];
    const services = await Service.find({ slug: { $in: slugs }, isActive: true })
      .select("slug variants isCustomPricing gifsWomen gifsMen")
      .lean<{ slug: string; isCustomPricing: boolean; gifsWomen: string[]; gifsMen: string[]; variants: { price: number; sessions?: number }[] }[]>();
    const bySlug = (slug: string) => services.find((s) => s.slug === slug);

    const prices: Record<string, number> = {};
    const gifs: Record<string, { women: string[]; men: string[] }> = {};
    for (const c of concerns) {
      const img = bySlug(c.imageFrom);
      if (img) gifs[c.id] = { women: img.gifsWomen || [], men: img.gifsMen || [] };

      if (!c.priceFrom) continue;
      const { slug, sessions } = c.priceFrom;
      const priced = bySlug(slug);
      if (!priced || priced.isCustomPricing) continue;
      const candidates = priced.variants
        .filter((v) => v.price > 0 && (sessions === undefined || v.sessions === sessions))
        .map((v) => v.price);
      if (candidates.length) prices[c.id] = Math.min(...candidates);
    }

    return (
      <>
        <CategoryClientView category={category} initialTreatments={[]} concernPrices={prices} concernGifs={gifs} />
        <SeoContent path={`/services/${category}`} />
      </>
    );
  }

  const treatments = await Service.find({ signatureCategory: category, isActive: true })
    .lean<any[]>();

  // Deeply serialize Mongoose ObjectIds for Next.js client component boundary
  const serializedTreatments = JSON.parse(JSON.stringify(treatments));

  return (
    <>
      <CategoryClientView category={category} initialTreatments={serializedTreatments} />
      <SeoContent path={`/services/${category}`} />
    </>
  );
}
