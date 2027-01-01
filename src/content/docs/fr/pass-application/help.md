---
title: Aide & support
description: FAQ et contact pour PassApplication.
sidebar:
  order: 2
---

## FAQ

### Quels formats de clé sont pris en charge ?

Les clés OpenPGP exportées en armure ASCII (`.asc`), RSA ou ECC (Curve25519), telles que créées par GnuPG. Le store est chiffré pour la clé indiquée dans son fichier `.gpg-id`.

### « Les clés ou la phrase secrète ne fonctionnent pas »

Vérifiez que les clés publique et privée forment bien une même paire et que la phrase secrète est celle de la clé privée. Testez-les avec **Réglages… › Clés PGP › Vérifier les clés**.

### Le clone échoue avec « Authentication failed »

En HTTPS, utilisez comme mot de passe un jeton d'accès en lecture et écriture sur le dépôt (GitLab : *personal access token*, GitHub : *fine-grained token*). En SSH, collez les clés publique et privée et leur phrase secrète dans **Réglages… › Git**. La version Mac App Store ne peut pas utiliser l'agent SSH.

### Le pull signale des conflits

Quand la même entrée a changé sur deux Mac, PassApplication s'arrête au lieu de deviner. Résolvez le conflit avec git dans le dossier du store, puis relancez le pull.

### Où sont mes données ?

Dans le dossier du store que vous avez choisi, et dans votre dépôt git si vous en utilisez un. L'app n'a pas de serveur.

## Contact

Écrivez à [support@intech-consulting.fr](mailto:support@intech-consulting.fr) en indiquant la version de l'app (**PassApplication › À propos**) et celle de macOS. N'envoyez jamais de mot de passe ni de clé privée.
