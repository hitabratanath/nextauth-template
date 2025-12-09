import { auth } from '@/auth';

export default async function Profile() {
  const session = await auth();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-4">Profile</h1>
        <p className="mb-2">Name: {session?.user?.name}</p>
        <p>Email: {session?.user?.email}</p>
      </div>
    </div>
  );
}
