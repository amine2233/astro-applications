---
title: PassApplication
description: Un client Mac natif pour pass, le gestionnaire de mots de passe Unix standard, avec PGP, synchronisation git et codes à usage unique.
sidebar:
  label: Présentation
  order: 0
appVersion: "1.0"
---

**PassApplication** est une app Mac native pour [pass](https://www.passwordstore.org), le gestionnaire de mots de passe Unix standard. Vos mots de passe restent dans votre propre password-store : un fichier chiffré en PGP par entrée, dans le dossier de votre choix, synchronisé avec votre propre dépôt git.

## Points forts

- **Votre store, vos clés** : lit et écrit un store `pass` standard, chiffré avec OpenPGP. Rien ne nous est envoyé.
- **Clone depuis git** : installez votre store sur un nouveau Mac en le clonant en HTTPS (identifiant et jeton d'accès) ou en SSH.
- **Pull et push** depuis la barre d'outils, avec le nombre de commits à synchroniser.
- **Recherche, copie et affichage** d'un mot de passe, puis effacement automatique du presse-papiers.
- **Codes à usage unique (TOTP)** depuis les entrées `otpauth://`, avec QR code.
- **Générateur de mots de passe** : longueur et jeux de caractères réglables.
- **Verrouillage de l'app** par code et Touch ID.
- **Extension Safari** pour remplir le mot de passe du site ouvert.

## Liens

- [Prise en main](./usage/)
- [Aide & support](./help/)
- [Politique de confidentialité](./privacy/)
- [Conditions d'utilisation (CLUF)](./eula/)
