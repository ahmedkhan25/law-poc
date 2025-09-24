import { NextResponse, type NextRequest } from 'next/server';

const AUTH_COOKIE = 'auth';

export function middleware(req: NextRequest) {
  // Disable gate if no password is configured
  if (!process.env.ARCH_SITE_PASSWORD) {
    return NextResponse.next();
  }

  const { pathname, search } = req.nextUrl;

  // Allow assets and login route
  const isAsset =
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/public') ||
    pathname.startsWith('/video') ||
    pathname.startsWith('/comp') ||
    pathname.startsWith('/in-out') ||
    pathname.startsWith('/eco-') ||
    pathname.endsWith('.svg') ||
    pathname.endsWith('.png') ||
    pathname.endsWith('.jpg') ||
    pathname.endsWith('.ico');

  if (pathname.startsWith('/login') || isAsset) {
    return NextResponse.next();
  }

  // Allow home page (/) to be public
  if (pathname === '/') {
    return NextResponse.next();
  }

  const cookie = req.cookies.get(AUTH_COOKIE);
  if (cookie?.value === '1') {
    return NextResponse.next();
  }

  const url = req.nextUrl.clone();
  url.pathname = '/login';
  url.search = `?next=${encodeURIComponent(pathname + (search || ''))}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!api/).*)'],
};


