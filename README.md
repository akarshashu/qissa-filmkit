# Qissa FilmKit

A free, privacy-friendly film production workspace for independent and student filmmakers. Built with plain HTML, CSS and JavaScript. No account, paid API, dependencies or build step required.

## Features

- **Shot list:** plan scenes, shot numbers, framing, movements and progress.
- **Production scheduler:** dates, call times, locations, scenes and crew.
- **Budget calculator:** INR budget limit, estimates, actual costs and remaining balance.
- **Call sheets:** create daily crew briefs and print or save as PDF using the browser's print dialog.
- **Hinglish SRT editor:** open an SRT file, manually edit/transliterate Hindi-English dialogue, add cues and export SRT. This is not an automated translator.
- **Equipment manager:** inventory, quantity, assignment and checkout status.
- **Project backup:** export/import JSON; CSV export for production records.

## Run locally

Install Python 3 (or use any static-file server). From the repository root:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. The app runs on the browser and stores one project in localStorage. Export a backup before clearing browser data or switching devices. Data is not synchronised and there is no shared multi-user editing.

## Publish with GitHub Pages

1. Create your own public GitHub repository, such as `qissa-filmkit`.
2. Commit these files, excluding any private information or hosting-specific configuration.
3. Enable GitHub Pages using GitHub Actions. The included workflow publishes the `dist` directory after pushes to `main` or manual workflow runs.
4. Open the Pages URL displayed in your repository's Pages settings.

No external service credentials are needed for the app. The GitHub Pages workflow uses GitHub's own deployment permissions. Test the site and invite real users to submit issues.

## Tests

With Node.js installed:
```sh
node --check dist/app.js
node tests/core.test.cjs
```

The tests cover timecode validation, multiline bilingual SRT round-trips, invalid cues, CSV escaping/formula protection and budget arithmetic. Browser smoke testing is still recommended.

## Structure

- `dist/index.html` — application shell and accessibility landmarks
- `dist/style.css` — responsive cinematic visual design
- `dist/app.js` — application and local persistence
- `dist/core.js` — portable, tested data functions
- `tests/core.test.cjs` — automated core tests
- `.github/workflows/pages.yml` — GitHub Pages publishing
- `CONTRIBUTING.md` — contribution guidelines
- `LICENSE` — MIT licence

## Limitations and roadmap

Version 1.0 is a single-project, local-first MVP. No cloud sync, automatic translation, crew invitations or shared accounts. Potential future improvements include multiple projects, shot-list sorting, automated transliteration and collaboration.

## Contributing

Please report bugs and suggest improvements in your public repository's Issues tab. See CONTRIBUTING.md.

## Licence

MIT. See LICENSE.
