import Image from "next/image";
import { getPlace, type PlaceId } from "@/lib/places";
import styles from "./cutout.module.css";

interface CutoutProps {
  place: PlaceId;
  className?: string;
  sizes?: string;
  preload?: boolean;
}

export function Cutout({ place, className, sizes = "100vw", preload }: CutoutProps) {
  const { cutout, photo } = getPlace(place);
  if (!cutout) throw new Error(`${place} has no cutout`);
  return (
    <Image
      {...cutout}
      data-reveal="cutout"
      alt={photo.alt}
      sizes={sizes}
      preload={preload}
      className={[styles.cutout, className].filter(Boolean).join(" ")}
    />
  );
}
