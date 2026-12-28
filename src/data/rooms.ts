export type Tone =
  | "blue"
  | "clay"
  | "cream"
  | "crimson"
  | "forest"
  | "ink"
  | "moss"
  | "ochre"
  | "plaster"
  | "rose"
  | "sky"
  | "sun"
  | "teal";

export const ROOMS = [
  { slug: "earth-and-thatch", title: "Earth and thatch", tone: "crimson" },
  { slug: "brazilian-and-colonial", title: "Brazilian and colonial", tone: "sun" },
  { slug: "independence", title: "Independence", tone: "teal" },
  { slug: "how-we-live", title: "How we live", tone: "rose" },
  { slug: "future", title: "Future", tone: "ochre" },
] as const satisfies readonly { slug: string; title: string; tone: Tone }[];

export type Room = (typeof ROOMS)[number];
export type RoomSlug = Room["slug"];

const roomsBySlug = new Map<RoomSlug, Room>(ROOMS.map((room) => [room.slug, room]));

export function getRoom(slug: RoomSlug): Room {
  const room = roomsBySlug.get(slug);
  if (!room) throw new Error(`Unknown room: ${slug}`);
  return room;
}
