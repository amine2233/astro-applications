---
title: Access tokens
description: Create a GitLab or GitHub access token with minimal rights to clone, pull and push your password store over HTTPS, then rotate and revoke it.
sidebar:
  order: 3
---

To sync a **private** repository over HTTPS, PassApplication signs in with a username and an **access token**. The alternative is an SSH key (see [Git sync](../git/#3-authenticate-with-a-dedicated-ssh-key)). Both beat your account password:

- GitHub does not accept account passwords for Git over HTTPS, and GitLab requires a token when two-factor authentication is on.
- A token can be limited to one repository, has an expiration date, and can be revoked on its own. Your account password can't.
- A leaked token gives access to your repository (whose content is encrypted), not to your account.

**Where the app keeps it**: in the keychain of your Mac, with the username. It is never written in the store or in the git repository, and it is used for clone, pull and push.

## GitLab

### Option A: project access token (least privilege)

A project access token only works on one project. On GitLab.com it requires a Premium or Ultimate plan, and you need the Maintainer or Owner role on the project to create it. On GitLab Self-Managed it is available with any license.

1. Open the project of your store, then **Settings › Access tokens › Add new token**.
2. **Token name**: `PassApplication`. **Expiration date**: 90 days is a good start (the default is 365 days, the maximum allowed unless your administrator changed it).
3. **Select a role**: `Developer`, or `Maintainer` if your default branch only accepts pushes from Maintainers (**Settings › Repository › Protected branches**).
4. **Scopes**: tick only `read_repository` and `write_repository`.
5. **Create project access token** and copy the token now: GitLab shows it once.

### Option B: personal access token

It is attached to your user and works on every project your user can reach, so the scopes are the only limit. Use it on the Free plan.

1. Click your avatar, then **Edit profile › Access › Personal access tokens**.
2. **Generate token › Legacy token**. Name it `PassApplication`, set an expiration date, tick only `read_repository` and `write_repository`.
3. **Generate token** and copy it.

This link fills the form for you: `https://gitlab.com/-/user_settings/personal_access_tokens?name=PassApplication&scopes=read_repository,write_repository`

`read_repository` allows clone and pull, `write_repository` allows push. Do not tick `api`: it grants much more than a password store needs.

For Git over HTTPS, GitLab accepts any non-blank username: use your GitLab username. The token is the password.

## GitHub

Use a **fine-grained** personal access token, limited to the store repository.

1. Click your profile picture, then **Settings › Developer settings › Personal access tokens › Fine-grained tokens › Generate new token**.
2. **Token name**: `PassApplication`. **Expiration**: choose a short one, for example 90 days.
3. **Resource owner**: your account (or the organization that owns the store).
4. **Repository access › Only select repositories**, then pick your store repository only.
5. **Permissions › Repository permissions › Contents › Read and write**. Leave everything else at **No access**. GitHub adds `Metadata` (read-only) by itself.
6. **Generate token** and copy it (`github_pat_…`): GitHub shows it once.

Use your GitHub username as the username: GitHub requires one but authenticates with the token only. Avoid a classic token: its `repo` scope reaches all your repositories.

Fine-grained tokens don't work for repositories where you are only an outside collaborator. In that case, use an SSH deploy key.

## Use the token in the app

- **First setup**: in **Settings… › Store**, under **Clone a password store**, at step 2 pick **Sign in with › Access token**, enter the username and paste the token.
- **Later changes**: **Settings… › Git**, **Authentication** set to `password`, then **Username** and **Password** (the token goes in **Password**).

Then click **Pull** to check the connection. If you see **Authentication failed. Check the username and access token, or the SSH key, in the Git settings.**, see [Troubleshooting](../../help/#cloning-fails-with-authentication-failed).

## Rotate a token

Rotate before the expiration date, or at once if you suspect a leak:

1. Create a new token with the same rights.
2. Replace it in **Settings… › Git › Password** (or the Git credentials of the clone form).
3. **Pull** to check it works.
4. Revoke the old token: GitLab **Revoke** (or **Rotate**, which creates the new token and disables the old one at once), GitHub **Delete** in **Developer settings**.

Put the expiration date in your calendar a week ahead. GitLab also emails you before expiration.

## Revoke a token

- **GitLab**: **Settings › Access tokens** (project) or **Edit profile › Access › Personal access tokens**, then **Revoke**. GitLab keeps the list of tokens and their last use.
- **GitHub**: **Settings › Developer settings › Personal access tokens › Fine-grained tokens**, then **Delete**.

A revoked token stops working immediately. PassApplication then reports an authentication failure until you enter a new one.

## Keep the token itself in pass

Store the token like any other secret, in its own folder:

```sh
pass insert tokens/gitlab/pass-store
```

`pass` asks for the value twice. To add information around it, use a multiline entry:

```sh
pass insert -m tokens/gitlab/pass-store
```

```text
glpat-xxxxxxxxxxxxxxxxxxxx
login: your-username
url: https://gitlab.com/-/user_settings/personal_access_tokens
expires: 2027-04-01
scope: read_repository, write_repository
```

The first line is the token, the other lines appear as additional fields in the app. Keep one more copy outside the store: you need the token to clone the store on a new Mac.
