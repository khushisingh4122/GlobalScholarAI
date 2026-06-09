"use server";

import { api } from "@/lib/api";
import type { MatchResponse } from "@/lib/types";

export async function runScholarshipMatch(data: {
  cgpa: number;
  ielts?: number;
  toefl?: number;
  research_papers_count: number;
  degree_level: string;
  preferred_countries: string[];
  research_interests: string[];
}): Promise<MatchResponse> {
  return api.post<MatchResponse>("/api/v1/match", data);
}
