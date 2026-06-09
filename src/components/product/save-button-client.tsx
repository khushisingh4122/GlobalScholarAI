"use client";

import { SaveButton } from "@/components/product/save-button";
import type { SavedItemType } from "@/lib/types";

export function SaveButtonClient(props: {
  type: SavedItemType;
  id: number;
  title: string;
  subtitle: string;
  href: string;
}) {
  return <SaveButton {...props} />;
}
