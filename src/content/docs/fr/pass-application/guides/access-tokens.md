---
title: Jetons d'accès
description: Créer un jeton d'accès GitLab ou GitHub aux droits minimaux pour cloner, puller et pousser votre password-store en HTTPS, puis le renouveler et le révoquer.
sidebar:
  order: 3
---

Pour synchroniser un dépôt **privé** en HTTPS, PassApplication se connecte avec un identifiant et un **jeton d'accès**. L'alternative est une clé SSH (voir [Synchronisation git](../git/#3-sauthentifier-avec-une-clé-ssh-dédiée)). Les deux valent mieux que le mot de passe de votre compte :

- GitHub n'accepte pas les mots de passe de compte pour git en HTTPS, et GitLab exige un jeton quand l'authentification à deux facteurs est active.
- Un jeton peut être limité à un seul dépôt, il a une date d'expiration et se révoque seul. Le mot de passe de votre compte, non.
- Un jeton qui fuite donne accès à votre dépôt (dont le contenu est chiffré), pas à votre compte.

**Où l'app le conserve** : dans le trousseau de votre Mac, avec l'identifiant. Il n'est jamais écrit dans le store ni dans le dépôt git, et sert au clone, au pull et au push.

## GitLab

### Option A : jeton d'accès de projet (droits minimaux)

Un jeton d'accès de projet ne fonctionne que sur un projet. Sur GitLab.com, il demande un abonnement Premium ou Ultimate, et le rôle Maintainer ou Owner sur le projet pour le créer. Sur GitLab Self-Managed, il est disponible avec toutes les licences.

1. Ouvrez le projet de votre store, puis **Settings › Access tokens › Add new token**.
2. **Token name** : `PassApplication`. **Expiration date** : 90 jours est un bon début (la valeur par défaut est 365 jours, le maximum autorisé sauf réglage de votre administrateur).
3. **Select a role** : `Developer`, ou `Maintainer` si votre branche par défaut n'accepte les push que des Maintainers (**Settings › Repository › Protected branches**).
4. **Scopes** : cochez uniquement `read_repository` et `write_repository`.
5. **Create project access token** et copiez le jeton tout de suite : GitLab ne l'affiche qu'une fois.

### Option B : jeton d'accès personnel

Il est rattaché à votre utilisateur et fonctionne sur tous les projets que votre utilisateur atteint : seuls les scopes le limitent. Utilisez-le avec l'offre Free.

1. Cliquez sur votre avatar, puis **Edit profile › Access › Personal access tokens**.
2. **Generate token › Legacy token**. Nommez-le `PassApplication`, fixez une date d'expiration, cochez uniquement `read_repository` et `write_repository`.
3. **Generate token** et copiez-le.

Ce lien remplit le formulaire pour vous : `https://gitlab.com/-/user_settings/personal_access_tokens?name=PassApplication&scopes=read_repository,write_repository`

`read_repository` autorise le clone et le pull, `write_repository` autorise le push. Ne cochez pas `api` : il donne bien plus que ce dont un password-store a besoin.

Pour git en HTTPS, GitLab accepte n'importe quel identifiant non vide : utilisez votre nom d'utilisateur GitLab. Le jeton joue le rôle de mot de passe.

## GitHub

Utilisez un jeton d'accès personnel **à granularité fine** (fine-grained), limité au dépôt du store.

1. Cliquez sur votre photo de profil, puis **Settings › Developer settings › Personal access tokens › Fine-grained tokens › Generate new token**.
2. **Token name** : `PassApplication`. **Expiration** : choisissez une durée courte, par exemple 90 jours.
3. **Resource owner** : votre compte (ou l'organisation propriétaire du store).
4. **Repository access › Only select repositories**, puis choisissez uniquement le dépôt de votre store.
5. **Permissions › Repository permissions › Contents › Read and write**. Laissez tout le reste sur **No access**. GitHub ajoute `Metadata` (lecture seule) tout seul.
6. **Generate token** et copiez-le (`github_pat_…`) : GitHub ne l'affiche qu'une fois.

Utilisez votre nom d'utilisateur GitHub comme identifiant : GitHub en exige un mais n'authentifie qu'avec le jeton. Évitez le jeton classique : son scope `repo` atteint tous vos dépôts.

Les jetons à granularité fine ne fonctionnent pas pour les dépôts où vous n'êtes que collaborateur externe. Dans ce cas, utilisez une clé de déploiement SSH.

## Utiliser le jeton dans l'app

- **Première configuration** : dans **Réglages… › Store**, sous **Cloner un password-store**, à l'étape 2 choisissez **Se connecter avec › Jeton d'accès**, saisissez l'identifiant et collez le jeton.
- **Modifications ultérieures** : **Réglages… › Git**, **Authentication** sur `password`, puis **Username** et **Password** (le jeton va dans **Password**).

Cliquez ensuite sur **Pull** pour vérifier la connexion. Si vous voyez **Échec de l'authentification. Vérifiez l'identifiant et le jeton d'accès, ou la clé SSH, dans les réglages Git.**, consultez le [dépannage](../../help/#le-clone-échoue-avec--authentication-failed-).

## Renouveler un jeton

Renouvelez avant la date d'expiration, ou tout de suite si vous soupçonnez une fuite :

1. Créez un nouveau jeton aux mêmes droits.
2. Remplacez-le dans **Réglages… › Git › Password** (ou dans les identifiants Git du formulaire de clonage).
3. Faites un **Pull** pour vérifier que cela fonctionne.
4. Révoquez l'ancien jeton : **Revoke** sur GitLab (ou **Rotate**, qui crée le nouveau jeton et désactive l'ancien immédiatement), **Delete** dans **Developer settings** sur GitHub.

Notez l'échéance dans votre agenda une semaine avant. GitLab vous écrit aussi avant l'expiration.

## Révoquer un jeton

- **GitLab** : **Settings › Access tokens** (projet) ou **Edit profile › Access › Personal access tokens**, puis **Revoke**. GitLab garde la liste des jetons et leur dernier usage.
- **GitHub** : **Settings › Developer settings › Personal access tokens › Fine-grained tokens**, puis **Delete**.

Un jeton révoqué cesse de fonctionner immédiatement. PassApplication signale alors un échec d'authentification jusqu'à ce que vous en saisissiez un nouveau.

## Ranger le jeton lui-même dans pass

Rangez le jeton comme n'importe quel secret, dans un dossier dédié :

```sh
pass insert tokens/gitlab/pass-store
```

`pass` demande la valeur deux fois. Pour ajouter des informations autour, utilisez une entrée multiligne :

```sh
pass insert -m tokens/gitlab/pass-store
```

```text
glpat-xxxxxxxxxxxxxxxxxxxx
login: votre-identifiant
url: https://gitlab.com/-/user_settings/personal_access_tokens
expires: 2027-04-01
scope: read_repository, write_repository
```

La première ligne est le jeton, les autres lignes apparaissent comme champs supplémentaires dans l'app. Gardez une autre copie hors du store : il vous faut le jeton pour cloner le store sur un nouveau Mac.
