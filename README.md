# Zixuan Jiang — Academic Homepage

Personal academic homepage built as a statically exported Next.js application.

## Stack

- Next.js 16 with static export
- React 19 and TypeScript
- Tailwind CSS 4
- Motion for page and scroll transitions
- GitHub Pages deployment through GitHub Actions

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run lint
npm run build
```

The static site is exported to `out/`.

## Content

- Personal details and homepage links: `data/site.ts`
- Publications and research series: `data/publications.ts`
- Page content: `app/**/page.tsx`
- Static images and PDFs: `public/`
- Shared Chinese UI translations: `data/translations.ts`
- Blog catalog, bilingual summaries, and categories: `data/blog.ts`
- Light ocean theme refinements: `app/ocean.css`

See `docs/content-guide.md` for bilingual editing, publishing a blog entry, and asset provenance.

Publication data uses a recursive union. A `series` can contain `featured`, `standard`, or nested `series` entries, so related work can be grouped without flattening its presentation.

## Deployment

Pushing `main` triggers `.github/workflows/deploy-pages.yml`. The workflow builds the static export and publishes `out/` with the official GitHub Pages actions.

## Academic CV

The header opens the English or Chinese HTML CV according to the selected site language. The CV reads `data/site.ts`, `data/resume.ts`, `data/publications.ts`, and `data/translations.ts` directly, so the next site build incorporates changes to those records. Publication series are flattened automatically and every publication is included. Add Chinese translations for new education, experience, and award strings in `data/translations.ts`. Content written only in page prose or news is not automatically extracted into the CV.

Use **Export PDF** on the CV page and choose Save as PDF in Chrome or Edge. Select A4, 100% scale, and turn off browser headers and footers. The generated HTML is selectable and its source data can be edited in the repository.
