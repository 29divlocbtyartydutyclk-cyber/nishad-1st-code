import Link from "next/link";

export default function UserNotFound() {
  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-700 px-4 py-12">
      <div className="w-full max-w-sm rounded-3xl bg-white/95 p-8 text-center shadow-xl backdrop-blur">
        <h1 className="text-2xl font-extrabold text-gray-900">User not found</h1>
        <p className="mt-2 text-sm text-gray-500">
          This Anonimous link doesn&apos;t belong to anyone.
        </p>
        <Link
          href="/"
          className="mt-6 inline-block rounded-full bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}
