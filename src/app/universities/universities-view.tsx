"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { api } from "@/lib/api";
import type { Paginated, University } from "@/lib/types";
import { PageHeader } from "@/components/shared/page-header";
import { SearchAutocomplete } from "@/components/product/search-autocomplete";
import { LocationFilters, type LocationFilterValues } from "@/components/product/location-filters";
import { EntityCard } from "@/components/product/entity-card";
import { ErrorBanner } from "@/components/shared/error-banner";
import { EmptyState } from "@/components/shared/empty-state";
import { LoadingGrid } from "@/components/shared/loading-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { DEGREES } from "@/lib/constants";
import { FadeIn } from "@/components/product/motion";

export default function UniversitiesView() {
  const searchParams = useSearchParams();
  const [location, setLocation] = useState<LocationFilterValues>({
    country: searchParams.get("country") ?? "",
    city: searchParams.get("city") ?? "",
  });
  const [degree, setDegree] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [page, setPage] = useState(1);
  const [data, setData] = useState<Paginated<University> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = useCallback(
    async (p = page) => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams({ page: String(p), page_size: "12" });
        if (location.country) params.set("country", location.country);
        if (location.city) params.set("city", location.city);
        if (degree) params.set("degree", degree);
        if (cgpa) params.set("cgpa", cgpa);
        setData(await api.get(`/api/v1/universities?${params}`));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Search failed");
      } finally {
        setLoading(false);
      }
    },
    [location, degree, cgpa, page],
  );

  useEffect(() => {
    search(1);
    setPage(1);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="py-10">
      <PageHeader
        title="Universities"
        description="Discover institutions worldwide with dynamic country and city filters."
      />
      <FadeIn className="mb-8">
        <SearchAutocomplete className="max-w-2xl" />
      </FadeIn>
      <div className="surface mb-6 space-y-6 p-6">
        <LocationFilters values={location} onChange={setLocation} />
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <Label>Degree</Label>
            <Select
              value={degree || "all"}
              onValueChange={(v) => setDegree(v === "all" ? "" : v)}
              options={[
                { value: "all", label: "Any" },
                ...DEGREES.map((d) => ({ value: d, label: d })),
              ]}
            />
          </div>
          <div>
            <Label>Your CGPA</Label>
            <Input
              type="number"
              step="0.1"
              placeholder="3.5"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              className="mt-1.5"
            />
          </div>
          <div className="flex items-end">
            <Button
              variant="gradient"
              className="w-full"
              onClick={() => {
                setPage(1);
                search(1);
              }}
              disabled={loading}
            >
              {loading ? "Loading..." : "Apply filters"}
            </Button>
          </div>
        </div>
      </div>
      <ErrorBanner message={error} />
      {loading && <LoadingGrid />}
      {!loading && data?.items.length === 0 && (
        <EmptyState title="No universities" description="Try different filters or explore the map." />
      )}
      {!loading && data && data.items.length > 0 && (
        <>
          <p className="mb-4 text-sm text-muted-foreground">{data.total} universities</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((u) => (
              <EntityCard
                key={u.id}
                href={`/universities/${u.id}`}
                title={u.name}
                subtitle={`${u.city}, ${u.country}`}
                meta={
                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant="outline">{u.tier}</Badge>
                    {u.ranking_qs && <Badge>QS #{u.ranking_qs}</Badge>}
                  </div>
                }
                footer={
                  <p className="text-xs text-muted-foreground">
                    CGPA {u.min_cgpa ?? "—"} · {u.available_degrees.join(", ")}
                  </p>
                }
              />
            ))}
          </div>
          {data.pages > 1 && (
            <div className="mt-8 flex justify-center gap-4">
              <Button
                variant="outline"
                disabled={page <= 1}
                onClick={() => {
                  const n = page - 1;
                  setPage(n);
                  search(n);
                }}
              >
                Previous
              </Button>
              <span className="flex items-center text-sm text-muted-foreground">
                {page} / {data.pages}
              </span>
              <Button
                variant="outline"
                disabled={page >= data.pages}
                onClick={() => {
                  const n = page + 1;
                  setPage(n);
                  search(n);
                }}
              >
                Next
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
