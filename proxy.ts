import { NextResponse } from 'next/server';
import type { NextRequest, NextFetchEvent } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { trackKey, TRACK_KEY_HEADER } from '@/lib/track-key';

export async function proxy(req: NextRequest, event: NextFetchEvent) {
  const { pathname, searchParams } = req.nextUrl;

  // Map old /services category names to new /treatments concern IDs
  const OLD_TO_NEW: Record<string, string> = {
    'face': 'acne',           // face -> first skin concern
    'skin': 'hifu-fat-loss',  // body skin -> first body concern
    'hair': 'hair-loss',      // hair -> first hair concern
    'body': 'hifu-fat-loss',  // body -> first body concern
    'fat-loss': 'inch-loss',  // fat-loss -> first fat-loss concern
    'stem-cell-iv-drips': 'reversal-of-symptoms', // stem cell -> first wellness concern
  };

  // Map old /treatments category names to new concern IDs (for direct access)
  const TREATMENTS_OLD_TO_NEW: Record<string, string> = {
    'face': 'acne',
    'skin': 'hifu-fat-loss',
    'hair': 'hair-loss',
    'body': 'hifu-fat-loss',
    'fat-loss': 'inch-loss',
    'stem-cell-iv-drips': 'reversal-of-symptoms',
  };

  // Map old /services/[category]/[slug] to new /treatments/[concern]
  const SERVICE_SLUG_MAP: Record<string, string> = {
    'face/carbon-facial-laser-therapy': 'acne',
    'face/hifu-face-neck': 'pigmentation',
    'skin/hifu': 'hifu-fat-loss',
    'face/pigmentation': 'pigmentation',
    'face/acne': 'acne',
    'hair/gfc': 'hair-loss',
    'hair/gfc-with-mnrf': 'hair-loss-growth',
    'hair/gfc-with-amino-acids': 'hair-growth',
    'hair/gfc-with-mnrf-amino-acids': 'hair-loss-growth',
    'skin/carbon-laser-therapy': 'pigmentation',
    'stem-cell-iv-drips/vegan-stem-cell-placenta-iv-drip': 'reversal-of-symptoms',
    'skin/skin-lightening-iv-drip': 'pigmentation',
    'hair/gfc-therapy-hair': 'hair-loss',
    'hair/gfc-mnrf-hair': 'hair-loss-growth',
    'hair/gfc-amino-acids-hair': 'hair-growth',
    'hair/gfc-mnrf-amino-acids-hair': 'hair-loss-growth',
    'iv-therapy/iv-drip-fat-loss': 'inch-loss',
    'iv-therapy/cocktail-therapy-stem-cell': 'reversal-of-symptoms',
    'iv-therapy/cocktail-therapy-injectables': 'weight-loss',
    'iv-therapy/iv-drip-injectables': 'weight-loss',
    'iv-therapy/anti-ageing-stem-cell-therapy': 'reversal-of-symptoms',
    'iv-therapy/skin-lightening-iv-drip': 'pigmentation',
  };

  // Redirect /services/* to /treatments/* with category/slug mapping
  if (pathname.startsWith('/services/')) {
    const rest = pathname.replace('/services/', '');
    // Check for exact slug match first
    if (SERVICE_SLUG_MAP[rest]) {
      const newPath = `/treatments/${SERVICE_SLUG_MAP[rest]}`;
      return NextResponse.redirect(new URL(newPath, req.url), 301);
    }
    // Fallback: category-only mapping
    const category = rest.split('/')[0];
    const newCategory = OLD_TO_NEW[category] || category;
    const newPath = `/treatments/${newCategory}`;
    return NextResponse.redirect(new URL(newPath, req.url), 301);
  }

  // Redirect /services root to /treatments
  if (pathname === '/services') {
    return NextResponse.redirect(new URL('/treatments', req.url), 301);
  }

  // Redirect old /treatments category names to new concern IDs
  if (pathname.startsWith('/treatments/')) {
    const category = pathname.replace('/treatments/', '');
    const newCategory = TREATMENTS_OLD_TO_NEW[category];
    if (newCategory) {
      const newPath = `/treatments/${newCategory}`;
      return NextResponse.redirect(new URL(newPath, req.url), 301);
    }
  }

  // Block /v0/* routes (old site) - return 404
  if (pathname.startsWith('/v0/')) {
    return new NextResponse(null, { status: 404 });
  }

  // Admin area: require a staff session on the server (the layout's client-side check alone
  // still sent the admin pages to anyone). APIs verify the session themselves as well.
  if (pathname.startsWith('/wp-admin')) {
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const role = String(token?.role ?? '').toUpperCase();
    if (role !== 'ADMIN' && role !== 'STAFF') {
      const login = new URL('/login', req.url);
      login.searchParams.set('callbackUrl', req.nextUrl.pathname);
      return NextResponse.redirect(login);
    }
    return NextResponse.next();
  }

  // Only track GET requests to actual pages
  if (req.method !== 'GET') return NextResponse.next();

  // Skip tracking for static files, API routes, and admin area
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/wp-admin') ||
    pathname.startsWith('/login') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Get Analytics Data
  const ip = req.headers.get('x-forwarded-for') || (req as any).ip || 'Unknown';
  const userAgent = req.headers.get('user-agent') || 'Unknown';
  const referrer = req.headers.get('referer') || 'Direct';

  const utmSource = searchParams.get('utm_source');
  const utmMedium = searchParams.get('utm_medium');
  const utmCampaign = searchParams.get('utm_campaign');

  const analyticsData = {
    ipAddress: ip.split(',')[0].trim(),
    userAgent,
    referrer,
    url: req.nextUrl.href,
    pathname,
    utmSource,
    utmMedium,
    utmCampaign,
  };

  const trackUrl = `${req.nextUrl.origin}/api/analytics/track`;

  // Use event.waitUntil to perform the fetch without blocking the response
  event.waitUntil(
    fetch(trackUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', [TRACK_KEY_HEADER]: await trackKey() },
      body: JSON.stringify(analyticsData),
    }).catch((err) => console.error("Tracking error:", err))
  );

  return NextResponse.next();
}

// Configure middleware to only run on certain paths (optional, but good for performance)
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * wp-admin is included so the admin session is checked on the server.
     */
    '/((?!api|_next/static|_next/image|favicon.ico|login).*)',
  ],
};
