import NextAuth from 'next-auth';
import GitHub from 'next-auth/providers/github';
import { env } from '@/lib/env';

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        GitHub({
            clientId: env.GITHUB_CLIENT_ID,
            clientSecret: env.GITHUB_CLIENT_SECRET,
        }),
    ],
    session: {
        strategy: 'jwt',
    },
    pages: {
        signIn: '/',
        error: '/error',
    },
    trustHost: true,
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const pathname = nextUrl.pathname;

            const publicRoutes = ['/', '/about', '/pricing'];

            if (pathname === '/' && isLoggedIn) {
                return Response.redirect(new URL('/dashboard', nextUrl));
            }

            if (publicRoutes.includes(pathname)) return true;

            if (!isLoggedIn) {
                return Response.redirect(new URL('/', nextUrl));
            }

            return true;
        },
    }
});