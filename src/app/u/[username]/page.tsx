import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { SendMessageForm } from "./send-message-form";

export default async function SendMessagePage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username: rawUsername } = await params;
  const username = rawUsername.toLowerCase();

  const user = await prisma.user.findUnique({ where: { username } });
  if (!user) notFound();

  return (
    <div className="flex min-h-screen flex-1 items-center justify-center bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-700 px-4 py-12">
      <div className="w-full max-w-sm rounded-3xl bg-white/95 p-8 shadow-xl backdrop-blur">
        <h1 className="text-center text-2xl font-extrabold text-gray-900">
          Send @{user.username} an anonymous message
        </h1>
        <p className="mt-1 text-center text-sm text-gray-500">
          They won&apos;t know it&apos;s from you.
        </p>

        <SendMessageForm username={user.username} />
      </div>
    </div>
  );
}
