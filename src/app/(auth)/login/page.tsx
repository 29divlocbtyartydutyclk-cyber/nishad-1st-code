"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      const result = await signIn("credentials", {
        username,
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid username or password");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="flex w-full flex-1 items-center justify-center bg-gradient-to-br from-[#1f2e17] via-[#3c4a21] to-[#556b2f] px-4 py-12">
      <div className="w-full max-w-sm rounded-3xl bg-white/95 p-8 shadow-xl backdrop-blur">
        <h1 className="text-center text-3xl font-extrabold text-gray-900">Anonimous</h1>
        <p className="mt-1 text-center text-sm text-gray-500">Log in to your account</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              autoFocus
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 block w-full rounded-2xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-[#556b2f] focus:outline-none focus:ring-2 focus:ring-[#556b2f]"
              placeholder="yourname"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-2xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-[#556b2f] focus:outline-none focus:ring-2 focus:ring-[#556b2f]"
              placeholder="Your password"
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-[#3c4a21] py-3 font-semibold text-white transition hover:bg-[#2d3319] disabled:opacity-50"
          >
            {isSubmitting ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Don&apos;t have an account?{" "}
          <Link href="/signup" className="font-semibold text-[#3c4a21] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
