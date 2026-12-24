# cyberdeck-hub-themes

The updater task for cyberdeck-hub's theme sync.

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

This is a sync task, not an app. It runs a script in the [cyberdeck-hub](../cyberdeck-hub/index.md) source that refreshes the hub's copy of the Cybercore themes.

> **Not usable from a fresh clone yet.** The sync script isn't in the public cyberdeck-hub repository. You don't need it to use themes: the hub reads the shared theme catalog directly.

## Installation

There is nothing to install. Set up [cyberdeck-hub](../cyberdeck-hub/index.md#installation) to get the hub and its themes.

## Configuration

The task has no settings. The updater looks for the hub source at `../../core/cyberdeck-hub`, and allows uncommitted changes only in the files the sync itself writes.

## CLI and TUI

It has no releases. Theme changes reach people through the hub's own source.

## Control Panel

This task has no panel of its own.

The updater's own [Control Panel](../../control-panel.md) lists it as `cyberdeck-hub-themes`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

There is no TUI for this task. With the script in place, run it from the cybercore checkout:

```bash
python tools/cybercore-update.py --consumer cyberdeck-hub-themes           # check only
python tools/cybercore-update.py --consumer cyberdeck-hub-themes --apply   # sync
```

The check only confirms that the hub source is there and clean. It does not check for the script.

## GitHub and repository status

The themes come from the cybercore repository, which is the single source for all Cybercore palettes. To pick or change a theme in the hub, use its theme menu or [Theme Studio](../theme-studio/index.md).

## Recovery and services

It works on the hub's repository:

- [Source code](https://github.com/cybercoretech/cyberdeck-hub)
- [Issues](https://github.com/cybercoretech/cyberdeck-hub/issues)
- [Project site](https://cybercoretech.github.io/cyberdeck-hub/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

## Validation and troubleshooting

A sync changes source files and does not install a program, so **Rollback** doesn't apply. Review the change with `git diff` in the hub source, and undo it with git if you don't want it. No service is restarted.

## Release status

- **The script can't be found:** you have the public version of the hub, which doesn't include it.
- **`BLOCKED`:** commit or set aside other changes in the hub source first.

See [recovery and validation](../../recovery-validation.md).
