import Image from "next/image";
import { getPlace, type PlaceId } from "@/lib/places";
import styles from "./photo.module.css";

const HALF_WIDTH = "(max-width: 900px) 100vw, 50vw";

interface PhotoProps {
  place: PlaceId;
  position?: string;
  sizes?: string;
  preload?: boolean;
}

export function Photo({ place, position, sizes = HALF_WIDTH, preload }: PhotoProps) {
  const { photo } = getPlace(place);
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      data-reveal="photo"
      sizes={sizes}
      preload={preload}
      className={styles.photo}
      style={{ objectPosition: position }}
    />
  );
}

interface PhotoPanelProps extends PhotoProps {
  id?: string;
  className?: string;
}

export function PhotoPanel({ id, className, ...photo }: PhotoPanelProps) {
  return (
    <div id={id} className={[styles.panel, className].filter(Boolean).join(" ")}>
      <Photo {...photo} />
    </div>
  );
}
