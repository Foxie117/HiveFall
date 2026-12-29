# Build HiveFall

Use **Node.js 24** on a 64-bit machine. Start in the repository root with a complete checkout, including `docs/assets` and `docs/licenses`. The build uses only Node's built-in modules. It reads local files and writes to `dist/`.

```sh
node source/build.cjs
node source/verify.cjs --match-site
```

- Open `dist/HiveFall.html` directly for the standalone edition. The companion ZIP includes instructions, license notices and arcade engine source.
- Serve `dist/docs` to test the web edition. For example, run `python -m http.server 8080 --bind 127.0.0.1 --directory dist/docs` and open [localhost](http://127.0.0.1:8080/).
- `dist/manifest.json` lists the web files and SHA-256 digests for this build. Copy only its listed site files to a web server. A reused output directory can contain obsolete hashed scripts.
- `--match-site` also compares the result with the published files in `docs/`. Omit this flag when testing your own edits. ZIP compression can vary between Node builds.

These commands build and verify just the web edition.

```sh
node source/build.cjs --fast
node source/verify.cjs --web-only
```

## Source map

| File | Role |
| --- | --- |
| [base/campaign.js](base/campaign.js) | Readable baseline game loop, rendering, chapters, cutscenes, menus, save system and audio |
| [base/menu.html](base/menu.html) and [base/radio.js](base/radio.js) | Web shell and dialogue tables |
| [base/standalone.html](base/standalone.html) and [base/inline.js.tpl](base/inline.js.tpl) | Offline templates. Media references resolve to the checked-in assets using [the base manifest](base/manifest.json). |
| [build.cjs](build.cjs) and [edit18.cjs](edit18.cjs) | Assemble the shared game changes for both shells, check input hashes and add script integrity metadata |
| [locale41.cjs](locale41.cjs) and [flow41.cjs](flow41.cjs) | Live language changes, shader preparation, campaign progress and Continue |
| [gameplay41.cjs](gameplay41.cjs) and [scenery41.cjs](scenery41.cjs) | Combat, driving, scenes, camera paths and geometry |
| [modes41.cjs](modes41.cjs), [archive41.cjs](archive41.cjs) and [menu41.css](menu41.css) | Achievements, modifiers, chapter selection and gallery |
| [chip41.cjs](chip41.cjs) and [audio41.cjs](audio41.cjs) | Four-channel XM compositions, instrument synthesis, module writer, player and interactive mix |
| [archive.cjs](archive.cjs) and [verify.cjs](verify.cjs) | ZIP packaging, asset hashes, audio rendering and checks |

## Making changes

Keep the baseline intact. The small CommonJS modules export functions that transform the two JavaScript inputs in a fixed order. They check the locations they change so a conflicting edit stops the build. Change gameplay in those modules and run the builder again. To add a module, include it in the module list in `build.cjs`. Update the shader revision inputs when adding new rendering code.

A full build verifies the baseline single-file edition from the templates and public assets before applying game changes. The large files under `docs/assets` are shared media, libraries and game data. The old release download is never needed. The script and menu files in `docs/` are generated outputs. Preserve the byte layout of `source/base` when copying it.

The checks render each XM module, validate script integrity and compare each offline archive entry with its original. Use a fresh browser profile when testing first-run progress, then reload the same profile to check persistence.

[Play](https://foxie117.github.io/HiveFall/) · [Changelog](../CHANGELOG.md) · [Copyright and notices](../COPYRIGHT.md) · [Arcade engine source](../docs/licenses/doomgeneric-hivefall-source.zip)
