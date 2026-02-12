import { NextResponse } from 'next/server';

export function middleware(request) {
  const token = request.cookies.get('token')?.value;

  const protectedPaths = ['/profil'];
  const pathname = request.nextUrl.pathname;

  if (protectedPaths.includes(pathname) && !token) {
    return NextResponse.redirect(new URL('/prijava', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/profil'],
};