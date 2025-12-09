import { auth } from '@/auth';

export default async function Dashboard() {
  const session = await auth();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        {session?.user?.image && (
          <img
            src={session.user.image}
            alt={`${session.user.name}'s profile picture`}
            className="mx-auto mb-4 h-20 w-20 rounded-full"
          />
        )}
        <h1 className="text-2xl font-bold">Welcome, {session?.user?.name}</h1>
      </div>
    </div>
  );
}
