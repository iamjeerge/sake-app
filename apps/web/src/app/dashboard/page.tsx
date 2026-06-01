import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { SignOutButton } from '@clerk/nextjs';

export default async function DashboardPage() {
  const user = await currentUser();

  if (!user) {
    redirect('/sign-in');
  }

  const email = user.emailAddresses[0]?.emailAddress ?? '';

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="mt-6 space-y-3">
          <div>
            <span className="text-sm text-gray-500">Name</span>
            <p className="font-medium">{user.fullName ?? user.firstName ?? 'N/A'}</p>
          </div>
          <div>
            <span className="text-sm text-gray-500">Email</span>
            <p className="font-medium">{email}</p>
          </div>
        </div>
        <div className="mt-8 flex gap-3">
          <Link href="/" className="text-sm text-gray-500 hover:text-black">
            ← Home
          </Link>
          <SignOutButton>
            <button className="ml-auto rounded-lg bg-red-500 px-4 py-2 text-sm text-white hover:bg-red-600">
              Sign out
            </button>
          </SignOutButton>
        </div>
      </div>
    </main>
  );
}
