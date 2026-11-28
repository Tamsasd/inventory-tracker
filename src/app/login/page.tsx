"use client";

import { useActionState } from "react";
import { loginCommand } from "@/src/actions/auth/commands";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginCommand, null);

  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm border border-neutral-800 rounded-xl p-6 bg-neutral-950/60 shadow-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">Bejelentkezés</h1>

        <form action={formAction} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="username"
              className="block text-sm mb-1 text-neutral-300"
            >
              Felhasználónév
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
              className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-700 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm mb-1 text-neutral-300"
            >
              Jelszó
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full px-3 py-2 rounded-lg bg-neutral-900 border border-neutral-700 focus:outline-none focus:border-blue-500"
            />
          </div>

          {state?.error && (
            <p className="text-sm text-red-400 text-center">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 w-full py-2 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 font-medium transition-colors cursor-pointer"
          >
            {isPending ? "Belépés..." : "Bejelentkezés"}
          </button>
        </form>
      </div>
    </main>
  );
}
