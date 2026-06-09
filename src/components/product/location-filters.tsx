"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import type { LocationFilters } from "@/lib/types";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";

export interface LocationFilterValues {
  country: string;
  city: string;
}

export function LocationFilters({
  values,
  onChange,
}: {
  values: LocationFilterValues;
  onChange: (v: LocationFilterValues) => void;
}) {
  const [data, setData] = useState<LocationFilters | null>(null);

  useEffect(() => {
    api.get<LocationFilters>("/api/v1/meta/locations").then(setData).catch(() => setData(null));
  }, []);

  const cities =
    data?.countries.find((c) => c.country === values.country)?.cities ?? [];

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div>
        <Label>Country</Label>
        <Select
          value={values.country || "all"}
          onValueChange={(v) =>
            onChange({ country: v === "all" ? "" : v, city: "" })
          }
          placeholder="All countries"
          options={[
            { value: "all", label: "All countries" },
            ...(data?.countries.map((c) => ({
              value: c.country,
              label: `${c.country} (${c.university_count})`,
            })) ?? []),
          ]}
        />
      </div>
      <div>
        <Label>City</Label>
        <Select
          value={values.city || "all"}
          onValueChange={(v) =>
            onChange({ ...values, city: v === "all" ? "" : v })
          }
          placeholder={values.country ? "All cities" : "Select country first"}
          options={[
            { value: "all", label: "All cities" },
            ...cities.map((c) => ({
              value: c.name,
              label: `${c.name} (${c.count})`,
            })),
          ]}
        />
      </div>
    </div>
  );
}
