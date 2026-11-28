# Anshika Shukla: portfolio

Next.js 14 (App Router), TypeScript, Tailwind, Framer Motion. A sketchbook-style site with a live Clip & Share demo, a POC Lab, an art gallery and a doodle board.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit your content (no component changes needed)
| What | File |
|---|---|
| Name, pitch, links, portrait | `data/profile.ts` |
| Case studies | `data/projects.ts` |
| **POCs** | `data/pocs.ts` |
| Paintings and drawings | `data/artworks.ts` + images in `public/art/` |

## Add a POC
Open `data/pocs.ts`, copy an object, paste it at the top of the array, edit it, save. Fields:
`slug`, `title`, `summary`, `status` (idea / prototype / validated / shipped), `date` (YYYY-MM-DD), `tags`, `stack`, `hypothesis`, `learnings`, and optional `repo`, `demo`, `image`.
If `demo` is an https URL that allows embedding, it shows as a live preview in the POC dialog. Filters for status and tags are generated automatically.

## Add artwork
Drop compressed WebP files into `public/art/`, then set `src: "/art/your-file.webp"` with the real `width` and `height`.

## Deploy
Push to GitHub and import the repo in Vercel. Then point your custom domain at it.

## Before you go live
- Replace the LinkedIn and GitHub placeholders in `data/profile.ts`.
- Fill the `TODO` dates and metrics in `data/`.
- Remove the `[X ...]` placeholders from the resume PDF in `public/` and replace it.
- Run Lighthouse; aim for 90+.
