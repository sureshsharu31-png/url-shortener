import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from './lib/auth';

// Shows the browser's login prompt. The server actions check again themselves,
// because an action can be called without ever visiting /dashboard.
export function proxy(request: NextRequest) {
  if (isAdmin(request.headers.get('authorization'))) return NextResponse.next();
  return new NextResponse('Authentication required', {
    status: 401,
    headers: { 'WWW-Authenticate': 'Basic realm="Dashboard"' },
  });
}

export const config = { matcher: ['/dashboard/:path*'] };
