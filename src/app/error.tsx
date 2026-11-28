"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Váratlan alkalmazáshiba:", error);
  }, [error]);

  return (
    <main className="min-h-[60vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-[20px] bg-bg-light p-6 shadow-panel text-center space-y-4">
        <h1 className="text-2xl text-err select-none">váratlan hiba történt</h1>
        <p className="text-sm text-txt-primary">
          valami félrement az oldal betöltése közben.
        </p>

        {error.digest && (
          <p className="text-xs text-txt-secondary">kód: {error.digest}</p>
        )}

        <div className="pt-2 flex items-center justify-center gap-4 select-none">
          <button
            onClick={reset}
            className="px-4 py-2 rounded-[7px] bg-bg-dark text-txt-primary hover:bg-[#191919] hover:text-txt active:bg-black text-sm transition-colors cursor-pointer"
          >
            újrapróbálás
          </button>
        </div>
      </div>
    </main>
  );
}
