"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Application } from "@/lib/types";

interface ApplicationsState {
  applications: Application[];
  add: (app: Omit<Application, "id" | "createdAt">) => void;
  update: (id: string, data: Partial<Application>) => void;
  remove: (id: string) => void;
}

export const useApplicationsStore = create<ApplicationsState>()(
  persist(
    (set, get) => ({
      applications: [],
      add: (app) =>
        set({
          applications: [
            {
              ...app,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
            ...get().applications,
          ],
        }),
      update: (id, data) =>
        set({
          applications: get().applications.map((a) =>
            a.id === id ? { ...a, ...data } : a,
          ),
        }),
      remove: (id) =>
        set({ applications: get().applications.filter((a) => a.id !== id) }),
    }),
    { name: "globalscholar-applications" },
  ),
);
