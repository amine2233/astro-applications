---
title: Réglages
description: À quoi sert chaque onglet des réglages de PassApplication.
sidebar:
  order: 4
---

Ouvrez les réglages avec **PassApplication › Réglages…** (**⌘,**). Les onglets, dans l'ordre :

## Store

- **Password-store › Dossier** : le dossier de votre store. **Choisir un dossier…** en sélectionne un existant.
- **Cloner un password-store** : un formulaire en trois étapes (dépôt, connexion, dossier) qui clone un dépôt git dans un dossier vide. Voir [Synchronisation git](../../guides/git/#4-cloner-le-store-dans-lapp).

## Clés PGP

- **Clé privée** : indique si une clé privée est enregistrée dans le trousseau. **Supprimer la clé privée…** la retire du trousseau.
- **Clé publique** : la clé publique armurée, modifiable comme texte.
- **Importer…** lit un fichier `.asc`, **Coller** lit le presse-papiers. Un fichier avec les deux blocs remplit les deux.
- **Phrase secrète de la clé privée** : conservée dans le trousseau. Laissez vide si la clé n'en a pas.
- **Vérifier les clés** : chiffre puis déchiffre un message de test pour prouver que la paire et la phrase secrète fonctionnent.

Pas à pas dans [Clés PGP](../../guides/gpg-keys/).

## Git

- **Enable Git actions** : affiche les boutons Pull et Push et le menu **Git**.
- **Git setup** : le nom du remote, le nom de la branche, l'e-mail et l'auteur des commits, et une URL de proxy facultative.
- **Authentication** : `default`, `password` (un identifiant et un jeton d'accès), `ssh_agent`, ou `ssh_key` (une clé publique, une clé privée et une phrase secrète). La version Mac App Store ne peut pas utiliser l'agent SSH : choisissez `password` ou `ssh_key`.

L'identifiant, le jeton, les clés SSH et la phrase secrète sont conservés dans le trousseau. Voir [Synchronisation git](../../guides/git/) et [Jetons d'accès](../../guides/access-tokens/).

## Générateur

Le générateur de mots de passe : **Style** (`random` ou `xkcd`), **Length** (4 à 64), **Digits**, **Random Capitalization**, **Special Symbols** et **Arrange Into Group**. **Reset** rétablit les valeurs par défaut. Le formulaire **Nouveau mot de passe** utilise ces options.

## Apparence et Profil

Ces deux onglets n'ont pas d'options pour le moment. L'app suit l'apparence claire ou sombre de macOS.

## À propos

La version de l'app, un lien pour proposer une amélioration par e-mail (n'y indiquez jamais de mot de passe, de clé ni de nom d'entrée), et un lien pour noter l'app sur l'App Store.

## Où sont les données

| Donnée | Où |
| --- | --- |
| Mots de passe | Fichiers chiffrés dans le dossier du store. |
| Clé privée PGP et phrase secrète | Le trousseau de votre Mac. |
| Identifiant git, jeton, clés SSH | Le trousseau de votre Mac. |
| Autres réglages | Les préférences de l'app sur votre Mac. |
