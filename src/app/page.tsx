import Link from "next/link";
import { auth } from "@/lib/auth";

export default async function Home() {
  const session = await auth();
  const primaryHref = session?.user ? "/dashboard" : "/signup";
  const primaryLabel = session?.user ? "Go to dashboard" : "Get started";

  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-700 px-4 py-12">
      <div className="w-full max-w-sm text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-white">Anonimous</h1>
        <p className="mt-4 text-lg text-purple-100">
          Get honest, anonymous messages from your friends.
        </p>

        <div className="mt-10 flex flex-col gap-3">
          <Link
            href={primaryHref}
            className="w-full rounded-full bg-white py-3 font-semibold text-purple-700 shadow-lg transition hover:bg-purple-50"
          >
            {primaryLabel}
          </Link>
          {!session?.user && (
            <Link
              href="/login"
              className="w-full rounded-full border border-white/60 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
