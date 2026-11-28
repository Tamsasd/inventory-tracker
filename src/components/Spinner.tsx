export function Spinner({ size = "md" }: { size?: "sm" | "md" }) {
  const dimensions =
    size === "sm" ? "w-4 h-4 border-2" : "w-8 h-8 border-[3px]";

  return (
    <span
      className={`inline-block ${dimensions} rounded-full border-txt-secondary border-t-txt animate-spin`}
      aria-label="Betöltés"
    />
  );
}
