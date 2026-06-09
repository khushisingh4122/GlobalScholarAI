export const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const NAV_PRIMARY = [
  { href: "/explore", label: "Explore" },
  { href: "/universities", label: "Universities" },
  { href: "/scholarships", label: "Scholarships" },
  { href: "/professors", label: "Professors" },
] as const;

export const NAV_TOOLS = [
  { href: "/match", label: "Match" },
  { href: "/assistant", label: "Assistant" },
  { href: "/student", label: "My Hub" },
] as const;

export const APPLICATION_STATUSES = [
  "researching",
  "preparing",
  "submitted",
  "interview",
  "accepted",
  "rejected",
] as const;

export const DEGREES = ["bachelor", "master", "phd"] as const;
export const COUNTRIES = [
  "China",
  "Japan",
  "Thailand",
  "United Kingdom",
  "United States",
  "Canada",
  "Australia",
  "Germany",
  "South Korea",
  "Singapore",
] as const;