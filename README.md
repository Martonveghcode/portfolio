# Marton Vegh — Portfolio

My personal portfolio of practical software projects in React, JavaScript, Python and C/C++.

Visit [marton.top](https://marton.top/) for project case studies, technical decisions and more about my work.

## Selected projects

- [DartVision](https://marton.top/projects/dartvision/) — camera-assisted dart scoring.
- [TI-Nspire keyboard remap](https://marton.top/projects/ti-nspire-keyboard-remap/) — a QWERTY-style calculator layout.
- [Macro Recorder +](https://marton.top/projects/macro-recorder-plus/) — desktop workflow automation.
- [Marvela Design](https://marvela.design/) — custom web design.
- [Homework Calendar](https://marton.top/projects/homework-calendar/) — Google Calendar scheduling for lessons and homework.
- [Handwriting formatting pipeline](https://marton.top/projects/handwriting-formatting-pipeline/) — text formatting and printable handwriting workflows.
- [Chess Anki Maker](https://marton.top/projects/chess-anki-maker/) — interactive chess study cards.
- [Habitro](https://marton.top/projects/habitro/) — daily language and maths practice.

## Development

```sh
npm install
npm run dev
```

```sh
npm run build
```

Translated pages use `/es/`, `/fr/`, `/de/`, and `/hu/` prefixes. English keeps the original URLs.
The build renders one HTML document per public route from `src/routes.js` and generates
`dist/sitemap.xml`, `dist/robots.txt`, and Netlify's `dist/_redirects` from the same route list.
Edit translated titles and descriptions in `src/pageMetadata.js`. Keep retired paths in the alias
list only so missing pages can return HTTP 404. Use `npm run check:seo` to build and check the
page inventory, sitemap, metadata, internal links, and redirects. Run `npm run preview` to browse the result.

## Updating the paper portfolios

Open **Portfolio Updater** on the Windows desktop, edit the active and passive figures, then select **Publish to site** and review the changes. Enter `2.09` for 2.09%. Open or paste a screenshot for local reference while typing. The app publishes the numbers with the current time. Screenshots stay on the PC.

The [Projects card](https://marton.top/projects/#paper-portfolios) reads `/paperPortfolios/current` on a fresh page load and again after 24 hours if left open. Reload to check an update immediately. The dated snapshot in `src/paperPortfolios.js` is the prerendered fallback. Routine updates need no source edits, commits or Netlify builds.

For screenshot transcription, use the same publisher from the repository root in PowerShell. Start from the current values, change only confirmed figures in the draft and review the check output before publishing.

```powershell
New-Item -ItemType Directory -Force work | Out-Null
node scripts/portfolios.mjs export | Set-Content -Encoding utf8 work/portfolio-draft.json
# Edit work/portfolio-draft.json
node scripts/portfolios.mjs check work/portfolio-draft.json
node scripts/portfolios.mjs publish work/portfolio-draft.json
```

Keep `base` unchanged. Leave `asOf` null for publication time or supply the screenshot time in UTC, e.g. `2026-12-18T15:30:00.000Z`. The publisher checks for stale drafts, backs up the preceding snapshot under `work/portfolio-backups/`, replaces both accounts in one write and verifies the public result.

The editor uses Node.js and the signed-in Firebase CLI on this PC. To rebuild with Windows PowerShell, run `.\desktop\build.ps1 -Shortcut`. Keep the executable in `outputs` beside the repository's `scripts` folder. No publisher credentials belong in the site or repository.

---

Created by [Marton Vegh](https://marton.top/).
