export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  page_size: number;
  pages: number;
}

export interface University {
  id: number;
  slug: string;
  name: string;
  name_local?: string | null;
  abbreviation?: string | null;
  country: string;
  city: string;
  tier: string;
  ranking_qs: number | null;
  min_cgpa: number | null;
  min_ielts?: number | null;
  min_toefl?: number | null;
  available_degrees: string[];
  research_areas?: string[];
  tuition_usd_per_year: number | null;
  language_of_instruction?: string | null;
  website_url?: string | null;
  description?: string | null;
  highlights?: string[];
  total_students?: number | null;
  international_students?: number | null;
  acceptance_rate: number | null;
  latitude?: number | null;
  longitude?: number | null;
}

export interface Scholarship {
  id: number;
  slug: string;
  name: string;
  provider: string;
  country: string;
  scholarship_type: string;
  is_fully_funded: boolean;
  covers_tuition?: boolean;
  covers_living?: boolean;
  total_value_usd: number | null;
  eligible_degrees: string[];
  min_cgpa: number | null;
  min_ielts?: number | null;
  application_deadline: string | null;
  application_url?: string | null;
  description?: string | null;
  benefits?: string[];
  tips?: string[];
}

export interface Professor {
  id: number;
  name: string;
  title: string | null;
  department: string | null;
  position?: string | null;
  university_id: number;
  university_name?: string;
  country?: string;
  research_interests: string[];
  research_areas?: string[];
  accepting_phd: boolean;
  accepting_masters: boolean;
  citation_count: number | null;
  h_index: number | null;
  publications_count?: number | null;
  email?: string | null;
  google_scholar_url?: string | null;
  lab_name?: string | null;
  lab_website?: string | null;
  recent_papers?: { title: string; year: number; venue?: string }[];
  university?: {
    id: number;
    name: string;
    slug: string;
    country: string;
    city: string;
  };
}

export interface DashboardStats {
  total_universities: number;
  total_scholarships: number;
  total_professors: number;
  country_counts: { country: string; count: number }[];
  popular_destinations: string[];
}

export interface CountryLocations {
  country: string;
  cities: { name: string; count: number }[];
  university_count: number;
}

export interface LocationFilters {
  countries: CountryLocations[];
  total_countries: number;
}

export interface AutocompleteItem {
  id: number;
  type: "university" | "scholarship" | "professor" | string;
  label: string;
  subtitle: string;
  href: string;
}

export interface UniversityMatch {
  university_id: number;
  university_name: string;
  country: string;
  city: string;
  tier: string;
  ranking_qs: number | null;
  match_score: number;
  scholarship_eligibility: {
    scholarship_id: number;
    scholarship_name: string;
    is_fully_funded: boolean;
    confidence_score: number;
  }[];
  explanation: string;
}

export interface MatchResponse {
  matches: UniversityMatch[];
  total_evaluated: number;
  top_k: number;
}

export interface ProfessorMatchItem {
  professor_id: number;
  professor_name: string;
  university_name: string;
  country: string;
  research_area: string;
  match_percentage: number;
  reason: string;
}

export interface ProfileAnalysis {
  profile_strength_score: number;
  scholarship_readiness_score: number;
  strengths: string[];
  weaknesses: string[];
  missing_skills: string[];
  detected_skills: string[];
}

export interface Application {
  id: string;
  universityName: string;
  program: string;
  country: string;
  status: "researching" | "preparing" | "submitted" | "interview" | "accepted" | "rejected";
  deadline?: string;
  notes?: string;
  createdAt: string;
}

export type SavedItemType = "university" | "scholarship" | "professor";

export interface SavedItem {
  type: SavedItemType;
  id: number;
  title: string;
  subtitle: string;
  href: string;
  savedAt: string;
}
