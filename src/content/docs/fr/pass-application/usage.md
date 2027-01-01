---
title: Prise en main
description: Configurer PassApplication avec votre store pass et votre clé PGP.
sidebar:
  order: 1
---

## 1. Ajouter votre clé PGP

Ouvrez **PassApplication › Réglages… › Clés PGP** et importez votre fichier de clé armuré (`.asc`), ou collez-le :

```sh
gpg --export --armor vous@example.com > public.asc
gpg --export-secret-keys --armor vous@example.com > private.asc
```

Saisissez la phrase secrète de la clé privée, puis cliquez sur **Vérifier les clés**. La clé privée et la phrase secrète sont conservées dans le trousseau de votre Mac.

## 2. Ouvrir ou cloner votre store

Au premier lancement, ou dans **Réglages… › Store** :

- **Choisir un dossier…** ouvre un store existant (le dossier qui contient `.gpg-id`).
- **Cloner…** clone le dépôt git de votre store dans un dossier vide. Pour un dépôt privé, renseignez d'abord un identifiant et un jeton d'accès (HTTPS) ou une clé SSH dans **Réglages… › Git**.

## 3. Utiliser vos mots de passe

- Sélectionnez une entrée pour voir l'identifiant, l'URL, les notes et le code à usage unique.
- Copiez le mot de passe : il est effacé du presse-papiers après quelques secondes.
- **⌘N** crée une entrée, avec un mot de passe généré.
- **Git › Pull** et **Git › Push** synchronisent avec votre dépôt. Chaque modification est commitée pour vous.
