---
title: Format d'une entrée
description: Comment PassApplication lit et écrit le contenu d'une entrée du password-store.
sidebar:
  order: 1
---

Une entrée est un fichier texte chiffré avec votre clé PGP (`<nom>.gpg`). Une fois déchiffré, son contenu suit la convention de pass. PassApplication lit et écrit le même format que `pass`, `pass-otp` et Pass for iOS.

## Les lignes

| Ligne | Signification |
| --- | --- |
| Ligne 1 | Le **mot de passe**. `pass -c` copie cette ligne. |
| `clé: valeur` | Un **champ** : la clé, deux-points et une espace, puis la valeur. |
| `otpauth://…` | Le secret du **code à usage unique**, seul sur sa ligne. |
| Toute autre ligne | Conservée comme un champ sans valeur. Les lignes vides sont ignorées quand l'app lit l'entrée. |

Les champs que l'app connaît :

| Clé | Affichage |
| --- | --- |
| `username` | Le **nom d'utilisateur** de l'entrée, affiché sous le nom avec un bouton de copie. |
| `login`, `url`, toute autre clé | Des champs supplémentaires, listés sous **ADDITIONS**, chacun avec un bouton de copie. |

L'extension Safari cherche l'identifiant dans la première ligne qui commence par `login:`, `username:`, `user:`, `email:` ou `e-mail:`. Avec `login:` ou `username:`, l'app et l'extension le trouvent tous les deux.

Le séparateur est deux-points suivi d'une espace (`login: alice`). `login:alice` n'est pas découpé en clé et valeur.

## Exemple

```text
correct-horse-battery-staple
login: alice@example.org
url: https://example.org/login
recovery: 1234-5678-9012
otpauth://totp/example.org:alice?secret=JBSWY3DPEHPK3PXP&issuer=example.org
```

## La ligne du code à usage unique

- Elle commence par `otpauth://` et est seule : aucune étiquette devant (`otpauth: otpauth://…` n'est pas lu par `pass otp`).
- Elle se trouve en **ligne 2 ou plus loin** : la ligne 1 est toujours le mot de passe.
- La forme est `otpauth://totp/<étiquette>?secret=<base32>&issuer=<émetteur>`, avec les options `algorithm` (`SHA1`, `SHA256`, `SHA512`), `digits` et `period`. Voir [Codes à usage unique](../../guides/otp/).

## Ce que l'app change à l'enregistrement

Quand vous enregistrez une entrée dans l'app, elle écrit d'abord le mot de passe, puis une ligne `clé: valeur` par champ, puis la ligne du code à usage unique, et supprime les lignes vides. Le texte saisi dans **Notes** sous forme de lignes `Clé: Valeur` reste tel quel. Une entrée modifiée seulement en ligne de commande garde son texte exact tant que vous ne l'enregistrez pas dans l'app.

## À essayer en ligne de commande

```sh
pass Web/example.org
pass -c Web/example.org
pass otp Web/example.org
pass insert -m Web/example.org
```

`pass insert -m` lit plusieurs lignes jusqu'à `Ctrl+D` : écrivez le mot de passe, puis les lignes `clé: valeur`.
