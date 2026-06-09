import Link from "next/link";
import { NAV_PRIMARY, NAV_TOOLS } from "@/lib/constants";

export function Footer() {
  const links = [...NAV_PRIMARY, ...NAV_TOOLS, { href: "/applications", label: "Applications" }];
  return (
    <footer className="mt-24 border-t border-border/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 lg:px-8 sm:flex-row sm:justify-between">
        <div>
          <p className="font-semibold">GlobalScholar AI</p>
          <p className="mt-1 max-w-xs text-sm text-muted-foreground">
            Your intelligent companion for studying abroad — from discovery to application.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} GlobalScholar AI
      </div>
    </footer>
  );
}
