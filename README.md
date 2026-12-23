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

---

Created by [Marton Vegh](https://marton.top/).
