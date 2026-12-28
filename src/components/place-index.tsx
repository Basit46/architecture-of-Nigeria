"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { getRoom } from "@/data/rooms";
import type { Place } from "@/data/types";
import { formatCredit, placeHref } from "@/lib/places";
import { Display } from "./display";
import styles from "./place-index.module.css";

interface PlaceIndexProps {
  places: readonly Place[];
  initialId: Place["id"];
}

export function PlaceIndex({ places, initialId }: PlaceIndexProps) {
  const [activeId, setActiveId] = useState(initialId);
  const active = places.find(({ id }) => id === activeId) ?? places[0];

  return (
    <section
      aria-label="All places"
      data-reveal-skip
      data-tone={getRoom(active.room).tone}
      className={styles.index}
    >
      <ul className={styles.list}>
        {places.map((place) => (
          <li key={place.id} className={styles.item}>
            <Link
              href={placeHref(place)}
              className={styles.row}
              data-active={place.id === active.id || undefined}
              onMouseEnter={() => setActiveId(place.id)}
              onFocus={() => setActiveId(place.id)}
            >
              <Display as="span" className={styles.name}>
                {place.name}
              </Display>
            </Link>
          </li>
        ))}
      </ul>
      <figure className={styles.preview}>
        <Image
          src={active.photo.src}
          alt={active.photo.alt}
          fill
          sizes="(max-width: 900px) 100vw, 150vh"
          className={styles.photo}
        />
        <figcaption className={styles.caption}>
          {active.name}, {active.location}
          <small className={styles.credit}>{formatCredit(active.credit)}</small>
        </figcaption>
      </figure>
    </section>
  );
}
