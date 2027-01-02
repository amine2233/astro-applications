---
title: Aide & support
description: FAQ, dépannage et contact pour PassApplication.
sidebar:
  order: 2
---

## FAQ

### Quels formats de clé sont pris en charge ?

Les clés OpenPGP exportées en armure ASCII (`.asc`), RSA ou ECC (Curve25519), telles que créées par GnuPG. Le store est chiffré pour la clé indiquée dans son fichier `.gpg-id`. Pour créer et importer une clé, voir [Clés PGP](../guides/gpg-keys/).

### « Les clés ou la phrase secrète ne fonctionnent pas »

Vérifiez que les clés publique et privée appartiennent à la même paire et que la phrase secrète est celle de la clé privée. Utilisez **Réglages… › Clés PGP › Vérifier les clés** pour les tester. **La clé privée ne correspond pas à la clé publique.** signifie que les deux fichiers viennent de clés différentes : comparez leurs empreintes avec `gpg --show-keys --fingerprint public.asc`.

### L'app ne trouve pas ma clé

Après **Supprimer la clé privée…**, ou sur un Mac où vous ne l'avez jamais importée, les mots de passe ne peuvent plus être lus tant que vous n'avez pas réimporté la clé.

1. Ouvrez **Réglages… › Clés PGP**. **Clé privée** doit indiquer **Enregistrée dans le trousseau**, et **Clé publique** ne doit pas être vide.
2. Sinon, importez `public.asc` et `private.asc` avec **Importer…**.
3. Saisissez la phrase secrète et cliquez sur **Vérifier les clés**.

Si la clé fonctionne ici mais qu'un store créé par quelqu'un d'autre ne s'ouvre pas, voir **Une entrée n'est pas enregistrée** plus bas : le store est peut-être chiffré pour une autre clé.

### Le clone échoue avec « Authentication failed »

En HTTPS, utilisez comme mot de passe un jeton d'accès avec lecture et écriture sur le dépôt (GitLab : *jeton d'accès personnel* ou *jeton d'accès de projet*, GitHub : *jeton à granularité fine*). Étapes et droits minimaux dans [Jetons d'accès](../guides/access-tokens/). En SSH, collez les clés publique et privée et leur phrase secrète, voir [Synchronisation git](../guides/git/). La version Mac App Store ne peut pas utiliser l'agent SSH.

Vérifiez aussi que le jeton n'a pas expiré ni été révoqué, et que l'identifiant est celui du compte sur l'hébergeur.

### Le clonage indique que le dossier n'est pas vide

Le clone demande un dossier **vide** : choisissez-en ou créez-en un nouveau dans la fenêtre de sélection.

### « Le certificat du serveur n'a pas pu être vérifié »

La connexion au serveur git est refusée parce que son certificat n'est pas approuvé : certificat auto-signé ou d'entreprise, ou proxy qui inspecte le trafic. Connectez-vous depuis un réseau sans inspection, ou demandez à l'administrateur du serveur un certificat signé par une autorité publique. Si votre réseau impose un proxy, renseignez-le dans **Réglages… › Git › Proxy url**.

### Le pull signale des conflits

Quand la même entrée a changé sur deux Mac, PassApplication s'arrête au lieu de deviner. Résolvez le conflit avec git dans le dossier du store, puis faites de nouveau un pull : voir [Synchronisation git](../guides/git/#6-résoudre-un-conflit).

### Une entrée n'est pas enregistrée

Deux messages expliquent la plupart des cas :

- **… chiffre ce dossier pour …, qui n'est pas la clé de l'app. L'entrée n'a pas été enregistrée.** Le `.gpg-id` du dossier liste une autre clé que celle importée dans l'app. PassApplication détient une seule clé et ne chiffre jamais pour quelqu'un d'autre. Modifiez cette entrée avec `pass`, ou corrigez le `.gpg-id` ([Bonnes pratiques](../guides/best-practices/#partager-un-dossier)).
- **… ne liste aucune clé, l'entrée ne peut pas être chiffrée.** Le fichier `.gpg-id` est vide. Lancez `pass init <EMPREINTE>`.

### Le détail est vide

Si rien ne s'affiche quand vous sélectionnez une entrée, passez à la version **0.12.1 ou plus récente**, qui corrige un détail vide. Le détail affiche alors **Déchiffrement…**, puis l'entrée, ou **Impossible d'afficher « … »** avec un bouton **Réessayer** quand l'entrée ne peut pas être lue. C'est presque toujours un problème de clé ou de phrase secrète : voir [L'app ne trouve pas ma clé](#lapp-ne-trouve-pas-ma-clé).

### Erreur OTP secret not found

`pass otp Web/example.org` affiche `Web/example.org: OTP secret not found.` quand aucune ligne de l'entrée ne **commence par** `otpauth://`. Une étiquette devant l'adresse en est la cause (`otpauth: otpauth://…`, `totp: otpauth://…`). Modifiez l'entrée pour que la ligne soit seulement `otpauth://totp/…`. Voir [Codes à usage unique](../guides/otp/).

### L'extension Safari ne fait rien

Vérifiez que PassApplication est ouverte, que l'extension est cochée dans **Safari › Réglages… › Extensions**, et que le site est sur **Autoriser**. Tableau complet dans [Extension Safari](../guides/safari-extension/#en-cas-de-problème).

### Où sont mes données ?

Dans le dossier du store que vous avez choisi, et dans votre dépôt git si vous en utilisez un. L'app n'a pas de serveur. Détails dans la [politique de confidentialité](../privacy/).

## Contact

Écrivez à [support@intech-consulting.fr](mailto:support@intech-consulting.fr) en indiquant la version de l'app (**PassApplication › À propos**) et celle de macOS. N'envoyez jamais de mot de passe ni de clé privée.
