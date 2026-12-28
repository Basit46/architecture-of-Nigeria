import Link from "next/link";
import type { Tone } from "@/data/rooms";
import { Display } from "./display";
import styles from "./banner-link.module.css";

interface BannerLinkProps {
  href: string;
  eyebrow: string;
  title: string;
  tone: Tone;
}

export function BannerLink({ href, eyebrow, title, tone }: BannerLinkProps) {
  return (
    <Link href={href} data-tone={tone} className={styles.link}>
      <span data-reveal="text" className={styles.eyebrow}>{eyebrow}</span>
      <Display as="span" className={styles.title}>
        {title}
      </Display>
    </Link>
  );
}
