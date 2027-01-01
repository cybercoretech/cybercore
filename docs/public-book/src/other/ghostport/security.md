# Security and troubleshooting

## What it protects

- **Who can connect.** Each side lists the other's public key. A machine without the matching private key can't finish connecting.
- **What others can see.** Everything between the two machines is encrypted, and tampering is detected.
- **What each machine can reach.** The server limits every machine to its own list of links.
- **Floods.** Repeated failed attempts from one address are blocked before they cost the server much work.

## What it doesn't protect

- **A stolen private key.** Whoever has it can connect as that machine. Make a new key with `ghostport keygen`, put the new public key on the other side, and restart both.
- **The service itself.** Anyone who can reach a link's `listen` port can use the link. See [Links](links.md) before opening one beyond `127.0.0.1`.
- **A machine you removed, until you apply it.** Editing the config does nothing until you run `ghostport reload` or restart.

### UDP links

UDP uses the same keys and encryption, but it's newer and has limits. Replayed traffic isn't fully blocked yet, and a session breaks if the client's address changes partway through.

The full list is in the project's [security policy](https://github.com/cybercoretech/ghostport/blob/main/SECURITY.md), which also says how to report a problem.

## When a link won't connect

1. **Run `ghostport status` on both machines.** If it can't reach GhostPort, it isn't running there.
2. **Look at `control channel`.** If it says disconnected, check that the client can reach both server ports, and compare the keys. `ghostport check` prints the fingerprint of every key it finds.
3. **Check the link on both sides.** The `id` and `mode` must match, and the server's entry for that machine must list the link.
4. **Check the service.** GhostPort can connect and still have nothing to talk to. Try the `target` address directly on the machine that has it.
5. **Read the log** with `journalctl -u ghostport`, or in the terminal where you ran it.

After a network drops without warning, it can take up to 45 seconds to notice and reconnect.
