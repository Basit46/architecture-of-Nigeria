import type { RoomSlug } from "./rooms";

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

export interface Photo extends ImageAsset {
  alt: string;
}

export interface Credit {
  photographer: string | null;
  licence: string;
  url: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Place {
  id: string;
  name: string;
  location: string;
  room: RoomSlug;
  story?: `/${string}`;
  photo: Photo;
  cutout?: ImageAsset;
  credit: Credit;
  facts: readonly Fact[];
}
