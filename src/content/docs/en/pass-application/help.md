---
title: Help & Support
description: FAQ, troubleshooting and contact for PassApplication.
sidebar:
  order: 2
---

## FAQ

### Which key formats are supported?

OpenPGP keys exported in ASCII armor (`.asc`), RSA or ECC (Curve25519), as created by GnuPG. The store is encrypted to the key listed in its `.gpg-id` file. To create and import a key, see [PGP keys](../guides/gpg-keys/).

### "The keys or the passphrase don't work"

Check that the public and private keys belong to the same key pair and that the passphrase is the one of the private key. Use **Settings… › PGP Keys › Check Keys** to test them. **The private key does not match the public key.** means the two files come from different keys: compare their fingerprints with `gpg --show-keys --fingerprint public.asc`.

### The app can't find my key

After **Remove Private Key…**, or on a Mac where you never imported it, passwords can't be read until you import the key again.

1. Open **Settings… › PGP Keys**. **Private key** must read **Saved in the keychain**, and **Public key** must not be empty.
2. If not, import `public.asc` and `private.asc` with **Import…**.
3. Type the passphrase and click **Check Keys**.

If the key works here but a store created by someone else does not open, see **An entry is not saved** below: the store may be encrypted for another key.

### Cloning fails with "Authentication failed"

For HTTPS, use an access token with read and write access to the repository as the password (GitLab: *personal access token* or *project access token*, GitHub: *fine-grained token*). Steps and minimal rights in [Access tokens](../guides/access-tokens/). For SSH, paste the public and private keys and their passphrase, see [Git sync](../guides/git/). The Mac App Store version can't use the SSH agent.

Also check that the token has not expired or been revoked, and that the username is the one of the host account.

### Cloning says the folder is not empty

The clone needs an **empty** folder: choose or create a new one in the file dialog.

### "The server certificate could not be verified"

The connection to the git server is refused because its certificate is not trusted: a self-signed or company certificate, or a proxy that inspects traffic. Connect from a network without inspection, or ask the administrator of the server for a certificate signed by a public authority. If your network requires a proxy, set it in **Settings… › Git › Proxy url**.

### Pull reports conflicts

When the same entry changed on two Macs, PassApplication stops instead of guessing. Resolve the conflict with git in the store folder, then pull again: see [Git sync](../guides/git/#6-resolve-a-conflict).

### An entry is not saved

Two messages explain most cases:

- **… encrypts this folder for …, which is not the key of the app. The entry was not saved.** The `.gpg-id` of the folder lists a key other than the one imported in the app. PassApplication holds one key and never encrypts for someone else. Edit that entry with `pass`, or fix the `.gpg-id` ([Best practices](../guides/best-practices/#share-a-folder)).
- **… lists no key, the entry can't be encrypted.** The `.gpg-id` file is empty. Run `pass init <FINGERPRINT>`.

### The detail is empty

If nothing shows when you select an entry, update to **0.12.1 or later**, which fixed an empty detail column. The detail then shows **Decrypting…**, then the entry, or **Can't show “…”** with a **Retry** button when the entry can't be read. That is nearly always a key or passphrase problem: see [The app can't find my key](#the-app-cant-find-my-key).

### Error OTP secret not found

`pass otp Web/example.org` prints `Web/example.org: OTP secret not found.` when no line of the entry **starts with** `otpauth://`. A label in front of the address causes it (`otpauth: otpauth://…`, `totp: otpauth://…`). Edit the entry so that the line is only `otpauth://totp/…`. See [One-time codes](../guides/otp/).

### The Safari extension does nothing

Check that PassApplication is running, that the extension is ticked in **Safari › Settings… › Extensions**, and that the site is set to **Allow**. Full table in [Safari extension](../guides/safari-extension/#if-it-doesnt-work).

### Where is my data?

In the store folder you chose, and in your git repository if you use one. The app has no server. Details in the [privacy policy](../privacy/).

## Contact

Email [support@intech-consulting.fr](mailto:support@intech-consulting.fr) with your app version (**PassApplication › About**) and macOS version. Never send passwords or private keys.
