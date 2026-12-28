import { PLACES } from "@/data/places";
import type { RoomSlug } from "@/data/rooms";
import type { Credit, Fact, Place } from "@/data/types";

export type PlaceId = (typeof PLACES)[number]["id"];

export const allPlaces: readonly Place[] = PLACES;

const placesById = new Map<string, Place>(allPlaces.map((place) => [place.id, place]));

export function getPlace(id: PlaceId): Place {
  const place = placesById.get(id);
  if (!place) throw new Error(`Unknown place: ${id}`);
  return place;
}

export function countPlaces(room: RoomSlug): number {
  return allPlaces.filter((place) => place.room === room).length;
}

export function placeHref({ id, room, story }: Place): string {
  return story ?? `/${room}#${id}`;
}

export function pickFacts(place: Place, labels: readonly string[]): Fact[] {
  return labels.map((label) => {
    const fact = place.facts.find((candidate) => candidate.label === label);
    if (!fact) throw new Error(`${place.id} has no "${label}" fact`);
    return fact;
  });
}

export function formatCredit(credit: Credit): string {
  const parts = [credit.photographer, credit.licence].filter(Boolean);
  return `Photo: ${parts.join(", ")}`;
}
