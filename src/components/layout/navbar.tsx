"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GraduationCap, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NAV_PRIMARY, NAV_TOOLS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/20 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 font-semibold tracking-tight"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-lg">
            <GraduationCap className="h-5 w-5" />
          </span>

          <span className="hidden text-lg font-bold sm:inline">
            GlobalScholar AI
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_PRIMARY.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-xl px-4 py-2 text-sm text-gray-400 transition-all hover:text-white",
                isActive(link.href) &&
                  "bg-white/10 text-white backdrop-blur-xl"
              )}
            >
              {link.label}
            </Link>
          ))}

          <span className="mx-3 h-5 w-px bg-white/10" />

          {NAV_TOOLS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-xl px-4 py-2 text-sm text-gray-400 transition-all hover:text-white",
                isActive(link.href) &&
                  "bg-white/10 text-pink-400 backdrop-blur-xl"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="gradient" size="sm" asChild>
            <Link href="/assistant">Ask AI</Link>
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-white/10 bg-black/30 px-4 py-3 backdrop-blur-xl lg:hidden">
          {[...NAV_PRIMARY, ...NAV_TOOLS].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block rounded-xl px-3 py-3 text-sm text-gray-300",
                isActive(link.href) &&
                  "bg-white/10 text-white backdrop-blur-xl"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}