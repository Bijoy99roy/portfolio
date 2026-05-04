export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface SiteContent {
  name: string;
  tagline: string;
  bio: string[];
  email: string | null;
  social_links: SocialLink[];
}

export interface CareerEntry {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  long_description: string | null;
  tech_stack: string[];
  live_url: string | null;
  repo_url: string | null;
  featured: boolean;
  order: number;
}
