# Raymond Adebisi — Frontend Developer

Portfolio for **Raymond Adebisi**, a frontend developer building responsive React and Next.js web apps.

Live site: https://portiflio-delta.vercel.app/

## Where things live

- `src/data/projects.ts` — all project content. Array order is display order; the first four entries are the featured "Selected work" cards and **Wurld must stay first**.
- `src/components/ProjectMedia.tsx` — shows a real screenshot, or a text-only card when none exists.
- `src/pages/CV.tsx` and `public/Raymond_Adebisi_Cv.pdf` — the `/cv` page and the PDF.

### Adding a link to a project

Only links that have been opened signed-out (on a phone-sized viewport for demos) belong in `live` or `source`. Anything unchecked goes in `pending`, which is never rendered. Do not use real school data, production accounts or credentials in screenshots or demos.

## Run locally

```bash
npm ci
npm run dev
```

Checks:

```bash
npm run lint
npm run typecheck
npm run build
```
