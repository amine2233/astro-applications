---
title: Clés PGP
description: Créer, sauvegarder, importer, vérifier, prolonger et remplacer la clé PGP qui chiffre votre password-store.
sidebar:
  order: 1
---

Vos mots de passe sont chiffrés avec **une paire de clés PGP**. PassApplication a besoin de la clé publique, de la clé privée et de la phrase secrète de cette paire. Les commandes ci-dessous utilisent [GnuPG](https://gnupg.org) sur Mac (`brew install gnupg pinentry-mac`) et ont été testées avec GnuPG 2.4.

:::danger[Ne partagez jamais votre clé privée]
`private.asc` ouvre tous les mots de passe de votre store. Ne l'envoyez jamais, ne la commitez jamais dans git, ne la laissez pas dans Téléchargements. Importez-la dans l'app, gardez une copie dans votre sauvegarde hors ligne, puis supprimez le fichier.
:::

## 1. Créer une clé

La méthode rapide crée une clé primaire réservée à la certification et deux sous-clés (une pour chiffrer, une pour signer), toutes valables deux ans. GnuPG demande la phrase secrète.

```sh
gpg --quick-generate-key "Votre Nom <vous@example.org>" ed25519 cert 2y
gpg --list-keys --keyid-format long vous@example.org
```

Copiez l'empreinte de 40 caractères affichée sous `pub`, puis ajoutez les sous-clés :

```sh
gpg --quick-add-key <EMPREINTE> cv25519 encr 2y
gpg --quick-add-key <EMPREINTE> ed25519 sign 2y
```

L'alternative interactive pose chaque question à son tour :

```sh
gpg --full-generate-key
```

Choisissez `ECC (sign and encrypt)` avec `Curve 25519`, ou `RSA and RSA` avec une taille de `4096`. Fixez une expiration (un à deux ans est raisonnable : vous pourrez la prolonger) et une phrase secrète robuste.

:::tip[Une bonne phrase secrète]
Utilisez au moins cinq mots aléatoires, ou 20 caractères et plus, que vous n'employez nulle part ailleurs. Rangez-la dans un gestionnaire séparé, pas dans le store qu'elle protège. Si vous la perdez, personne, nous compris, ne peut récupérer vos mots de passe.
:::

## 2. Trouver l'identifiant et l'empreinte

```sh
gpg --list-secret-keys --keyid-format long
gpg --fingerprint vous@example.org
```

L'empreinte (40 caractères hexadécimaux) désigne votre clé sans ambiguïté. C'est la valeur à donner à `pass init`.

## 3. Créer un certificat de révocation et une sauvegarde

Faites-le juste après la création, tant que tout est sous la main.

```sh
gpg --output revoke-vous.asc --gen-revoke vous@example.org
```

GnuPG range aussi un certificat de révocation dans `~/.gnupg/openpgp-revocs.d/` quand il crée une clé. Si vous perdez la clé ou si elle fuite, importer le certificat (`gpg --import revoke-vous.asc`) la marque comme révoquée.

Exportez la clé publique, la clé privée et la base de confiance :

```sh
gpg --armor --export vous@example.org > public.asc
gpg --armor --export-secret-keys vous@example.org > private.asc
gpg --export-ownertrust > ownertrust.txt
```

`--armor` écrit des fichiers texte (`.asc`) que l'on peut importer ou coller. GnuPG demande la phrase secrète pour exporter la clé privée.

Rangez `private.asc`, `ownertrust.txt` et `revoke-vous.asc` à au moins deux endroits hors ligne (une image disque chiffrée, une clé USB chiffrée matériellement), pas à côté du password-store.

## 4. Importer la clé dans l'app

1. Ouvrez **PassApplication › Réglages… › Clés PGP**.
2. Cliquez sur **Importer…** et choisissez `public.asc`, puis **Importer…** de nouveau pour `private.asc`. Un fichier qui contient les deux blocs remplit les deux champs. **Coller** importe les clés depuis le presse-papiers et le vide s'il contenait une clé privée.
3. Saisissez la phrase secrète dans **Phrase secrète de la clé privée**. Laissez le champ vide si la clé n'en a pas.
4. Cliquez sur **Vérifier les clés**.

La clé privée et la phrase secrète sont conservées dans le trousseau de votre Mac. **Clé privée › Enregistrée dans le trousseau** confirme l'import.

Supprimez maintenant `private.asc` du dossier d'export et videz la corbeille. Ne gardez que la copie de votre sauvegarde.

## 5. Vérifier que la paire correspond

Dans l'app, **Vérifier les clés** chiffre un message de test avec la clé publique puis le déchiffre avec la clé privée et la phrase secrète. **Les clés et la phrase secrète fonctionnent.** signifie que tout est en ordre. **La clé privée ne correspond pas à la clé publique.** signifie que les deux fichiers viennent de clés différentes.

Vous pouvez comparer les fichiers en ligne de commande. Les deux doivent afficher la même empreinte :

```sh
gpg --show-keys --fingerprint public.asc
gpg --show-keys --fingerprint private.asc
```

Et tester un aller-retour complet avec votre trousseau :

```sh
echo test | gpg --encrypt --armor --recipient vous@example.org | gpg --decrypt
```

## 6. Préparer le store

Créez le store pour votre clé (inutile s'il existe déjà) :

```sh
pass init <EMPREINTE>
```

Cela écrit `~/.password-store/.gpg-id`. L'app refuse d'enregistrer une entrée quand le `.gpg-id` de son dossier liste une autre clé que celle importée. Pour les dossiers partagés, voir [Bonnes pratiques](../best-practices/#partager-un-dossier).

## 7. Prolonger l'expiration

Une clé expirée ne peut plus chiffrer. Prolongez-la avant la date, sur le Mac qui détient la clé privée :

```sh
gpg --quick-set-expire <EMPREINTE> 2y
gpg --quick-set-expire <EMPREINTE> 2y '*'
```

La première commande prolonge la clé primaire, la seconde toutes les sous-clés. Exportez de nouveau `public.asc` et `private.asc` (section 3), réimportez-les dans **Réglages… › Clés PGP** et lancez **Vérifier les clés**. Si vous avez partagé la clé publique, envoyez la nouvelle.

## 8. Changer de clé

Pour faire passer votre store sur une nouvelle clé, importez la nouvelle paire dans l'app, puis rechiffrez en ligne de commande, avec l'ancienne clé encore disponible :

```sh
pass init <NOUVELLE_EMPREINTE>
pass git push
```

`pass init` déchiffre chaque entrée avec l'ancienne clé et la chiffre de nouveau pour la nouvelle. Dans l'app, importez les nouvelles clés, faites un **Pull** et lancez **Vérifier les clés**. Gardez l'ancienne clé jusqu'à ce que chaque appareil ait fait son pull.

:::caution
Rechiffrer n'efface pas l'historique : les anciens commits git contiennent toujours les entrées chiffrées avec l'ancienne clé. Si l'ancienne clé a fuité, changez les mots de passe eux-mêmes.
:::

Pour retirer une clé de l'app, utilisez **Réglages… › Clés PGP › Supprimer la clé privée…**. Les mots de passe ne seront plus lisibles tant que vous n'aurez pas réimporté une clé.
