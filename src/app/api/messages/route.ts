import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const messageSchema = z.object({
  username: z.string().trim().toLowerCase().min(1),
  content: z.string().trim().min(1, "Message can't be empty").max(500, "Message is too long"),
});

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = messageSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid input" },
      { status: 400 },
    );
  }

  const { username, content } = parsed.data;

  const recipient = await prisma.user.findUnique({ where: { username } });
  if (!recipient) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  await prisma.message.create({
    data: { content, recipientId: recipient.id },
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
