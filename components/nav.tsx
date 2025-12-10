import { signOut } from '@/auth';
import Link from 'next/link';

export default function Nav() {
  return (
    <nav className="border-b">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex gap-6">
          <Link href="/dashboard" className="hover:underline">Dashboard</Link>
          <Link href="/profile" className="hover:underline">Profile</Link>
          <Link href="/settings" className="hover:underline">Settings</Link>
          <Link href="/tutorial" className="hover:underline">Tutorial</Link>
        </div>
        <form action={async () => {
          'use server';
          await signOut({ redirectTo: '/' });
        }}>
          <button type="submit" className="px-4 py-2 bg-black text-white rounded hover:bg-gray-800">
            Sign out
          </button>
        </form>
      </div>
    </nav>
  );
}
