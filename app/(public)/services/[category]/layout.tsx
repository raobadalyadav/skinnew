import { Metadata } from "next";
import { seoMetadata } from "@/lib/seo";

const CATEGORY_META: Record<string, {
  label: string;
  description: string;
  seoTitle?: string;
  seoDescription?: string;
}> = {
  "stem-cell-iv-drips": {
    label: "Stem Cell IV Drips",
    description: "Plant-based regenerative IV therapies for cellular renewal, anti-ageing, and whole-body wellness.",
  },
  "face": {
    label: "Face Treatments",
    description: "Science-backed aesthetic treatments targeting pigmentation, ageing, acne, and skin texture.",
    seoTitle: "HIFU Face Lift at Home in Delhi NCR | Non-Surgical Lifting",
    seoDescription: "Non-surgical HIFU face and neck lifting delivered at home across Delhi, Noida and Gurgaon. How it works, session count, downtime and what results to expect.",
  },
  "skin": {
    label: "Body Treatments",
    description: "Fat loss, pigmented areas and stretch marks — a customised plan for every body concern.",
    seoTitle: "Carbon Laser & Pigmentation Treatment at Home | Delhi NCR",
    seoDescription: "Carbon laser facials and Nd:YAG laser toning for pigmentation, acne and dull skin, delivered at home in Delhi, Noida and Gurgaon. Sessions, cost and results.",
  },
  "hair": {
    label: "Hair Treatments",
    description: "Regenerative hair therapies to combat hair fall, improve density, and restore scalp health.",
  },
  "fat-loss": {
    label: "Non-Invasive Fat Loss",
    description: "Non-surgical body sculpting and fat loss protocols using IV therapies, injectables, and stem cells.",
  },
};

export async function generateMetadata(
  { params }: { params: Promise<{ category: string }> }
): Promise<Metadata> {
  const { category } = await params;
  const meta = CATEGORY_META[category];

  if (!meta) return {};

  return seoMetadata(`/services/${category}`, {
    title: meta.seoTitle || `${meta.label} | Skins By Srishti`,
    description: meta.seoDescription || meta.description,
    alternates: {
      canonical: `/services/${category}`,
    },
    openGraph: {
      title: meta.seoTitle || `${meta.label} | Skins By Srishti`,
      description: meta.seoDescription || meta.description,
      url: `/services/${category}`,
    }
  });
}

export default function CategoryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
