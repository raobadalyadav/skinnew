import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  
  // Format slug for title (e.g., 'carbon-facial' -> 'Carbon Facial')
  const formattedTitle = slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return {
    title: `${formattedTitle} | Skins By Srishti`,
    description: `Discover our premium ${formattedTitle} treatment in Delhi NCR. Non-invasive, science-backed regenerative aesthetics by Skins By Srishti.`,
    alternates: {
      canonical: `/services/${slug}`,
    }
  };
}

export default function ServiceSlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
