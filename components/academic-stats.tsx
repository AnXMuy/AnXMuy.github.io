import { BookOpen, Github, Star } from "lucide-react";
import { site } from "@/data/site";
import stats from "@/data/academic-stats.json";

function compact(value: number | null) {
  return value === null ? "—" : new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(value);
}

export function AcademicStats() {
  return (
    <div className="academic-stats" aria-label="Academic and open-source statistics">
      <a className="academic-stat" href={site.links.scholar} target="_blank" rel="noreferrer">
        <span className="academic-stat-icon"><BookOpen aria-hidden="true" /></span>
        <span><strong>{compact(stats.citations)}</strong><small>Citations</small></span>
      </a>
      <a className="academic-stat" href={site.links.github} target="_blank" rel="noreferrer">
        <span className="academic-stat-icon"><Github aria-hidden="true" /></span>
        <span><strong>{compact(stats.githubStars)}</strong><small><Star aria-hidden="true" /> GitHub stars</small></span>
      </a>
    </div>
  );
}
