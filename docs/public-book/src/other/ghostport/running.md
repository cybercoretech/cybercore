# Run and manage it

## Start at boot

On Linux with systemd, the terminal app can set this up. Open it with your config:

```bash
ghostport tui ~/.config/ghostport/config.toml
```

Press `3` for **Service** and choose **Install systemd unit**. It asks for your password, because the unit goes in a system folder. Then run:

```bash
sudo systemctl enable --now ghostport
```

The unit runs GhostPort as your user, with limited access to the rest of the system. Its logs are in `journalctl -u ghostport`.

## The terminal app

`ghostport tui` has four tabs. Press a number to switch:

| Key | Tab | What it's for |
| --- | --- | --- |
| `1` | Status | Live connections and speed for each link |
| `2` | Links | Add, edit and remove links |
| `3` | Service | Start, stop, install, and read recent logs |
| `4` | Peers | Choose which machines may connect, and to which links (server only) |

On Links and Peers, press `a` to add, `e` to edit and `d` to remove. Nothing is written until you press `s` to save, and a config with mistakes is refused. Then press `r` to apply it to the running copy.

UDP links, keys and server addresses can't be edited here yet. Change those in the config file.

## Check on it

```bash
ghostport status            # once
ghostport status --watch    # every second
ghostport status --json     # for scripts
```

## Update

Run the [install command](index.md#install) again, then restart GhostPort:

```bash
sudo systemctl restart ghostport
```

Restarting drops open connections, and the client reconnects by itself.
