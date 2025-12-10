import { signIn } from '@/auth';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <div className="flex gap-4 mb-8 justify-center">
          <Link href="/about" className="text-blue-600 hover:underline">About</Link>
          <Link href="/pricing" className="text-blue-600 hover:underline">Pricing</Link>
        </div>
        <form action={async () => {
          'use server';
          await signIn('github', { redirectTo: '/dashboard' });
        }}>
          <button type="submit" className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800">
            Sign in with GitHub
          </button>
        </form>
      </div>
    </div>
  );
}
