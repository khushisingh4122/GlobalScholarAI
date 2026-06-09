import { cn } from "@/lib/utils";

export function ScoreBadge({ score, size = "md" }: { score: number; size?: "sm" | "md" | "lg" }) {
  const color =
    score >= 80 ? "text-emerald-600 dark:text-emerald-400" :
    score >= 60 ? "text-primary" :
    "text-amber-600 dark:text-amber-400";

  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold tabular-nums",
        color,
        size === "sm" && "text-sm",
        size === "md" && "text-xl",
        size === "lg" && "text-3xl",
      )}
    >
      {score.toFixed(0)}%
    </span>
  );
}
