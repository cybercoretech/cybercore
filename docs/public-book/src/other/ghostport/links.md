# Links

Each link has an entry in both machines' configs, with the same `id` and `mode`. One side listens on a port and the other connects to the service:

| Mode | On the server | On the client |
| --- | --- | --- |
| `forward` | `target`: the service to reach | `listen`: the port you connect to |
| `reverse` | `listen`: the port others connect to | `target`: the service to share |

`127.0.0.1` in `listen` means only that machine can use the port. `0.0.0.0` opens it to every network the machine is on. GhostPort doesn't ask for a password on that port, so only open it that way if the service has its own sign-in or is meant to be public.

## Forward: reach a service near the server

[Connect two machines](setup.md) builds one of these from start to finish.

## Reverse: share something from the client

This puts a laptop's local web server on port 8080 of the server. On the server:

```toml
[[links]]
id = "laptop-dev"
mode = "reverse"
listen = "0.0.0.0:8080"
```

On the laptop:

```toml
[[links]]
id = "laptop-dev"
mode = "reverse"
target = "127.0.0.1:3000"
```

Then add `"laptop-dev"` to the laptop's `links` on the server:

```toml
links = ["homedb", "laptop-dev"]
```

## Several machines on one server

Add a `[[peers]]` entry for each machine, with its own key and its own list of links:

```toml
[[peers]]
name = "studio"
public_key = "<the studio machine's public key>"
links = ["studio-web"]
```

Each name in `links` needs its own `[[links]]` entry too. A machine can only use the links in its own list.

From v0.2.0 on, several machines can share reverse links at the same time. If two connected machines offer the same reverse link, either one may get each request.

## UDP

Forward links can carry UDP. The downloads include it from v0.3.0. Add `transport = "udp"` to the link on both sides, and give both machines the shared UDP address.

On the server, `listen_udp` goes near the top of the file, with the other addresses:

```toml
listen_udp = "0.0.0.0:9002"

[[links]]
id = "game"
mode = "forward"
transport = "udp"
target = "127.0.0.1:27015"
```

On the client, `server_udp_addr` goes near the top too:

```toml
server_udp_addr = "myhome.example.com:9002"

[[links]]
id = "game"
mode = "forward"
transport = "udp"
listen = "127.0.0.1:27015"
```

Add `"game"` to the client's `links` on the server, and open the UDP port in the server's firewall. No UDP port opens unless a link uses it. UDP is newer than TCP here, so read [its limits](security.md#udp-links) first.

## Change links while it runs

From v0.3.0 on, edit the config and run:

```bash
ghostport reload
```

It reports what changed, such as `reloaded: added link "photos"`.

- Links and machines you didn't change keep their open connections.
- A link you change or remove closes its connections right away. So does a machine you remove.
- If anything can't be applied, nothing changes and it tells you why.

Each machine reloads its own file, so a new link needs a reload on both. Keys, server addresses and UDP links still need a restart. So do changes to `[[peers]]` on a server that has UDP links.
