"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Spinner } from "@/src/components/Spinner";

export function DatabaseError() {
  const router = useRouter();
  const [isRetrying, setIsRetrying] = useState(false);

  const handleRetry = () => {
    setIsRetrying(true);
    router.refresh();
    setTimeout(() => setIsRetrying(false), 600);
  };

  return (
    <main className="min-h-[60vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-[20px] bg-bg-light p-6 shadow-panel text-center space-y-4">
        <h1 className="text-2xl text-err select-none">
          adatbázis nem elérhető
        </h1>
        <p className="text-sm text-txt-primary">
          nem sikerült csatlakozni a PostgreSQL szerverhez. ellenőrizd, hogy
          fut-e az adatbázis konténer, majd próbáld újra.
        </p>

        <div className="pt-2 flex justify-center">
          <button
            onClick={handleRetry}
            disabled={isRetrying}
            className="px-5 py-2 rounded-[7px] bg-bg-dark text-txt-primary hover:bg-[#191919] hover:text-txt active:bg-black disabled:opacity-50 text-sm transition-colors cursor-pointer min-w-32.5 flex justify-center select-none"
          >
            {isRetrying ? <Spinner size="sm" /> : "újrapróbálás"}
          </button>
        </div>
      </div>
    </main>
  );
}
