# dwcode-themes

Copies the Cybercore themes into DWCode.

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

This is a sync task, not an app. It copies the Cybercore themes into [DWCode](https://dwcode.pages.dev), Cybercore's desktop code editor, so the editor offers the same colours as the other apps.

## Installation

Python 3 is all it needs. The script finds the themes by folder position, so keep this layout:

```text
Cybercore/
├── framework/cybercore
└── tooling/dwcode
```

```bash
mkdir -p Cybercore/framework Cybercore/tooling
git clone https://github.com/cybercoretech/cybercore.git Cybercore/framework/cybercore
git clone https://github.com/cybercoretech/dwcode.git Cybercore/tooling/dwcode
```

## Configuration

There are no settings. It reads and writes fixed places:

| | Path |
|---|---|
| Reads | `framework/cybercore/schema/themes` |
| Writes | `tooling/dwcode/src/data/themes.json` |

It also adds DWCode's own themes from `packs/dwcode-core/themes`, and copies the Cybercore licence.

## CLI and TUI

The task has no releases. New themes reach people in the next [DWCode release](https://github.com/cybercoretech/dwcode/releases).

## Control Panel

This task has no panel of its own.

The updater's own [Control Panel](../../control-panel.md) lists it as `dwcode-themes`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

There is no TUI for this task. Run it from the cybercore checkout:

```bash
python tools/cybercore-update.py --consumer dwcode-themes           # check only
python tools/cybercore-update.py --consumer dwcode-themes --apply   # sync
```

Or run the script directly in the DWCode checkout. It prints how many themes it exported:

```bash
python tools/sync-cybercore-themes.py
```

## GitHub and repository status

Each Cybercore palette becomes a DWCode theme that colours both the window and the code. DWCode shows the new set the next time it is built.

## Recovery and services

- [DWCode source code](https://github.com/cybercoretech/dwcode)
- [The sync script](https://github.com/cybercoretech/dwcode/blob/main/tools/sync-cybercore-themes.py)
- [Issues](https://github.com/cybercoretech/dwcode/issues)
- [Project site](https://dwcode.pages.dev)

In the updater's TUI, `T` shows theme health and `D` shows local changes.

## Validation and troubleshooting

A sync changes source files and does not install a program, so **Rollback** doesn't apply. Review the change with `git diff`, and undo it with git if you don't want it. No service is restarted.

## Release status

- **No themes were exported:** check the folder layout above.
- **`BLOCKED`:** the checkout is missing or has other uncommitted changes.
- **Check the result:** `git diff --stat` in the DWCode checkout shows whether `src/data/themes.json` changed.

See [recovery and validation](../../recovery-validation.md).
