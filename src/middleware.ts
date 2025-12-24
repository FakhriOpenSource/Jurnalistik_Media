import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;

    // 1. Skip if it's the login page to prevent loops
    if (pathname === '/dashboard/login') {
        return NextResponse.next();
    }

    // 2. Protect all /dashboard routes
    if (pathname.startsWith('/dashboard')) {
        const token = await getToken({
            req: request,
            secret: process.env.NEXTAUTH_SECRET || 'fallback-secret-for-dev'
        });

        // No token -> Redirect to login
        if (!token) {
            const loginUrl = new URL('/dashboard/login', request.url);
            if (pathname !== '/dashboard') {
                loginUrl.searchParams.set('redirect', pathname);
            }
            return NextResponse.redirect(loginUrl);
        }

        const role = token.role as string;

        // 3. Role-based protection (Strict)
        if (pathname.startsWith('/dashboard/admin') && role !== 'admin') {
            return NextResponse.redirect(new URL('/dashboard/member', request.url));
        }

        if (pathname.startsWith('/dashboard/member') && role !== 'member') {
            return NextResponse.redirect(new URL('/dashboard/admin', request.url));
        }

        return NextResponse.next();
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/dashboard/:path*'],
};
