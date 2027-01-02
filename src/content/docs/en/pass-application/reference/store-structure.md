---
title: Store structure
description: What a password-store folder contains, and how .gpg-id and git fit in.
sidebar:
  order: 2
---

A password store is a plain folder. PassApplication uses the folder you choose in **Settings… › Store**; `pass` uses `~/.password-store` unless `PASSWORD_STORE_DIR` says otherwise.

```text
password-store/
├── .git/                  the git repository (after pass git init)
├── .gitattributes         lets git show the decrypted diff of .gpg files
├── .gpg-id                who can read the entries of this folder
├── Email/
│   └── example.org.gpg
├── Servers/
│   └── prod-db/
│       └── root.gpg
├── Web/
│   └── example.org.gpg
└── Family/
    ├── .gpg-id            a different list of recipients for this folder
    └── streaming.gpg
```

## Entries and folders

- One entry is one file, named `<entry name>.gpg`. The entry `Web/example.org` is the file `Web/example.org.gpg`.
- A folder groups entries. Folders can be nested without limit.
- The name of an entry or a folder is **not encrypted**: see [Best practices](../../guides/best-practices/#no-secrets-in-names).

## `.gpg-id`

`.gpg-id` is a text file with one recipient per line: a fingerprint, a key id, or an email address.

```text
E54C701EACB19CAEE849CA4201609C5C5026806A
```

- The `.gpg-id` at the root is the default. A `.gpg-id` in a folder replaces it for that folder and its subfolders.
- `pass init <id>` writes the root file and re-encrypts every entry. `pass init -p <folder> <id>…` writes the file of a folder.
- PassApplication reads it as `gpg --recipient` does (fingerprint, long or short key id with or without `0x`, `<email>`, `=exact user id`, or a part of the user id). Before it saves an entry, **every recipient** of the nearest `.gpg-id` must designate the key you imported. Otherwise the save is refused, and nothing is written. A store without `.gpg-id`, such as one created by the app, simply uses your key.

## Where the store lives

- In the app: the folder chosen in **Settings… › Store › Choose Folder…**. It is the folder that holds the `.gpg-id` file. A cloned store goes in an empty folder.
- To use the same folder with `pass`, point to it:

```sh
export PASSWORD_STORE_DIR="$HOME/Documents/password-store"
pass ls
```

## What is in git

The whole folder, except what you add to `.gitignore`. Each `pass` command that changes the store adds a commit, and so does PassApplication when you save. The files in `.git/` must stay in the folder: don't copy the store without it if you want to keep the history.
