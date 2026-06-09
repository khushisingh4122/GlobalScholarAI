"use server";

import { api } from "@/lib/api";
import type { SOPResponse } from "@/lib/types";

export async function generateSOP(data: {
  student_name: string;
  degree: string;
  cgpa: number;
  projects: string[];
  skills: string[];
  research_interests: string[];
  target_university: string;
  target_country: string;
}): Promise<SOPResponse> {
  return api.post<SOPResponse>("/api/v1/generate-sop", data);
}
