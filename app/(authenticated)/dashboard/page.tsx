import { auth } from '@/auth';
import Image from 'next/image';

export default async function Dashboard() {
  const session = await auth();

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        {session?.user?.image && (
          <Image
            src={session.user.image}
            alt={`${session.user.name}'s profile picture`}
            width={80}
            height={80}
            className="mx-auto mb-4 rounded-full"
          />
        )}
        <h1 className="text-2xl font-bold">Welcome, {session?.user?.name}</h1>
      </div>
    </div>
  );
}
