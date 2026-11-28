"use client";

import { useActionState, useEffect, useState } from "react";
import { loginCommand } from "@/src/actions/auth/commands";
import { FeedbackBadge } from "@/src/components/FeedbackBadge";
import { Spinner } from "@/src/components/Spinner";

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(loginCommand, null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (state?.error) {
      setErrorMessage(state.error);
    }
  }, [state]);

  return (
    <main className="min-h-[85vh] flex items-center justify-center p-4">
      <FeedbackBadge
        message={errorMessage}
        type="error"
        onClear={() => setErrorMessage(null)}
      />

      <div className="w-full max-w-sm rounded-[20px] bg-bg-light p-6 shadow-panel">
        <h1 className="text-2xl text-txt-primary mb-6 text-center select-none">
          bejelentkezés
        </h1>

        <form action={formAction} className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="username"
              className="block text-sm mb-1.5 text-txt-secondary select-none"
            >
              felhasználónév
            </label>
            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
              className="w-full px-3 py-2 rounded-[7px] bg-bg-dark text-txt outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm mb-1.5 text-txt-secondary select-none"
            >
              jelszó
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoComplete="current-password"
              className="w-full px-3 py-2 rounded-[7px] bg-bg-dark text-txt outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 w-full py-2.5 px-4 rounded-[7px] bg-bg-dark text-txt-primary hover:bg-[#191919] hover:text-txt active:bg-black disabled:opacity-50 transition-colors cursor-pointer select-none flex justify-center"
          >
            {isPending ? <Spinner size="sm" /> : "belépés"}
          </button>
        </form>
      </div>
    </main>
  );
}
