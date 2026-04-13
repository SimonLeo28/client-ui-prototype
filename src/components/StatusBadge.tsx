import { Batch } from "@/context/ProductionContext";
import { cn } from "@/lib/utils";

const statusConfig: Record<Batch["status"], { color: string; bg: string }> = {
  "Initial Entry": { color: "text-muted-foreground", bg: "bg-muted" },
  Ready: { color: "text-primary", bg: "bg-primary/10" },
  Running: { color: "text-success", bg: "bg-success/10" },
  Paused: { color: "text-warning", bg: "bg-warning/10" },
  Completed: { color: "text-muted-foreground", bg: "bg-muted/50" },
};

export const StatusBadge = ({ status }: { status: Batch["status"] }) => {
  const config = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        config.bg,
        config.color
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          status === "Running" ? "bg-success animate-pulse" : "",
          status === "Paused" ? "bg-warning" : "",
          status === "Ready" ? "bg-primary" : "",
          status === "Completed" ? "bg-muted-foreground" : "",
          status === "Initial Entry" ? "bg-muted-foreground" : ""
        )}
      />
      {status}
    </span>
  );
};
