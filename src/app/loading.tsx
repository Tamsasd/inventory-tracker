import { Spinner } from "@/src/components/Spinner";

export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-txt-primary select-none">
      <Spinner size="md" />
      <span className="text-sm">loading...</span>
    </div>
  );
}
