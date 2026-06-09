"use client";

import Link from "next/link";
import { Bookmark, Gauge, Target, FileStack } from "lucide-react";
import { useSavedStore } from "@/lib/stores/saved-store";
import { useStudentStore } from "@/lib/stores/student-store";
import { useApplicationsStore } from "@/lib/stores/applications-store";
import { PageHeader } from "@/components/shared/page-header";
import { ScoreBadge } from "@/components/shared/score-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FadeIn, Stagger, StaggerItem } from "@/components/product/motion";
import { analyzeProfile } from "@/actions/profile";
import { useState } from "react";

export default function StudentHubPage() {
  const saved = useSavedStore();
  const student = useStudentStore();
  const apps = useApplicationsStore();
  const [scanning, setScanning] = useState(false);

  const unis = saved.byType("university");
  const schol = saved.byType("scholarship");
  const profs = saved.byType("professor");

  async function refreshReadiness() {
    setScanning(true);
    try {
      const res = await analyzeProfile({
        resume_text:
          `Student ${student.name || "applicant"} pursuing international graduate study. ` +
          `Skills and interests: ${student.interests.join(", ")}. ` +
          `Research-oriented profile with CGPA ${student.cgpa}.`,
        cgpa: student.cgpa,
        ielts: student.ielts,
      });
      student.setReadinessScore(res.scholarship_readiness_score);
    } finally {
      setScanning(false);
    }
  }

  return (
    <div className="py-10">
      <PageHeader
        title="My Hub"
        description="Your saved schools, scholarships, readiness score, and applications in one place."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <MetricCard icon={Gauge} label="Readiness" value={student.readinessScore != null ? `${student.readinessScore.toFixed(0)}%` : "—"} />
        <MetricCard icon={Bookmark} label="Saved" value={String(saved.items.length)} />
        <MetricCard icon={FileStack} label="Applications" value={String(apps.applications.length)} />
        <MetricCard icon={Target} label="CGPA" value={String(student.cgpa)} />
      </div>

      <FadeIn>
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-base">Your profile</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-4">
            <div>
              <Label>Name</Label>
              <Input
                value={student.name}
                onChange={(e) => student.setProfile({ name: e.target.value })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>CGPA</Label>
              <Input
                type="number"
                step="0.1"
                value={student.cgpa}
                onChange={(e) => student.setProfile({ cgpa: parseFloat(e.target.value) || 0 })}
                className="mt-1.5"
              />
            </div>
            <div>
              <Label>IELTS</Label>
              <Input
                type="number"
                step="0.5"
                value={student.ielts}
                onChange={(e) => student.setProfile({ ielts: parseFloat(e.target.value) || 0 })}
                className="mt-1.5"
              />
            </div>
            <div className="flex items-end">
              <Button variant="gradient" className="w-full" onClick={refreshReadiness} disabled={scanning}>
                {scanning ? "Calculating..." : "Update readiness"}
              </Button>
            </div>
          </CardContent>
          {student.readinessScore != null && (
            <CardContent className="border-t border-border pt-4">
              <p className="text-sm text-muted-foreground">Scholarship readiness</p>
              <ScoreBadge score={student.readinessScore} size="lg" />
            </CardContent>
          )}
        </Card>
      </FadeIn>

      <Stagger className="grid gap-8 lg:grid-cols-3">
        <SavedSection title="Universities" items={unis} emptyHref="/universities" />
        <SavedSection title="Scholarships" items={schol} emptyHref="/scholarships" />
        <SavedSection title="Professors" items={profs} emptyHref="/professors" />
      </Stagger>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant="gradient" asChild>
          <Link href="/applications">Application tracker</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/match">Run match</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/profile">Full profile analysis</Link>
        </Button>
      </div>
    </div>
  );
}

function MetricCard({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <Card className="surface-hover">
      <CardContent className="flex items-center gap-4 p-5">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-5 w-5" />
        </span>
        <div>
          <p className="text-xs text-muted-foreground">{label}</p>
          <p className="text-2xl font-semibold tabular-nums">{value}</p>
        </div>
      </CardContent>
    </Card>
  );
}

function SavedSection({
  title,
  items,
  emptyHref,
}: {
  title: string;
  items: { title: string; subtitle: string; href: string }[];
  emptyHref: string;
}) {
  return (
    <StaggerItem>
      <Card className="h-full">
        <CardHeader>
          <CardTitle className="text-base">{title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {items.length === 0 ? (
            <Link href={emptyHref} className="text-sm text-primary hover:underline">
              Browse {title.toLowerCase()} →
            </Link>
          ) : (
            items.slice(0, 5).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg border border-border p-3 transition-colors hover:bg-accent"
              >
                <p className="text-sm font-medium line-clamp-1">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.subtitle}</p>
              </Link>
            ))
          )}
        </CardContent>
      </Card>
    </StaggerItem>
  );
}
