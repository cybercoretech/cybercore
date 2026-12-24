# theme-studio

Create and preview Cybercore themes in your browser.

- [Overview](#overview)
- [Installation](#installation)
- [Configuration](#configuration)
- [CLI and TUI](#cli-and-tui)
- [Control Panel](#control-panel)
- [Themes and assets](#themes-and-assets)
- [GitHub and repository status](#github-and-repository-status)
- [Recovery and services](#recovery-and-services)
- [Validation and troubleshooting](#validation-and-troubleshooting)
- [Release status](#release-status)

## Overview

Theme Studio is a local web app for making themes. It has a searchable library, live previews, contrast checks, undo and redo, and import and export. Themes you save are available straight away in every app that uses the shared Cybercore catalog.

## Installation

It lives in the cybercore repository:

```bash
git clone https://github.com/cybercoretech/cybercore.git
cd cybercore
cargo run -p cybercore-theme-studio
# then open http://127.0.0.1:8761
```

Or install it from crates.io:

```bash
cargo install cybercore-theme-studio
```

To update through the fleet updater, from the cybercore checkout:

```bash
python tools/cybercore-update.py --consumer theme-studio           # check only
python tools/cybercore-update.py --consumer theme-studio --apply   # build and install
```

## Configuration

| Variable | Default | What it does |
|---|---|---|
| `CYBERCORE_THEME_STUDIO_BIND` | `127.0.0.1:8761` | Address and port |
| `CYBERCORE_THEME_STUDIO_DOCS` | the public docs | Folder with a built mdBook to show at `/docs` |
| `CYBERCORE_CONFIG_DIR` | `~/.config/cybercore` | Where themes are saved |

The dashboard can also show GitHub, Cloudflare and PageSpeed data. Those connections are optional and are set up in the [Theme Studio README](https://github.com/cybercoretech/cybercore/tree/main/theme-studio).

## CLI and TUI

Theme Studio has no TUI. Start `cybercore-theme-studio`, then work in the browser. `Ctrl+Z` undoes and `Ctrl+Shift+Z` redoes.

## Control Panel

Theme Studio is itself a web app, at `http://127.0.0.1:8761`.

The updater's own [Control Panel](../../control-panel.md) lists it as `theme-studio`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

This is where Cybercore themes are made. You can edit colours for dark and light versions, fonts, spacing, corners and motion. **Add collection to my library** copies a whole theme family for you to change, and leaves the originals alone.

To look through the published themes without installing anything, use the [theme chooser](../../../theme-chooser.html).

## GitHub and repository status

Its code is in the `theme-studio` folder of the cybercore repository:

- [Source code](https://github.com/cybercoretech/cybercore/tree/main/theme-studio)
- [Issues](https://github.com/cybercoretech/cybercore/issues)
- [Automated checks](https://github.com/cybercoretech/cybercore/actions)
- [crates.io](https://crates.io/crates/cybercore-theme-studio)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

## Recovery and services

Applying `theme-studio` from the updater's TUI or Control Panel first saves the installed program (`~/.cargo-target/release/cybercore-theme-studio`) as a backup next to it, and **Rollback** restores that copy. The Python command does not make a backup.

After an update, the updater restarts the `cybercore-theme-studio.service` user service. The repository does not include that service file, so create it first if you want Theme Studio to run in the background.

Export themes you care about, so you have a copy outside the config folder.

## Validation and troubleshooting

- **The page won't open:** use `127.0.0.1` or a name ending in `.localhost`. Other addresses are refused.
- **The port is in use:** set `CYBERCORE_THEME_STUDIO_BIND`.
- **Another app doesn't show your theme:** check that both use the same config folder.

If the updater reports `BLOCKED`, the usual causes are a missing source folder or uncommitted changes in it. See [recovery and validation](../../recovery-validation.md).

## Release status

Theme Studio is published on [crates.io](https://crates.io/crates/cybercore-theme-studio), which shows the current version.
