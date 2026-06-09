import { Globe, GraduationCap, Award, Users } from "lucide-react";
import { api } from "@/lib/api";
import type { DashboardStats } from "@/lib/types";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const metadata = { title: "Dashboard" };

async function getStats(): Promise<DashboardStats | null> {
  try {
    return await api.get<DashboardStats>("/api/v1/dashboard/stats");
  } catch {
    return null;
  }
}

export default async function DashboardPage() {
  const stats = await getStats();

  const metrics = stats
    ? [
        { label: "Universities", value: stats.total_universities, icon: GraduationCap },
        { label: "Scholarships", value: stats.total_scholarships, icon: Award },
        { label: "Professors", value: stats.total_professors, icon: Users },
        { label: "Countries", value: stats.country_counts.length, icon: Globe },
      ]
    : [];

  return (
    <div className="py-10">
      <PageHeader
        title="Dashboard"
        description="Platform analytics and popular study destinations."
      />

      {!stats && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
          Could not reach the API. Ensure the backend is running at{" "}
          {process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000"}.
        </p>
      )}

      {stats && (
        <>
          <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => (
              <Card key={m.label} className="surface-hover">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {m.label}
                  </CardTitle>
                  <m.icon className="h-4 w-4 text-primary" />
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-semibold tabular-nums tracking-tight">
                    {m.value.toLocaleString()}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Popular destinations</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {stats.popular_destinations.map((d) => (
                <Badge key={d} variant="secondary" className="px-3 py-1">
                  {d}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Universities by country</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {stats.country_counts.map((c) => {
                const pct = (c.count / stats.total_universities) * 100;
                return (
                  <div key={c.country}>
                    <div className="mb-1.5 flex justify-between text-sm">
                      <span className="font-medium">{c.country}</span>
                      <span className="tabular-nums text-muted-foreground">{c.count}</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-primary to-violet-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
