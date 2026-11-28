"use client";

import { useEffect, useState } from "react";

interface FeedbackBadgeProps {
  message: string | null;
  type?: "error" | "success";
  onClear: () => void;
  duration?: number;
}

export function FeedbackBadge({
  message,
  type = "error",
  onClear,
  duration = 2500,
}: FeedbackBadgeProps) {
  const [displayed, setDisplayed] = useState<{
    message: string | null;
    type: "error" | "success";
  }>({ message, type });

  useEffect(() => {
    if (!message) return;

    setDisplayed({ message, type });
    const timer = setTimeout(onClear, duration);
    return () => clearTimeout(timer);
  }, [message, type, duration, onClear]);

  const isVisible = Boolean(message);

  return (
    <div
      className={`fixed top-19.25 left-1/2 -translate-x-1/2 z-100 rounded-sm px-3.75 pt-1 pb-1.25 text-black text-sm shadow-panel transition-opacity duration-500 pointer-events-none select-none ${
        displayed.type === "error" ? "bg-err" : "bg-ok"
      } ${isVisible ? "opacity-100" : "opacity-0"}`}
    >
      {displayed.message}
    </div>
  );
}
