"use server";

import { api } from "@/lib/api";

export async function sendAssistantMessage(data: {
  message: string;
  history: { role: string; content: string }[];
  student_cgpa?: number;
  student_interests?: string[];
}) {
  return api.post<{
    reply: string;
    suggested_actions: { label: string; href: string }[];
  }>("/api/v1/assistant/chat", data);
}
