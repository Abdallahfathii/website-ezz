"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    setStatus("loading");
    setError("");
    try {
      await api("/newsletter/subscribe", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      setStatus("success");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      {status === "success" ? (
        <p className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800 dark:border-green-800 dark:bg-green-900/20 dark:text-green-400">
          You&apos;re on the list — expect good news shortly.
        </p>
      ) : (
        <div className="flex gap-2">
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus:border-gold-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="flex items-center gap-2 rounded-full bg-gold-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-gold-500 disabled:opacity-60"
          >
            {status === "loading" ? "Sending…" : <PaperAirplaneIcon className="h-4 w-4" />}
            <span className="hidden sm:inline">Subscribe</span>
          </button>
        </div>
      )}
      {status === "error" && <p className="mt-2 text-sm text-red-300">{error}</p>}
    </form>
  );
}