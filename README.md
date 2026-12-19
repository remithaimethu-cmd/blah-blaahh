# Trip Sri Lanka

Trip Sri Lanka is a Vite and TypeScript pre-rendered multi-page website. The repository contains the editable site, local photos, artwork, translations, climate data, review records and build scripts.

## Start a local copy

Install Git and Node.js 24 LTS with npm. Open a terminal in the folder where you keep projects.

```sh
git clone https://github.com/remithaimethu-cmd/blah-blaahh.git
cd blah-blaahh
npm ci
npm run dev
```

Open the local URL printed by Vite. On Windows, use `npm.cmd` if PowerShell blocks the npm script. No API key or production login is required.

## Build and check

```sh
npm run build
npm run preview
```

The build requires Chrome. It type-checks the code, bundles the app in `dist/`, generates `Trip Sri Lanka.html` for offline viewing and pre-renders the repository-root Pages site. Vite preview serves the application bundle. Use the generated repository root for clean nested URLs. Press Ctrl+C to stop the preview. Neither command publishes the site.

With Google Chrome installed, run the following after building.

```sh
node audit-pages.cjs
node check-pages.cjs
npm test
node touch.cjs
```

The Pages checks intercept the deployment URL and serve files locally. The standalone and touch checks use the portable file. Generated Pages outputs are tracked.

## Where to make changes

| Files | Purpose |
| --- | --- |
| `app/index.html`, `main.ts`, `style.css` | Metadata, interface, trip builder, contact flow and themes |
| `journeys.ts`, `public/` | Destination explorer, photo albums and media |
| `locale.ts`, `guide-strings.txt`, `journeys.txt` | English, French, Russian, Italian and Spanish strings |
| `map.ts`, `climate.json`, `geography.json` | Monthly guide and map |
| `reviews.ts`, `reviews.json` | Review carousel and attribution |
| `sources/` | Asset provenance and optional import tools |
| `VERIFICATION.md`, `ITERATION.md`, `AUDIT.md` | Source checks, outstanding content and release history |

The generated assets are tracked. For optional regeneration, run `node sources/brand.cjs` with Chrome installed or `node sources/compile.cjs` for geographic data. The review importer needs a separate approved operator HTML export and overwrites the review data. Check the diff before committing.

## GitHub Pages

The [live site](https://remithaimethu-cmd.github.io/blah-blaahh/) uses **Deploy from a branch** with **main** and **/(root)**. The root HTML is generated. Edit `app/index.html` or the TypeScript and CSS sources, then run `npm run build`. For a release, review the generated route directories, aliases, root HTML, sitemap, robots file, manifest and site assets together with the source changes. Avoid staging private audit material. Keep `.nojekyll` in place. Pages updates after a push or merge to main.

The published site reads media from `public/`. Do not commit secrets or unpublished client files anywhere in this repository.

## Team workflow

Start each change on a new branch. Choose your own descriptive branch name.

```sh
git switch main
git pull --ff-only
git switch -c feature/update-itinerary
```

After making changes, build and test, inspect `git status` and stage only the intended files.

```sh
git status --short
# Stage the reviewed files for the intended release.
git diff --cached
git commit -m "Update itinerary layout"
git push -u origin feature/update-itinerary
```

Open a pull request into `main` for review. Keep credentials, private guest data and unapproved photos out of Git. Hosting, domain management and email administration are separate from repository access.

See RESTORATION-STATUS.md for the route map, build configuration and outstanding verification.
