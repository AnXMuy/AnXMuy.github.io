import { Star } from "lucide-react";
import stats from "@/data/academic-stats.json";

function repositorySlug(repositoryUrl: string) {
  try {
    const url = new URL(repositoryUrl);
    if (url.hostname !== "github.com") return null;
    const [owner, repository] = url.pathname.split("/").filter(Boolean);
    if (!owner || !repository) return null;
    return `${owner}/${repository.replace(/\.git$/, "")}`;
  } catch {
    return null;
  }
}

function formatCount(count: number) {
  return new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(count);
}

export function GitHubStars({ repositoryUrl }: { repositoryUrl: string }) {
  const slug = repositorySlug(repositoryUrl);
  const count = slug ? stats.githubStarsByRepository?.[slug as keyof typeof stats.githubStarsByRepository] ?? null : null;
  const content = (
    <>
      <Star aria-hidden="true" />
      <span>{count === null ? "Stars" : formatCount(count)}</span>
    </>
  );

  return slug ? (
    <a
      className="github-stars"
      href={`https://github.com/${slug}/stargazers`}
      target="_blank"
      rel="noreferrer"
      aria-label={`${slug} stargazers on GitHub${count === null ? "" : ` (${count} stars)`}`}
    >
      {content}
    </a>
  ) : (
    <span className="github-stars" aria-label={count === null ? "GitHub stars" : `${count} GitHub stars`}>
      {content}
    </span>
  );
}
