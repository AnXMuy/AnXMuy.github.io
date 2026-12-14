import { readFile, writeFile } from "node:fs/promises";

const output = new URL("../data/academic-stats.json", import.meta.url);
const current = JSON.parse(await readFile(output, "utf8"));
const headers = { "User-Agent": "AnXMuy-academic-homepage", Accept: "application/vnd.github+json" };

try {
  let page = 1;
  let githubStars = 0;
  while (page <= 10) {
    const response = await fetch(`https://api.github.com/users/AnXMuy/repos?per_page=100&page=${page}&type=owner`, { headers });
    if (!response.ok) throw new Error(`GitHub API returned ${response.status}`);
    const repos = await response.json();
    githubStars += repos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    if (repos.length < 100) break;
    page += 1;
  }
  current.githubStars = githubStars;
} catch (error) {
  console.warn(`Keeping previous GitHub star count: ${error.message}`);
}

try {
  const response = await fetch("https://scholar.google.com/citations?user=q38x_T8AAAAJ&hl=en", {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; AcademicHomepage/1.0)" },
  });
  if (!response.ok) throw new Error(`Google Scholar returned ${response.status}`);
  const html = await response.text();
  const match = html.match(/Cited by ([\d,]+)/);
  if (!match) throw new Error("Citation count was not present in the public profile");
  current.citations = Number(match[1].replaceAll(",", ""));
} catch (error) {
  console.warn(`Keeping previous Google Scholar citation count: ${error.message}`);
}

current.updatedAt = new Date().toISOString().slice(0, 10);
await writeFile(output, `${JSON.stringify(current, null, 2)}\n`);
console.log(`Academic stats updated: ${current.citations} citations, ${current.githubStars ?? "unknown"} stars`);
