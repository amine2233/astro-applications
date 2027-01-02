---
title: Settings
description: What each tab of the PassApplication settings does.
sidebar:
  order: 4
---

Open the settings with **PassApplication › Settings…** (**⌘,**). The tabs, in order:

## Store

- **Password store › Folder**: the folder of your store. **Choose Folder…** picks an existing one.
- **Clone a password store**: a three-step form (repository, sign in, folder) that clones a git repository into an empty folder. See [Git sync](../../guides/git/#4-clone-the-store-in-the-app).

## PGP Keys

- **Private key**: says whether a private key is saved in the keychain. **Remove Private Key…** deletes it from the keychain.
- **Public key**: the armored public key, editable as text.
- **Import…** reads an `.asc` file, **Paste** reads the clipboard. One file with both blocks fills both.
- **Passphrase of the private key**: kept in the keychain. Leave it empty if the key has none.
- **Check Keys**: encrypts then decrypts a test message to prove the pair and the passphrase work.

Step by step in [PGP keys](../../guides/gpg-keys/).

## Git

- **Enable Git actions**: shows the Pull and Push buttons and the **Git** menu.
- **Git setup**: the remote name, the branch name, the commit email, the commit author and an optional proxy URL.
- **Authentication**: `default`, `password` (a username and an access token), `ssh_agent`, or `ssh_key` (a public and a private key, and a passphrase). The Mac App Store version can't use the SSH agent: choose `password` or `ssh_key`.

The username, the token, the SSH keys and the passphrase are kept in the keychain. See [Git sync](../../guides/git/) and [Access tokens](../../guides/access-tokens/).

## Password options

The generator: **Style** (`random` or `xkcd`), **Length** (4 to 64), **Digits**, **Random Capitalization**, **Special Symbols** and **Arrange Into Group**. **Reset** restores the defaults. The **New Password** form uses these options.

## Appearance and Profile

These two tabs have no options for now. The app follows the light or dark appearance of macOS.

## About

The version of the app, a link to suggest an improvement by email (never include passwords, keys or entry names in it), and a link to rate the app on the App Store.

## Where the data lives

| Data | Where |
| --- | --- |
| Passwords | Encrypted files in the store folder. |
| PGP private key and passphrase | The keychain of your Mac. |
| Git username, token, SSH keys | The keychain of your Mac. |
| Other settings | The preferences of the app on your Mac. |
