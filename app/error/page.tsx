import Link from 'next/link';

export default function AuthError() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-4">Authentication Error</h1>
        <p className="mb-6">Something went wrong during authentication.</p>
        <Link href="/" className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 inline-block">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
