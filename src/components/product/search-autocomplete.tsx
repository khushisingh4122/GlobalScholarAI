"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, GraduationCap, Search, Sparkles } from "lucide-react";
import { api } from "@/lib/api";
import type { AutocompleteItem } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const icons = {
  university: Building2,
  scholarship: Sparkles,
  professor: GraduationCap,
};

export function SearchAutocomplete({
  placeholder = "Search universities, scholarships, professors...",
  className,
  onQueryChange,
}: {
  placeholder?: string;
  className?: string;
  onQueryChange?: (q: string) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<AutocompleteItem[]>([]);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length < 2) {
      setItems([]);
      return;
    }
    const t = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.get<{ suggestions: AutocompleteItem[] }>(
          `/api/v1/meta/autocomplete?q=${encodeURIComponent(query)}`,
        );
        setItems(res.suggestions);
        setOpen(true);
      } catch {
        setItems([]);
      } finally {
        setLoading(false);
      }
    }, 280);
    return () => clearTimeout(t);
  }, [query]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className={cn("relative", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            onQueryChange?.(e.target.value);
          }}
          onFocus={() => items.length > 0 && setOpen(true)}
          placeholder={placeholder}
          className="h-11 pl-10 pr-4"
        />
      </div>
      {open && (items.length > 0 || loading) && (
        <div className="absolute z-50 mt-2 w-full overflow-hidden rounded-xl border border-border bg-card shadow-soft">
          {loading && (
            <p className="px-4 py-3 text-sm text-muted-foreground">Searching...</p>
          )}
          {items.map((item) => {
            const Icon = icons[item.type as keyof typeof icons] ?? Search;
            return (
              <button
                key={`${item.type}-${item.id}`}
                type="button"
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent"
                onClick={() => {
                  setOpen(false);
                  setQuery("");
                  router.push(item.href);
                }}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-4 w-4" />
                </span>
                <span>
                  <span className="block text-sm font-medium">{item.label}</span>
                  <span className="text-xs text-muted-foreground">{item.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
