---
title: Synchronisation git
description: Placer votre password-store dans un dépôt git privé, vous authentifier avec une clé SSH dédiée et le synchroniser avec l'app et avec pass.
sidebar:
  order: 2
---

Un password-store est un dossier de fichiers chiffrés : git est un moyen naturel de le sauvegarder et de le synchroniser entre vos Mac et votre téléphone. Le dépôt doit être **privé** : les noms des entrées ne sont pas chiffrés (voir [Bonnes pratiques](../best-practices/#pas-de-secret-dans-les-noms)).

## 1. Transformer le store en dépôt git

```sh
pass git init
```

`pass git init` crée le dépôt et commite le contenu actuel du store. Ensuite, chaque commande `pass` qui modifie le store fait un commit.

## 2. Créer un dépôt distant privé

Créez un dépôt **vide**, sans README, pour que le premier push soit propre :

- **GitLab** : **+ › New project/repository › Create blank project**, avec **Visibility Level › Private**.
- **GitHub** : **+ › New repository**, avec **Private** sélectionné.

Reliez ensuite le store au dépôt et poussez. Vérifiez d'abord le nom de la branche : il dépend de votre configuration git (`main` ou `master`).

```sh
pass git branch --show-current
pass git remote add origin git@gitlab.com:vous/password-store.git
pass git push -u origin main
```

Pour GitHub, l'URL ressemble à `git@github.com:vous/password-store.git`.

## 3. S'authentifier avec une clé SSH dédiée

Utilisez une clé réservée à ce dépôt, pour pouvoir la révoquer sans toucher au reste.

```sh
ssh-keygen -t ed25519 -C "pass-store" -f ~/.ssh/id_ed25519_pass_store
```

Saisissez une phrase secrète quand elle est demandée. La commande écrit une clé privée (`id_ed25519_pass_store`) et une clé publique (`id_ed25519_pass_store.pub`).

Enregistrez la clé **publique** :

- **Une clé de déploiement limitée à ce dépôt** (recommandé) : sur GitLab, **Settings › Repository › Deploy keys**, cochez **Grant write permissions to this key**. Sur GitHub, **Settings › Deploy keys › Add deploy key**, cochez **Allow write access**.
- **Ou sur votre compte** : GitLab **Preferences › SSH Keys**, GitHub **Settings › SSH and GPG keys › New SSH key**. La clé atteint alors tous vos dépôts.

Indiquez à la ligne de commande quelle clé utiliser, dans `~/.ssh/config` :

```text
Host gitlab.com
  HostName gitlab.com
  User git
  IdentityFile ~/.ssh/id_ed25519_pass_store
  IdentitiesOnly yes
```

Pour GitHub, utilisez `Host github.com` et `HostName github.com` dans le même bloc. Vérifiez la connexion :

```sh
ssh -T git@gitlab.com
ssh -T git@github.com
```

GitLab répond `Welcome to GitLab, @vous!`. GitHub répond `Hi vous! You've successfully authenticated, but GitHub does not provide shell access.`

:::note
`~/.ssh/config` est lu par `git` et `pass git` en ligne de commande. La version Mac App Store de PassApplication ne peut ni le lire ni utiliser l'agent SSH : on lui donne la clé elle-même, voir ci-dessous.
:::

## 4. Cloner le store dans l'app

Pour configurer un Mac, ouvrez **PassApplication › Réglages… › Store**. Le formulaire **Cloner un password-store** comporte trois étapes :

1. **URL du dépôt** : une URL `https://`, `ssh://` ou `git@hôte:chemin`, puis **Continuer**. Pour la forme SSH, utilisez le vrai nom d'hôte (`git@gitlab.com:vous/password-store.git`), pas un alias de `~/.ssh/config`.
2. **Se connecter avec** : **Public** pour un dépôt public, **Jeton d'accès** (un identifiant et le jeton, voir [Jetons d'accès](../access-tokens/)) ou **Clé SSH**. Pour **Clé SSH**, saisissez `git` comme **Identifiant**, collez le contenu de `id_ed25519_pass_store.pub` dans **Clé publique** et celui de `id_ed25519_pass_store` dans **Clé privée**, puis la phrase secrète de la clé (laissez vide si la clé n'en a pas). Puis **Continuer**.
3. **Dossier** : **Choisir un dossier et cloner…**, choisissez un dossier vide et cliquez sur **Cloner ici**.

```sh
pbcopy < ~/.ssh/id_ed25519_pass_store.pub
pbcopy < ~/.ssh/id_ed25519_pass_store
```

Les identifiants sont conservés dans le trousseau de votre Mac et servent aussi au pull et au push. Videz ensuite le presse-papiers (copiez n'importe quel autre texte). Vous pourrez les modifier plus tard dans **Réglages… › Git** : activez **Enable Git actions**, puis réglez **Authentication** sur `password` (identifiant et jeton) ou `ssh_key`.

## 5. Puller et pousser dans l'app

- **Pull** récupère et fusionne les modifications distantes. **Push** envoie vos commits. Les deux sont dans la barre d'outils, avec le nombre de commits en attente, et dans le menu **Git** (**⌘P** et **⇧⌘P**).
- Quand vous créez, modifiez ou supprimez une entrée, l'app la commite dans le dépôt local (le message liste les fichiers, par exemple `updated Web/example.org.gpg`). Le push envoie ces commits.
- Renseignez votre nom et votre e-mail dans **Réglages… › Git** (champs auteur et e-mail) pour que les commits les portent.

Vous pouvez utiliser `pass git pull` et `pass git push` en ligne de commande sur le même dépôt. Faites un pull avant de modifier, quel que soit l'appareil.

## 6. Résoudre un conflit

Si la même entrée a changé sur deux appareils, le pull s'arrête avec **Merging origin/main into main has conflicts. Resolve them with git, then pull again.** PassApplication ne devine jamais : les entrées sont des fichiers chiffrés, git ne sait pas les fusionner ligne à ligne.

Dans un terminal, dans le store :

```sh
pass git status
```

Comparez les deux versions si besoin. Ici `main` est la branche locale :

```sh
pass Web/example.org
pass git show origin/main:Web/example.org.gpg | gpg --decrypt
```

Gardez une version du fichier, puis terminez la fusion :

```sh
pass git checkout --ours Web/example.org.gpg
pass git add Web/example.org.gpg
pass git commit
pass git push
```

Utilisez `--theirs` à la place de `--ours` pour garder la version distante, ou `pass git merge --abort` pour annuler. Faites ensuite un **Pull** dans l'app.

Pour limiter les conflits : faites un pull avant de modifier, et évitez de modifier la même entrée sur deux appareils entre deux synchronisations.
