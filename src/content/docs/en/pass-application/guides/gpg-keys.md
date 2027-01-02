---
title: PGP keys
description: Create, back up, import, check, extend and replace the PGP key that encrypts your password store.
sidebar:
  order: 1
---

Your passwords are encrypted with **one PGP key pair**. PassApplication needs the public key, the private key and the passphrase of that pair. The commands below use [GnuPG](https://gnupg.org) on a Mac (`brew install gnupg pinentry-mac`), and were tested with GnuPG 2.4.

:::danger[Never share your private key]
`private.asc` is the key to every password in your store. Never send it, never commit it to git, never leave it in Downloads. Import it in the app, store a copy in your offline backup, then delete the file.
:::

## 1. Create a key

The quick way creates a certification-only primary key and two subkeys (one to encrypt, one to sign), all expiring in two years. GnuPG asks for the passphrase.

```sh
gpg --quick-generate-key "Your Name <you@example.org>" ed25519 cert 2y
gpg --list-keys --keyid-format long you@example.org
```

Copy the 40-character fingerprint printed under `pub`, then add the subkeys:

```sh
gpg --quick-add-key <FINGERPRINT> cv25519 encr 2y
gpg --quick-add-key <FINGERPRINT> ed25519 sign 2y
```

The interactive alternative asks every question in turn:

```sh
gpg --full-generate-key
```

Choose `ECC (sign and encrypt)` with `Curve 25519`, or `RSA and RSA` with a size of `4096`. Set an expiration (one to two years is reasonable: you can extend it later) and a strong passphrase.

:::tip[A good passphrase]
Use at least five random words, or 20 characters or more, that you use nowhere else. Keep it in a separate password manager, not in the store it protects. If you lose it, nobody, including us, can recover your passwords.
:::

## 2. Find the identifier and the fingerprint

```sh
gpg --list-secret-keys --keyid-format long
gpg --fingerprint you@example.org
```

The fingerprint (40 hexadecimal characters) identifies your key without ambiguity. It is the value to give to `pass init`.

## 3. Make a revocation certificate and a backup

Do it right after creating the key, while you still have everything at hand.

```sh
gpg --output revoke-you.asc --gen-revoke you@example.org
```

GnuPG also stores a revocation certificate in `~/.gnupg/openpgp-revocs.d/` when it creates a key. If you lose the key or it leaks, importing the certificate (`gpg --import revoke-you.asc`) marks the key as revoked.

Export the public key, the private key and the trust database:

```sh
gpg --armor --export you@example.org > public.asc
gpg --armor --export-secret-keys you@example.org > private.asc
gpg --export-ownertrust > ownertrust.txt
```

`--armor` writes text files (`.asc`) you can import or paste. GnuPG asks for the passphrase to export the private key.

Store `private.asc`, `ownertrust.txt` and `revoke-you.asc` in at least two offline places (an encrypted disk image, a hardware-encrypted USB drive), not next to the password store.

## 4. Import the key in the app

1. Open **PassApplication › Settings… › PGP Keys**.
2. Click **Import…** and choose `public.asc`, then **Import…** again for `private.asc`. A file that contains both blocks fills both fields. **Paste** imports the keys from the clipboard and clears the clipboard if it held a private key.
3. Type the passphrase in **Passphrase of the private key**. Leave it empty if the key has none.
4. Click **Check Keys**.

The private key and the passphrase are kept in the keychain of your Mac. **Private key › Saved in the keychain** confirms the import.

Now delete `private.asc` from the folder where you exported it, and empty the Bin. Keep only the copy in your backup.

## 5. Check that the pair matches

In the app, **Check Keys** encrypts a test message with the public key and decrypts it with the private key and the passphrase. **The keys and the passphrase work.** means everything is in order. **The private key does not match the public key.** means the two files come from different keys.

You can compare the files on the command line. Both must show the same fingerprint:

```sh
gpg --show-keys --fingerprint public.asc
gpg --show-keys --fingerprint private.asc
```

And test a full round trip with your own keyring:

```sh
echo test | gpg --encrypt --armor --recipient you@example.org | gpg --decrypt
```

## 6. Prepare the store

Create the store for your key (skip this if your store exists already):

```sh
pass init <FINGERPRINT>
```

This writes `~/.password-store/.gpg-id`. The app refuses to save an entry when the `.gpg-id` of its folder lists another key than the one you imported. See [Best practices](../best-practices/#share-a-folder) for shared folders.

## 7. Extend the expiration

An expired key cannot encrypt. Extend it before the date, on the Mac where the private key lives:

```sh
gpg --quick-set-expire <FINGERPRINT> 2y
gpg --quick-set-expire <FINGERPRINT> 2y '*'
```

The first command extends the primary key, the second one all the subkeys. Export `public.asc` and `private.asc` again (section 3), then import them again in **Settings… › PGP Keys** and run **Check Keys**. If you shared the public key, send the new one.

## 8. Change key

To move your store to a new key, import the new pair in the app, then re-encrypt on the command line, with the old key still available:

```sh
pass init <NEW_FINGERPRINT>
pass git push
```

`pass init` decrypts each entry with the old key and encrypts it again for the new one. In the app, import the new keys, **Pull**, and run **Check Keys**. Keep the old key until every device has pulled.

:::caution
Re-encrypting does not erase the history: earlier git commits still hold the entries encrypted with the old key. If the old key leaked, change the passwords themselves.
:::

To remove a key from the app, use **Settings… › PGP Keys › Remove Private Key…**. Passwords cannot be read until you import a key again.
