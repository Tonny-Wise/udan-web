import { NextRequest, NextResponse } from 'next/server';
import { MAINTENANCE_MODE } from '@/lib/maintenance';

export function middleware(request: NextRequest) {
  // Allow API routes to work even in maintenance mode
  if (request.nextUrl.pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // If maintenance mode is enabled, intercept all public routes and show maintenance page
  if (MAINTENANCE_MODE) {
    // Rewrite to a maintenance endpoint but preserve the URL
    const url = request.nextUrl.clone();
    url.pathname = '/_maintenance';
    return NextResponse.rewrite(url);
  }

  // Otherwise, allow normal request processing
  return NextResponse.next();
}

// Match all public-facing routes, excluding static assets and API routes
export const config = {
  matcher: [
    // Match all routes except:
    '/((?!api|_next/static|_next/image|favicon.ico|_maintenance).*)',
  ],
};
