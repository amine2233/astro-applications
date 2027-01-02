---
title: Bonnes pratiques
description: Garder un password-store pass en sécurité et compatible avec pass, pass-otp, Pass for iOS et passepartui.
sidebar:
  order: 4
---

## Un mot de passe unique par site

- Ne réutilisez jamais un mot de passe. La fuite d'un site ne doit pas ouvrir les autres.
- Laissez le générateur choisir. Visez **20 caractères ou plus** pour les comptes que vous ne tapez jamais, et le style `xkcd` (mots aléatoires) pour les rares que vous tapez à la main.
- Dans l'app, **Réglages… › Générateur** fixe le style (`random` ou `xkcd`), la longueur (de 4 à 64), les chiffres, les majuscules aléatoires, les symboles spéciaux et le regroupement. Le générateur du formulaire **Nouveau mot de passe** utilise ces options, et l'indicateur **Robustesse** signale les mots de passe faibles.
- En ligne de commande, `pass generate` fait la même chose :

```sh
pass generate Web/example.org 32
pass generate -n Web/example.org 24
pass generate -i Web/example.org 32
```

`-n` se limite aux lettres et aux chiffres (certains sites refusent les symboles). `-i` ne remplace que la première ligne et conserve l'identifiant, l'URL et le code à usage unique de l'entrée : c'est la bonne façon de changer un mot de passe.

## Arborescence : `site/compte`

Organisez les entrées en dossiers et fichiers, avec `/` dans le nom :

```text
Email/example.org
Servers/prod-db/root
Web/example.org
Web/example.org/alice
Wifi/maison
```

- Prenez le nom de domaine comme nom d'entrée (`Web/example.org`) : l'extension Safari cherche les entrées d'après l'hôte de la page, sans `www.`.
- Quand un site a plusieurs comptes, faites un dossier au nom du site, avec une entrée par compte.
- Dans l'app, un nom qui se termine par `/` crée un dossier (`Web/`). Les `/` superflus au début ou au milieu sont retirés, et `.` ou `..` comme nom de dossier ou d'entrée sont refusés.

## Entrées multilignes

La première ligne est le mot de passe. Les lignes suivantes sont du texte libre, et les lignes `clé: valeur` deviennent des champs :

```text
correct-horse-battery-staple
login: alice@example.org
url: https://example.org/login
otpauth://totp/example.org:alice?secret=JBSWY3DPEHPK3PXP&issuer=example.org
```

- La ligne `otpauth://…` est **seule**, sans `otpauth:` ni `totp:` devant (voir [Codes à usage unique](../otp/)).
- Gardez les notes courtes. Tout le contenu de l'entrée est chiffré, mais une longue note est difficile à garder synchronisée entre plusieurs appareils.

Détails dans [Format d'une entrée](../../reference/entry-format/).

## Pas de secret dans les noms

Les noms d'entrées et de dossiers sont des **noms de fichiers, et les noms de fichiers ne sont pas chiffrés**. Quiconque peut lire le dépôt (votre hébergeur git, une sauvegarde, une personne qui a une copie du dossier) voit `Banque/compte-12345678.gpg` et le message de commit `updated Banque/compte-12345678.gpg`.

- Mettez le secret dans l'entrée, pas dans son nom.
- Choisissez des noms qui ne vous gêneraient pas s'ils fuitaient : `Web/example.org` convient.
- Gardez le dépôt **privé**, avec une liste d'accès courte.

## Partager un dossier

pass peut chiffrer un dossier pour plusieurs personnes grâce à un `.gpg-id` par dossier. Le `.gpg-id` le plus proche au-dessus d'une entrée décide qui peut la lire.

```sh
pass init -p Famille alice@example.org bob@example.org
```

`pass init -p` (ou `--path`) écrit `Famille/.gpg-id` et rechiffre le dossier. Chacun doit avoir les clés publiques des autres dans son trousseau GnuPG, avec un niveau de confiance défini (`gpg --edit-key bob@example.org`, puis `trust`).

:::caution[PassApplication détient une seule clé]
L'app peut **lire** un dossier partagé quand votre clé fait partie des destinataires. Elle refuse d'**enregistrer** une entrée dont le `.gpg-id` liste une autre clé, avec le message « … chiffre ce dossier pour …, qui n'est pas la clé de l'app. L'entrée n'a pas été enregistrée. » Modifiez les entrées partagées avec `pass` en ligne de commande.
:::

Retirez une personne en relançant `pass init -p Famille` avec les identifiants restants : le dossier est rechiffré. La personne garde ce qu'elle a déjà récupéré, changez donc les mots de passe de ce dossier.

## Sauvegardes

Un seul dépôt git distant n'est pas une stratégie de sauvegarde.

- Une seconde copie du dépôt : clonez-le sur un autre Mac (`git clone`), ou gardez une archive :

```sh
pass git bundle create ~/Backups/pass-store.bundle --all
```

- Une copie de votre **clé privée**, de sa phrase secrète et du **certificat de révocation**, hors ligne (voir [Clés PGP](../gpg-keys/#3-créer-un-certificat-de-révocation-et-une-sauvegarde)). Sans eux, la meilleure sauvegarde du dépôt est illisible.
- Une fois par an, vérifiez qu'une sauvegarde se restaure : clonez-la dans un dossier vide et ouvrez une entrée.

## Phrase secrète, sous-clés et expiration

- Une phrase secrète robuste, utilisée nulle part ailleurs et rangée hors du store qu'elle protège.
- Une clé primaire qui ne fait que certifier, avec une sous-clé de chiffrement et une sous-clé de signature, toutes avec une date d'expiration que vous prolongez à l'échéance. Les étapes sont dans [Clés PGP](../gpg-keys/).

## Authentification à deux facteurs

Ranger les codes à usage unique à côté du mot de passe est pratique, mais cela met les deux facteurs dans le même fichier : qui ouvre l'entrée a les deux. Pour les comptes les plus importants (e-mail, hébergeur git, banque), utilisez une clé de sécurité matérielle ou une passkey quand le site en propose une, ou gardez le générateur de codes sur un autre appareil. Les clés PGP sur un support matériel (YubiKey) ne sont pas encore prises en charge par l'app.

## Compatibilité

PassApplication lit et écrit le format standard du password-store : le même store fonctionne donc avec :

| Outil | Ce qu'il partage avec PassApplication |
| --- | --- |
| [pass](https://www.passwordstore.org) (ligne de commande) | Tout le store : fichiers `.gpg`, `.gpg-id`, historique git. |
| [pass-otp](https://github.com/tadfisher/pass-otp) | La ligne `otpauth://` : `pass otp Web/example.org` affiche le même code que l'app. |
| [Pass for iOS](https://github.com/mssun/passforios) | Le même dépôt git et la même clé PGP sur iPhone et iPad, avec codes à usage unique et remplissage automatique. |
| [passepartui](https://github.com/kardwen/passepartui) | Un lecteur en terminal pour le même store. Il est en lecture seule et déchiffre avec GnuPG : votre clé doit donc être dans votre trousseau GnuPG. |

Chacun peut écrire dans le store tant qu'il utilise la même clé et le même dépôt git : faites un pull avant de modifier.
