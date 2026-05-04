import { useState, useEffect } from "react";
import type { SiteContent, Project, CareerEntry } from "../types";

interface ContentState {
  site: SiteContent | null;
  projects: Project[];
  career: CareerEntry[];
  loading: boolean;
  error: string | null;
}

export function useContent(): ContentState {
  const [state, setState] = useState<ContentState>({
    site: null,
    projects: [],
    career: [],
    loading: true,
    error: null,
  });

  useEffect(() => {
    async function fetchContent() {
      try {
        const [siteRes, projectsRes, careerRes] = await Promise.all([
          fetch("/api/content"),
          fetch("/api/projects"),
          fetch("/api/career"),
        ]);

        if (!siteRes.ok || !projectsRes.ok || !careerRes.ok) {
          throw new Error("Failed to fetch content");
        }

        const site = await siteRes.json();
        const projects = await projectsRes.json();
        const career = await careerRes.json();

        setState({ site, projects, career, loading: false, error: null });
      } catch (err) {
        setState((prev) => ({
          ...prev,
          loading: false,
          error: err instanceof Error ? err.message : "Unknown error",
        }));
      }
    }

    fetchContent();
  }, []);

  return state;
}
