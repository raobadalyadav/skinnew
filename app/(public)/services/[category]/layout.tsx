import { Metadata } from "next";

const CATEGORY_META: Record<string, {
  label: string;
  description: string;
}> = {
  "stem-cell-iv-drips": {
    label: "Stem Cell IV Drips",
    description: "Plant-based regenerative IV therapies for cellular renewal, anti-ageing, and whole-body wellness.",
  },
  "face": {
    label: "Face Treatments",
    description: "Science-backed aesthetic treatments targeting pigmentation, ageing, acne, and skin texture.",
  },
  "skin": {
    label: "Skin Treatments",
    description: "Advanced protocols for skin brightening, body contouring, and skin tightening.",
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

  return {
    title: `${meta.label} | Skins By Srishti`,
    description: meta.description,
    alternates: {
      canonical: `/services/${category}`,
    },
    openGraph: {
      title: `${meta.label} | Skins By Srishti`,
      description: meta.description,
      url: `/services/${category}`,
    }
  };
}

export default function CategoryLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
