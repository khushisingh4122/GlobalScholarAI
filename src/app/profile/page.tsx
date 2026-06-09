"use client";

import { useState } from "react";
import { analyzeProfile } from "@/actions/profile";
import type { ProfileAnalysis } from "@/lib/types";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorBanner } from "@/components/shared/error-banner";
import { ScoreBadge } from "@/components/shared/score-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const [resume, setResume] = useState("");
  const [cgpa, setCgpa] = useState("3.4");
  const [ielts, setIelts] = useState("6.5");
  const [result, setResult] = useState<ProfileAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleAnalyze() {
    if (resume.trim().length < 50) {
      setError("Please paste at least 50 characters of resume text.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      setResult(
        await analyzeProfile({
          resume_text: resume,
          cgpa: parseFloat(cgpa),
          ielts: ielts ? parseFloat(ielts) : undefined,
        }),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="py-10">
      <PageHeader
        title="Profile Analyzer"
        description="Understand your scholarship readiness — strengths, gaps, and missing skills."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        <Card>
          <CardContent className="space-y-4 p-6">
            <div>
              <Label>Resume / CV text</Label>
              <Textarea
                value={resume}
                onChange={(e) => setResume(e.target.value)}
                rows={14}
                placeholder="Paste your resume content here — education, projects, skills, experience..."
                className="mt-1.5 font-mono text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>CGPA</Label>
                <Input value={cgpa} onChange={(e) => setCgpa(e.target.value)} type="number" step="0.1" className="mt-1.5" />
              </div>
              <div>
                <Label>IELTS</Label>
                <Input value={ielts} onChange={(e) => setIelts(e.target.value)} type="number" step="0.5" className="mt-1.5" />
              </div>
            </div>
            <Button variant="gradient" className="w-full" onClick={handleAnalyze} disabled={loading}>
              {loading ? "Analyzing..." : "Analyze profile"}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <ErrorBanner message={error} />
          {result && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Profile strength
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScoreBadge score={result.profile_strength_score} size="lg" />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Scholarship readiness
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScoreBadge score={result.scholarship_readiness_score} size="lg" />
                  </CardContent>
                </Card>
              </div>
              <InsightCard title="Strengths" items={result.strengths} variant="success" />
              <InsightCard title="Areas to improve" items={result.weaknesses} />
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Detected skills</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {result.detected_skills.map((s) => (
                    <Badge key={s} variant="success">{s}</Badge>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Recommended to add</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {result.missing_skills.map((s) => (
                    <Badge key={s} variant="outline">{s}</Badge>
                  ))}
                </CardContent>
              </Card>
            </>
          )}
          {!result && !loading && (
            <div className="rounded-xl border border-dashed border-border py-20 text-center text-muted-foreground">
              Results will appear after analysis.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function InsightCard({
  title,
  items,
  variant,
}: {
  title: string;
  items: string[];
  variant?: "success";
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {items.map((item, i) => (
            <li key={i} className="flex gap-2">
              <span className={variant === "success" ? "text-emerald-500" : "text-primary"}>·</span>
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
