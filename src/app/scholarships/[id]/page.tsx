import Link from "next/link";
import { api } from "@/lib/api";
import type { Scholarship } from "@/lib/types";
import { DetailHero, DetailBadge } from "@/components/product/detail-hero";
import { SaveButtonClient } from "@/components/product/save-button-client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";

export default async function ScholarshipDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  let s: Scholarship | null = null;
  try {
    s = await api.get<Scholarship>(`/api/v1/scholarships/${id}`);
  } catch {
    notFound();
  }

  return (
    <div className="py-10">
      <DetailHero
        backHref="/scholarships"
        backLabel="Scholarships"
        title={s.name}
        subtitle={`${s.provider} · ${s.country}`}
        badges={
          <>
            {s.is_fully_funded && <Badge variant="success">Fully funded</Badge>}
            <DetailBadge>{s.scholarship_type}</DetailBadge>
          </>
        }
        actions={
          <SaveButtonClient
            type="scholarship"
            id={s.id}
            title={s.name}
            subtitle={s.country}
            href={`/scholarships/${s.id}`}
          />
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {s.description && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.description}</p>
              </CardContent>
            </Card>
          )}
          {s.benefits && s.benefits.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Benefits</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {s.benefits.map((b) => (
                    <li key={b}>· {b}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
          {s.tips && s.tips.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Application tips</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {s.tips.map((t) => (
                    <li key={t}>· {t}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Eligibility</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm">
            <p>
              <span className="text-muted-foreground">Degrees: </span>
              {s.eligible_degrees.join(", ")}
            </p>
            <p>
              <span className="text-muted-foreground">Min CGPA: </span>
              {s.min_cgpa ?? "—"}
            </p>
            <p>
              <span className="text-muted-foreground">Deadline: </span>
              {s.application_deadline ?? "—"}
            </p>
            {s.total_value_usd && (
              <p>
                <span className="text-muted-foreground">Est. value: </span>$
                {s.total_value_usd.toLocaleString()}
              </p>
            )}
            {s.application_url && (
              <Button variant="gradient" className="w-full" asChild>
                <a href={s.application_url} target="_blank" rel="noopener noreferrer">
                  Apply / Learn more
                </a>
              </Button>
            )}
            <Button variant="outline" className="w-full" asChild>
              <Link href="/match">Check university match</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
