---
title: Git sync
description: Put your password store in a private git repository, authenticate with a dedicated SSH key, and sync it with the app and with pass.
sidebar:
  order: 2
---

A password store is a folder of encrypted files, so git is a natural way to back it up and sync it between your Macs and phone. The repository must be **private**: names of entries are not encrypted (see [Best practices](../best-practices/#no-secrets-in-names)).

## 1. Turn the store into a git repository

```sh
pass git init
```

`pass git init` creates the repository and commits the current content of the store. From now on, every `pass` command that changes the store makes a commit.

## 2. Create a private remote

Create an **empty** repository, without a README, so the first push is clean:

- **GitLab**: **+ › New project/repository › Create blank project**, with **Visibility Level › Private**.
- **GitHub**: **+ › New repository**, with **Private** selected.

Then link the store to it and push. Check the branch name first: it depends on your git configuration (`main` or `master`).

```sh
pass git branch --show-current
pass git remote add origin git@gitlab.com:you/password-store.git
pass git push -u origin main
```

For GitHub, the URL looks like `git@github.com:you/password-store.git`.

## 3. Authenticate with a dedicated SSH key

Use a key that serves this repository only, so you can revoke it without touching anything else.

```sh
ssh-keygen -t ed25519 -C "pass-store" -f ~/.ssh/id_ed25519_pass_store
```

Type a passphrase when asked. The command writes a private key (`id_ed25519_pass_store`) and a public key (`id_ed25519_pass_store.pub`).

Register the **public** key:

- **A deploy key limited to this repository** (recommended): on GitLab, **Settings › Repository › Deploy keys**, tick **Grant write permissions to this key**. On GitHub, **Settings › Deploy keys › Add deploy key**, tick **Allow write access**.
- **Or on your account**: GitLab **Preferences › SSH Keys**, GitHub **Settings › SSH and GPG keys › New SSH key**. The key then reaches all your repositories.

Tell your command line which key to use, in `~/.ssh/config`:

```text
Host gitlab.com
  HostName gitlab.com
  User git
  IdentityFile ~/.ssh/id_ed25519_pass_store
  IdentitiesOnly yes
```

For GitHub, use `Host github.com` and `HostName github.com` in the same block. Check the connection:

```sh
ssh -T git@gitlab.com
ssh -T git@github.com
```

GitLab answers `Welcome to GitLab, @you!`. GitHub answers `Hi you! You've successfully authenticated, but GitHub does not provide shell access.`

:::note
`~/.ssh/config` is read by `git` and `pass git` on the command line. The Mac App Store version of PassApplication can't read it or use the SSH agent: you give it the key itself, see below.
:::

## 4. Clone the store in the app

To set up a Mac, open **PassApplication › Settings… › Store**. The **Clone a password store** form has three steps:

1. **Repository URL**: an `https://`, `ssh://` or `git@host:path` URL, then **Continue**. For the SSH form, use the real host name (`git@gitlab.com:you/password-store.git`), not an alias from `~/.ssh/config`.
2. **Sign in with**: **Public** for a public repository, **Access token** (a username and the token, see [Access tokens](../access-tokens/)), or **SSH key**. For **SSH key**, enter `git` as **Username**, paste the content of `id_ed25519_pass_store.pub` in **Public key** and the content of `id_ed25519_pass_store` in **Private key**, and the key passphrase (leave it empty if the key has none). Then **Continue**.
3. **Folder**: **Choose Folder and Clone…**, pick an empty folder and click **Clone Here**.

```sh
pbcopy < ~/.ssh/id_ed25519_pass_store.pub
pbcopy < ~/.ssh/id_ed25519_pass_store
```

The credentials are kept in the keychain of your Mac and are used for pull and push too. Clear the clipboard afterwards (copy any other text). You can change them later in **Settings… › Git**: turn on **Enable Git actions**, then set **Authentication** to `password` (username and token) or `ssh_key`.

## 5. Pull and push in the app

- **Pull** fetches and merges the remote changes. **Push** sends your commits. Both are in the toolbar, with the number of commits waiting, and in the **Git** menu (**⌘P** and **⇧⌘P**).
- When you create, edit or delete an entry, the app commits it to the local repository (the commit message lists the files, for example `updated Web/example.org.gpg`). Push sends those commits.
- Set your name and email in **Settings… › Git** (the author and email fields) so the commits carry them.

You can use `pass git pull` and `pass git push` on the command line against the same repository. Pull before you start editing, on whichever device you use.

## 6. Resolve a conflict

If the same entry changed on two devices, the pull stops with **Merging origin/main into main has conflicts. Resolve them with git, then pull again.** PassApplication never guesses: entries are encrypted files, git cannot merge them line by line.

In a terminal, in the store:

```sh
pass git status
```

Compare the two versions if you need to. Here `main` is the local branch:

```sh
pass Web/example.org
pass git show origin/main:Web/example.org.gpg | gpg --decrypt
```

Keep one version of the file, then finish the merge:

```sh
pass git checkout --ours Web/example.org.gpg
pass git add Web/example.org.gpg
pass git commit
pass git push
```

Use `--theirs` instead of `--ours` to keep the remote version, or `pass git merge --abort` to cancel. Then **Pull** again in the app.

Fewer conflicts: pull before editing, and avoid editing the same entry on two devices between syncs.
