"use client";

import { useCallback, useState } from "react";
import { api } from "@/lib/api";
import type { Paginated, Scholarship } from "@/lib/types";
import { PageHeader } from "@/components/shared/page-header";
import { SearchAutocomplete } from "@/components/product/search-autocomplete";
import { LocationFilters, type LocationFilterValues } from "@/components/product/location-filters";
import { EntityCard } from "@/components/product/entity-card";
import { ErrorBanner } from "@/components/shared/error-banner";
import { LoadingGrid } from "@/components/shared/loading-grid";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/product/motion";

export default function ScholarshipsPage() {
  const [location, setLocation] = useState<LocationFilterValues>({ country: "", city: "" });
  const [data, setData] = useState<Paginated<Scholarship> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const search = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: "1", page_size: "24" });
      if (location.country) params.set("country", location.country);
      setData(await api.get(`/api/v1/scholarships?${params}`));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed");
    } finally {
      setLoading(false);
    }
  }, [location]);

  return (
    <div className="py-10">
      <PageHeader title="Scholarships" description="Funding opportunities matched to your profile." />
      <FadeIn className="mb-8">
        <SearchAutocomplete className="max-w-2xl" />
      </FadeIn>
      <div className="surface mb-6 p-6">
        <LocationFilters values={location} onChange={setLocation} />
        <Button variant="gradient" className="mt-4" onClick={search} disabled={loading}>
          Search scholarships
        </Button>
      </div>
      <ErrorBanner message={error} />
      {loading && <LoadingGrid count={4} />}
      <div className="grid gap-4 md:grid-cols-2">
        {data?.items.map((s) => (
          <EntityCard
            key={s.id}
            href={`/scholarships/${s.id}`}
            title={s.name}
            subtitle={`${s.provider} · ${s.country}`}
            meta={
              <>
                {s.is_fully_funded && <Badge variant="success">Fully funded</Badge>}
                <Badge variant="outline">{s.scholarship_type}</Badge>
              </>
            }
          />
        ))}
      </div>
    </div>
  );
}
