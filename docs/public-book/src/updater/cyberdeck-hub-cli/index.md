# cyberdeck-hub-cli

The updater task that puts the hub program on your PATH.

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

This is not a separate app. It builds the same `cyberdeck_core` program as [cyberdeck-hub](../cyberdeck-hub/index.md), from the same source, and installs a second copy where your shell can find it.

| Task | Installs to |
|---|---|
| `cyberdeck-hub` | `~/.cargo-target/release/cyberdeck_core` |
| `cyberdeck-hub-cli` | `~/.local/bin/cyberdeck_core` |

## Installation

Set up the [cyberdeck-hub](../cyberdeck-hub/index.md#installation) source first. Then, from the cybercore checkout:

```bash
python tools/cybercore-update.py --consumer cyberdeck-hub-cli           # check only
python tools/cybercore-update.py --consumer cyberdeck-hub-cli --apply   # build and install
```

## Configuration

It reads the same variables as the hub, including `CYBERDECK_PORT`. See [the hub's configuration](../cyberdeck-hub/index.md#configuration).

## CLI and TUI

There is no TUI, and the program takes no subcommands. Running it starts the hub:

```bash
cd cyberdeck-hub   # the hub loads its page files from here
cyberdeck_core
```

## Control Panel

Once running, it serves the hub at `http://127.0.0.1:8080`.

The updater's own [Control Panel](../../control-panel.md) lists it as `cyberdeck-hub-cli`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

Themes work exactly as they do in [cyberdeck-hub](../cyberdeck-hub/index.md#themes-and-assets).

## GitHub and repository status

It shares the hub's repository:

- [Source code](https://github.com/cybercoretech/cyberdeck-hub)
- [Issues](https://github.com/cybercoretech/cyberdeck-hub/issues)
- [Project site](https://cybercoretech.github.io/cyberdeck-hub/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

## Recovery and services

Applying `cyberdeck-hub-cli` from the updater's TUI or Control Panel first saves the installed program (`~/.local/bin/cyberdeck_core`) as a backup next to it, and **Rollback** restores that copy. The Python command does not make a backup.

No service belongs to this task.

## Validation and troubleshooting

- **`cyberdeck_core` is not found:** add `~/.local/bin` to your `PATH`.
- **The port is in use:** the hub is probably already running.
- **The two copies differ:** update both tasks together.

If the updater reports `BLOCKED`, the usual causes are a missing source folder or uncommitted changes in it. See [recovery and validation](../../recovery-validation.md).

## Release status

It has no releases of its own. It always matches the hub source it was built from.
