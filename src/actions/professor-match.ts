"use server";

import { api } from "@/lib/api";
import type { ProfessorMatchResponse } from "@/lib/types";

export async function runProfessorMatch(data: {
  research_interests: string[];
  degree_level: string;
  preferred_country?: string;
}): Promise<ProfessorMatchResponse> {
  return api.post<ProfessorMatchResponse>("/api/v1/professor-match", data);
}
