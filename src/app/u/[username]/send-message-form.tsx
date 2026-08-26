"use client";

import { useState } from "react";

const MAX_LENGTH = 500;

export function SendMessageForm({ username }: { username: string }) {
  const [content, setContent] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const trimmed = content.trim();
    if (!trimmed) {
      setError("Message can't be empty");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, content: trimmed }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error ?? "Something went wrong");
        setStatus("idle");
        return;
      }

      setStatus("sent");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="mt-8 flex flex-col items-center text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-3xl">
          ✓
        </div>
        <p className="mt-4 text-lg font-semibold text-gray-900">Message sent!</p>
        <p className="mt-1 text-sm text-gray-500">Your message was delivered anonymously.</p>
        <button
          onClick={() => {
            setContent("");
            setStatus("idle");
          }}
          className="mt-6 rounded-full bg-purple-600 px-6 py-3 font-semibold text-white transition hover:bg-purple-700"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3">
      <div>
        <textarea
          autoFocus
          rows={5}
          maxLength={MAX_LENGTH}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Type your anonymous message..."
          className="block w-full resize-none rounded-2xl border border-gray-300 px-4 py-3 text-gray-900 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
        <div className="mt-1 text-right text-xs text-gray-400">
          {content.length}/{MAX_LENGTH}
        </div>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={status === "submitting" || content.trim().length === 0}
        className="w-full rounded-full bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:opacity-50"
      >
        {status === "submitting" ? "Sending..." : "Send"}
      </button>
    </form>
  );
}
