import { auth } from '@/auth';

export default async function Settings() {
  const session = await auth();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Settings</h1>
        <p>User: {session?.user?.email}</p>
      </div>
    </div>
  );
}
