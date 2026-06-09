"use client";

import { useState } from "react";
import { Target } from "lucide-react";
import { runScholarshipMatch } from "@/actions/match";
import type { MatchResponse } from "@/lib/types";
import { PageHeader } from "@/components/shared/page-header";
import { ErrorBanner } from "@/components/shared/error-banner";
import { ScoreBadge } from "@/components/shared/score-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { COUNTRIES } from "@/lib/constants";

export default function MatchPage() {
  const [cgpa, setCgpa] = useState("3.5");
  const [ielts, setIelts] = useState("6.5");
  const [toefl, setToefl] = useState("");
  const [papers, setPapers] = useState("2");
  const [degree, setDegree] = useState("master");
  const [countries, setCountries] = useState("China, Japan, United Kingdom");
  const [interests, setInterests] = useState("AI, Machine Learning, Computer Science");
  const [result, setResult] = useState<MatchResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleMatch() {
    setLoading(true);
    setError("");
    try {
      setResult(
        await runScholarshipMatch({
          cgpa: parseFloat(cgpa),
          ielts: ielts ? parseFloat(ielts) : undefined,
          toefl: toefl ? parseInt(toefl, 10) : undefined,
          research_papers_count: parseInt(papers, 10) || 0,
          degree_level: degree,
          preferred_countries: countries.split(",").map((s) => s.trim()).filter(Boolean),
          research_interests: interests.split(",").map((s) => s.trim()).filter(Boolean),
        }),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : "Match failed");
      setResult(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="py-10">
      <PageHeader
        title="Scholarship Match"
        description="AI scoring ranks universities by fit — CGPA, English, research, and scholarship eligibility."
      />

      <div className="grid gap-8 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="h-4 w-4 text-primary" />
              Your profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <Label>CGPA</Label>
                <Input value={cgpa} onChange={(e) => setCgpa(e.target.value)} type="number" step="0.1" className="mt-1.5" />
              </div>
              <div>
                <Label>IELTS</Label>
                <Input value={ielts} onChange={(e) => setIelts(e.target.value)} type="number" step="0.5" className="mt-1.5" />
              </div>
              <div>
                <Label>TOEFL (optional)</Label>
                <Input value={toefl} onChange={(e) => setToefl(e.target.value)} type="number" className="mt-1.5" />
              </div>
              <div>
                <Label>Research papers</Label>
                <Input value={papers} onChange={(e) => setPapers(e.target.value)} type="number" className="mt-1.5" />
              </div>
            </div>
            <div>
              <Label>Degree level</Label>
              <Input value={degree} onChange={(e) => setDegree(e.target.value)} placeholder="master, phd" className="mt-1.5" />
            </div>
            <div>
              <Label>Preferred countries</Label>
              <Input value={countries} onChange={(e) => setCountries(e.target.value)} className="mt-1.5" />
              <div className="mt-2 flex flex-wrap gap-1">
              {(COUNTRIES || []).slice(0, 5).map((c) => (
                  <button
                    key={c}
                    type="button"
                    className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground hover:bg-accent"
                    onClick={() =>
                      setCountries((prev) =>
                        prev.includes(c) ? prev : prev ? `${prev}, ${c}` : c,
                      )
                    }
                  >
                    + {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label>Research interests</Label>
              <Input value={interests} onChange={(e) => setInterests(e.target.value)} className="mt-1.5" />
            </div>
            <Button variant="gradient" className="w-full" onClick={handleMatch} disabled={loading}>
              {loading ? "Analyzing..." : "Find matches"}
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4 lg:col-span-3">
          <ErrorBanner message={error} />
          {result && (
            <p className="text-sm text-muted-foreground">
              Evaluated {result.total_evaluated} universities · Top {result.top_k} shown
            </p>
          )}
          {result?.matches.map((m, i) => (
            <Card key={m.university_id} className={i === 0 ? "border-primary/30 shadow-glow" : "surface-hover"}>
              <CardHeader className="flex flex-row items-start justify-between gap-4">
                <div>
                  <CardTitle>{m.university_name}</CardTitle>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {m.city}, {m.country} · {m.tier}
                    {m.ranking_qs != null && ` · QS #${m.ranking_qs}`}
                  </p>
                </div>
                <ScoreBadge score={m.match_score} size="lg" />
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm leading-relaxed text-muted-foreground">{m.explanation}</p>
                {m.scholarship_eligibility.length > 0 && (
                  <div>
                    <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Eligible scholarships
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {m.scholarship_eligibility.map((s) => (
                        <Badge key={s.scholarship_id} variant={s.is_fully_funded ? "success" : "secondary"}>
                          {s.scholarship_name} ({s.confidence_score.toFixed(0)}%)
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
          {!loading && !result && !error && (
            <div className="rounded-xl border border-dashed border-border py-20 text-center text-muted-foreground">
              Enter your profile and run the match engine.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
