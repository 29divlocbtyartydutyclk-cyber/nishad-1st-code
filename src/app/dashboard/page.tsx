import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ShareLink } from "./share-link";
import { MessageList } from "./message-list";
import { LogoutButton } from "./logout-button";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const messages = await prisma.message.findMany({
    where: { recipientId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex min-h-screen flex-1 flex-col bg-gray-50">
      <header className="flex items-center justify-between border-b border-gray-200 bg-white px-4 py-4">
        <div>
          <p className="text-lg font-extrabold text-gray-900">Anonimous</p>
          <p className="text-sm text-gray-500">@{session.user.username}</p>
        </div>
        <LogoutButton />
      </header>

      <main className="mx-auto w-full max-w-md flex-1 px-4 py-8">
        <ShareLink username={session.user.username} />

        <h2 className="mt-8 mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
          Messages ({messages.length})
        </h2>
        <MessageList
          messages={messages.map((m) => ({
            id: m.id,
            content: m.content,
            createdAt: m.createdAt.toISOString(),
          }))}
        />
      </main>
    </div>
  );
}
