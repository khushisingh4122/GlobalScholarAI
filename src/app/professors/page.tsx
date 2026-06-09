"use client";

import { useCallback, useState } from "react";
import { Sparkles } from "lucide-react";
import { api } from "@/lib/api";
import type { Paginated, Professor, ProfessorMatchItem } from "@/lib/types";
import { runProfessorMatch } from "@/actions/professor-match";
import { PageHeader } from "@/components/shared/page-header";
import { SearchAutocomplete } from "@/components/product/search-autocomplete";
import { EntityCard } from "@/components/product/entity-card";
import { ErrorBanner } from "@/components/shared/error-banner";
import { ScoreBadge } from "@/components/shared/score-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FadeIn } from "@/components/product/motion";

export default function ProfessorsPage() {
  const [data, setData] = useState<Paginated<Professor> | null>(null);
  const [loading, setLoading] = useState(false);
  const [country, setCountry] = useState("");
  const [interests, setInterests] = useState("machine learning, AI");
  const [aiMatches, setAiMatches] = useState<ProfessorMatchItem[]>([]);
  const [matchLoading, setMatchLoading] = useState(false);
  const [error, setError] = useState("");

  const search = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: "1", page_size: "20" });
      if (country) params.set("country", country);
      setData(await api.get(`/api/v1/professors?${params}`));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Search failed");
    } finally {
      setLoading(false);
    }
  }, [country]);

  async function handleAIMatch() {
    setMatchLoading(true);
    try {
      const res = await runProfessorMatch({
        research_interests: interests.split(",").map((s) => s.trim()).filter(Boolean),
        degree_level: "phd",
        preferred_country: country || undefined,
      });
      setAiMatches(res.matches);
    } catch (e) {
      setError(e instanceof Error ? e.message : "AI match failed");
    } finally {
      setMatchLoading(false);
    }
  }

  return (
    <div className="py-10">
      <PageHeader title="Professor Finder" description="Semantic AI matching and faculty search." />
      <FadeIn className="mb-8">
        <SearchAutocomplete className="max-w-2xl" />
      </FadeIn>
      <Card className="mb-8 border-primary/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Sparkles className="h-4 w-4 text-primary" />
            AI match by research interests
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 sm:flex-row sm:items-end">
          <div className="flex-1">
            <Label>Interests</Label>
            <Input value={interests} onChange={(e) => setInterests(e.target.value)} className="mt-1.5" />
          </div>
          <div>
            <Label>Country (optional)</Label>
            <Input value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1.5" />
          </div>
          <Button variant="gradient" onClick={handleAIMatch} disabled={matchLoading}>
            {matchLoading ? "Matching..." : "Find matches"}
          </Button>
        </CardContent>
      </Card>
      {aiMatches.length > 0 && (
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          {aiMatches.map((m) => (
            <Card key={m.professor_id} className="surface-hover">
              <CardContent className="p-5">
                <div className="flex justify-between gap-2">
                  <div>
                    <a href={`/professors/${m.professor_id}`} className="font-medium hover:text-primary">
                      {m.professor_name}
                    </a>
                    <p className="text-sm text-muted-foreground">{m.university_name}</p>
                  </div>
                  <ScoreBadge score={m.match_percentage} />
                </div>
                <Badge className="mt-2">{m.research_area}</Badge>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
      <ErrorBanner message={error} />
      <Button variant="outline" className="mb-6" onClick={search} disabled={loading}>
        Browse all professors
      </Button>
      <div className="grid gap-4 md:grid-cols-2">
        {data?.items.map((p) => (
          <EntityCard
            key={p.id}
            href={`/professors/${p.id}`}
            title={p.name}
            subtitle={`${p.university_name}${p.department ? ` · ${p.department}` : ""}`}
            footer={
              <p className="line-clamp-1 text-xs text-muted-foreground">
                {p.research_interests.slice(0, 3).join(" · ")}
              </p>
            }
          />
        ))}
      </div>
    </div>
  );
}
