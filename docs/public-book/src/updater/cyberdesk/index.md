# cyberdesk

A local notes portal and Markdown editor, backed by git.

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

cyberdesk is one Rust program that serves a folder of Markdown notes in your browser. There is no database: the files are the data, and every save is a git commit.

You can browse the folder tree, read and edit notes, create notes from templates, delete them, and search titles, text and tags.

## Installation

You need Rust and `git`.

```bash
git clone https://github.com/cybercoretech/cyberdesk.git
cd cyberdesk
CYBERDESK_ROOT=~/notes cargo run --release
# then open http://127.0.0.1:8765
```

To update through the fleet updater, run this from the cybercore checkout. It expects the source at `../../core/cyberdesk`:

```bash
python tools/cybercore-update.py --consumer cyberdesk           # check only
python tools/cybercore-update.py --consumer cyberdesk --apply   # build and install
```

## Configuration

Set these environment variables before starting it:

| Variable | Default | What it does |
|---|---|---|
| `CYBERDESK_ROOT` | `~/Vaults/darknotes` | The notes folder |
| `CYBERDESK_BIND` | `127.0.0.1:8765` | Address and port |
| `CYBERDESK_PUSH` | off | Set to `1` to run `git push` after each commit |
| `CYBERDESK_SITE_NAME` | `cyberdesk` | Name shown in the app |
| `CYBERGRID_THEME` | your saved theme | Use one theme for this run |

## CLI and TUI

cyberdesk has no TUI and no subcommands. Start the program, then use it in the browser. `Ctrl+S` (or `⌘S`) saves in the editor.

## Control Panel

cyberdesk is itself a web app, so its own controls are in the browser at `http://127.0.0.1:8765`.

The updater's own [Control Panel](../../control-panel.md) lists it as `cyberdesk`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

It uses the shared Cybercore theme catalog, including themes you saved in [Theme Studio](../theme-studio/index.md). Open pages change colour as soon as the shared theme changes. See [themes and assets](../../themes.md).

## GitHub and repository status

- [Source code](https://github.com/cybercoretech/cyberdesk)
- [Issues](https://github.com/cybercoretech/cyberdesk/issues)
- [Project site](https://cybercoretech.github.io/cyberdesk/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

## Recovery and services

Applying `cyberdesk` from the updater's TUI or Control Panel first saves the installed program (`~/.local/bin/cyberdesk`) as a backup next to it, and **Rollback** restores that copy. The Python command does not make a backup.

After an update, the updater restarts the `cyberdesk.service` user service. The repository does not include that service file, so create it first if you want cyberdesk to run in the background.

Notes are safe across updates, because they live in their own git repository.

## Validation and troubleshooting

- **Notes don't appear:** check that `CYBERDESK_ROOT` points to your notes folder.
- **Saves aren't recorded:** check that `git` is installed.
- **The port is in use:** choose another with `CYBERDESK_BIND`.

If the updater reports `BLOCKED`, the usual causes are a missing source folder or uncommitted changes in it. See [recovery and validation](../../recovery-validation.md).

## Release status

There are no packaged releases yet, so build it from source. Renaming notes, split preview and links between notes are planned.
