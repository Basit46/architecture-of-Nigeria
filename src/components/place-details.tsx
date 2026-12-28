import type { ReactNode } from "react";
import type { Tone } from "@/data/rooms";
import { getPlace, type PlaceId } from "@/lib/places";
import { Credit } from "./credit";
import { Display } from "./display";
import { Facts } from "./facts";
import styles from "./place-details.module.css";

interface PlaceDetailsProps {
  place: PlaceId;
  size?: "large" | "medium";
}

export function PlaceDetails({ place, size = "large" }: PlaceDetailsProps) {
  const { name, location, facts } = getPlace(place);
  return (
    <div>
      <Display size={size}>{name}</Display>
      <p className={styles.location}>{location}</p>
      <Facts items={facts} />
    </div>
  );
}

interface PlacePanelProps extends PlaceDetailsProps {
  tone: Tone;
  id?: string;
  className?: string;
  children?: ReactNode;
}

export function PlacePanel({ place, size, tone, id, className, children }: PlacePanelProps) {
  return (
    <div
      id={id}
      data-tone={tone}
      className={[styles.panel, className].filter(Boolean).join(" ")}
    >
      <PlaceDetails place={place} size={size} />
      <div>
        {children && <p className={styles.remark}>{children}</p>}
        <Credit place={place} />
      </div>
    </div>
  );
}
