#!/usr/bin/env bash
# Publish only successfully fetched data, retaining the stats branch history.
set -euo pipefail

results="$(cd "${1:?Pass the results directory}" && pwd)"
for name in gs_data.json gs_data_shieldsio.json; do
  test -s "$results/$name"
done
branch=google-scholar-stats
repository="$(git rev-parse --show-toplevel)"
remote_ref="$(git ls-remote --heads origin "refs/heads/$branch")"
worktree="$(mktemp -d)"
rmdir "$worktree"
trap 'git -C "$repository" worktree remove --force "$worktree" >/dev/null 2>&1 || true' EXIT

if [[ -n "$remote_ref" ]]; then
  git fetch origin "refs/heads/$branch"
  git worktree add --detach "$worktree" FETCH_HEAD
else
  git worktree add --detach "$worktree" HEAD
  git -C "$worktree" switch --orphan "citation-stats-publish-$$"
fi

cp "$results/gs_data.json" "$results/gs_data_shieldsio.json" "$worktree/"
git -C "$worktree" config user.name 'github-actions[bot]'
git -C "$worktree" config user.email '41898282+github-actions[bot]@users.noreply.github.com'
git -C "$worktree" add gs_data.json gs_data_shieldsio.json
if git -C "$worktree" diff --cached --quiet; then
  echo 'Citation data is unchanged.'
  exit 0
fi
git -C "$worktree" commit -m 'Update citation data'
git -C "$worktree" push origin "HEAD:refs/heads/$branch"
