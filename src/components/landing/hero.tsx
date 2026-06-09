import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36">
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 text-center">
        {/* Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-pink-500/20 bg-pink-500/10 px-5 py-2 text-sm text-pink-300 backdrop-blur-xl">
          <Sparkles className="h-4 w-4" />
          AI-Powered Scholarship Intelligence
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl md:text-8xl">
          Discover Your
          <br />
          <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
            Global Future
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-muted-foreground">
          Find scholarships, universities, professors, and research
          opportunities across China, Japan, Thailand, the UK, and beyond —
          powered by AI matching and personalized recommendations.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button variant="gradient" size="lg" asChild>
            <Link href="/match">
              Find My Best Match
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>

          <Button variant="outline" size="lg" asChild>
            <Link href="/universities">
              Explore Universities
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-4xl font-bold text-pink-400">500+</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Universities
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-4xl font-bold text-purple-400">200+</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Scholarships
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-4xl font-bold text-indigo-400">1000+</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Professors
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
            <p className="text-4xl font-bold text-pink-400">AI</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Match Engine
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
