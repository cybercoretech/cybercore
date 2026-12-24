# cybermeta

Find and remove what your photos give away.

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

Photos can carry your location, name, camera serial number, and even an uncropped preview. cybermeta shows you all of it, removes it without re-encoding the picture, and then checks its own work.

It cleans JPEG, PNG and WebP. It can inspect HEIC, AVIF, TIFF and JPEG XL, but not clean them yet.

## Installation

On Linux or macOS:

```bash
curl -fsSL https://raw.githubusercontent.com/cybercoretech/cybermeta/main/install.sh | sh
```

The script checks the download's SHA-256 checksum and installs to `~/.local/bin`. There is also an [Android app](https://cybercoretech.github.io/cybermeta-android-app/).

To update through the fleet updater, first set this task's `source` in `tools/cybercore-consumers.json` to your own cybermeta checkout. Then, from the cybercore checkout:

```bash
python tools/cybercore-update.py --consumer cybermeta           # check only
python tools/cybercore-update.py --consumer cybermeta --apply   # build and install
```

## Configuration

There is no settings file. You choose what to keep each time with `--keep`:

| Value | Kept by default | Why keep it |
|---|---|---|
| `icc` | Yes | Correct colours |
| `orientation` | Yes | Photos stay the right way up |
| `date` | No | Only if the time doesn't matter to you |
| `none` | | Keep nothing but the picture |

## CLI and TUI

```bash
cybermeta photo.jpg                 # open the TUI
cybermeta audit photo.jpg           # show what it reveals
cybermeta scrub photo.jpg           # write a clean copy
cybermeta scrub photos/ -r          # clean a whole folder
cybermeta scrub photo.jpg --dry-run # show what would go
```

In the TUI, `X` removes everything, `g` removes the location, `p` opens presets, `s` saves a copy and `q` quits.

## Control Panel

cybermeta has no web panel. Use the TUI or the commands above.

The updater's own [Control Panel](../../control-panel.md) lists it as `cybermeta`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

The TUI follows your active Cybercore theme. Set `CYBERGRID_THEME` to use a different one for a single run.

## GitHub and repository status

- [Source code](https://github.com/cybercoretech/cybermeta)
- [Issues](https://github.com/cybercoretech/cybermeta/issues)
- [Automated checks](https://github.com/cybercoretech/cybermeta/actions)
- [Releases](https://github.com/cybercoretech/cybermeta/releases)
- [Project site](https://cybercoretech.github.io/cybermeta/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

It is also on [crates.io](https://crates.io/crates/cybermeta).

## Recovery and services

Applying `cybermeta` from the updater's TUI or Control Panel first saves the installed program (`~/.local/bin/cybermeta`) as a backup next to it, and **Rollback** restores that copy. The Python command does not make a backup.

It runs no service. Your original photos are safe by default: clean copies are saved as `<name>.cybermeta.<ext>`. Only `--in-place` overwrites the original.

## Validation and troubleshooting

- **It refuses to write a file:** something private would have been left in, and the message says what.
- **HEIC photos are refused:** set your phone to save JPEG, or convert the photo first.
- **Motion photos:** removing only the location keeps the video, which can hold its own location. Use a full scrub.

If the updater reports `BLOCKED`, the usual causes are a missing source folder or uncommitted changes in it. See [recovery and validation](../../recovery-validation.md).

## Release status

cybermeta has packaged releases. See the [latest release](https://github.com/cybercoretech/cybermeta/releases/latest).
