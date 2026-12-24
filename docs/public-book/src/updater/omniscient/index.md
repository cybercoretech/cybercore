# omniscient

A full-system audit for Linux, in the terminal.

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

omniscient inspects your computer and writes a readable report. Its 18 modules cover hardware, storage, network, services, logs, security, packages and more, and it gives an overall health score. The audit reports problems and does not repair them.

## Installation

You need Linux, Rust, and `sudo` for the modules that read protected data:

```bash
git clone https://github.com/cybercoretech/omniscient.git
cd omniscient
./install.sh
```

It installs to `~/.local/bin/omniscient`. Run the same script again to update.

To update through the fleet updater, run this from the cybercore checkout. It expects the source at `../../core/omniscient`:

```bash
python tools/cybercore-update.py --consumer omniscient           # check only
python tools/cybercore-update.py --consumer omniscient --apply   # build and install
```

> **Don't use `cargo install omniscient`.** The package with that name on crates.io is an unrelated project.

## Configuration

| Variable | What it does |
|---|---|
| `OMNISCIENT_REPORT_DIR` | Where reports are saved |
| `OMNISCIENT_AUTH=pkexec` | Ask for permission in a desktop window, for `--hud`, `--packages` and `--fix` |
| `OMNISCIENT_SNAPSHOT_PATH` | Where the live status file is written |

Reports go to the `omniscient` folder in your user state directory (`XDG_STATE_HOME`) by default.

## CLI and TUI

```bash
omniscient              # open the dashboard
omniscient --packages   # check installed packages only
omniscient --sensors    # one hardware reading, as JSON
omniscient --journal --priority 3   # recent errors
```

| Key | Action |
|---|---|
| `↑` / `↓` | Move |
| `Space` | Select a module |
| `A` | Select all |
| `Enter` | Run the audit |
| `Tab` | Switch between capabilities and details |
| `Q` | Quit |

## Control Panel

omniscient has no web panel. On Omarchy, its bar widget opens a desktop panel with reports, sensors, trends and logs.

The updater's own [Control Panel](../../control-panel.md) lists it as `omniscient`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

omniscient does not use the shared Cybercore theme catalog, so theme changes there don't affect it.

## GitHub and repository status

- [Source code](https://github.com/cybercoretech/omniscient)
- [Issues](https://github.com/cybercoretech/omniscient/issues)
- [Automated checks](https://github.com/cybercoretech/omniscient/actions)
- [Releases](https://github.com/cybercoretech/omniscient/releases)
- [Project site](https://cybercoretech.github.io/omniscient/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

## Recovery and services

Applying `omniscient` from the updater's TUI or Control Panel first saves the installed program (`~/.local/bin/omniscient`) as a backup next to it, and **Rollback** restores that copy. The Python command and `./install.sh` do not make a backup.

Both ways replace the program safely, even while it is running.

An optional hourly check tells you when something new breaks:

```bash
./scripts/install-watch.sh            # turn it on
./scripts/install-watch.sh --remove   # turn it off
```

## Validation and troubleshooting

- **A check says it needs the elevated audit:** run it from the dashboard and enter your password when asked.
- **A tool is missing:** the report names it. Install it and run the module again.
- **The dashboard won't open:** it needs a real terminal, not a pipe or script.

The health score is a guide, not a security certificate.

## Release status

omniscient has packaged releases. See the [latest release](https://github.com/cybercoretech/omniscient/releases/latest).
