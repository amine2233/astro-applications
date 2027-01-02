---
title: Entry format
description: How PassApplication reads and writes the content of a password-store entry.
sidebar:
  order: 1
---

An entry is a text file encrypted with your PGP key (`<name>.gpg`). Decrypted, its content follows the pass convention. PassApplication reads and writes the same format as `pass`, `pass-otp` and Pass for iOS.

## Lines

| Line | Meaning |
| --- | --- |
| Line 1 | The **password**. `pass -c` copies this line. |
| `key: value` | A **field**: the key, a colon and a space, then the value. |
| `otpauth://…` | The **one-time code** secret, alone on its line. |
| Any other line | Kept as a field without a value. Empty lines are ignored when the app reads the entry. |

Fields the app knows:

| Key | Shown as |
| --- | --- |
| `username` | The **username** of the entry, shown under the name with a copy button. |
| `login`, `url`, anything else | Additional fields, listed under **ADDITIONS**, each with a copy button. |

The Safari extension looks for the login in the first line that starts with `login:`, `username:`, `user:`, `email:` or `e-mail:`. Use `login:` or `username:` and both the app and the extension find it.

The separator is a colon followed by a space (`login: alice`). `login:alice` is not split into a key and a value.

## Example

```text
correct-horse-battery-staple
login: alice@example.org
url: https://example.org/login
recovery: 1234-5678-9012
otpauth://totp/example.org:alice?secret=JBSWY3DPEHPK3PXP&issuer=example.org
```

## The one-time code line

- It starts with `otpauth://` and stands alone: no label before it (`otpauth: otpauth://…` is not read by `pass otp`).
- It sits on **line 2 or later**: line 1 is always the password.
- The form is `otpauth://totp/<label>?secret=<base32>&issuer=<issuer>`, with optional `algorithm` (`SHA1`, `SHA256`, `SHA512`), `digits` and `period`. See [One-time codes](../../guides/otp/).

## What the app changes when it saves

When you save an entry in the app, it writes the password first, then one `key: value` line per field, then the one-time code line, and drops empty lines. Text you typed in **Notes** as `Key: Value` lines stays as such. An entry edited only on the command line keeps its exact text until you save it in the app.

## Try it on the command line

```sh
pass Web/example.org
pass -c Web/example.org
pass otp Web/example.org
pass insert -m Web/example.org
```

`pass insert -m` reads several lines until `Ctrl+D`: write the password, then the `key: value` lines.
