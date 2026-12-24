# cyberterm

A GPU terminal for developers.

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

cyberterm is a terminal emulator drawn by your graphics card. It has splits and tabs, sessions that outlive the window, command blocks with searchable history, inline images, Lua scripting, and tools for working with AI agents.

## Installation

On Linux (x86_64 or ARM) or an Apple Silicon Mac:

```bash
curl -fsSL https://raw.githubusercontent.com/cybercoretech/cyberterm/main/install.sh | sh
```

The script checks the download's SHA-256 checksum and installs to `~/.local/bin`. You can also build it with Rust 1.88 or newer and a C compiler:

```bash
cargo install cyberterm
```

Then add shell integration to your shell's startup file. Command blocks and history need it:

```bash
eval "$(cyberterm +shell-integration zsh)"   # or bash / fish
```

To update through the fleet updater, run this from the cybercore checkout. It expects the source at `../../core/cyberterm`:

```bash
python tools/cybercore-update.py --consumer cyberterm           # check only
python tools/cybercore-update.py --consumer cyberterm --apply   # build and install
```

## Configuration

Settings live in `~/.config/cyberterm/cyber_config.toml` and apply within a second of saving. Every setting is optional:

```toml
theme = "synthwave_84"
opacity = 0.9

[font]
family = "JetBrainsMono Nerd Font"
size = 9.0
```

Run `cyberterm +default-config` to see them all.

## CLI and TUI

```bash
cyberterm                          # open the terminal
cyberterm +list-termkeys           # show the keyboard shortcuts
cyberterm +history cargo test      # search saved commands
cyberterm +layout                  # open ./.cyberterm/layout.toml
cyberterm +sessions                # list background sessions
cyberterm +ctl help                # control a running window
```

Inside the window, `Ctrl+Shift+P` opens the command palette.

## Control Panel

cyberterm has no web panel. Use its command palette, or `cyberterm +ctl` from scripts.

The updater's own [Control Panel](../../control-panel.md) lists it as `cyberterm`. From a cybercore checkout:

```bash
CYBERCORE_ROOT="$PWD" cargo run -p cybercore-update-panel
# then open http://127.0.0.1:8790
```

## Themes and assets

It comes with 129 themes, and more can be downloaded:

```bash
cyberterm +list-themes
cyberterm +set-theme <name>
cyberterm +themes install iterm2
```

`Ctrl+Shift+,` opens a picker with a live preview. Choosing a Cybercore theme also changes your other Cybercore apps, and the other way round.

## GitHub and repository status

- [Source code](https://github.com/cybercoretech/cyberterm)
- [Issues](https://github.com/cybercoretech/cyberterm/issues)
- [Automated checks](https://github.com/cybercoretech/cyberterm/actions)
- [Releases](https://github.com/cybercoretech/cyberterm/releases)
- [Project site](https://cybercoretech.github.io/cyberterm/)

In the updater's TUI, `G` shows the GitHub status and `D` shows local changes.

It is also on [crates.io](https://crates.io/crates/cyberterm).

## Recovery and services

Applying `cyberterm` from the updater's TUI or Control Panel first saves the installed program (`~/.local/bin/cyberterm`) as a backup next to it, and **Rollback** restores that copy. The Python command does not make a backup.

The updater restarts no service for it. Open windows keep the old version until you close them.

## Validation and troubleshooting

- **No command blocks or history:** add the shell integration line above, then open a new shell.
- **Unsure about a setting:** compare your file with `cyberterm +default-config`.
- **Known limits:** no scrollback search yet, and no Intel Mac download.

If the updater reports `BLOCKED`, the usual causes are a missing source folder or uncommitted changes in it. See [recovery and validation](../../recovery-validation.md).

## Release status

cyberterm has packaged releases. See the [latest release](https://github.com/cybercoretech/cyberterm/releases/latest).
