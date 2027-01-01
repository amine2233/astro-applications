---
title: Help & Support
description: FAQ and contact for PassApplication.
sidebar:
  order: 2
---

## FAQ

### Which key formats are supported?

OpenPGP keys exported in ASCII armor (`.asc`), RSA or ECC (Curve25519), as created by GnuPG. The store is encrypted to the key listed in its `.gpg-id` file.

### "The keys or the passphrase don't work"

Check that the public and private keys belong to the same key pair and that the passphrase is the one of the private key. Use **Settings… › PGP Keys › Check Keys** to test them.

### Cloning fails with "Authentication failed"

For HTTPS, use an access token with read and write access to the repository as the password (GitLab: *personal access token*, GitHub: *fine-grained token*). For SSH, paste the public and private keys and their passphrase in **Settings… › Git**. The Mac App Store version can't use the SSH agent.

### Pull reports conflicts

When the same entry changed on two Macs, PassApplication stops instead of guessing. Resolve the conflict with git in the store folder, then pull again.

### Where is my data?

In the store folder you chose, and in your git repository if you use one. The app has no server.

## Contact

Email [support@intech-consulting.fr](mailto:support@intech-consulting.fr) with your app version (**PassApplication › About**) and macOS version. Never send passwords or private keys.
