"use client";

import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { DEGREES } from "@/lib/constants";

export interface SearchFiltersState {
  q: string;
  country: string;
  degree: string;
  cgpa: string;
}

interface SearchToolbarProps {
  filters: SearchFiltersState;
  onChange: (key: keyof SearchFiltersState, value: string) => void;
  onSearch: () => void;
  loading?: boolean;
  showCgpa?: boolean;
}

export function SearchToolbar({
  filters,
  onChange,
  onSearch,
  loading,
  showCgpa = true,
}: SearchToolbarProps) {
  return (
    <div className="surface p-4 sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-3">
          <Label htmlFor="q">Search</Label>
          <Input
            id="q"
            placeholder="Name, city, keyword..."
            value={filters.q}
            onChange={(e) => onChange("q", e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearch()}
          />
        </div>
        <div className="lg:col-span-2">
          <Label>Country</Label>
          <Input
            placeholder="e.g. China"
            value={filters.country}
            onChange={(e) => onChange("country", e.target.value)}
          />
        </div>
        <div className="lg:col-span-2">
          <Label>Degree</Label>
          <Select
            value={filters.degree || "all"}
            onValueChange={(v) => onChange("degree", v === "all" ? "" : v)}
            placeholder="Any degree"
            options={[
              { value: "all", label: "Any degree" },
              ...DEGREES.map((d) => ({ value: d, label: d })),
            ]}
          />
        </div>
        {showCgpa && (
          <div className="lg:col-span-2">
            <Label>Your CGPA</Label>
            <Input
              type="number"
              step="0.1"
              min="0"
              max="4"
              placeholder="3.5"
              value={filters.cgpa}
              onChange={(e) => onChange("cgpa", e.target.value)}
            />
          </div>
        )}
        <div className={showCgpa ? "lg:col-span-3" : "lg:col-span-5"}>
          <Button
            variant="gradient"
            className="w-full"
            onClick={onSearch}
            disabled={loading}
          >
            <Search className="h-4 w-4" />
            {loading ? "Searching..." : "Search"}
          </Button>
        </div>
      </div>
    </div>
  );
}
