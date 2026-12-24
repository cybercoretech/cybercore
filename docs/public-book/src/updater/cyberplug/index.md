# cyberplug

A terminal plugin manager for Omarchy's Quattro shell.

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

cyberplug finds, installs, enables, configures and updates Omarchy shell plugins from the keyboard. It comes as a bar widget and runs the real `omarchy plugin` command for every change.

## Installation

You need Omarchy with the Quattro shell, and Rust:

```bash
omarchy plugin add https://github.com/cybercoretech/cyberplug.git --enable
```

Then click the plug icon on the bar. The first click builds the program, and later clicks are instant.

To run it from any terminal too:

```bash
git clone https://github.com/cybercoretech/cyberplug.git
cd cyberplug
./install.sh --local-bin
```

To update through the fleet updater, run this from the cybercore checkout. It expects the source at `../../integrations/cyberplug`:

```bash
python tools/cybercore-update.py --consumer cyberplug           # check only
python tools/cybercore-update.py --consumer cyberplug --apply   # build and install
```

## Configuration

- **Your full setup:** `~/.config/cyberplug/profile.json`, written when you export a profile.
- **Plugin settings:** `~/.config/cyberplug/settings.json`. Press `s` on a plugin to change them.

## CLI and TUI

```bash
cyberplug              # list of installed plugins
cyberplug --discover   # browse the community registry
```

| Key | Action |
|---|---|
| `/` | Filter |
| `a` | Add a plugin by git address |
| `e` / `d` | Enable / disable |
| `x` | Remove, after confirming |
| `s` | Plugin settings |
| `Shift+D` | Discover new plugins |
| `P` | Export or import your setup |
| `u` / `U` | Update one / update all |
| `q` | Quit |

## Control Panel

cyberplug has no web panel. The bar icon opens its TUI.

The updater's own [Control Panel](../../control-panel.md) lists it as `cyberplug`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

cyberplug does not use the shared Cybercore theme catalog, so theme changes there don't affect it.

## GitHub and repository status

- [Source code](https://github.com/cybercoretech/cyberplug)
- [Issues](https://github.com/cybercoretech/cyberplug/issues)
- [Automated checks](https://github.com/cybercoretech/cyberplug/actions)
- [Project site](https://cybercoretech.github.io/cyberplug/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

## Recovery and services

Applying `cyberplug` from the updater's TUI or Control Panel first saves the installed program (`~/.local/bin/cyberplug`) as a backup next to it, and **Rollback** restores that copy. The Python command does not make a backup.

It runs no service. The bar widget keeps its own copy of the program, so update the plugin from Omarchy as well.

To move or restore your plugins, press `P` to export a profile, then import it later.

## Validation and troubleshooting

- **The first click is slow:** it is building the program, which needs Rust.
- **Discover is out of date:** press `r` to refresh. Offline, it shows the last saved list.
- **`d` disabled a plugin by mistake:** Discover is `Shift+D`. Press `e` to enable the plugin again.

If the updater reports `BLOCKED`, the usual causes are a missing source folder or uncommitted changes in it. See [recovery and validation](../../recovery-validation.md).

## Release status

There are no GitHub releases yet. The plugin builds from its own source when you install it.
