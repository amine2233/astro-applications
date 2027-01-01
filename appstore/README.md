# App Store Connect metadata

Versioned App Store listing text for each app, pulled from App Store Connect with the
[`asc`](https://github.com/rorkai/App-Store-Connect-CLI) CLI.

| App | App Store ID | Bundle ID | Platforms |
| --- | --- | --- | --- |
| QR Editor | `6756280738` | `fr.intech-consulting.qrcodeeditor` | iOS + macOS |
| Markpages | `6478444959` | `fr.intech-consulting.markpages` | iOS + macOS |
| Link Clipper | `6747817430` | `fr.intech-consulting.copytomarkdownlink` | macOS |
| Sudoku IA | `6854747398` | `fr.intech-consulting.sudoku-ia` | iOS + macOS |
| PassApplication | `1671413968` | `com.intech-consulting.PassApplication` | macOS |

## Layout

```
<app>/
  metadata/            iOS build listing (platform IOS)
    app-info/<locale>.json
    version/<version>/<locale>.json
  metadata-macos/      macOS build listing (platform MAC_OS)
    app-info/<locale>.json
    version/<version>/<locale>.json
```

- `app-info` holds the app-level fields: `name`, `subtitle`, `privacyPolicyUrl`.
- `version` holds the per-version fields: `description`, `keywords`, `marketingUrl`,
  `promotionalText`, `supportUrl`, `whatsNew`.
- `name`, `subtitle`, `keywords`, `description` and every `version/*` field go live only
  when the matching App Store version is submitted and approved.
- `promotionalText` can change without a new build.

The App Store URLs (support, marketing, privacy, EULA) point at the pages built by this
repository, e.g. `https://amine2233.github.io/astro-applications/en/<app>/help/` and the
`/fr/` equivalents.

## Workflow

Requires an App Store Connect API key (App Manager role) stored once with `asc auth login`.
The credentials live in the system keychain, never in this repository.

```bash
APP=<app-id>
VER=<version>
PLAT=<IOS|MAC_OS>
DIR=appstore/<app>/metadata   # or metadata-macos

# 1. Pull the current listing for the editable version
asc metadata pull --app "$APP" --version "$VER" --platform "$PLAT" --dir "$DIR"

# 2. Edit the JSON files, then validate
asc metadata validate --dir "$DIR"

# 3. Preview, approve and apply (the review dir is transient)
asc metadata plan    --app "$APP" --version "$VER" --platform "$PLAT" --dir "$DIR" --review-dir .asc/review
asc metadata approve --review-dir .asc/review --all
asc metadata apply   --app "$APP" --version "$VER" --platform "$PLAT" --dir "$DIR" --review-dir .asc/review --confirm

# 4. Confirm the remote copy matches
asc metadata pull --app "$APP" --version "$VER" --platform "$PLAT" --dir /tmp/verify
diff -r "$DIR" /tmp/verify
```

The `app-info` record is shared between platforms: applying it once from either directory
updates both.

`asc metadata pull` refuses to overwrite files with unpushed local edits. Commit or revert
them before pulling again.
