import { cn } from "@/lib/utils";

export function StatusPill({
  status,
  className,
}: {
  status: "baru" | "diproses" | "siap" | "selesai";
  className?: string;
}) {
  const styles: Record<string, string> = {
    baru: "bg-blue-500/15 text-blue-600 border-blue-500/30 dark:text-blue-400",
    diproses: "bg-amber-500/15 text-amber-600 border-amber-500/30 dark:text-amber-400",
    siap: "bg-primary/15 text-primary border-primary/30",
    selesai: "bg-zinc-500/15 text-zinc-500 border-zinc-500/30",
  };
  const labels: Record<string, string> = {
    baru: "Baru",
    diproses: "Diproses",
    siap: "Siap",
    selesai: "Selesai",
  };
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1 rounded-full border px-2.5 text-xs font-semibold",
        styles[status],
        className
      )}
    >
      {status === "baru" ? (
        <span className="size-1.5 rounded-full bg-current animate-pulse" />
      ) : null}
      {labels[status]}
    </span>
  );
}
