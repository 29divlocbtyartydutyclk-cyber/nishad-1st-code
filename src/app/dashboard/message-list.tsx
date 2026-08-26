"use client";

import { formatDistanceToNow } from "date-fns";

type Message = {
  id: string;
  content: string;
  createdAt: string;
};

export function MessageList({ messages }: { messages: Message[] }) {
  if (messages.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
        <p className="text-sm text-gray-500">
          No messages yet. Share your link to start receiving anonymous messages!
        </p>
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {messages.map((message) => (
        <li key={message.id} className="rounded-2xl bg-white p-4 shadow-sm">
          <p className="whitespace-pre-wrap text-gray-900">{message.content}</p>
          <p className="mt-2 text-xs text-gray-400">
            {formatDistanceToNow(new Date(message.createdAt), { addSuffix: true })}
          </p>
        </li>
      ))}
    </ul>
  );
}
