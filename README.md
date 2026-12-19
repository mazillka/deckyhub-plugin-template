# My Plugin

A starting point for a Decky plugin that DeckyHub can list and update without surprises.

## Use it

1. Click **Use this template** on GitHub and name the repository.
2. Edit `plugin.json` (`name`, `author`, `publish`) and `package.json` (`name`, `version`, `description`). The `name` in `plugin.json` is what Decky shows and what you list in DeckyHub.
3. Run `pnpm install` once and commit `pnpm-lock.yaml`.
4. Add a `LICENSE` file (your choice). It is packed into the ZIP when present.
5. Tag a release: `git tag v0.1.0 && git push --tags`. The tag must match `version` in `package.json`.

## What the release workflow does

On a `v*` tag it builds the plugin, checks the tag against `version`, packs one ZIP with `plugin.json`, `package.json`, `main.py` and `dist/` inside one folder, writes **your repository** into the packed `package.json`, and publishes the release. That `repository` is how DeckyHub tells which project an installed copy is.

## List it

Open an issue or pull request in [deckyhub-registry](https://github.com/mazillka/deckyhub-registry), or use the [registry editor](https://deckyhub.com/contribute/editor.html). See [For plugin authors](https://github.com/mazillka/deckyhub-registry/blob/main/PLUGIN_AUTHORS.md).

## For AI assistants

`AGENTS.md` and `.agents/skills` tell an assistant how to release, update dependencies, test on a Deck and keep the code readable. Delete them if you do not use one.
