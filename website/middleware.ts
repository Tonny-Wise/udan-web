import { NextRequest, NextResponse } from 'next/server';
import { MAINTENANCE_MODE } from '@/lib/maintenance';

export function middleware(request: NextRequest) {
  // Allow API routes to work even in maintenance mode
  if (request.nextUrl.pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // Allow maintenance page itself to load
  if (request.nextUrl.pathname === '/_maintenance') {
    return NextResponse.next();
  }

  // If maintenance mode is enabled, redirect all public routes to maintenance page
  if (MAINTENANCE_MODE) {
    return NextResponse.redirect(new URL('/_maintenance', request.url));
  }

  // Otherwise, allow normal request processing
  return NextResponse.next();
}

// Match all public-facing routes, excluding static assets and API routes
export const config = {
  matcher: [
    // Match all routes except:
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
