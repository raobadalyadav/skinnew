import { NextResponse } from 'next/server';
import type { NextRequest, NextFetchEvent } from 'next/server';

export function middleware(req: NextRequest, event: NextFetchEvent) {
  // Only track GET requests to actual pages
  if (req.method !== 'GET') return NextResponse.next();
  
  const { pathname, searchParams } = req.nextUrl;
  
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
      headers: { 'Content-Type': 'application/json' },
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
     * - wp-admin (admin dashboard)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|wp-admin|login).*)',
  ],
};
