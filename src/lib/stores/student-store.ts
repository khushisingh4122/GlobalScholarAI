"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface StudentState {
  name: string;
  cgpa: number;
  ielts: number;
  interests: string[];
  readinessScore: number | null;
  setProfile: (data: Partial<Pick<StudentState, "name" | "cgpa" | "ielts" | "interests">>) => void;
  setReadinessScore: (score: number) => void;
}

export const useStudentStore = create<StudentState>()(
  persist(
    (set) => ({
      name: "",
      cgpa: 3.5,
      ielts: 6.5,
      interests: ["AI", "Computer Science"],
      readinessScore: null,
      setProfile: (data) => set((s) => ({ ...s, ...data })),
      setReadinessScore: (readinessScore) => set({ readinessScore }),
    }),
    { name: "globalscholar-student" },
  ),
);
