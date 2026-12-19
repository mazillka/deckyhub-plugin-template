# Agent guide

A Decky Loader plugin that DeckyHub can list and update.

- `plugin.json` is Decky's manifest: its `name` is what Decky shows and what you list in DeckyHub.
- `package.json` holds the `version`. A release tag must be `v<version>`. The release workflow writes `repository` into the `package.json` packed in the ZIP.
- `src/` is the frontend (TypeScript, React, `@decky/ui`, `@decky/api`), `main.py` the Python backend. `pnpm build` writes `dist/`.

Skills for common jobs are in [.agents/skills](.agents/skills): `release`, `update-dependencies`, `deck-test`, `readable-code` and `test-hygiene`. Read the one that matches the job before you start.
