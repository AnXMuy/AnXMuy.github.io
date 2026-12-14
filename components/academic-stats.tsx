"use client";

import { BookOpen, Github, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { site } from "@/data/site";
import stats from "@/data/academic-stats.json";

const SCHOLAR_CITATIONS = stats.citations;
const CACHE_TTL = 60 * 60 * 1000;

function compact(value: number | null) {
  return value === null ? "—" : new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export function AcademicStats() {
  const [stars, setStars] = useState<number | null>(stats.githubStars);

  useEffect(() => {
    const cacheKey = "github-total-stars:AnXMuy";
    const controller = new AbortController();
    try {
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as { count: number; expiresAt: number };
        if (parsed.expiresAt > Date.now()) {
          const timeout = window.setTimeout(() => setStars(parsed.count), 0);
          return () => { window.clearTimeout(timeout); controller.abort(); };
        }
      }
    } catch {
      // Use the live response when storage is unavailable.
    }

    async function loadStars() {
      try {
        let page = 1;
        let total = 0;
        while (page <= 10) {
          const response = await fetch(`https://api.github.com/users/AnXMuy/repos?per_page=100&page=${page}&type=owner`, {
            headers: { Accept: "application/vnd.github+json" },
            signal: controller.signal,
          });
          if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
          const repos = await response.json() as { stargazers_count: number }[];
          total += repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
          if (repos.length < 100) break;
          page += 1;
        }
        setStars(total);
        localStorage.setItem(cacheKey, JSON.stringify({ count: total, expiresAt: Date.now() + CACHE_TTL }));
      } catch (error: unknown) {
        if (!(error instanceof DOMException && error.name === "AbortError")) setStars(null);
      }
    }
    void loadStars();
    return () => controller.abort();
  }, []);

  return (
    <div className="academic-stats" aria-label="Academic and open-source statistics">
      <a className="academic-stat" href={site.links.scholar} target="_blank" rel="noreferrer">
        <span className="academic-stat-icon"><BookOpen aria-hidden="true" /></span>
        <span><strong>{compact(SCHOLAR_CITATIONS)}</strong><small>Citations</small></span>
      </a>
      <a className="academic-stat" href={site.links.github} target="_blank" rel="noreferrer">
        <span className="academic-stat-icon"><Github aria-hidden="true" /></span>
        <span><strong>{compact(stars)}</strong><small><Star aria-hidden="true" /> GitHub stars</small></span>
      </a>
    </div>
  );
}
