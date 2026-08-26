"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export function ShareLink({ username }: { username: string }) {
  const [copied, setCopied] = useState(false);
  const [displayUrl, setDisplayUrl] = useState(`/u/${username}`);

  useEffect(() => {
    setDisplayUrl(`${window.location.host}/u/${username}`);
  }, [username]);

  async function handleCopy() {
    const url = `${window.location.origin}/u/${username}`;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <p className="text-sm font-medium text-gray-700">Your share link</p>
      <div className="mt-2 flex items-center gap-2 rounded-xl bg-gray-100 px-3 py-2">
        <code className="flex-1 truncate text-sm text-gray-700">{displayUrl}</code>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 rounded-lg bg-purple-600 px-3 py-1.5 text-sm font-semibold text-white transition hover:bg-purple-700"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <p className="mt-2 text-xs text-gray-400">
        Share this link so people can send you anonymous messages.
      </p>
    </div>
  );
}
