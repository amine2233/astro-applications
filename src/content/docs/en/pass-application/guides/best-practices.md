---
title: Best practices
description: Keep a pass password store safe and compatible with pass, pass-otp, Pass for iOS and passepartui.
sidebar:
  order: 4
---

## One unique password per site

- Never reuse a password. A breach on one site must not open another.
- Let the generator choose. Aim for **20 characters or more** for accounts you never type, and use the `xkcd` style (random words) for the few you type by hand.
- In the app, **Settings… › Password Options** sets the style (`random` or `xkcd`), the length (4 to 64), digits, random capitalization, special symbols and grouping. The generator of the **New Password** form uses these options, and the **Strength** indicator warns about weak passwords.
- On the command line, `pass generate` does the same:

```sh
pass generate Web/example.org 32
pass generate -n Web/example.org 24
pass generate -i Web/example.org 32
```

`-n` keeps letters and digits only (some sites reject symbols). `-i` replaces the first line only and keeps the login, URL and one-time code of the entry: the right way to change a password.

## Tree: `site/account`

Organize entries as folders and files, with `/` in the name:

```text
Email/example.org
Servers/prod-db/root
Web/example.org
Web/example.org/alice
Wifi/home
```

- Use the domain name as the entry name (`Web/example.org`): the Safari extension searches entries by the host of the page, without `www.`.
- When a site has several accounts, make a folder named after the site, with one entry per account.
- In the app, a name that ends with `/` creates a folder (`Web/`). Extra `/` at the start or in the middle are removed, and `.` or `..` as a folder or entry name are refused.

## Multiline entries

The first line is the password. The following lines are free text, and `key: value` lines become fields:

```text
correct-horse-battery-staple
login: alice@example.org
url: https://example.org/login
otpauth://totp/example.org:alice?secret=JBSWY3DPEHPK3PXP&issuer=example.org
```

- The line `otpauth://…` stands **alone**, with no `otpauth:` or `totp:` before it (see [One-time codes](../otp/)).
- Keep notes short. Everything in the entry is encrypted, but a long note is hard to keep in sync on several devices.

Details in [Entry format](../../reference/entry-format/).

## No secrets in names

Entry and folder names are **file names, and file names are not encrypted**. Anyone who can read the repository (your git host, a backup, someone with a copy of the folder) sees `Bank/account-12345678.gpg` and the commit message `updated Bank/account-12345678.gpg`.

- Put the secret inside the entry, not in its name.
- Choose names that would not embarrass you if they leaked: `Web/example.org` is fine.
- Keep the repository **private**, and keep its access list short.

## Share a folder

pass can encrypt a folder for several people with one `.gpg-id` per folder. The closest `.gpg-id` above an entry decides who can read it.

```sh
pass init -p Family alice@example.org bob@example.org
```

`pass init -p` (or `--path`) writes `Family/.gpg-id` and re-encrypts the folder. Everyone needs the public keys of the others in their GnuPG keyring, with a trust level set (`gpg --edit-key bob@example.org`, then `trust`).

:::caution[PassApplication holds one key]
The app can **read** a shared folder when your key is one of the recipients. It refuses to **save** an entry whose `.gpg-id` lists another key, with the message « … encrypts this folder for …, which is not the key of the app. The entry was not saved. » Edit shared entries with `pass` on the command line.
:::

Remove a person by running `pass init -p Family` with the remaining ids: the folder is re-encrypted. The person keeps what they already pulled, so change the passwords of that folder.

## Backups

One git remote is not a backup strategy.

- A second copy of the repository: clone it on another Mac (`git clone`), or keep an archive:

```sh
pass git bundle create ~/Backups/pass-store.bundle --all
```

- A copy of your **private key**, its passphrase and the **revocation certificate**, offline (see [PGP keys](../gpg-keys/#3-make-a-revocation-certificate-and-a-backup)). Without them, the best repository backup is unreadable.
- Once a year, check that a backup restores: clone it in an empty folder and open one entry.

## Passphrase, subkeys and expiration

- A strong passphrase, used nowhere else, and stored outside the store it protects.
- A primary key that only certifies, with an encryption subkey and a signing subkey, all with an expiration date you extend when due. Steps in [PGP keys](../gpg-keys/).

## Two-factor authentication

One-time codes stored next to the password are convenient, but they put both factors in the same file: whoever opens the entry has both. For the accounts that matter most (email, your git host, banking), use a hardware security key or passkey where the site offers one, or keep the code generator on another device. PGP keys on a hardware token (YubiKey) are not supported by the app yet.

## Compatibility

PassApplication reads and writes the standard password-store format, so the same store works with:

| Tool | What it shares with PassApplication |
| --- | --- |
| [pass](https://www.passwordstore.org) (command line) | The whole store: `.gpg` files, `.gpg-id`, git history. |
| [pass-otp](https://github.com/tadfisher/pass-otp) | The `otpauth://` line: `pass otp Web/example.org` prints the same code as the app. |
| [Pass for iOS](https://github.com/mssun/passforios) | The same git repository and PGP key on iPhone and iPad, with one-time codes and AutoFill. |
| [passepartui](https://github.com/kardwen/passepartui) | A terminal viewer for the same store. It is read-only, and decrypts with GnuPG, so your key must be in your GnuPG keyring. |

Any of them can write to the store as long as they use the same key and the same git repository: pull before you edit.
