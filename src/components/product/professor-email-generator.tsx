"use client";

import { useState } from "react";
import { Copy, Mail, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useStudentStore } from "@/lib/stores/student-store";
import type { Professor } from "@/lib/types";

export function ProfessorEmailGenerator({ professor }: { professor: Professor }) {
  const student = useStudentStore();
  const [name, setName] = useState(student.name || "Your Name");
  const [interest, setInterest] = useState(
    professor.research_interests[0] ?? "your research area",
  );
  const [copied, setCopied] = useState(false);

  const uni = professor.university?.name ?? "your university";
  const email = professor.email ?? "professor@university.edu";

  const body = `Dear ${professor.name},

I am writing to express my strong interest in pursuing graduate studies under your supervision at ${uni}. I am particularly drawn to your work in ${interest}, which aligns closely with my academic background and research goals.

I hold a CGPA of ${student.cgpa} and have developed skills relevant to your lab's focus. I would welcome the opportunity to discuss potential ${professor.accepting_phd ? "PhD" : "graduate"} positions in your group.

I have attached my CV and would be grateful for any guidance on the application process.

Thank you for your time and consideration.

Best regards,
${name}`;

  const subject = `Prospective Graduate Student — Interest in ${interest}`;

  async function copyAll() {
    await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Mail className="h-4 w-4 text-primary" />
          Email outreach generator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <Label>Your name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} className="mt-1.5" />
          </div>
          <div>
            <Label>Research focus</Label>
            <Input value={interest} onChange={(e) => setInterest(e.target.value)} className="mt-1.5" />
          </div>
        </div>
        <div>
          <Label className="text-muted-foreground">To: {email}</Label>
          <p className="mt-2 text-sm font-medium">Subject: {subject}</p>
        </div>
        <Textarea value={body} readOnly rows={12} className="font-mono text-xs" />
        <div className="flex gap-2">
          <Button variant="gradient" onClick={copyAll}>
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            Copy email
          </Button>
          <Button variant="outline" asChild>
            <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`}>
              Open in mail app
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
