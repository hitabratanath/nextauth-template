import { auth } from '@/auth';
import { NextResponse } from 'next/server';

const publicRoutes = ['/', '/about', '/pricing'];

export default auth((req) => {
    const isLoggedIn = !!req.auth?.user;
    const pathname = req.nextUrl.pathname;

    // Protect non-public routes
    const isProtectedRoute = !publicRoutes.includes(pathname);
    if (isProtectedRoute && !isLoggedIn) {
        return NextResponse.redirect(new URL('/', req.nextUrl));
    }

    return NextResponse.next();
});


export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)'],
};