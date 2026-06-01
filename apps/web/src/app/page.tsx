import Link from 'next/link';
import { SignedIn, SignedOut } from '@clerk/nextjs';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold">sake</h1>
      <p className="mt-4 text-gray-600">Your app starts here.</p>
      <div className="mt-8 flex gap-4">
        <SignedOut>
          <Link
            href="/sign-in"
            className="rounded-lg bg-black px-6 py-2 text-white hover:bg-gray-800"
          >
            Sign in
          </Link>
          <Link
            href="/sign-up"
            className="rounded-lg border border-black px-6 py-2 hover:bg-gray-100"
          >
            Sign up
          </Link>
        </SignedOut>
        <SignedIn>
          <Link
            href="/dashboard"
            className="rounded-lg bg-black px-6 py-2 text-white hover:bg-gray-800"
          >
            Go to dashboard
          </Link>
        </SignedIn>
      </div>
    </main>
  );
}
