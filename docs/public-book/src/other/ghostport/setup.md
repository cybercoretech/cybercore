# Connect two machines

This sets up one link: a database on a home server, reached from a laptop. [Install GhostPort](index.md#install) on both machines first.

## 1. Make a key on each machine

```bash
ghostport keygen
```

This saves a private key to `~/.config/ghostport/identity.key` and prints the public key. Keep the private key where it is. You'll copy each **public** key to the other machine.

It also prints a fingerprint. Compare it with the other side, by phone or chat, to catch a copying mistake.

## 2. Write the server's config

On the home server, save this as `~/.config/ghostport/config.toml`. Put in the laptop's public key and the full path to this machine's private key. `~` doesn't work in this file; `echo ~/.config/ghostport/identity.key` prints the full path:

```toml
role = "server"
private_key_path = "/full/path/to/identity.key"
listen_control = "0.0.0.0:9000"
listen_data = "0.0.0.0:9001"

[[peers]]
name = "laptop"
public_key = "<the laptop's public key>"
links = ["homedb"]

[[links]]
id = "homedb"
mode = "forward"
target = "127.0.0.1:5432"
```

The laptop has to be able to reach both ports, 9000 and 9001. Open them in the server's firewall, and forward them on its router if the laptop connects from outside.

## 3. Write the client's config

On the laptop, save this in the same place. Put in the server's address and public key, and the laptop's own private key path:

```toml
role = "client"
private_key_path = "/full/path/to/identity.key"
peer_public_key = "<the server's public key>"
server_control_addr = "myhome.example.com:9000"
server_data_addr = "myhome.example.com:9001"

[[links]]
id = "homedb"
mode = "forward"
listen = "127.0.0.1:5432"
```

The link's `id` and `mode` must be the same on both sides.

## 4. Check both files

```bash
ghostport check ~/.config/ghostport/config.toml
```

This finds mistakes without starting anything. It only sees one machine's file, so it can't tell you if the two sides don't match.

## 5. Start both sides

Run this on each machine:

```bash
ghostport run ~/.config/ghostport/config.toml
```

Then, in another terminal:

```bash
ghostport status
```

Look for `control channel: connected`. The laptop can now open the database at `127.0.0.1:5432`, as if it were running there.

Next, [start it at boot](running.md#start-at-boot) or [add more links](links.md).
