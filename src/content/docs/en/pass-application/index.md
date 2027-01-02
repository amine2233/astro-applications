---
title: PassApplication
description: A native Mac client for pass, the standard Unix password manager, with PGP, git sync and one-time codes.
sidebar:
  label: Overview
  order: 0
appVersion: "1.0"
---

**PassApplication** is a native Mac app for [pass](https://www.passwordstore.org), the standard Unix password manager. Your passwords stay in your own password store: one PGP-encrypted file per entry, in a folder you choose, synced with your own git repository.

## Highlights

- **Your store, your keys**: reads and writes a standard `pass` store, encrypted with OpenPGP. Nothing is sent to us.
- **Clone from git**: set up a store on a new Mac by cloning it over HTTPS (username and access token) or SSH.
- **Pull and push** from the toolbar, with the number of commits to sync.
- **Search, copy and reveal** a password, then clear it from the clipboard automatically.
- **One-time codes (TOTP)** from `otpauth://` entries, with a QR code.
- **Password generator** with configurable length and character sets.
- **App lock** with a passcode and Touch ID.
- **Safari extension** to fill a password on the current site.

## Guides

- [PGP keys](./guides/gpg-keys/): create, back up, import, extend, replace.
- [Git sync](./guides/git/): a private repository, a dedicated SSH key, conflicts.
- [Access tokens](./guides/access-tokens/): GitLab and GitHub tokens with minimal rights.
- [Best practices](./guides/best-practices/): unique passwords, structure, sharing, backups, compatibility.
- [Passwords](./guides/passwords/), [One-time codes](./guides/otp/) and the [Safari extension](./guides/safari-extension/).
- Reference: [entry format](./reference/entry-format/), [store structure](./reference/store-structure/), [keyboard shortcuts](./reference/keyboard-shortcuts/), [settings](./reference/settings/).

## Links

- [Getting started](./usage/)
- [Help & support](./help/)
- [Privacy policy](./privacy/)
- [Terms of use (EULA)](./eula/)
