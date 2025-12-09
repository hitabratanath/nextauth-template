import Link from 'next/link';

export default function Pricing() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Pricing</h1>
        <p className="mb-6">This is a public page accessible to everyone.</p>
        <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
      </div>
    </div>
  );
}
