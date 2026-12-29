# Academic statistics

`data/academic-stats.json` is updated by `.github/workflows/update-academic-stats.yml` once a week or through manual dispatch.

- GitHub stars are fetched with the workflow's authenticated `GITHUB_TOKEN` and stored in the JSON file. The homepage does not call the GitHub API from visitors' browsers, so anonymous API limits and CORS do not affect the page.
- Google Scholar citations use SerpApi's `google_scholar_author` endpoint. Add a repository Actions secret named `SERPAPI_API_KEY` to enable automatic citation updates. The profile ID defaults to `q38x_T8AAAAJ` and can be replaced with a repository variable named `GOOGLE_SCHOLAR_ID`.
- If SerpApi is unavailable or the secret is absent, the workflow keeps the previous successful citation count and finishes successfully. This prevents a temporary Scholar block from breaking the site deployment.

The former `scholarly` crawler was removed because Google Scholar routinely blocks GitHub-hosted runners. Run the workflow manually after adding the secret to verify the first update.
