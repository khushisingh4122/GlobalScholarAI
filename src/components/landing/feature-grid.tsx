import Link from "next/link";
import {
  BarChart3,
  Brain,
  FileText,
  GraduationCap,
  Search,
  Sparkles,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    href: "/universities",
    icon: Search,
    title: "University Search",
    description:
      "520+ institutions with filters for country, degree, and eligibility.",
  },
  {
    href: "/scholarships",
    icon: Sparkles,
    title: "Scholarships",
    description: "200+ funding opportunities across 10 countries.",
  },
  {
    href: "/match",
    icon: Brain,
    title: "Match Engine",
    description:
      "AI scoring ranks universities and scholarship fit for your profile.",
  },
  {
    href: "/professors",
    icon: GraduationCap,
    title: "Professor Finder",
    description:
      "Semantic search aligns advisors with your research interests.",
  },
  {
    href: "/sop",
    icon: FileText,
    title: "SOP Generator",
    description: "Professional Statements of Purpose powered by AI.",
  },
  {
    href: "/dashboard",
    icon: BarChart3,
    title: "Analytics",
    description:
      "Country insights and platform statistics at a glance.",
  },
];

export function FeatureGrid() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-pink-500/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
      </div>

      <div className="relative">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Everything You Need To Study Abroad
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Discover scholarships, universities, professors, AI-powered matching,
            and application tools in one platform.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Link key={f.href} href={f.href} className="group">
              <Card
                className="
                h-full
                overflow-hidden
                border-white/10
                bg-white/5
                backdrop-blur-xl
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-pink-500/30
                hover:shadow-xl
              "
              >
                <CardHeader>
                  <div
                    className="
                    mb-4
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-r
                    from-pink-500/20
                    via-purple-500/20
                    to-indigo-500/20
                    text-pink-400
                    transition-all
                    duration-300
                    group-hover:scale-110
                  "
                  >
                    <f.icon className="h-6 w-6" />
                  </div>

                  <CardTitle className="text-lg font-semibold">
                    {f.title}
                  </CardTitle>

                  <CardDescription className="text-base">
                    {f.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-sm font-semibold text-transparent">
                    Explore →
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}