---
title: Structure du store
description: Ce que contient le dossier d'un password-store, et comment .gpg-id et git s'y intègrent.
sidebar:
  order: 2
---

Un password-store est un simple dossier. PassApplication utilise le dossier choisi dans **Réglages… › Store** ; `pass` utilise `~/.password-store` sauf si `PASSWORD_STORE_DIR` indique autre chose.

```text
password-store/
├── .git/                  le dépôt git (après pass git init)
├── .gitattributes         permet à git d'afficher le diff déchiffré des fichiers .gpg
├── .gpg-id                qui peut lire les entrées de ce dossier
├── Email/
│   └── example.org.gpg
├── Servers/
│   └── prod-db/
│       └── root.gpg
├── Web/
│   └── example.org.gpg
└── Famille/
    ├── .gpg-id            une autre liste de destinataires pour ce dossier
    └── streaming.gpg
```

## Entrées et dossiers

- Une entrée est un fichier, nommé `<nom de l'entrée>.gpg`. L'entrée `Web/example.org` est le fichier `Web/example.org.gpg`.
- Un dossier regroupe des entrées. Les dossiers peuvent être imbriqués sans limite.
- Le nom d'une entrée ou d'un dossier n'est **pas chiffré** : voir [Bonnes pratiques](../../guides/best-practices/#pas-de-secret-dans-les-noms).

## `.gpg-id`

`.gpg-id` est un fichier texte avec un destinataire par ligne : une empreinte, un identifiant de clé ou une adresse e-mail.

```text
E54C701EACB19CAEE849CA4201609C5C5026806A
```

- Le `.gpg-id` à la racine est la valeur par défaut. Un `.gpg-id` dans un dossier le remplace pour ce dossier et ses sous-dossiers.
- `pass init <id>` écrit le fichier racine et rechiffre toutes les entrées. `pass init -p <dossier> <id>…` écrit le fichier d'un dossier.
- PassApplication le lit comme `gpg --recipient` (empreinte, identifiant de clé long ou court avec ou sans `0x`, `<e-mail>`, `=identité exacte`, ou une partie de l'identité). Avant d'enregistrer une entrée, **chaque destinataire** du `.gpg-id` le plus proche doit désigner la clé que vous avez importée. Sinon l'enregistrement est refusé, et rien n'est écrit. Un store sans `.gpg-id`, comme celui créé par l'app, utilise simplement votre clé.

## Où se trouve le store

- Dans l'app : le dossier choisi dans **Réglages… › Store › Choisir un dossier…**. C'est le dossier qui contient le fichier `.gpg-id`. Un store cloné va dans un dossier vide.
- Pour utiliser le même dossier avec `pass`, indiquez-le :

```sh
export PASSWORD_STORE_DIR="$HOME/Documents/password-store"
pass ls
```

## Ce qui est dans git

Tout le dossier, sauf ce que vous ajoutez à `.gitignore`. Chaque commande `pass` qui modifie le store ajoute un commit, et PassApplication aussi quand vous enregistrez. Le dossier `.git/` doit rester dans le dossier : ne copiez pas le store sans lui si vous voulez garder l'historique.
