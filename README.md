# Ilé, Gida, Ụlọ

An exhibition website on the architecture of Nigeria: 47 places in five rooms, from earthen palaces to flats, estates, towers and what is being built now.

Built with Next.js (App Router), TypeScript and CSS Modules. Every page is static.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm test` | Catalogue and credit tests |
| `npm run typecheck` | Route types and TypeScript |
| `npm run lint` | ESLint |

## Add a building

1. Put the photo in `public/images/places/`.
2. Add an entry to `src/data/places.ts` with its size, alt text, credit and facts.
3. Run `npm test`, which checks that the file exists and its size matches.

It then appears on the home list and in the room counts. To feature it inside a room, add a section to that room's page with the place's `id`, because links point to `/<room>#<id>`.

A `cutout` is optional: the same building with its background removed, saved in `public/images/cutouts/`.

## Photographs

Photos come from Wikimedia Commons and Pexels. Each entry stores its photographer, licence and source link, and the site shows them as "Photo: name, licence". Keep the credits: several licences require them. Credits do not say that a photo was cropped or cut out, although CC BY-SA asks for changes to be indicated.

Most files here are taken from each `credit.url` at up to 2400px wide. The photos listed in HANDOVER.md are still screen-size copies and need cropping again from the source. When you replace a file, update its `width` and `height`.
