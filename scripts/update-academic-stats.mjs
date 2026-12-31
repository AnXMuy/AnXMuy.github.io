import { readFile, writeFile } from "node:fs/promises";

const output = new URL("../data/academic-stats.json", import.meta.url);
const current = JSON.parse(await readFile(output, "utf8"));
const githubApi = "https://api.github.com";
const scholarId = process.env.GOOGLE_SCHOLAR_ID || "q38x_T8AAAAJ";
const trackedRepositories = [
  "Open-Interaction-Lab/Interax",
  "earth-insights/DescribeEarth",
  "earth-insights/Advanced-Earth-Observation",
  "AnXMuy/AgenticASR",
  "InteractiveASR/AgenticASR",
  "Tencent-Hunyuan/AuK",
  "ddlBoJack/MMAE",
];

function sleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function fetchJson(url, options = {}, attempts = 3) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const response = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(20_000),
      });
      if (response.ok) return await response.json();
      const error = new Error(`${response.status} ${response.statusText}`);
      if (![408, 425, 429].includes(response.status) && response.status < 500) throw error;
      lastError = error;
      const retryAfter = Number(response.headers.get("retry-after"));
      await sleep(Number.isFinite(retryAfter) ? retryAfter * 1000 : 2 ** attempt * 1000);
    } catch (error) {
      lastError = error;
      if (attempt < attempts - 1) await sleep(2 ** attempt * 1000);
    }
  }
  throw lastError;
}

function githubHeaders() {
  const token = process.env.GITHUB_TOKEN;
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "AnXMuy-academic-homepage",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function updateGitHubStats() {
  const headers = githubHeaders();
  let page = 1;
  let githubStars = 0;
  while (page <= 10) {
    const repos = await fetchJson(`${githubApi}/users/AnXMuy/repos?per_page=100&page=${page}&type=owner`, { headers });
    githubStars += repos.reduce((sum, repo) => sum + (Number(repo.stargazers_count) || 0), 0);
    if (repos.length < 100) break;
    page += 1;
  }

  const previousRepositoryStats = current.githubStarsByRepository ?? {};
  const githubStarsByRepository = { ...previousRepositoryStats };
  for (const repository of trackedRepositories) {
    try {
      const repo = await fetchJson(`${githubApi}/repos/${repository}`, { headers });
      githubStarsByRepository[repository] = Number(repo.stargazers_count) || 0;
    } catch (error) {
      console.warn(`Keeping previous star count for ${repository}: ${error.message}`);
    }
  }

  current.githubStars = githubStars;
  current.githubStarsByRepository = githubStarsByRepository;
  return true;
}

function scholarCitationCount(payload) {
  const rows = payload?.cited_by?.table;
  const citations = rows?.find((row) => row?.citations)?.citations?.all;
  const count = Number(citations);
  if (!Number.isInteger(count) || count < 0) throw new Error("SerpApi returned no valid Google Scholar citation count");
  return count;
}

async function updateScholarStats() {
  const apiKey = process.env.SERPAPI_API_KEY;
  if (!apiKey) {
    console.warn("SERPAPI_API_KEY is not configured. Keeping the previous Google Scholar citation count.");
    return false;
  }

  const params = new URLSearchParams({
    engine: "google_scholar_author",
    author_id: scholarId,
    api_key: apiKey,
    hl: "en",
  });
  const payload = await fetchJson(`https://serpapi.com/search.json?${params}`);
  current.citations = scholarCitationCount(payload);
  return true;
}

let changedSource = false;
try {
  changedSource = (await updateGitHubStats()) || changedSource;
} catch (error) {
  console.warn(`Keeping previous GitHub statistics: ${error.message}`);
}

try {
  changedSource = (await updateScholarStats()) || changedSource;
} catch (error) {
  console.warn(`Keeping previous Google Scholar citation count: ${error.message}`);
}

if (changedSource) current.updatedAt = new Date().toISOString().slice(0, 10);
await writeFile(output, `${JSON.stringify(current, null, 2)}\n`);
console.log(`Academic stats updated: ${current.citations} citations, ${current.githubStars ?? "unknown"} stars`);
