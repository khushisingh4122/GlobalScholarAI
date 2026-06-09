"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { DashboardStats } from "@/lib/types";
import { WorldMap } from "@/components/explore/world-map";
import { PageHeader } from "@/components/shared/page-header";
import { EntityCard } from "@/components/product/entity-card";
import { FadeIn } from "@/components/product/motion";
import type { University, Paginated } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export default function ExplorePage() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [selected, setSelected] = useState<string | null>(null);
  const [unis, setUnis] = useState<University[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get<DashboardStats>("/api/v1/dashboard/stats").then((s) => {
      const map: Record<string, number> = {};
      s.country_counts.forEach((c) => {
        map[c.country] = c.count;
      });
      setCounts(map);
    });
  }, []);

  useEffect(() => {
    if (!selected) {
      setUnis([]);
      return;
    }
    setLoading(true);
    api
      .get<Paginated<University>>(
        `/api/v1/universities?country=${encodeURIComponent(selected)}&page_size=6`,
      )
      .then((r) => setUnis(r.items))
      .finally(() => setLoading(false));
  }, [selected]);

  return (
    <div className="py-10">
      <PageHeader
        title="Explore the world"
        description="Interactive map of study destinations — click a region to discover universities."
      />

      <FadeIn>
        <WorldMap counts={counts} selected={selected} onSelect={setSelected} />
      </FadeIn>

      {selected && (
        <FadeIn className="mt-10">
          <h2 className="mb-4 text-xl font-semibold">
            Top universities in {selected}
            {loading && <span className="text-muted-foreground"> · loading</span>}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {unis.map((u) => (
              <EntityCard
                key={u.id}
                href={`/universities/${u.id}`}
                title={u.name}
                subtitle={`${u.city}, ${u.country}`}
                meta={<Badge>{u.tier}</Badge>}
              />
            ))}
          </div>
        </FadeIn>
      )}
    </div>
  );
}
