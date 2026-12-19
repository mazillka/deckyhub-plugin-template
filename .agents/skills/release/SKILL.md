---
name: release
description: Cut a release of this Decky plugin so DeckyHub can list and update it. Use when asked to release, tag, publish or ship a version, or when a release is missing its ZIP or DeckyHub says the installed plugin can't be verified.
---

# Releasing

The workflow in `.github/workflows/release.yml` does the packing. Your job is to get the inputs right.

1. Pick the version and set `version` in `package.json` (and in `plugin.json` only if it has one; keep them equal).
2. Run `pnpm install --frozen-lockfile && pnpm build`; fix what breaks.
3. Commit, then tag exactly `v<version>` and push the tag: `git tag v1.2.3 && git push origin v1.2.3`. The workflow fails on purpose when the tag and `version` differ: an installed copy would otherwise look out of date forever.
4. When the run is green, open the release: it must have **one** `.zip` (whose name has no "source") holding `plugin.json`, `package.json`, `main.py` and `dist/` inside one folder.
5. Check the ZIP's `package.json` has `"repository": "https://github.com/<owner>/<repo>"`. The workflow writes it; DeckyHub uses it to tell which project an installed copy is.
6. First release only: list the plugin in [deckyhub-registry](https://github.com/mazillka/deckyhub-registry) (see its `PLUGIN_AUTHORS.md`) and run `GITHUB_TOKEN=$(gh auth token) python scripts/check_entry.py <owner>/<repo>` from a checkout of it.

Write the release notes for people who use the plugin: what changed for them, in plain words. Never re-tag a published version; ship the next one.
