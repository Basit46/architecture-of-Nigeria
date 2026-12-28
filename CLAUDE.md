# Ilé, Gida, Ụlọ

Exhibition site on Nigerian architecture. See README.md for commands and how to add a building. Read HANDOVER.md first for current status, next steps and open questions, and keep it up to date.

## Structure

- `src/data/places.ts`: the catalogue, and the only source for names, facts, credits and image sizes
- `src/data/rooms.ts`: the five rooms and their colour tones
- `src/lib/places.ts`: lookups, links and credit text, tested in `places.test.ts`
- `src/components`: shared pieces, server components except `place-index` and `reveals`
- `src/app/<route>`: one page and one CSS module per screen, each with its own composition

## Conventions

- No code comments unless necessary.
- Never add a `Co-Authored-By` trailer or "Generated with Claude" text to commits.
- Shared styles sit in `@layer base` or `@layer components`; page modules are unlayered, so they always win.
- `--u` is 1px on a 1440×900 window and scales with whichever of width or height is tighter. Use `calc(N * var(--u))` for compositions so they scale. A composed section is at most 900u tall, so it fits one screen. Below 900px wide, pages stack.
- Set colours with `data-tone`, which provides `--ground` and `--figure`.

## Design rules

- Buildings are cut out of their skies and stand on flat colours sampled from the photos.
- Each screen has its own composition. Avoid repeated card grids.
- Titles always sit in front of pictures, never behind. `Display` sets `z-index: 4` for this; don't lower it in a page module. Keep the dots under Ụ and ọ readable.
- All display type is Fraunces (`--font-display`): weight 600 in heroes, 500 elsewhere. It is wider than a condensed face, so check long words such as "Independence" fit their box.
- Future shows buildings still under construction, in real photographs. No renders.
- Real photographs only, always credited as "Photo: name, licence", without noting crops or cut-outs. The home hero is the one uncredited picture (Pexels needs no credit).
- Describe only what a picture shows at its crop. If a caption names a person, object or detail, check it is on screen at desktop and phone sizes.
- "Next room" and "Back to the room" links are type only, with no picture.
- Crimson takes cream type; yellow on crimson read too weakly.
- Do not state a date, architect or builder without a source.

## Motion

- `reveals.tsx` runs every entrance with Motion. A script in `layout.tsx` sets `data-motion` (`full` or `reduce`) before first paint, and the hidden starting states in `globals.css` apply only under it.
- What reveals: `Display` words rise from a mask, cut-outs rise out of the ground line, photos open upwards, and `p`, `dl`, plain links and `[data-reveal="text"]` fade up. The first child of `main` is the page reveal.
- Content that mounts after load, such as filter results, must sit inside `[data-reveal-skip]` or it stays hidden.
- Street landmarks use the `translate` property for positioning, because Motion owns `transform` on revealed elements.
