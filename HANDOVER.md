# Handover

Status as of 28 December 2026. Update this file as items are finished.

## Where things stand

- Eight pages: Home, five rooms (Earth and thatch, Brazilian and colonial, Independence, How we live, Future), Hausa tubali and National Theatre. Now was merged into How we live on 24 December 2026: its sections follow the homes, starting with "Upward" (Civic Centre Towers). All buildings and its search were removed on 24 December 2026; the home index still lists every place.
- Build, type check, lint and 63 tests passed in a Linux workspace. Links, search, filters and hovers were tested in Chromium. Layout was reviewed at 1440, 820 and 390px.
- On Basit's Windows laptop (23 December 2026): dev server, 63 tests, type check, lint and build all pass. `vite` is now an explicit devDependency, because this machine's npm has `legacy-peer-deps=true`, which skips vitest's required peer.
- Git repository started, with a first commit on `main`.
- Motion added (see CLAUDE.md): page, section and word reveals, cut-outs rising from the ground, scroll parallax in each hero and hover touches on the big links. Checked in Chrome at desktop width on every page. Not yet checked on a phone or in Safari or Firefox. Firefox has no scroll-driven animations, so it gets no parallax.
- Screen fit (24 December 2026): `--u` now scales with height as well as width, and every composed section is at most 900u tall, so it fits one screen. Checked at 1440×900, 1536×730 and 1920×1080. Sections with several rows, and text panels with long names on short screens, can still run longer.
- Titles now always sit in front of pictures. Street strips no longer widen on hover; the building grows instead. The home index preview sticks to the screen and loads sharper images.
- Image fixes (24 December 2026): no picture covers text now. The Earth and thatch hero, the Brazilian corner house and the Lagos cathedral scene use full photos in place of cut-outs. Full-width cut-outs (1962 house, both theatre heroes) are pinned from the top, so short screens crop the ground and not the text. Many cut-outs were cut off at the photo's sides partway down (gobarau, cathedral, Ife corner house, Abuja house, Zaria relief house, theatre, Shitta-Bey, Mapo), so each is sized so that the hard edge sits off screen or below its section. Checked at 1440×900, 1536×730, 1920×1080 and 390×844. Redoing those cut-outs from the larger photos would allow freer placement.
- Future room (24 December 2026): 6 places, all Pexels photos (Lagos waterfront towers, Eko Atlantic, a coastal tower, the Millennium Tower, foundations). Facts for Eko Atlantic and Millennium Tower come from their Wikipedia articles. Pexels gives no date taken, so these places list a "Published" year instead of "Photographed". The Millennium Tower photo is not named by Pexels; it is identified from its shape.
- Type and copy (24 December 2026): every title now uses Fraunces in place of Viaoda Libre. Copy was edited to remove stock phrasing; there were no dashes to remove.
- Photos: most are taken from their sources at up to 2400px. Nine are still screen-size and need cropping again by hand: gidan-makama, gidan-rumfa, yoruba-palace-court, mbari-amadioha, benin-palace-altar, national-theatre, kenneth-dike-library, abeokuta-rooftops and victoria-island (its source has a different aspect ratio). Credits no longer say "cropped" or "background removed", at Basit's request; CC BY-SA asks for changes to be indicated, so revisit this before launch.
- 28 December 2026:
  - Earth and thatch hero: the title on one line over plain crimson, with the painted front of the Emir's palace in Dutse (Pexels, cut out) stretched edge to edge below it. On short screens the facade is pinned from the top, so its foot is cropped, not the text. Gobarau Minaret now links to the Hausa tubali page.
  - How we live hero is "How we live" on one line over Kano's old city. The separate Kano section was removed.
  - Festac Town was replaced by NECOM House (Commons, 2021). The Festac photo was only 739px wide and no sharper one exists on Commons or Pexels. NECOM facts come from Wikipedia.
  - The home Street's Future lot is a cut-out of the Millennium Tower.
  - "Next room" links lost their pictures. NextRoom is gone; every room ends with BannerLink, whose title now wraps.
  - Captions that described things outside the crop were rewritten: the two men in Zaria, the kettle and rifle at Zazzau, the shops under the Lagos storey houses, and the "Look for" facts for Osapa London and the Abuja new district.
  - The home hero lost its caption and credit.
  - Crimson now takes cream type. Every tone pair passes WCAG AA; the weakest is clay with cream at 4.96:1.
- Not yet done: a test in Safari or Firefox, a full accessibility audit, deployment.
- Design reference (private to Basit): https://claude.ai/artifact/D4UyAtc2JExHEe6UmbmTt3

## Decisions already made

- Nigeria only. An earlier version covered every country and was dropped.
- Real photographs only, with no labels or highlights drawn on the buildings.
- The bold cut-out direction was approved after a dark photo-gallery version. Do not go back to it.
- CSS Modules, because each page has its own overlapping composition.
- The catalogue is a typed file. There is no CMS or database.

## Next steps

1. Re-crop the 9 remaining photos from their sources, and redo the older cut-outs from the larger photos.
2. Add an Open Graph image and `metadataBase` once there is a domain.
3. Check accessibility: contrast, keyboard use and screen reader order.
4. Deploy.

## Facts and copy to check before launch

- Many dates, architects and builders have no source stored in the code. Check them, and consider adding a `sources` field to `Place`.
- Gobarau Minaret: sources disagree on its age, so the site says "15th century by tradition".
- Zazzau palace: the Pexels photographer's name is missing from the credit.
- Emir's palace, Dutse: the location comes from the Pexels title, the only source.
- NECOM House: "tallest in West Africa when finished" and the harbour beacon come from Wikipedia.
- `yoruba-palace-court`: the exact palace is unknown.
- Makoko: the demolition text relies on an Al Jazeera report of 12 February 2026. Check for later news.
- Headlines such as "Sunday, in concrete" and "A new university needed shade more than it needed glass" are original copy, not quotations.

## Photo gaps

Basit may shoot these himself:

- A real face-me-I-face-you corridor. This matters most, because Home uses flats in Enugu instead.
- A classic family bungalow
- A Lekki duplex seen from the street
- A house in Benin

## Open question for Basit

- Keep the name "Ilé, Gida, Ụlọ", or use "Ilé" or "Face Me, I Face You"?
