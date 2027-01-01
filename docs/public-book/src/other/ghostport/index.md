# GhostPort

GhostPort is an encrypted port forwarder. It lets two machines you control reach each other's services, even when one of them sits behind a router that blocks incoming connections. It works like `ssh -L` and `ssh -R`, but neither side needs an SSH server.

One machine is the **server**: it has an address the other can reach. The other is the **client**: it only ever dials out, so it needs no public address and no port forwarding on its router.

## What it does

- **Forward links** reach a service near the server from a port on the client.
- **Reverse links** do the opposite: they make something on the client reachable through the server.
- **Several machines** can connect to one server, each limited to the links you give it.
- **Every connection is encrypted**, and a machine whose key you haven't listed can't connect.
- **Links can change while it runs**, without dropping the others.
- **UDP** works on forward links.

## Install

On Linux or macOS (x86_64 or ARM), on both machines:

```bash
curl -fsSL https://raw.githubusercontent.com/cybercoretech/ghostport/main/install.sh | sh
```

The script checks the download's SHA-256 checksum and installs to `~/.local/bin`. To build it yourself with Rust, run this in a copy of the source:

```bash
cargo build --release --features udp
```

## Where to start

- [Connect two machines](setup.md): from nothing to a working link.
- [Links](links.md): forward, reverse, UDP, several machines, and changing links while it runs.
- [Run and manage it](running.md): start at boot, the terminal app, and live status.
- [Security and troubleshooting](security.md): what it protects, what it doesn't, and what to check when a link won't connect.

## Project links

- [Website](https://cybercoretech.github.io/ghostport/)
- [Source code](https://github.com/cybercoretech/ghostport)
- [Releases](https://github.com/cybercoretech/ghostport/releases)
- [Issues](https://github.com/cybercoretech/ghostport/issues)
