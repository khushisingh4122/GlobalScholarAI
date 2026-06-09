"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { useApplicationsStore } from "@/lib/stores/applications-store";
import { PageHeader } from "@/components/shared/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { APPLICATION_STATUSES } from "@/lib/constants";
import type { Application } from "@/lib/types";
import { FadeIn } from "@/components/product/motion";

const COLUMNS: Application["status"][] = [
  "researching",
  "preparing",
  "submitted",
  "interview",
  "accepted",
  "rejected",
];

const LABELS: Record<Application["status"], string> = {
  researching: "Researching",
  preparing: "Preparing",
  submitted: "Submitted",
  interview: "Interview",
  accepted: "Accepted",
  rejected: "Rejected",
};

export default function ApplicationsPage() {
  const { applications, add, update, remove } = useApplicationsStore();
  const [showForm, setShowForm] = useState(false);
  const [uni, setUni] = useState("");
  const [program, setProgram] = useState("");
  const [country, setCountry] = useState("");

  function handleAdd() {
    if (!uni.trim()) return;
    add({
      universityName: uni,
      program: program || "Graduate program",
      country: country || "—",
      status: "researching",
    });
    setUni("");
    setProgram("");
    setCountry("");
    setShowForm(false);
  }

  return (
    <div className="py-10">
      <PageHeader
  title="Application tracker"
  description="Kanban-style pipeline for every program you're pursuing."
>
  <Button variant="gradient" onClick={() => setShowForm(!showForm)}>
    <Plus className="h-4 w-4" />
    Add application
  </Button>
</PageHeader>

      {showForm && (
        <FadeIn>
          <Card className="mb-8">
            <CardContent className="grid gap-4 p-6 sm:grid-cols-4">
              <div>
                <Label>University</Label>
                <Input value={uni} onChange={(e) => setUni(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label>Program</Label>
                <Input value={program} onChange={(e) => setProgram(e.target.value)} className="mt-1.5" />
              </div>
              <div>
                <Label>Country</Label>
                <Input value={country} onChange={(e) => setCountry(e.target.value)} className="mt-1.5" />
              </div>
              <div className="flex items-end">
                <Button variant="gradient" className="w-full" onClick={handleAdd}>
                  Save
                </Button>
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      )}

      <div className="flex gap-4 overflow-x-auto pb-4">
        {COLUMNS.map((status) => {
          const items = applications.filter((a) => a.status === status);
          return (
            <div key={status} className="min-w-[220px] flex-1">
              <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {LABELS[status]} ({items.length})
              </h3>
              <div className="space-y-2">
                {items.map((app) => (
                  <Card key={app.id} className="surface-hover">
                    <CardContent className="p-4">
                      <p className="font-medium text-sm">{app.universityName}</p>
                      <p className="text-xs text-muted-foreground">{app.program}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{app.country}</p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <Select
                          value={app.status}
                          onValueChange={(v) =>
                            update(app.id, { status: v as Application["status"] })
                          }
                          options={COLUMNS.map((s) => ({ value: s, label: LABELS[s] }))}
                        />
                        <button
                          type="button"
                          onClick={() => remove(app.id)}
                          className="text-muted-foreground hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
