---
name: update-dependencies
description: Bring this plugin's pnpm packages and pinned GitHub Actions up to date in one PR. Use when asked to update, upgrade or bump dependencies, or when a Dependabot PR needs folding in or fails CI.
---

# Keeping dependencies current

Two places pin versions. Update both in one PR.

| Where | Check | Update |
| --- | --- | --- |
| `package.json` + `pnpm-lock.yaml` | `pnpm outdated` | `pnpm up --latest` |
| `.github/workflows/*.yml` (a commit SHA plus a `# vX.Y.Z` comment) | `gh release list -R <owner>/<action> --limit 1` per action | replace both the SHA and the comment |

## Steps

1. Branch from the default branch (`chore-deps-<yyyy-mm-dd>`). If nothing is outdated, stop and say so; don't open an empty PR.
2. Update. Keep `@types/react` and `@types/react-dom` on the same major as `react`. For an Action, take the commit its release tag points at (`gh api repos/<owner>/<action>/git/ref/tags/<tag> --jq .object`, following an annotated tag to its commit), never a branch.
3. A **major** bump: read the changelog first and say in the PR what changed and why the code still fits. `@decky/ui` and `@decky/api` must keep working with the Decky Loader your users run.
4. Verify: `pnpm install --frozen-lockfile`, `pnpm build`, and test on a Deck (see `deck-test`). If one update breaks something you can't fix cleanly, pin that package back, finish the rest, and list it in the PR as held back, with the reason.
5. Dependency updates change `dist/`, so they need a version bump and a release to reach users; an Actions-only update changes no plugin file and needs neither.
6. Title the PR `chore(deps): update <names>`, listing each package with its old and new version.
