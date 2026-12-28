import Link from "next/link";
import { ROOMS, type RoomSlug } from "@/data/rooms";
import { countPlaces, type PlaceId } from "@/lib/places";
import { Cutout } from "./cutout";
import { Display } from "./display";
import styles from "./street.module.css";

const LANDMARKS: Record<RoomSlug, { place: PlaceId; className: string }> = {
  "earth-and-thatch": { place: "gobarau-minaret", className: styles.earth },
  "brazilian-and-colonial": { place: "lagos-cathedral", className: styles.colonial },
  independence: { place: "national-mosque", className: styles.independence },
  "how-we-live": { place: "abuja-family-house", className: styles.homes },
  future: { place: "millennium-tower", className: styles.future },
};

export function Street() {
  return (
    <nav aria-label="Rooms" className={styles.street}>
      {ROOMS.map(({ slug, title, tone }) => {
        const { place, className } = LANDMARKS[slug];
        return (
          <Link key={slug} href={`/${slug}`} data-tone={tone} className={styles.lot}>
            <span className={styles.name}>
              <Display as="span" className={styles.title}>
                {title}
              </Display>
              <span className={styles.count}>{countPlaces(slug)} places</span>
            </span>
            <Cutout
              place={place}
              sizes="(max-width: 900px) 80vw, 45vw"
              className={`${styles.landmark} ${className}`}
            />
          </Link>
        );
      })}
    </nav>
  );
}
