import Link from "next/link";
import { ROOMS, type RoomSlug } from "@/data/rooms";
import { SiteMenu } from "./site-menu";
import styles from "./site-header.module.css";

type Section = RoomSlug | "home";

export function SiteHeader({ section }: { section?: Section }) {
  return (
    <header data-reveal="text" className={styles.header}>
      {section === "home" ? (
        <span className={styles.tagline}>The architecture of Nigeria</span>
      ) : (
        <Link href="/" className={styles.wordmark}>
          Ilé, Gida, Ụlọ
        </Link>
      )}
      <nav aria-label="Main" data-reveal-skip className={styles.nav}>
        {ROOMS.map(({ slug, title }) => (
          <Link
            key={slug}
            href={`/${slug}`}
            className={styles.link}
            aria-current={slug === section ? "true" : undefined}
          >
            {title}
          </Link>
        ))}
      </nav>
      <SiteMenu section={section} />
    </header>
  );
}
