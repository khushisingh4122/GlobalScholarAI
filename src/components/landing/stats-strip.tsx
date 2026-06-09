import { api } from "@/lib/api";
import type { DashboardStats } from "@/lib/types";

export async function StatsStrip() {
  let stats: DashboardStats | null = null;
  try {
    stats = await api.get<DashboardStats>("/api/v1/dashboard/stats");
  } catch {
    stats = null;
  }

  const items = stats
    ? [
      { label: "Universities", value: stats.total_universities },
      { label: "Scholarships", value: stats.total_scholarships },
      { label: "Professors", value: stats.total_professors },
      { label: "Countries", value: stats.country_counts.length },
    ]
    : [
      { label: "Universities", value: "520+" },
      { label: "Scholarships", value: "200+" },
      { label: "Professors", value: "1000+" },
      { label: "Countries", value: "10" },
    ];

  return (

    <section className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-pink-500/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      ```
      <div className="relative mx-auto max-w-6xl px-4">
        <div className="grid gap-6 md:grid-cols-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                p-8
                text-center
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-pink-500/30
                hover:shadow-xl
              "
            >
              <p className="
                text-5xl
                font-bold
                bg-gradient-to-r
                from-pink-500
                via-purple-500
                to-indigo-500
                bg-clip-text
                text-transparent
              ">
                {typeof item.value === "number"
                  ? item.value.toLocaleString()
                  : item.value}
              </p>

              <p className="mt-3 text-sm uppercase tracking-wider text-muted-foreground">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      ```

    </section>
  );
}