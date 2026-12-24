# cybervault

An encrypted vault for passwords and other secrets.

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

cybervault keeps secrets in one encrypted file, unlocked with a master password. It protects them if someone gets hold of the file, such as from a stolen disk or a leaked backup.

It can't protect you from malware or a keylogger on a computer where you unlock it.

## Installation

On Linux or macOS:

```bash
curl -fsSL https://raw.githubusercontent.com/cybercoretech/cybervault/main/install.sh | sh
cybervault init   # create your vault
```

The script checks the download's SHA-256 checksum and installs to `~/.local/bin`. Install [Keysmith](https://github.com/cybercoretech/keysmith) too if you want to generate passwords inside cybervault.

To update through the fleet updater, first set this task's `source` in `tools/cybercore-consumers.json` to your own cybervault checkout. Then, from the cybercore checkout:

```bash
python tools/cybercore-update.py --consumer cybervault           # check only
python tools/cybercore-update.py --consumer cybervault --apply   # build and install
```

## Configuration

There is no settings file. The vault is `~/.local/share/cybervault/vault.cvlt`, and only your user account can read it.

## CLI and TUI

```bash
cybervault                      # open the TUI
cybervault add github           # save a secret
cybervault get github --copy    # copy it without showing it
cybervault list                 # names, dates and notes only
cybervault remove github
```

Each command asks for the master password. The TUI asks once and stays unlocked until you quit.

| Key | Action |
|---|---|
| `/` | Filter |
| `v` | Show or hide a secret |
| `c` | Copy it |
| `a` / `d` | Add / remove |
| `q` | Quit |

## Control Panel

cybervault has no web panel, on purpose. Its optional `cybervault bridge` lets Holodrive on the same computer add a secret, but never read one.

The updater's own [Control Panel](../../control-panel.md) lists it as `cybervault`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

The TUI uses your active Cybercore theme. Set `CYBERGRID_THEME` to use a different one for a single run.

## GitHub and repository status

- [Source code](https://github.com/cybercoretech/cybervault)
- [Issues](https://github.com/cybercoretech/cybervault/issues)
- [Automated checks](https://github.com/cybercoretech/cybervault/actions)
- [Releases](https://github.com/cybercoretech/cybervault/releases)
- [Project site](https://cybercoretech.github.io/cybervault/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

## Recovery and services

Applying `cybervault` from the updater's TUI or Control Panel first saves the installed program (`~/.local/bin/cybervault`) as a backup next to it, and **Rollback** restores that copy. The Python command does not make a backup.

Rolling back the program does not touch your vault. Back up the vault file yourself.

> **There is no way to recover a forgotten master password.**

It runs no background service. `cybervault bridge` stops after five minutes without a request.

## Validation and troubleshooting

- **Copying doesn't work on Linux:** it needs `wl-copy`, so it works on Wayland but not X11.
- **Generating a password fails:** install Keysmith and check it is on your `PATH`.
- **Changing the master password:** there is no command for this yet.

If the updater reports `BLOCKED`, the usual causes are a missing source folder or uncommitted changes in it. See [recovery and validation](../../recovery-validation.md).

## Release status

cybervault has packaged releases. See the [latest release](https://github.com/cybercoretech/cybervault/releases/latest).
