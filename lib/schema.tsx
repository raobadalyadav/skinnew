import PAGE_SCHEMAS from "@/lib/page-schemas.json";
import { absoluteUrl, SITE_URL } from "@/lib/site";

// Page-wise JSON-LD. LocalBusiness is site-wide (app/layout.tsx); the rest is one graph per page,
// supplied by the client and stored in lib/page-schemas.json, keyed by path.

type Schema = Record<string, unknown>;

export function JsonLd({ data }: { data: Schema }) {
  // "<" is escaped so DB text can never close the script tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export function PageSchema({ path }: { path: string }) {
  const data = (PAGE_SCHEMAS as Record<string, Schema>)[path];
  return data ? <JsonLd data={data} /> : null;
}

// Posts published after the client's file was written get the same graph, built from the DB
export function BlogPostSchema({ slug, title, published }: { slug: string; title: string; published: Date }) {
  const path = `/blog/${slug}`;
  if (path in PAGE_SCHEMAS) return <PageSchema path={path} />;

  const url = absoluteUrl(path);
  const home = absoluteUrl("/");
  const organization = { "@id": `${SITE_URL}/#organization` };
  const website = { "@id": `${SITE_URL}/#website` };
  const person = { "@id": `${SITE_URL}/founder#person` };
  const crumbs = [["Home", home], ["Blog", absoluteUrl("/blog")], [title, url]];
  return (
    <JsonLd data={{
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Organization", ...organization, name: "Skins by Srishti", url: home },
        { "@type": "WebSite", ...website, url: home, name: "Skins by Srishti", publisher: organization, inLanguage: "en" },
        { "@type": "Person", ...person, name: "Srishti", url: absoluteUrl("/founder") },
        { "@type": "WebPage", "@id": `${url}#webpage`, url, isPartOf: website, inLanguage: "en", mainEntity: { "@id": `${url}#article` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
        { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: crumbs.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) },
        {
          "@type": "BlogPosting", "@id": `${url}#article`, headline: title, url,
          datePublished: new Date(published).toISOString().slice(0, 10),
          author: person, publisher: organization, isPartOf: { "@id": `${SITE_URL}/blog#blog` },
          mainEntityOfPage: { "@id": `${url}#webpage` }, inLanguage: "en",
        },
      ],
    }} />
  );
}
