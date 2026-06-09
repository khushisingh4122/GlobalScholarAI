"use client";

import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSavedStore } from "@/lib/stores/saved-store";
import type { SavedItemType } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SaveButton({
  type,
  id,
  title,
  subtitle,
  href,
  variant = "outline",
}: {
  type: SavedItemType;
  id: number;
  title: string;
  subtitle: string;
  href: string;
  variant?: "outline" | "ghost";
}) {
  const { isSaved, toggle } = useSavedStore();
  const saved = isSaved(type, id);

  return (
    <Button
      variant={variant}
      size="sm"
      onClick={() => toggle({ type, id, title, subtitle, href })}
      className={cn(saved && "border-primary text-primary")}
    >
      <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
      {saved ? "Saved" : "Save"}
    </Button>
  );
}
