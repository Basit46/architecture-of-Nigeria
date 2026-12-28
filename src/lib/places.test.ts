import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { ZAZZAU_DOOR } from "@/data/details";
import { ROOMS } from "@/data/rooms";
import type { Place } from "@/data/types";
import { allPlaces, countPlaces, formatCredit, pickFacts, placeHref } from "./places";

const ids = (places: readonly Place[]) => places.map(({ id }) => id);

describe("catalogue", () => {
  it("has unique ids", () => {
    expect(new Set(ids(allPlaces)).size).toBe(allPlaces.length);
  });

  it("puts at least one place in every room", () => {
    for (const { slug } of ROOMS) expect(countPlaces(slug)).toBeGreaterThan(0);
  });

  const images = [
    ZAZZAU_DOOR,
    ...allPlaces.flatMap(({ photo, cutout }) => (cutout ? [photo, cutout] : [photo])),
  ];

  it.each(images)("matches the file at $src", async ({ src, width, height }) => {
    const file = path.join(process.cwd(), "public", src);
    expect(existsSync(file)).toBe(true);
    expect(await sharp(file).metadata()).toMatchObject({ width, height });
  });
});

describe("formatCredit", () => {
  const credit = { photographer: "Ada", licence: "CC BY-SA 4.0", url: "" };

  it("names the photographer and licence", () => {
    expect(formatCredit(credit)).toBe("Photo: Ada, CC BY-SA 4.0");
  });

  it("copes with an unnamed photographer", () => {
    expect(formatCredit({ photographer: null, licence: "Pexels", url: "" })).toBe("Photo: Pexels");
  });
});

describe("place helpers", () => {
  const place: Place = {
    id: "example",
    name: "Example",
    location: "Jos",
    room: "how-we-live",
    photo: { src: "", width: 1, height: 1, alt: "" },
    credit: { photographer: null, licence: "Pexels", url: "" },
    facts: [{ label: "Built", value: "1960" }],
  };

  it("links to the place inside its room, or to its own story", () => {
    expect(placeHref(place)).toBe("/how-we-live#example");
    expect(placeHref({ ...place, story: "/example" })).toBe("/example");
  });

  it("rejects a fact the place does not have", () => {
    expect(pickFacts(place, ["Built"])).toEqual(place.facts);
    expect(() => pickFacts(place, ["Architect"])).toThrow(/Architect/);
  });
});
