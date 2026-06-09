"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SavedItem, SavedItemType } from "@/lib/types";

interface SavedState {
  items: SavedItem[];
  toggle: (item: Omit<SavedItem, "savedAt">) => void;
  isSaved: (type: SavedItemType, id: number) => boolean;
  remove: (type: SavedItemType, id: number) => void;
  byType: (type: SavedItemType) => SavedItem[];
}

export const useSavedStore = create<SavedState>()(
  persist(
    (set, get) => ({
      items: [],
      toggle: (item) => {
        const exists = get().items.find((i) => i.type === item.type && i.id === item.id);
        if (exists) {
          set({ items: get().items.filter((i) => !(i.type === item.type && i.id === item.id)) });
        } else {
          set({
            items: [
              { ...item, savedAt: new Date().toISOString() },
              ...get().items,
            ],
          });
        }
      },
      isSaved: (type, id) => get().items.some((i) => i.type === type && i.id === id),
      remove: (type, id) =>
        set({ items: get().items.filter((i) => !(i.type === type && i.id === id)) }),
      byType: (type) => get().items.filter((i) => i.type === type),
    }),
    { name: "globalscholar-saved" },
  ),
);
