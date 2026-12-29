// The one canonical origin: used by canonicals, sitemap, robots, share links and JSON-LD.
// Must match the primary domain set in Netlify, which 301-redirects www to this host.
// Don't add a www/non-www redirect in code: it would fight Netlify's and cause a redirect loop.
export const SITE_URL = "https://skinsbysrishti.com";

export const absoluteUrl = (path: string) => (path === "/" ? `${SITE_URL}/` : new URL(path, SITE_URL).href);
