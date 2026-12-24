# cyberdeck-hub

The browser hub for Cybercore tools and hardware reports.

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

cyberdeck-hub is a local dashboard. It links your Cybercore tools in one place, runs hardware scans, and shows the reports in the browser. Scans cover the CPU, memory, disks, temperatures, power, network, USB and more.

It runs every scan once in the background each time it starts, and writes the reports to a `diagnostics` folder where you started it.

## Installation

You need Rust and a few system tools for the scans.

```bash
# Arch
sudo pacman -S lshw pciutils usbutils lm_sensors iproute2
# Debian or Ubuntu
sudo apt install lshw pciutils usbutils lm-sensors iproute2
```

```bash
git clone https://github.com/cybercoretech/cyberdeck-hub.git
cd cyberdeck-hub
cargo run --release
# then open http://127.0.0.1:8080
```

Run it from the repository folder, because it loads its page files from there.

To update through the fleet updater, run this from the cybercore checkout. It expects the source at `../../core/cyberdeck-hub`:

```bash
python tools/cybercore-update.py --consumer cyberdeck-hub           # check only
python tools/cybercore-update.py --consumer cyberdeck-hub --apply   # build and install
```

## Configuration

| Variable | Default | What it does |
|---|---|---|
| `CYBERDECK_PORT` | `8080` | Port on `127.0.0.1` |
| `Cyberdeck_ENV` | `init_display` | Startup commands, one per line |
| `CYBERCORE_THEME_STUDIO_PORT` | `8761` | Port used by the Theme Studio link |

## CLI and TUI

The hub is used in the browser and has no TUI. The program is called `cyberdeck_core`. For the copy on your `PATH`, see [cyberdeck-hub-cli](../cyberdeck-hub-cli/index.md).

## Control Panel

The hub is its own control panel, at `http://127.0.0.1:8080`.

The updater's own [Control Panel](../../control-panel.md) lists it as `cyberdeck-hub`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

It uses the shared Cybercore theme catalog and follows theme changes live. The separate [cyberdeck-hub-themes](../cyberdeck-hub-themes/index.md) task covers its theme sync.

## GitHub and repository status

- [Source code](https://github.com/cybercoretech/cyberdeck-hub)
- [Issues](https://github.com/cybercoretech/cyberdeck-hub/issues)
- [Project site](https://cybercoretech.github.io/cyberdeck-hub/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

## Recovery and services

Applying `cyberdeck-hub` from the updater's TUI or Control Panel first saves the installed program (`~/.cargo-target/release/cyberdeck_core`) as a backup next to it, and **Rollback** restores that copy. The Python command does not make a backup.

The updater does not restart the hub, so restart it yourself after an update. The repository's `systemd` folder has example service files. Change their user name and paths before using them.

## Validation and troubleshooting

- **A scan is empty:** install the system tool it needs, then run the scan again.
- **Pages have no styling:** start the hub from the repository folder.
- **The port is in use:** set `CYBERDECK_PORT`.

If the updater reports `BLOCKED`, the usual causes are a missing source folder or uncommitted changes in it. See [recovery and validation](../../recovery-validation.md).

## Release status

There are no packaged releases of the hub yet, so build it from source.
