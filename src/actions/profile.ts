"use server";

import { api } from "@/lib/api";
import type { ProfileAnalysis } from "@/lib/types";

export async function analyzeProfile(data: {
  resume_text: string;
  cgpa: number;
  ielts?: number;
}): Promise<ProfileAnalysis> {
  return api.post<ProfileAnalysis>("/api/v1/analyze-profile", data);
}
