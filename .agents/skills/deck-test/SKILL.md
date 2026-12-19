---
name: deck-test
description: Test this plugin on a real Steam Deck in Gaming Mode. Use when asked to test on the Deck, check a UI change on real hardware, or before a release.
---

# Testing on a real Steam Deck

The Deck is the user's own device. Install and drive only this plugin; leave other plugins, Steam settings and Decky's settings alone, and always leave a working build behind.

1. **Reach it.** Gaming Mode, screen on, Decky Loader installed. In Decky's settings turn on Developer mode; Steam's debugger is then on port 8081: `curl -s -m 5 http://<deck>:8081/json` lists its pages (`SharedJSContext` is where Decky and plugins run; page names such as `QuickAccess_uid2` get a number that counts up after each UI reload, so match the name without it). No answer: ask the user for the Deck's IP.
2. **Install.** `pnpm build`, then in Decky's developer settings install the plugin from a ZIP, or copy `dist/`, `main.py`, `plugin.json` and `package.json` into `~/homebrew/plugins/<plugin name>/` and reload Decky. Say which version you replaced.
3. **Drive it with the controller's own inputs.** Open every page, panel and menu with D-pad and A/B presses (virtual button events), not by clicking elements through the debugger: a panel can look fine and still be unreachable with a controller. Use the debugger to read state (which element has focus, what is on screen) and to take screenshots.
4. **Check the logs.** `~/homebrew/logs/<plugin name>/` for the backend, the page's console for the frontend. A silent error is still a bug.
5. Give one-off debugger scripts a timeout; a WebSocket that never opens otherwise hangs the shell.

Report what you saw on the Deck, what you could not check, and the version left installed.
