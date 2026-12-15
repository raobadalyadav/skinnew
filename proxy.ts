import { NextResponse } from 'next/server';
import type { NextRequest, NextFetchEvent } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { trackKey, TRACK_KEY_HEADER } from '@/lib/track-key';

export async function proxy(req: NextRequest, event: NextFetchEvent) {
  const { pathname, searchParams } = req.nextUrl;

  // Redirect /services/* to /treatments/*
  if (pathname.startsWith('/services/')) {
    const newPath = pathname.replace('/services/', '/treatments/');
    return NextResponse.redirect(new URL(newPath, req.url), 301);
  }

  // Redirect /services root to /treatments
  if (pathname === '/services') {
    return NextResponse.redirect(new URL('/treatments', req.url), 301);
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
