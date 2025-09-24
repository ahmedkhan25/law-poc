"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginContent />
    </Suspense>
  );
}

function LoginContent() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/overview";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch("/login/action", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ password }),
      });
      if (!res.ok) throw new Error("Invalid password");
      // Force a full navigation to ensure middleware sees the new cookie
      window.location.assign(next);
      return;
    } catch (err) {
      setError("Invalid password. Please try again.");
    }
  };

  return (
    <main className="px-6 md:px-10 lg:px-16 py-10">
      <h1 className="text-3xl md:text-4xl font-bold">Enter Password</h1>
      <p className="mt-3 text-neutral-700">This preview is protected. Enter the shared password to continue.</p>
      <form onSubmit={submit} className="mt-6 max-w-sm">
        <label className="block text-sm font-medium text-neutral-800">Password</label>
        <input
          type="password"
          className="mt-1 w-full rounded-lg border border-neutral-300 px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          autoFocus
        />
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button type="submit" className="mt-4 rounded-full bg-[var(--brand-purple,#6d28d9)] px-4 py-2 text-white text-sm">Unlock</button>
      </form>
    </main>
  );
}


