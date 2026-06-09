import Link from "next/link";
import { api } from "@/lib/api";
import type { Professor } from "@/lib/types";
import { DetailHero, DetailBadge } from "@/components/product/detail-hero";
import { SaveButtonClient } from "@/components/product/save-button-client";
import { ProfessorEmailGenerator } from "@/components/product/professor-email-generator";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";

export default async function ProfessorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let p: Professor | null = null;
  try {
    p = await api.get<Professor>(`/api/v1/professors/${id}`);
  } catch {
    notFound();
  }

  const uni = p.university;

  return (
    <div className="py-10">
      <DetailHero
        backHref="/professors"
        backLabel="Professors"
        title={p.name}
        subtitle={[p.title, p.department, uni?.name].filter(Boolean).join(" · ")}
        badges={
          <>
            {p.accepting_phd && <DetailBadge>Accepting PhD</DetailBadge>}
            {p.accepting_masters && <DetailBadge>Accepting Masters</DetailBadge>}
            {p.h_index != null && <DetailBadge>h-index {p.h_index}</DetailBadge>}
          </>
        }
        actions={
          <SaveButtonClient
            type="professor"
            id={p.id}
            title={p.name}
            subtitle={uni?.name ?? ""}
            href={`/professors/${p.id}`}
          />
        }
      />

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Research interests</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {p.research_interests.map((i) => (
                <Badge key={i}>{i}</Badge>
              ))}
            </CardContent>
          </Card>
          {p.recent_papers && p.recent_papers.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent publications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {p.recent_papers.map((paper, i) => (
                  <div key={i} className="border-b border-border pb-3 last:border-0">
                    <p className="font-medium text-sm">{paper.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {paper.year}
                      {paper.venue && ` · ${paper.venue}`}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
          <ProfessorEmailGenerator professor={p} />
        </div>
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p>Citations: {p.citation_count?.toLocaleString() ?? "—"}</p>
              <p>Publications: {p.publications_count ?? "—"}</p>
              {p.lab_name && <p>Lab: {p.lab_name}</p>}
              {p.email && <p className="break-all">Email: {p.email}</p>}
            </CardContent>
          </Card>
          {uni && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Institution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{uni.name}</p>
                <p className="text-sm text-muted-foreground">
                  {uni.city}, {uni.country}
                </p>
                <Button variant="outline" size="sm" className="mt-3" asChild>
                  <Link href={`/universities/${uni.id}`}>View university</Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
