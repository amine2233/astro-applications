---
title: Getting started
description: Set up PassApplication with your pass store and PGP key.
sidebar:
  order: 1
---

## 1. Add your PGP key

Open **PassApplication › Settings… › PGP Keys** and import your armored key file (`.asc`), or paste it:

```sh
gpg --export --armor you@example.com > public.asc
gpg --export-secret-keys --armor you@example.com > private.asc
```

Type the passphrase of the private key, then click **Check Keys**. The private key and the passphrase are kept in the keychain of your Mac.

## 2. Open or clone your store

On first launch, or in **Settings… › Store**:

- **Choose Folder…** picks an existing store (the folder that contains `.gpg-id`).
- **Clone…** clones your store's git repository into an empty folder. For a private repository, first set a username and an access token (HTTPS) or an SSH key in **Settings… › Git**.

## 3. Use your passwords

- Select an entry to see its login, URL, notes and one-time code.
- Copy the password: it is cleared from the clipboard after a few seconds.
- **⌘N** creates an entry, with a generated password.
- **Git › Pull** and **Git › Push** sync with your repository. Each change is committed for you.
