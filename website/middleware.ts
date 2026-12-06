import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { MAINTENANCE_MODE } from '@/lib/maintenance';

export function middleware(request: NextRequest) {
  // Allow API routes to work even in maintenance mode
  if (request.nextUrl.pathname.startsWith('/api')) {
    return NextResponse.next();
  }

  // Allow next internals
  if (request.nextUrl.pathname.startsWith('/_next')) {
    return NextResponse.next();
  }

  // If maintenance mode is enabled, redirect to maintenance page
  if (MAINTENANCE_MODE && request.nextUrl.pathname !== '/maintenance') {
    return NextResponse.redirect(new URL('/maintenance', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|api).*)',
  ],
};
