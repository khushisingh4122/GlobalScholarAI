"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { cn } from "@/lib/utils";

const REGIONS: {
  country: string;
  label: string;
  top: string;
  left: string;
  size: "sm" | "md" | "lg";
}[] = [
  { country: "USA", label: "USA", top: "38%", left: "18%", size: "lg" },
  { country: "Canada", label: "Canada", top: "22%", left: "20%", size: "md" },
  { country: "United Kingdom", label: "UK", top: "28%", left: "46%", size: "md" },
  { country: "Germany", label: "Germany", top: "32%", left: "52%", size: "sm" },
  { country: "China", label: "China", top: "40%", left: "72%", size: "lg" },
  { country: "Japan", label: "Japan", top: "38%", left: "82%", size: "md" },
  { country: "South Korea", label: "Korea", top: "36%", left: "78%", size: "sm" },
  { country: "Thailand", label: "Thailand", top: "52%", left: "74%", size: "sm" },
  { country: "Singapore", label: "Singapore", top: "58%", left: "76%", size: "sm" },
  { country: "Australia", label: "Australia", top: "72%", left: "82%", size: "md" },
];

export function WorldMap({
  counts,
  selected,
  onSelect,
}: {
  counts: Record<string, number>;
  selected: string | null;
  onSelect: (country: string | null) => void;
}) {
  const max = Math.max(...Object.values(counts), 1);

  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-muted/30 to-background">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.08),transparent_70%)]" />
      {REGIONS.map((r, i) => {
        const count = counts[r.country] ?? 0;
        const scale = 0.7 + (count / max) * 0.6;
        const isActive = selected === r.country;
        return (
          <motion.button
            key={r.country}
            type="button"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: scale * 1.15 }}
            onClick={() => onSelect(isActive ? null : r.country)}
            className={cn(
              "absolute flex flex-col items-center justify-center rounded-full border-2 font-medium transition-shadow",
              isActive
                ? "border-primary bg-primary text-primary-foreground shadow-glow"
                : "border-primary/40 bg-primary/20 text-primary hover:bg-primary/30",
              r.size === "lg" && "h-14 w-14 text-xs",
              r.size === "md" && "h-11 w-11 text-[10px]",
              r.size === "sm" && "h-9 w-9 text-[9px]",
            )}
            style={{ top: r.top, left: r.left, transform: `scale(${scale})` }}
          >
            <span>{r.label}</span>
            {count > 0 && (
              <span className={cn("tabular-nums", isActive ? "opacity-90" : "opacity-70")}>
                {count}
              </span>
            )}
          </motion.button>
        );
      })}
      <p className="absolute bottom-4 left-4 text-xs text-muted-foreground">
        Click a region to explore universities
      </p>
      {selected && (
        <Link
          href={`/universities?country=${encodeURIComponent(selected)}`}
          className="absolute bottom-4 right-4 text-sm font-medium text-primary hover:underline"
        >
          View all in {selected} →
        </Link>
      )}
    </div>
  );
}
