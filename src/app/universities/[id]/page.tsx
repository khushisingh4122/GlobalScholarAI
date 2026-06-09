import Link from "next/link";
import { ExternalLink, MapPin } from "lucide-react";
import { api } from "@/lib/api";
import type { University } from "@/lib/types";
import { DetailHero, DetailBadge } from "@/components/product/detail-hero";
import { SaveButtonClient } from "@/components/product/save-button-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";

async function getUniversity(id: string): Promise<University | null> {
  try {
    return await api.get<University>(`/api/v1/universities/${id}`);
  } catch {
    return null;
  }
}

export default async function UniversityDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const uni = await getUniversity(id);
  if (!uni) notFound();

  return (
    <div className="py-10">
      <DetailHero
        backHref="/universities"
        backLabel="Universities"
        title={uni.name}
        subtitle={`${uni.city}, ${uni.country}`}
        badges={
          <>
            <DetailBadge>{uni.tier}</DetailBadge>
            {uni.ranking_qs && <DetailBadge>QS #{uni.ranking_qs}</DetailBadge>}
            {uni.abbreviation && <DetailBadge>{uni.abbreviation}</DetailBadge>}
          </>
        }
        actions={
          <>
            <SaveButtonClient
              type="university"
              id={uni.id}
              title={uni.name}
              subtitle={`${uni.city}, ${uni.country}`}
              href={`/universities/${uni.id}`}
            />
            {uni.website_url && (
              <Button variant="outline" size="sm" asChild>
                <a href={uni.website_url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                  Website
                </a>
              </Button>
            )}
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {uni.description && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{uni.description}</p>
              </CardContent>
            </Card>
          )}
          {uni.highlights && uni.highlights.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Highlights</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {uni.highlights.map((h) => (
                    <li key={h} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="text-primary">·</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
          {uni.research_areas && uni.research_areas.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Research areas</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {uni.research_areas.map((a) => (
                  <Badge key={a}>{a}</Badge>
                ))}
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Admission snapshot</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <Row label="Min CGPA" value={uni.min_cgpa?.toString() ?? "—"} />
              <Row label="Min IELTS" value={uni.min_ielts?.toString() ?? "—"} />
              <Row label="Min TOEFL" value={uni.min_toefl?.toString() ?? "—"} />
              <Row label="Degrees" value={uni.available_degrees.join(", ")} />
              <Row label="Language" value={uni.language_of_instruction ?? "—"} />
              <Row label="Acceptance" value={uni.acceptance_rate ? `${uni.acceptance_rate}%` : "—"} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick actions</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Button variant="gradient" asChild className="w-full">
                <Link href={`/match?country=${encodeURIComponent(uni.country)}`}>
                  Check my match
                </Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href={`/scholarships?country=${encodeURIComponent(uni.country)}`}>
                  Scholarships in {uni.country}
                </Link>
              </Button>
              <Button variant="outline" asChild className="w-full">
                <Link href={`/professors?country=${encodeURIComponent(uni.country)}`}>
                  Find professors
                </Link>
              </Button>
            </CardContent>
          </Card>
          {uni.latitude != null && uni.longitude != null && (
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin className="h-3 w-3" />
              {uni.latitude.toFixed(2)}, {uni.longitude.toFixed(2)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}
